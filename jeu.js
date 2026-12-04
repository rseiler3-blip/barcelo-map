/* Barceló Bávaro Palace — couche « jeu » (jalon 1 : vacancier personnalisé, marche en 3e personne)
   Ce module ne modifie aucune donnée de la carte : il lit seulement ce que la page lui prête (pont BBP). */
export function initJeu(B){
const THREE=B.THREE,$=B.$;
const SAVE_KEY='bbp-jeu-v1';const SANS=/[?&]sansalcool=1\b/.test(location.search);
const SKINS=['#f6d7bd','#f1c7a3','#e0ac85','#c68863','#9b6244','#6e432c','#4b2e20'];
const HAIRC=[['#1b1612','Noir'],['#4a2f1f','Brun'],['#7a5232','Châtain'],['#d9b26a','Blond'],['#a8502a','Roux'],['#8e8e8e','Gris'],['#e9e6df','Blanc']];
const CLOTH=['#ffffff','#1f3b73','#0d8ea6','#ff6b4a','#f2c14e','#2e8b57','#c2185b','#6a4c93','#222222','#e8dcc0'];
const HAIRS=[['court','Court'],['rase','Rasé'],['long','Long'],['queue','Queue de cheval'],['chignon','Chignon'],['boucles','Bouclé'],['afro','Afro'],['dreads','Dreadlocks'],['brosse','En brosse'],['carre','Carré'],['chauve','Sans cheveux']];
const EYES=[['#4a2f1f','Brun'],['#7a5a2a','Noisette'],['#2f5f7a','Bleu'],['#4f6b3a','Vert'],['#5f6f78','Gris']];
const BEARDS=[['aucune','Aucune'],['courte','Barbe courte'],['barbe','Barbe'],['moustache','Moustache'],['bouc','Bouc']];
const ACCS=[['aucun','Aucun'],['collier','Collier de coquillages'],['montre','Montre'],['henne','Tatouage au henné'],['anneaux','Boucles d\'oreilles']];
const TAILLES=[[1.6,'Petite'],[1.72,'Moyenne'],[1.85,'Grande']];
const SILH=[[.88,'Mince'],[1,'Moyenne'],[1.18,'Ronde']];
const HATS=[['aucun','Aucun'],['paille','Chapeau de paille'],['casquette','Casquette'],['bob','Bob']];
/* Tenues : haut (shirt, skin, band, piece, dress), manches (0 aucune, 1 courtes, 2 longues), bas (pants, shorts, brief, none), chaussures (shoe, sandal, none) */
const OUTFITS={
 ville:{n:'Tenue de ville',top:'shirt',sl:1,bot:'pants',botC:'#c8b48a',shoe:'shoe',shoeC:'#5a3d2b'},
 plage:{n:'Chemise de plage',top:'shirt',sl:1,pat:1,bot:'shorts',botC:'#e8dcc0',shoe:'sandal'},
 bain:{n:'Short de bain',top:'skin',sl:0,bot:'shorts',botC:null,shoe:'sandal'},
 piece:{n:'Maillot une pièce',top:'piece',sl:0,bot:'brief',botC:null,shoe:'none'},
 deux:{n:'Maillot deux pièces',top:'band',sl:0,bot:'brief',botC:null,shoe:'none'},
 robe:{n:'Robe d\'été',top:'dress',sl:0,bot:'none',shoe:'sandal'},
 soiree:{n:'Tenue de soirée',top:'shirt',sl:2,bot:'pants',botC:'#1c1c22',shoe:'shoe',shoeC:'#111111'},
 sport:{n:'Tenue de sport',top:'shirt',sl:1,bot:'shorts',botC:'#222222',shoe:'shoe',shoeC:'#f4f4f4'},
 pyjama:{n:'Pyjama',top:'shirt',sl:2,bot:'pants',botC:null,shoe:'sandal'},
 tshirt:{n:'T-shirt Punta Cana',hid:1,shop:1,top:'shirt',sl:1,pat:2,bot:'shorts',botC:'#e8dcc0',shoe:'sandal'},
 lin:{n:'Ensemble en lin blanc',hid:1,shop:1,fix:'#f4f0e6',top:'shirt',sl:2,bot:'pants',botC:'#f4f0e6',shoe:'sandal'},
 peignoir:{n:'Peignoir et pantoufles',hid:1,room:1,fix:'#f6f4ee',top:'dress',sl:2,bot:'none',shoe:'slipper'},
 staff:{n:'Uniforme',hid:1,top:'shirt',sl:1,bot:'pants',botC:'#1c1c22',shoe:'shoe',shoeC:'#111111'}
};

/* ---------- Sauvegarde ---------- */
function readSave(){try{const s=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');return s&&s.v===1&&s.av?s:null}catch(e){return null}}
function writeSave(s){try{localStorage.setItem(SAVE_KEY,JSON.stringify(s));return true}catch(e){return false}}
function clearSave(){try{localStorage.removeItem(SAVE_KEY)}catch(e){}}
const rnd=a=>a[(Math.random()*a.length)|0];
function randomCfg(){return{name:'',skin:rnd(SKINS),hair:rnd(HAIRS)[0],hairC:rnd(HAIRC)[0],h:rnd(TAILLES)[0],b:rnd(SILH)[0],outfit:rnd(['ville','plage','bain','robe','sport']),col:rnd(CLOTH),hat:rnd(['aucun','aucun','paille','casquette','bob']),glasses:Math.random()<.4,eyes:rnd(EYES)[0],beard:Math.random()<.2?rnd(BEARDS.slice(1))[0]:'aucune',freck:Math.random()<.15?'1':'0',acc:Math.random()<.3?rnd(ACCS.slice(1))[0]:'aucun'}}
function cleanCfg(c){const d=randomCfg();c=Object.assign({},d,c||{});c.name=String(c.name||'').replace(/[<>]/g,'').trim().slice(0,20);if(!SKINS.includes(c.skin))c.skin=d.skin;if(!HAIRS.some(h=>h[0]===c.hair)&&c.hair!=='tresses')c.hair=d.hair;if(!HAIRC.some(h=>h[0]===c.hairC))c.hairC=d.hairC;
 if(!TAILLES.some(t=>t[0]===c.h))c.h=1.72;if(!SILH.some(t=>t[0]===c.b))c.b=1;if(!OUTFITS[c.outfit])c.outfit='plage';if(!CLOTH.includes(c.col))c.col=d.col;if(!HATS.some(h=>h[0]===c.hat))c.hat='aucun';c.glasses=!!c.glasses;if(c.eyes!==''&&!EYES.some(e=>e[0]===c.eyes))c.eyes=d.eyes;if(!BEARDS.some(e=>e[0]===c.beard))c.beard='aucune';c.freck=c.freck==='1'||c.freck===1||c.freck===true?'1':'0';if(!ACCS.some(e=>e[0]===c.acc))c.acc='aucun';return c}

/* ---------- Avatar généré par code ---------- */
const MATS=new Map();
function mat(c,rough=.82){const k=c+'|'+rough;if(!MATS.has(k))MATS.set(k,new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:0}));return MATS.get(k)}
const PATS=new Map();
function patMat(base){if(PATS.has(base))return PATS.get(base);const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle=base;g.fillRect(0,0,128,128);
 const fl=(x,y,c,r)=>{g.fillStyle=c;for(let i=0;i<5;i++){const a=i/5*Math.PI*2;g.beginPath();g.arc(x+Math.cos(a)*r,y+Math.sin(a)*r,r*.7,0,7);g.fill()}g.fillStyle='#f2c14e';g.beginPath();g.arc(x,y,r*.45,0,7);g.fill()};
 g.fillStyle='rgba(46,139,87,.75)';for(let i=0;i<7;i++){const x=(i*47)%128,y=(i*71)%128;g.beginPath();g.ellipse(x,y,14,5,i,0,7);g.fill()}
 [[20,24],[84,14],[52,64],[110,80],[22,100],[76,112]].forEach(([x,y],i)=>fl(x,y,i%2?'#ffffff':'#ff8a65',7));
 const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);const m=new THREE.MeshStandardMaterial({map:t,roughness:.8});PATS.set(base,m);return m}
function teeMat(base){const k='tee'+base;if(PATS.has(k))return PATS.get(k);const cv=document.createElement('canvas');cv.width=256;cv.height=128;const g=cv.getContext('2d');g.fillStyle=base;g.fillRect(0,0,256,128);const dark=/^#(ffffff|f2c14e|e8dcc0)$/i.test(base);g.fillStyle=dark?'#0d8ea6':'#ffffff';g.font='bold 30px Arial';g.textAlign='center';g.fillText('PUNTA CANA',128,58);g.fillStyle='#ff6b4a';g.beginPath();g.arc(128,88,12,0,7);g.fill();g.fillStyle=dark?'#1f3b73':'#f2c14e';g.fillRect(96,104,64,5);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshStandardMaterial({map:t,roughness:.85});PATS.set(k,m);return m}
const CAP=(r,len)=>new THREE.CapsuleGeometry(r,Math.max(.001,len),4,10);
function mesh(geo,m){const o=new THREE.Mesh(geo,m);o.castShadow=true;return o}
const GEOS=new Map();function GEO(k,f){if(!GEOS.has(k)){const g=f();g.userData.keep=1;GEOS.set(k,g)}return GEOS.get(k)}
function fm(geo,m){const o=new THREE.Mesh(geo,m);o.castShadow=false;return o}
const SPH=()=>GEO('sph',()=>new THREE.SphereGeometry(1,14,10)),SPHl=()=>GEO('sphl',()=>new THREE.SphereGeometry(1,8,6));
function blushMat(skin){const k='blush'+skin;if(!MATS.has(k))MATS.set(k,new THREE.MeshStandardMaterial({color:'#e8707a',roughness:.9,transparent:true,opacity:.22,depthWrite:false}));return MATS.get(k)}
const IRIS=['#4a2f1f','#3b2a1e','#2f5f7a','#4f6b3a','#6b4a2a'];
/* Membre : pivot en haut, segments du haut vers le bas [fraction, matériau] */
function limb(total,r,segs){const p=new THREE.Group();let y=0;for(const[f,m]of segs){const L=total*f;const o=mesh(CAP(r,Math.max(.01,L-2*r*.6)),m);o.position.y=-(y+L/2);p.add(o);y+=L}return p}
/* Membre articulé : partie haute + groupe bas (genou/coude) à mi-longueur ; les objets ajoutés plus bas que l'articulation suivent l'avant-bras ou le tibia */
function limb2(total,r,segs,jf,jm){const p=new THREE.Group(),lo=new THREE.Group(),J=total*jf;lo.position.y=-J;let y=0;
 for(const[f,m]of segs){const a0=y,a1=y+total*f;y=a1;[[a0,Math.min(a1,J),p,0],[Math.max(a0,J),a1,lo,J]].forEach(([u,v,par,off])=>{const L=v-u;if(L<=.004)return;const rr=off?r*.88:r;const o=mesh(CAP(rr,Math.max(.01,L-2*rr*.6)),m);o.position.y=-((u+v)/2-off);par.add(o)})}
 const jt=mesh(SPH(),jm);jt.scale.setScalar(r*.94);lo.add(jt);
 const add0=THREE.Object3D.prototype.add;p.add=function(...os){os.forEach(o=>{if(o!==lo&&o.position.y<-J*1.05){o.position.y+=J;lo.add(o)}else add0.call(p,o)});return p};add0.call(p,lo);p.userData.lo=lo;return p}
const AVS=new Set();
function matAt(segs,f){let y=0;for(const[fr,m]of segs){y+=fr;if(f<=y+1e-6)return m}return segs[segs.length-1][1]}
function setExpr(a,e,sec){if(!a||!a.face)return;a.expr=e;a.exprT=performance.now()+(sec||2.5)*1000}
function joints(a,t){
 a.legs.forEach((L,i)=>{const r=L.rotation.x,lo=L.userData.lo;if(!lo)return;lo.rotation.x=r<-.7?Math.min(1.75,-r):.05+Math.max(0,r)*1.15+Math.max(0,-r-.15)*.35});
 a.arms.forEach(A=>{const r=A.rotation.x,lo=A.userData.lo;if(!lo)return;lo.rotation.x=r<-1.25?-.06:-(.16+Math.max(0,-r)*.45+Math.max(0,r)*.1)});
 if(a.torso){const br=Math.sin(t*1.7+a.ph)*.014;a.torso.scale.x=a.tsx*(1+br);a.torso.scale.z=a.tsz*(1+br*1.3);if(a.legs[0].rotation.x>-.7)a.torso.rotation.y=-a.legs[0].rotation.x*.16;else a.torso.rotation.y=0}
 const F=a.face;if(!F)return;const now=performance.now();const e=a.exprT>now?a.expr:(a.base||'neutre');if(e!==a._ex){a._ex=e;
  F.smile.visible=e!=='surprise';F.o.visible=e==='surprise';F.smile.rotation.z=e==='grimace'?0:Math.PI;F.smile.position.y=e==='grimace'?-F.r*.44:-F.r*.3;
  const sm=e==='joie'?[1.35,1.55]:e==='grimace'?[.9,.8]:[1,1];F.smile.scale.set(F.r*.19*sm[0],F.r*.15*sm[1],F.r*.2);
  F.brows.forEach((b,i)=>{b.position.y=F.r*(e==='surprise'?.46:e==='grimace'||e==='plisse'?.31:.36);b.rotation.z=Math.PI/2+(i?1:-1)*(e==='grimace'?-.25:e==='surprise'?.05:.12)});
  F.lid=e==='plisse'?.45:e==='joie'?.75:1}
}

/* ---------- Style « film d'animation » : ombrage cartoon, contours, mèches ---------- */
let TOON=(()=>{try{return localStorage.getItem('bbp-jeu-style')!=='classique'}catch(e){return true}})();
const GRAD=(()=>{const d=new Uint8Array([90,90,90,255,175,175,175,255,255,255,255,255]);const t=new THREE.DataTexture(d,3,1);t.minFilter=t.magFilter=THREE.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;return t})();
const TOONS=new Map();
function toonOf(m){if(!m||!m.isMeshStandardMaterial||m.transparent)return m;if(!TOONS.has(m.uuid))TOONS.set(m.uuid,new THREE.MeshToonMaterial({color:m.color.clone(),map:m.map||null,gradientMap:GRAD,side:m.side}));return TOONS.get(m.uuid)}
const OLM=new THREE.ShaderMaterial({uniforms:{th:{value:.009},col:{value:new THREE.Color('#2a1d17')}},side:THREE.BackSide,
 vertexShader:'#include <common>\n#include <logdepthbuf_pars_vertex>\nuniform float th;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);vec3 n=normalize(normalMatrix*normal);mv.xyz+=n*th*clamp(-mv.z*.08,1.0,3.0);gl_Position=projectionMatrix*mv;\n#include <logdepthbuf_vertex>\n}',
 fragmentShader:'#include <common>\n#include <logdepthbuf_pars_fragment>\nuniform vec3 col;void main(){\n#include <logdepthbuf_fragment>\ngl_FragColor=vec4(col,1.0);}'});
function styleAvatar(A){if(!A)return;A.g.traverse(o=>{if(!o.isMesh||o.userData.ol)return;if(!o.userData.std)o.userData.std=o.material;o.material=TOON?toonOf(o.userData.std):o.userData.std;
  if(TOON&&o.castShadow&&!o.userData.olm&&o.geometry&&o.geometry.attributes.normal){const ol=new THREE.Mesh(o.geometry,OLM);ol.userData.ol=1;ol.castShadow=false;ol.raycast=()=>{};o.add(ol);o.userData.olm=ol}
  if(o.userData.olm)o.userData.olm.visible=TOON&&A.olOn!==false});}
const _wp=new THREE.Vector3();
function outlineLOD(){if(!TOON)return;const cam=B.persp;for(const A of AVS){if(!A.g.parent)continue;A.g.getWorldPosition(_wp);const on=_wp.distanceTo(cam.position)<24;if(on!==A.olOn){A.olOn=on;A.g.traverse(o=>{if(o.userData.olm)o.userData.olm.visible=on})}}}
function setToon(v){TOON=v;try{localStorage.setItem('bbp-jeu-style',v?'cartoon':'classique')}catch(e){}for(const A of AVS){A.olOn=undefined;styleAvatar(A)}}
/* mèches : texture de cheveux partagée par couleur */
const HAIRT=new Map();
function hairTex(c){if(HAIRT.has(c))return HAIRT.get(c);const cv=document.createElement('canvas');cv.width=128;cv.height=64;const g=cv.getContext('2d');g.fillStyle=c;g.fillRect(0,0,128,64);
 for(let i=0;i<70;i++){const x=(i*37.7)%128,w=1+(i%3);const l=(i%5)/5;g.fillStyle=l>.5?'rgba(255,255,255,'+(.06+l*.08)+')':'rgba(0,0,0,'+(.08+l*.12)+')';g.fillRect(x,0,w,64)}
 const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;HAIRT.set(c,t);return t}
function hairMat(c){const k='hair'+c;if(!MATS.has(k))MATS.set(k,new THREE.MeshStandardMaterial({color:'#ffffff',map:hairTex(c),roughness:.75}));return MATS.get(k)}
function makeAvatar(cfg){
 const O=OUTFITS[cfg.outfit],s=cfg.h/1.72,b=cfg.b,H=cfg.h,SK=mat(cfg.skin,.62);if(O.fix)cfg=Object.assign({},cfg,{col:O.fix});
 const topM=O.pat===2?teeMat(cfg.col):O.pat?patMat(cfg.col):mat(cfg.col),botM=O.botC?mat(O.botC):mat(cfg.col),hairM=hairMat(cfg.hairC);
 const g=new THREE.Group(),body=new THREE.Group();g.add(body);
 const legL=.47*H,torL=.29*H,hipY=legL,rT=.155*b*s,rL=.068*b*s,rA=.047*b*s;
 /* Jambes */
 const legSeg=O.bot==='pants'?[[1,botM]]:O.bot==='shorts'?[[.4,botM],[.6,SK]]:[[1,SK]];
 const legs=[-1,1].map(sd=>{const L=limb2(legL-.04*s,rL,legSeg,.5,matAt(legSeg,.5));L.position.set(sd*.085*b*s,hipY,0);body.add(L);
  const fcap=(rr,len,m)=>{const f=mesh(CAP(rr,len),m);f.rotation.x=Math.PI/2;return f};let foot;
  if(O.shoe==='slipper'){foot=fcap(.056*s,.15*s,mat('#ffffff',.98));foot.scale.set(1.05,1,.7)}
  else if(O.shoe==='shoe'){foot=fcap(.05*s,.15*s,mat(O.shoeC||'#333',.45));foot.scale.set(1,1,.72);const so=fm(new THREE.BoxGeometry(.1*s,.016*s,.25*s),mat(O.shoeC==='#f4f4f4'?'#d9d9d9':'#1a1a1a',.8));so.position.y=-.03*s;so.rotation.x=-Math.PI/2;foot.add(so)}
  else{foot=fcap(.044*s,.13*s,SK);foot.scale.set(1,1,.62);if(O.shoe==='sandal'){const sm=mat('#7a4a2a',.7);const so=fm(new THREE.BoxGeometry(.1*s,.24*s,.016*s),sm);so.position.z=.028*s;foot.add(so);const st=fm(new THREE.TorusGeometry(.04*s,.008*s,4,10,Math.PI),sm);st.rotation.y=Math.PI/2;st.position.set(0,.02*s,-.005*s);foot.add(st)}}
  foot.position.set(0,-(legL-.04*s)+.028*s,.06*s);L.add(foot);return L});
 /* Torse */
 const torsoM=O.top==='skin'||O.top==='band'?SK:topM;
 const bel=Math.max(0,b-1)*1.3,slim=Math.max(0,1-b)*.6,prof=[[.0,.9],[.06,.98],[.16,1.02-slim*.1],[.42,.86+bel-slim*.08],[.66,1.0+bel*.35],[.8,1.03],[.9,.98],[.96,.82],[1.0,.55],[1.03,.3]];
 const pts=prof.map(([y,k])=>new THREE.Vector2(rT*k,y*torL));pts.unshift(new THREE.Vector2(0,0));pts.push(new THREE.Vector2(0,1.03*torL));
 const torso=mesh(new THREE.LatheGeometry(pts,22),torsoM);torso.scale.z=.66;torso.position.y=hipY-.03*s;body.add(torso);
 const hips=mesh(new THREE.CylinderGeometry(rT*1.02,rT*.98,.16*s,16),O.bot==='brief'?mat(cfg.col):O.bot==='none'?topM:botM);hips.scale.z=.7;hips.position.y=hipY+.02*s;body.add(hips);
 if(O.top==='band'){const band=mesh(new THREE.CylinderGeometry(rT*1.04,rT*1.04,.1*s,16),mat(cfg.col));band.scale.z=.7;band.position.y=hipY+torL*.72;body.add(band)}
 if(O.fix&&O.top==='dress'){const belt=mesh(new THREE.CylinderGeometry(rT*1.06,rT*1.06,.04*s,16),mat('#e8e2d4',.9));belt.scale.z=.7;belt.position.y=hipY+.1*s;body.add(belt)}
 if(O.top==='dress'){const sk=mesh(new THREE.CylinderGeometry(rT*1.05,rT*(O.fix?1.3:1.75),O.fix?.36*H:.27*H,18,1,true),mat(cfg.col));sk.material.side=THREE.DoubleSide;sk.scale.z=.8;sk.position.y=hipY-.12*H+.02;body.add(sk)}
 if(O.top==='skin'&&O.bot==='shorts'){/* ceinture du short de bain */const wb=mesh(new THREE.CylinderGeometry(rT*1.03,rT*1.03,.05*s,16),mat(cfg.col));wb.scale.z=.7;wb.position.y=hipY+.08*s;body.add(wb);legs.forEach(L=>L.children[0].material=mat(cfg.col))}
 /* Bras */
 const sleeve=O.sl===2?[[.82,topM],[.18,SK]]:O.sl===1?[[.34,topM],[.66,SK]]:[[1,SK]];
 const armL=.33*H,shY=hipY+torL-.035*s;
 const arms=[-1,1].map(sd=>{const A=limb2(armL,rA,sleeve,.48,matAt(sleeve,.48));A.position.set(sd*(rT+.04*s),shY,0);A.rotation.z=sd*.08;body.add(A);
  const sh=mesh(SPH(),O.sl>0?topM:(O.top==='skin'||O.top==='band'||O.top==='piece')?SK:topM);sh.scale.set(rA*1.02,rA*1.0,rA*1.0);sh.position.y=-rA*.4;A.add(sh);
  const hd=mesh(SPH(),SK);hd.scale.set(rA*1.0,rA*1.3,rA*.72);hd.position.y=-armL-rA*.05;A.add(hd);const th=fm(SPHl(),SK);th.scale.set(rA*.45,rA*.75,rA*.45);th.position.set(-sd*rA*.7,-armL+rA*.15,rA*.45);A.add(th);return A});
 /* Détails des vêtements : col, boutons, ceinture */
 if(O.top==='shirt'){const cm=O.pat?mat('#ffffff',.85):mat(cfg.col,.75);const col=fm(new THREE.TorusGeometry(.055*s,.014*s,5,14),cm);col.rotation.x=Math.PI/2;col.position.y=hipY+torL+.0*s;body.add(col);
  if(cfg.outfit==='ville'||cfg.outfit==='soiree'||cfg.outfit==='lin'||cfg.outfit==='staff'||cfg.outfit==='pyjama'){const bm=mat(cfg.outfit==='soiree'?'#d8c48a':'#f4f0e6',.4);for(let i=0;i<3;i++){const bt=fm(SPHl(),bm);bt.scale.setScalar(.009*s);bt.position.set(0,hipY+torL*(.78-i*.2),rT*.68);body.add(bt)}}}
 if(O.bot==='pants'){const bl=fm(new THREE.CylinderGeometry(rT*1.035,rT*1.035,.035*s,16),mat(cfg.outfit==='lin'?'#c8b48a':'#2a1f18',.5));bl.scale.z=.7;bl.position.y=hipY+.08*s;body.add(bl)}
 /* Cou et tête */
 const r=.062*H;const neck=mesh(new THREE.CylinderGeometry(.045*s,.05*s,.08*s,10),SK);neck.position.y=hipY+torL+.03*s;body.add(neck);
 const head=new THREE.Group();head.position.y=hipY+torL+.06*s+r;body.add(head);
 const skull=mesh(new THREE.SphereGeometry(r,20,16),SK);skull.scale.set(.92,1.08,.98);head.add(skull);
 /* Visage : yeux (blanc, iris, reflet), sourcils, nez, sourire, joues */
 let hh=0;for(const ch of String(cfg.skin)+cfg.hairC+cfg.col)hh=(hh*31+ch.charCodeAt(0))>>>0;
 const whiteM=mat('#fbfaf6',.35),irisM=mat(cfg.eyes||IRIS[hh%IRIS.length],.3),pupM=mat('#0d0a08',.2),hiM=mat('#ffffff',.1),browM=mat(cfg.hair==='rase'&&cfg.hairC==='#e9e6df'?'#b9b4aa':cfg.hairC,.9);
 const brows=[];const eyes=[-1,1].map(sd=>{const e=new THREE.Group();e.position.set(sd*r*.35,r*.1,r*.8);head.add(e);
  const w=fm(SPH(),whiteM);w.scale.set(r*.2,r*.17,r*.12);e.add(w);
  const ir=fm(SPHl(),irisM);ir.scale.set(r*.12,r*.12,r*.06);ir.position.z=r*.085;e.add(ir);
  const pu=fm(SPHl(),pupM);pu.scale.set(r*.06,r*.06,r*.03);pu.position.z=r*.12;e.add(pu);
  const hi=fm(SPHl(),hiM);hi.scale.setScalar(r*.028);hi.position.set(r*.035,r*.04,r*.135);e.add(hi);
  const br=fm(GEO('brow',()=>new THREE.CapsuleGeometry(.5,2,2,6)),browM);br.scale.set(r*.07,r*.1,r*.07);br.rotation.z=Math.PI/2+sd*.12;br.position.set(sd*r*.36,r*.36,r*.86);head.add(br);brows.push(br);return e});
 const nose=mesh(SPH(),SK);nose.scale.set(r*.12,r*.17,r*.14);nose.position.set(0,-r*.06,r*.96);head.add(nose);
 const mouth=fm(GEO('smile',()=>new THREE.TorusGeometry(1,.16,5,14,Math.PI)),mat('#a8474f',.55));mouth.scale.set(r*.19,r*.15,r*.2);mouth.rotation.z=Math.PI;mouth.position.set(0,-r*.3,r*.9);head.add(mouth);const mouthO=fm(GEO('mo',()=>new THREE.TorusGeometry(1,.3,6,14)),mat('#7a2f36',.6));mouthO.scale.set(r*.09,r*.12,r*.08);mouthO.position.set(0,-r*.36,r*.92);mouthO.visible=false;head.add(mouthO);
 [-1,1].forEach(sd=>{const c=fm(SPHl(),blushMat(cfg.skin));c.scale.set(r*.2,r*.13,r*.06);c.position.set(sd*r*.55,-r*.18,r*.8);head.add(c)});
 [-1,1].forEach(sd=>{const ear=mesh(new THREE.SphereGeometry(r*.2,8,6),SK);ear.scale.set(.5,1,.8);ear.position.set(sd*r*.9,0,0);head.add(ear)});
 /* Barbe, taches de rousseur */
 const bM=hairMat(cfg.hairC);
 if(cfg.beard==='barbe'||cfg.beard==='courte'){const bd=mesh(GEO('beard',()=>new THREE.SphereGeometry(1,20,12,0,Math.PI*2,Math.PI*.62,Math.PI*.38)),bM);const k=cfg.beard==='barbe'?1.07:1.015;bd.scale.set(r*.92*k,r*1.08*k*(cfg.beard==='barbe'?1.08:1),r*.98*k);bd.position.y=cfg.beard==='barbe'?-r*.04:0;head.add(bd);mouth.position.z=r*(cfg.beard==='barbe'?1.04:.97);mouthO.position.z=r*(cfg.beard==='barbe'?1.05:.98)}
 if(cfg.beard==='moustache'||cfg.beard==='bouc'||cfg.beard==='barbe'){const ms=fm(GEO('must',()=>new THREE.CapsuleGeometry(.5,1.6,3,8)),bM);ms.scale.set(r*.13,r*.2,r*.1);ms.rotation.z=Math.PI/2;ms.position.set(0,-r*.2,r*(cfg.beard==='barbe'?1.04:.96));head.add(ms)}
 if(cfg.beard==='bouc'){const bc=fm(SPH(),bM);bc.scale.set(r*.2,r*.24,r*.16);bc.position.set(0,-r*.68,r*.78);head.add(bc)}
 if(cfg.freck==='1'){const fM=mat('#9a6243',.8);const P=[[-.5,-.1],[-.42,-.2],[-.58,-.24],[-.33,-.12],[-.47,-.3],[.5,-.1],[.42,-.2],[.58,-.24],[.33,-.12],[.47,-.3],[-.08,.0],[.08,-.02]];P.forEach(([x,y])=>{const d=fm(SPHl(),fM);d.scale.set(r*.03,r*.03,r*.015);const z=Math.sqrt(Math.max(.05,1-(x/.92)**2-(y/1.08)**2))*.98*r+r*.005;d.position.set(x*r,y*r,z);head.add(d)})}
 /* Cheveux */
 const cap=(t=.55,sc=1.06)=>{const c=mesh(new THREE.SphereGeometry(r*sc,22,12,0,Math.PI*2,0,Math.PI*t),hairM);c.scale.set(.94,1.08,1);c.rotation.x=-.3;c.position.set(0,r*.06,-r*.04);head.add(c);return c};
 const fringe=(sx=1.45,sy=.42,rot=-.55)=>{const f=mesh(SPH(),hairM);f.scale.set(r*.5*sx/1.45,r*.16,r*.42);f.position.set(r*.12,r*.6,r*.6);f.rotation.set(rot-.35,0,-.25);head.add(f);return f};
 if(cfg.hair==='court'){cap(.55);fringe()}
 else if(cfg.hair==='rase')cap(.5,1.015);
 else if(cfg.hair==='long'){cap(.58);fringe(1.6,.38,-.6);[-1,1].forEach(sd=>{const l=mesh(CAP(r*.2,r*1.1),hairM);l.scale.z=.6;l.position.set(sd*r*.86,-r*.35,r*.05);l.rotation.z=-sd*.08;head.add(l)});const bk=mesh(CAP(r*.9,r*1.5),hairM);bk.scale.z=.55;bk.position.set(0,-r*.6,-r*.5);head.add(bk)}
 else if(cfg.hair==='queue'){cap(.56);fringe(1.3,.36,-.7);const k=mesh(new THREE.SphereGeometry(r*.3,10,8),hairM);k.position.set(0,r*.25,-r*1.02);head.add(k);const t=mesh(CAP(r*.2,r*1.4),hairM);t.position.set(0,-r*.55,-r*1.12);t.rotation.x=.25;head.add(t)}
 else if(cfg.hair==='chignon'){cap(.56);fringe(1.3,.34,-.7);const k=mesh(new THREE.SphereGeometry(r*.45,12,10),hairM);k.position.set(0,r*.85,-r*.55);head.add(k)}
 else if(cfg.hair==='tresses'){cap(.56,1.03);const bead=['#ff6b4a','#f2c14e','#0d8ea6','#ffffff'];for(let i=0;i<9;i++){const a=Math.PI*.15+i/8*Math.PI*.7;const bx=Math.cos(a+Math.PI)*r*.85,bz=-Math.sin(a)*r*.75-r*.1;const tr=mesh(CAP(r*.07,r*1.5),hairM);tr.position.set(bx,-r*.55,bz);head.add(tr);const bd=mesh(new THREE.SphereGeometry(r*.11,6,5),mat(bead[i%4],.4));bd.position.set(bx,-r*1.35,bz);head.add(bd)}}
 else if(cfg.hair==='afro'){const af=mesh(SPH(),hairM);af.scale.set(r*1.36,r*1.22,r*1.12);af.position.set(0,r*.58,-r*.5);head.add(af)}
 else if(cfg.hair==='dreads'){cap(.56,1.04);for(let i=0;i<15;i++){const a=Math.PI*.05+i/14*Math.PI*.9;const bx=Math.cos(a+Math.PI)*r*.88,bz=-Math.sin(a)*r*.8-r*.05;const ln=r*(1.3+((i*7)%5)*.15);const d=mesh(CAP(r*.11,ln),hairM);d.position.set(bx,-r*.25-ln*.35,bz);d.rotation.set(-.12*Math.sin(a),0,(bx/r)*.15);head.add(d)}}
 else if(cfg.hair==='brosse'){cap(.5,1.025);const fl=mesh(new THREE.CylinderGeometry(r*.74,r*.86,r*.36,18),hairM);fl.position.set(0,r*.83,-r*.06);head.add(fl)}
 else if(cfg.hair==='carre'){cap(.58);fringe(1.7,.4,-.6);const sh=mesh(GEO('carre',()=>new THREE.SphereGeometry(1,22,12,Math.PI/2+1.0,Math.PI*2-2.0,0,Math.PI*.64)),hairM);{const k2='hair2'+cfg.hairC;if(!MATS.has(k2))MATS.set(k2,new THREE.MeshStandardMaterial({color:'#ffffff',map:hairTex(cfg.hairC),roughness:.75,side:THREE.DoubleSide}));sh.material=MATS.get(k2)}sh.scale.set(r*1.1,r*1.14,r*1.08);sh.position.set(0,r*.02,-r*.03);head.add(sh)}
 else if(cfg.hair==='boucles'){for(let i=0;i<22;i++){const a=i*2.399,yy=.15+(i/22)*.85,rr=Math.sqrt(1-yy*yy);const c=mesh(new THREE.SphereGeometry(r*.34,8,6),hairM);c.position.set(Math.cos(a)*rr*r*1.02,yy*r*1.08+r*.05,Math.sin(a)*rr*r*1.02-r*.12);if(c.position.z>r*.55&&c.position.y<r*.6)continue;head.add(c)}}
 /* Accessoires */
 if(cfg.hat==='paille'){const hm=mat('#d9b878',.95);const br=mesh(new THREE.CylinderGeometry(r*2.3,r*2.35,r*.06,24),hm);br.position.y=r*.62;head.add(br);const cr=mesh(new THREE.CylinderGeometry(r*.85,r*1.02,r*.75,20),hm);cr.position.y=r*.98;head.add(cr);const rb=mesh(new THREE.CylinderGeometry(r*1.03,r*1.03,r*.16,20),mat(cfg.col));rb.position.y=r*.72;head.add(rb)}
 else if(cfg.hat==='casquette'){const cm=mat(cfg.col);const c=mesh(new THREE.SphereGeometry(r*1.1,20,10,0,Math.PI*2,0,Math.PI*.5),cm);c.position.y=r*.18;head.add(c);const v=mesh(new THREE.BoxGeometry(r*1.3,r*.06,r*.9),cm);v.position.set(0,r*.25,r*1.2);v.rotation.x=.15;head.add(v)}
 else if(cfg.hat==='bob'){const cm=mat('#e8dcc0',.95);const c=mesh(new THREE.CylinderGeometry(r*.95,r*1.08,r*.75,20),cm);c.position.y=r*.62;head.add(c);const br=mesh(new THREE.CylinderGeometry(r*1.1,r*1.55,r*.35,20,1,true),cm);br.material.side=THREE.DoubleSide;br.position.y=r*.22;head.add(br)}
 /* Bijoux et accessoires */
 if(cfg.acc==='collier'){const ny=hipY+torL+.0*s;const cm=mat('#f3e6d2',.5);const tr=fm(new THREE.TorusGeometry(.07*s*b,.006*s,4,18),mat('#7a5a3a',.6));tr.rotation.x=Math.PI/2+.25;tr.position.set(0,ny-.01*s,.012*s);body.add(tr);for(let i=0;i<7;i++){const a=Math.PI*.15+i/6*Math.PI*.7;const sh2=fm(SPHl(),i===3?mat('#f2a7b8',.4):cm);sh2.scale.set(.012*s,.015*s,.008*s);sh2.position.set(Math.cos(a)*.07*s*b,ny-.02*s-Math.sin(a)*.018*s,Math.sin(a)*.07*s*b*.75+.012*s);body.add(sh2)}}
 if(cfg.acc==='montre'){const w=new THREE.Group();const bnd=fm(new THREE.TorusGeometry(rA*.98,rA*.22,5,14),mat('#2a2a2a',.6));bnd.rotation.x=Math.PI/2;w.add(bnd);const fc=fm(new THREE.CylinderGeometry(rA*.55,rA*.55,rA*.2,14),mat('#d8dde0',.25));fc.rotation.x=Math.PI/2;fc.position.z=rA*.95;w.add(fc);w.position.y=-armL*.9;arms[0].add(w)}
 if(cfg.acc==='henne'){const hm=mat('#7a3b1a',.7);[.64,.7,.76].forEach((f,i)=>{const t=fm(new THREE.TorusGeometry(rA*.9,rA*(i===1?.09:.05),4,16),hm);t.rotation.x=Math.PI/2;t.position.y=-armL*f;arms[1].add(t)})}
 if(cfg.acc==='anneaux'){const gm2=mat('#d9b44a',.25);[-1,1].forEach(sd=>{const h2=fm(new THREE.TorusGeometry(r*.13,r*.025,5,12),gm2);h2.rotation.y=Math.PI/2;h2.position.set(sd*r*.93,-r*.3,0);head.add(h2)})}
 if(cfg.glasses){const gm=mat('#111111',.2);[-1,1].forEach(sd=>{const l=mesh(new THREE.CylinderGeometry(r*.26,r*.26,r*.06,14),gm);l.rotation.x=Math.PI/2;l.position.set(sd*r*.37,r*.12,r*.98);head.add(l)});const br=mesh(new THREE.BoxGeometry(r*.3,r*.06,r*.05),gm);br.position.set(0,r*.15,r*1.02);head.add(br)}
 const A0={g,body,legs,arms,head,H,armL,rA,eyes,torso,tsx:1,tsz:.66,ph:hh%100/16,face:{smile:mouth,o:mouthO,brows,r}};AVS.add(A0);styleAvatar(A0);return A0}
function disposeAvatar(A){if(!A)return;AVS.delete(A);if(A.g.parent)A.g.parent.remove(A.g);A.g.traverse(o=>{if(o.isMesh&&!o.geometry.userData.keep)o.geometry.dispose()})}

/* ---------- Styles de l'atelier ---------- */
const st=document.createElement('style');st.textContent=`
#jeuCr{position:fixed;inset:0;z-index:31;display:grid;place-items:center;padding:12px;background:rgba(8,40,45,.5);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
#jeuCr .jb{background:var(--bg);color:var(--ink);border-radius:22px;max-width:960px;width:100%;max-height:calc(100dvh - 24px);display:grid;grid-template-columns:minmax(240px,38%) 1fr;grid-template-rows:minmax(0,1fr);overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.35)}
#jeuCr .jp{position:relative;background:linear-gradient(#bfe6f2,#f6e7c8);min-height:300px}
#jeuCr .jp canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#jeuCr .jp .tag{position:absolute;left:12px;right:12px;bottom:12px;background:rgba(255,253,248,.92);color:#10292b;border-radius:12px;padding:8px 12px;font:600 14px Figtree,sans-serif;text-align:center}
#jeuCr .jc{overflow:auto;overscroll-behavior:contain;padding:20px 22px;min-height:0}
#jeuCr .jb{height:min(860px,calc(100dvh - 24px))}
@media (max-height:760px){#jeuCr .jc{padding:12px 16px}#jeuCr h2{font-size:22px}#jeuCr .js{margin-bottom:8px}#jeuCr fieldset{margin-bottom:7px}#jeuCr legend{margin-bottom:3px;font-size:13px}#jeuCr .chip{min-height:30px;padding:0 10px;font-size:13px}#jeuCr .sw{width:28px;height:28px}#jeuCr input[type=text]{min-height:34px}}
#jeuCr h2{font:650 26px/1.1 Outfit,sans-serif;margin:0 0 4px}
#jeuCr .js{margin:0 0 14px;color:var(--mut);font-size:14px}
#jeuCr fieldset{border:0;margin:0 0 12px;padding:0}
#jeuCr legend{font-weight:650;font-size:14px;margin-bottom:6px}
#jeuCr .row{display:flex;flex-wrap:wrap;gap:6px}
#jeuCr .chip{border:1.5px solid var(--line);background:var(--panel);color:var(--ink);border-radius:999px;min-height:36px;padding:0 12px;font-size:14px}
#jeuCr .chip[aria-pressed=true]{border-color:var(--sea);background:var(--sea);color:#fff}
#jeuCr .sw{width:34px;height:34px;border-radius:50%;border:2px solid var(--line);padding:0}
#jeuCr .sw[aria-pressed=true]{outline:3px solid var(--sea);outline-offset:2px}
#jeuCr input[type=text]{width:100%;max-width:320px;min-height:40px;border:1.5px solid var(--line);border-radius:10px;padding:0 12px;font-size:16px;background:var(--panel);color:var(--ink)}
#jeuCr .act{position:sticky;bottom:-20px;background:var(--bg);padding:12px 0 4px;display:flex;flex-wrap:wrap;gap:8px;border-top:1px solid var(--line);margin-top:6px}
#jeuCr .act .b{min-height:44px;font-size:15px}
#jeuCr .resume{background:light-dark(#e6f6f8,#12393d);border:1.5px solid var(--sea);border-radius:14px;padding:10px 14px;margin:0 0 14px;font-size:14px}
#jeuToast{position:fixed;left:50%;top:84px;transform:translateX(-50%);z-index:12;background:var(--sea);color:#fff;border-radius:14px;padding:10px 18px;font:600 16px Figtree,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);transition:opacity .5s}
body.jeu-on .tools,body.jeu-on #side,body.jeu-on #sideBtn{display:none!important}
@media (pointer:fine) and (min-width:760px){body.jeu-on #modeBar .pad{display:none}body.jeu-on #modeBar p{font-size:12px;margin:4px 0 0}body.jeu-on #modeBar .grp{justify-content:center}}
@media (max-width:759px){#jeuCr .jb{grid-template-columns:1fr;grid-template-rows:180px minmax(0,1fr)}#jeuCr .jp{min-height:180px}#jeuCr .jc{padding:14px}}
`;document.head.appendChild(st);

/* ---------- Atelier du vacancier ---------- */
let cr=null;
function openCreator(fromGame){
 if(cr)return;const save=readSave();let cfg=cleanCfg(save?save.av:randomCfg());
 const el=document.createElement('div');el.id='jeuCr';el.setAttribute('role','dialog');el.setAttribute('aria-labelledby','jcT');
 const chips=(key,list)=>list.map(([v,l])=>`<button class="chip" data-f="${key}" data-v="${v}">${l}</button>`).join('');
 const sws=(key,list)=>list.map(v=>{const[c,l]=Array.isArray(v)?v:[v,v];return`<button class="sw" data-f="${key}" data-v="${c}" style="background:${c}" aria-label="${l}"></button>`}).join('');
 el.innerHTML=`<div class="jb"><div class="jp"><canvas aria-label="Aperçu du vacancier, glisse pour le faire tourner"></canvas><div class="tag" id="jcTag"></div></div><div class="jc">
 <h2 id="jcT">${fromGame?'Mon vacancier':'Crée ton vacancier'}</h2><p class="js">Il te représente pendant tout le séjour. Tu pourras changer de tenue plus tard.</p>
 ${save&&!fromGame?`<p class="resume">Tu as déjà un séjour en cours : <b id="jcRes"></b>. Tu peux le reprendre tel quel, ou modifier ton vacancier avant de repartir.</p>`:''}
 <fieldset><legend><label for="jcName">Prénom</label></legend><input type="text" id="jcName" maxlength="20" autocomplete="off" placeholder="Ton prénom (utilisé par le personnel)"></fieldset>
 <fieldset><legend>Teint</legend><div class="row">${sws('skin',SKINS.map((c,i)=>[c,'Teint '+(i+1)]))}</div></fieldset>
 <fieldset><legend>Coiffure</legend><div class="row">${chips('hair',HAIRS.concat(save&&(save.items||[]).includes('tresses')?[['tresses','Tresses et perles']]:[]))}</div></fieldset>
 <fieldset><legend>Couleur des cheveux</legend><div class="row">${sws('hairC',HAIRC)}</div></fieldset>
 <fieldset><legend>Taille</legend><div class="row">${chips('h',TAILLES)}</div></fieldset>
 <fieldset><legend>Silhouette</legend><div class="row">${chips('b',SILH)}</div></fieldset>
 <fieldset><legend>Tenue</legend><div class="row">${chips('outfit',Object.entries(OUTFITS).filter(([k,o])=>!o.hid||(o.shop&&save&&(save.items||[]).includes(k))||(o.room&&((B.INSIDE&&B.INSIDE.key==='room')||(save&&save.av&&save.av.outfit===k)))).map(([k,o])=>[k,o.n]))}</div></fieldset>
 <fieldset><legend>Couleur de la tenue</legend><div class="row">${sws('col',CLOTH.map((c,i)=>[c,'Couleur '+(i+1)]))}</div></fieldset>
 <fieldset><legend>Chapeau</legend><div class="row">${chips('hat',HATS)}</div></fieldset>
 <fieldset><legend>Couleur des yeux</legend><div class="row">${sws('eyes',EYES)}</div></fieldset>
 <fieldset><legend>Barbe</legend><div class="row">${chips('beard',BEARDS)}</div></fieldset>
 <fieldset><legend>Taches de rousseur</legend><div class="row">${chips('freck',[['0','Non'],['1','Oui']])}</div></fieldset>
 <fieldset><legend>Bijou ou accessoire</legend><div class="row">${chips('acc',ACCS)}</div></fieldset>
 ${!fromGame&&!save&&!BUDGET_FIXE?`<fieldset><legend>Budget de vacances (argent de poche pour pourboires, souvenirs et suppléments)</legend><div class="row">${[100,200,300,500].map(v=>`<button class="chip" data-bud="${v}" aria-pressed="${v===DEF_BUDGET}">${v} $</button>`).join('')}</div></fieldset>`:''}
 <fieldset><legend>Lunettes de soleil</legend><div class="row"><button class="chip" data-f="glasses" data-v="1">Oui</button><button class="chip" data-f="glasses" data-v="0">Non</button></div></fieldset>
 <div class="act"><button class="b pri" id="jcGo">${fromGame?'Enregistrer':save?'Reprendre le séjour':'Commencer mon séjour'}</button><button class="b" id="jcRnd">🎲 Au hasard</button>${save&&!fromGame?'<button class="b warn" id="jcNew">Nouveau séjour</button>':''}${fromGame?'':'<button class="b" id="jcImp">📂 Importer une partie</button>'}<button class="b" id="jcX">${fromGame?'Fermer':'Retour'}</button></div>
 </div></div>`;
 document.body.appendChild(el);
 const lockOut=fromGame&&save&&save.q&&save.q.step>=2&&!(B.INSIDE&&B.INSIDE.key==='room');if(lockOut){el.querySelectorAll('[data-f=outfit],[data-f=col]').forEach(b=>{b.disabled=true;b.style.opacity=.45});const lg=[...el.querySelectorAll('legend')].find(l=>l.textContent==='Tenue');if(lg){const p=document.createElement('p');p.className='js';p.textContent='👔 Pour changer de tenue, va dans ta chambre : la penderie est là.';lg.parentNode.insertBefore(p,lg.nextSibling)}}
 if(save&&!fromGame)el.querySelector('#jcRes').textContent=(save.av.name||'Vacancier')+', jour '+dayOf(save);
 const nm=el.querySelector('#jcName');nm.value=cfg.name;
 /* Aperçu 3D */
 const cv=el.querySelector('canvas'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(30,1,.1,50);S.add(new THREE.HemisphereLight('#ffffff','#c9b99a',1.3));const dl=new THREE.DirectionalLight('#fff4e0',1.6);dl.position.set(3,6,4);dl.castShadow=true;dl.shadow.mapSize.set(512,512);S.add(dl);
 const gr=new THREE.Mesh(new THREE.CircleGeometry(1.1,40).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#efe0bd',roughness:1}));gr.receiveShadow=true;S.add(gr);
 let A=null,rotY=.5,drag=null,alive=true;
 const sync=()=>{el.querySelectorAll('[data-f]').forEach(b=>{const f=b.dataset.f,v=b.dataset.v;const cur=f==='glasses'?(cfg.glasses?'1':'0'):String(cfg[f]);b.setAttribute('aria-pressed',String(cur===v))});
  disposeAvatar(A);A=makeAvatar(cfg);A.g.rotation.y=rotY;S.add(A.g);el.querySelector('#jcTag').textContent=(cfg.name||'Ton vacancier')+' · '+OUTFITS[cfg.outfit].n};
 const size=()=>{const w=cv.clientWidth||300,h=cv.clientHeight||300;R.setSize(w,h,false);C.aspect=w/h;const H=cfg.h;C.position.set(0,H*.6,H*2.15/Math.min(1,C.aspect*1.4));C.lookAt(0,H*.5,0);C.updateProjectionMatrix()};
 const frame=()=>{if(!alive)return;if(!drag)rotY+=.004;if(A)A.g.rotation.y=rotY;if(A){const t=performance.now()/1000;A.arms[0].rotation.x=Math.sin(t*1.5)*.06;A.arms[1].rotation.x=-Math.sin(t*1.5)*.06}size();R.render(S,C);requestAnimationFrame(frame)};
 cv.addEventListener('pointerdown',e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(drag===null)return;rotY+=(e.clientX-drag)*.012;drag=e.clientX});['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev,()=>drag=null));
 el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const f=b.dataset.f,v=b.dataset.v;cfg[f]=f==='h'||f==='b'?+v:f==='glasses'?v==='1':v;sync()});
 nm.addEventListener('input',()=>{cfg.name=nm.value;el.querySelector('#jcTag').textContent=(nm.value.trim()||'Ton vacancier')+' · '+OUTFITS[cfg.outfit].n});
 el.querySelector('#jcRnd').onclick=()=>{const n=cfg.name;cfg=cleanCfg(randomCfg());cfg.name=n;sync()};
 const close=()=>{alive=false;disposeAvatar(A);R.dispose();try{R.forceContextLoss()}catch(e){}el.remove();cr=null;paused=false};
 let budPick=DEF_BUDGET;el.querySelectorAll('[data-bud]').forEach(b=>b.onclick=()=>{budPick=+b.dataset.bud;el.querySelectorAll('[data-bud]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
 if(el.querySelector('#jcImp'))el.querySelector('#jcImp').onclick=importSave;
 el.querySelector('#jcX').onclick=()=>{close();if(!fromGame)B.welcome(true)};
 if(el.querySelector('#jcNew'))el.querySelector('#jcNew').onclick=()=>{clearSave();close();openCreator(false)};
 el.querySelector('#jcGo').onclick=()=>{cfg.name=nm.value;cfg=cleanCfg(cfg);const s=readSave();const fresh=!s;const ns=Object.assign({v:1,created:Date.now(),pos:null},s||{},{av:cfg});if(fresh){ns.budget=budPick;ns.money=budPick;ns.dep=[]}writeSave(ns);close();
  if(fromGame){rebuild(true);toast('Tenue enregistrée : '+OUTFITS[cfg.outfit].n);return}
  B.goFs();if(B.mode!=='orbit')B.setMode('orbit');B.setMode('jeu');toast(fresh?'Bienvenue au Barceló Bávaro Palace, '+(cfg.name||'vacancier')+' !':'Bon retour, '+(cfg.name||'vacancier')+' !')};
 el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();el.querySelector('#jcX').click()}});
 sync();frame();cr=el;paused=true;setTimeout(()=>(save?el.querySelector('#jcGo'):nm).focus(),60)}

function toast(t){let el=$('#jeuToast');if(!el){el=document.createElement('div');el.id='jeuToast';el.setAttribute('role','status');document.body.appendChild(el)}el.textContent=t;el.style.opacity=1;el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>{el.style.opacity=0;setTimeout(()=>el.hidden=true,500)},3800)}
const pcDay=t=>Math.floor((t/1000-4*3600)/86400);
const dayOf=s=>1+Math.max(0,pcDay(Date.now())-pcDay(s.created||Date.now()));

/* ---------- Jeu : 3e personne ---------- */
let runOn=false,duoT=9,crowdT=9,envT=0,av=null,cfgNow=null,paused=false,lastIn,heading=0,cy=0,cp=.3,dist=4.4,distCur=4.4,phase=0,lastDrag=0,saveT=0,bannerT=0,poolT=0,inPool=false,errShown=false,avY=0,swimK=0,save=null;
const V=new THREE.Vector3(),T=new THREE.Vector3();
function rebuild(reload){if(reload||!save)save=readSave();if(save&&!save.q)save.q={step:0};cfgNow=cleanCfg(save&&save.av);const par=av&&av.g.parent;disposeAvatar(av);const sb=save&&save.sun&&save.sun.burn;av=makeAvatar(sb?Object.assign({},cfgNow,{skin:'#'+new THREE.Color(cfgNow.skin).lerp(new THREE.Color('#e2533e'),.45).getHexString()}):cfgNow);addProps();if(par)par.add(av.g)}
function start(){rebuild(true);const w=B.walk,p=save&&save.pos;
 if(p&&isFinite(p.x)&&isFinite(p.z)&&!B.blockedAt(p.x,-p.z)){w.pos.set(p.x,0,p.z);w.yaw=p.h||0}
 else{const lob=B.items.find(i=>/^Lobby Palace/.test(i.name||''));if(lob)B.teleport(lob);else w.pos.set(0,0,0)}
 document.body.classList.add('jeu-on');w.pitch=0;w.auto=null;heading=w.yaw;cy=w.yaw;cp=.3;dist=4.4;distCur=dist;lastIn=undefined;saveT=0;lying=null;barsCache=null;if(save&&save.q&&(save.q.done||[]).includes('arrivee'))award('arrivee',true);envSetup();CLK();SND.on=!save||save.son!==false;if(SND.on)sndSet(true);bar();setupOutside();cocoSetup();shop=null;shopSetup();anim=null;animSetup();vendSetup();nautSetup();towersSetup();sportSetup();teatroSetup();corSetup();reefSetup();spaDefs();xoneDefs();discoDefs();saonaDefs();pirSetup();if(save&&!save.busDone){save.busDone=1;putSave();if(!(save.q&&save.q.step>0))setTimeout(busArrival,600)}danceClear();danceSetup();objective();applyEnv()}
function stop(){friendClear();partyClear();if(fw){B.scene.remove(fw.pts);fw=null}if(bus){B.scene.remove(bus.g);bus=null}slide=null;pirate=null;lizClear();if(ride){seated=null;ride=null;B.walk.auto=null;B.setTrainHold(false)}sargClear();if(photoM)endPhoto();shellClear();if(duo){duo.list.forEach(n=>disposeAvatar(n.a));duo=null}if(rhy)rhy.finish();musicStop();if(gaze)endGaze();danceClear();if(B.setCrowdFrac)B.setCrowdFrac(1,1);shelterN.forEach(a=>disposeAvatar(a));shelterN=[];sportN=[];if(boat)endBoat();animClear();rainClear();vendors=[];coachN=null;if(lying)standUp();if(seated)leaveStool();cocoClear();towelClear();shop=null;const jc=$('#jeuCar');if(jc)jc.remove();doSave();closeDlg();envRestore();if(SND.ctx)SND.ctx.suspend().catch(()=>{});clearNpcs('out');clearNpcs('in');B.clearRoute();['#jeuObj','#jeuTalk'].forEach(q=>{const e=$(q);if(e)e.hidden=true});disposeAvatar(av);av=null;document.body.classList.remove('jeu-on');$('#enterBox').style.bottom='';const t=$('#jeuToast');if(t)t.hidden=true}
function doSave(){if(!av||!save)return;const s=save;const w=B.walk,IN=B.INSIDE;
 /* À l'intérieur, on garde la position devant la porte */
 const o=IN&&B.walkOut?B.walkOut:{x:w.pos.x,z:w.pos.z,yaw:w.yaw};s.pos={x:+o.x.toFixed(2),z:+o.z.toFixed(2),h:+(IN?o.yaw+Math.PI:heading).toFixed(3)};s.saved=Date.now();writeSave(s)}
function bar(){const mb=$('#modeBar');const IN=B.INSIDE;
 mb.innerHTML=`<div class="pad" aria-label="Déplacement"><span></span><button data-k="ArrowUp" aria-label="Avancer">▲</button><span></span><button data-k="ArrowLeft" aria-label="Aller à gauche">◀</button><button data-k="ArrowDown" aria-label="Reculer">▼</button><button data-k="ArrowRight" aria-label="Aller à droite">▶</button></div>
 <div class="grp"><button class="b" id="jgClk">🕑 <span id="jgT">${hhmm(nowMin())}</span></button><button class="b" id="jgSnd" aria-pressed="${SND.on}">${SND.on?'🔊 Sons':'🔇 Sons'}</button><button class="b" id="jgRun" aria-pressed="${runOn}">${runOn?'🏃 Je cours':'🚶 Courir'}</button><button class="b" id="jgCam">${dist>5?'Caméra proche':'Caméra éloignée'}</button><button class="b" id="jgBud" title="Mon budget">💵 ${usd(money())}</button><button class="b" id="jgPh">📷 Photo</button><button class="b" id="jgTel">📱${unread()?' ('+unread()+')':''}</button><button class="b" id="jgFr">🤝 Amis</button><button class="b" id="jgSty" aria-pressed="${TOON}" title="Style des personnages">🎨 ${TOON?'Cartoon':'Classique'}</button><button class="b" id="jgCar">📔 Carnet</button>${SUN().cream?`<button class="b" id="jgCr">🧴 Crème (${SUN().cream})</button>`:''}${SUN().aloe?`<button class="b" id="jgAl">🌿 Aloès (${SUN().aloe})</button>`:''}${SUN().repel?`<button class="b" id="jgRp">🦟 (${SUN().repel})</button>`:''}<button class="b" id="jgMe">👤 Mon vacancier</button><button class="b warn" id="jgX">${IN?'Sortir du bâtiment':'Quitter le jeu'}</button></div>
 <p>Flèches ou WASD / ZQSD : marcher · souris : tourner la vue · molette : zoom · Maj maintenue ou bouton « Courir » : courir · E : entrer</p>`;
 mb.querySelectorAll('[data-k],[data-k2]').forEach(b=>{const key=b.dataset.k||b.dataset.k2,on=v=>e=>{e.preventDefault();B.walk.keys[key]=v;b.classList.toggle('on',v)};b.addEventListener('pointerdown',on(true));['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,on(false)))});
 mb.querySelector('#jgCam').onclick=()=>{dist=dist>5?(B.INSIDE?2.4:3.6):(B.INSIDE?3.6:8);bar()};
 mb.querySelector('#jgClk').onclick=()=>{if(!dlg)clockPanel()};mb.querySelector('#jgSnd').onclick=()=>{sndSet(!SND.on);bar()};
 mb.querySelector('#jgCar').onclick=()=>carnet();mb.querySelector('#jgFr').onclick=friendsPanel;{const sb=mb.querySelector('#jgSty');sb.onclick=()=>{setToon(!TOON);sb.setAttribute('aria-pressed',TOON);sb.textContent='🎨 '+(TOON?'Cartoon':'Classique');toast(TOON?'🎨 Style cartoon : ombres franches et contours':'🎨 Style classique')}}{const rb=mb.querySelector('#jgRun');rb.onclick=()=>{runOn=!runOn;rb.setAttribute('aria-pressed',runOn);rb.textContent=runOn?'🏃 Je cours':'🚶 Courir';toast(runOn?'🏃 Mode course activé (re-clique pour marcher)':'🚶 Tu marches de nouveau')}}mb.querySelector('#jgTel').onclick=phonePanel;mb.querySelector('#jgBud').onclick=()=>carnet('budget');mb.querySelector('#jgPh').onclick=photoMode;const cr1=mb.querySelector('#jgCr');if(cr1)cr1.onclick=applyCream;const al1=mb.querySelector('#jgAl');if(al1)al1.onclick=applyAloe;const rp1=mb.querySelector('#jgRp');if(rp1)rp1.onclick=applyRepel;
 mb.querySelector('#jgMe').onclick=()=>{doSave();openCreator(true)};
 requestAnimationFrame(()=>{if(innerWidth>=760)$('#enterBox').style.bottom=(mb.offsetHeight+24)+'px'});
 mb.querySelector('#jgX').onclick=()=>{if(B.INSIDE)B.exitInterior();else{doSave();B.setMode('orbit')}}}
function drag(e){if(!e.buttons||(paused&&!photoM))return;cy-=e.movementX*.005;cp=THREE.MathUtils.clamp(cp+e.movementY*.004,-.15,1.2);lastDrag=performance.now()}
function wheel(dy){const mx=B.INSIDE?4.2:14;dist=THREE.MathUtils.clamp(dist*(1+dy*.0012),1.6,mx)}
function interact(){if(dlg){if(dlg.ch.length===1)choose(0);return}if($('#jeuCar'))return;if(nearAct){nearAct.btns[0][1]();return}const btn=$('#enterBox:not([hidden]) [data-in]');if(btn)btn.click()}
const ang=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
function blockedOut(x,z){const zd=-z;if(B.blockedAt(x,zd))return true;if(zd-B.shoreZ(x)<seaLimit()&&!inPool){if(performance.now()>whistleT){whistleT=performance.now()+6000;whistle();toast('🚩 Drapeau '+flagOf()+' : le maître-nageur te siffle ! Reviens plus près du bord.')}return true}for(const n of npcs.out)if(Math.hypot(n.x-x,n.z-z)<.6)return true;if(zd-B.shoreZ(x)<-95)return true;return x<-1800||x>1800||z<-1700||z>300}
function tick(dt){try{tick0(dt)}catch(e){if(!errShown){errShown=true;const b=$('#err');if(b){b.hidden=false;b.textContent='Erreur du jeu : '+(e.message||e)}}}}
function tick0(dt){if(!av)return;const w=B.walk,k=w.keys,IN=B.INSIDE,pos=w.pos;updClock(dt);if((envT++%3)===0)applyEnv();
 if(IN!==lastIn){onInside(IN);heading=w.yaw;cy=w.yaw;cp=IN?.3:.3;dist=IN?Math.min(dist,3.1):Math.max(dist,4.4);distCur=dist;lastIn=IN;swimK=0;avY=0;inPool=false}
 const sc=IN?IN.scene:B.scene;if(av.g.parent!==sc)sc.add(av.g);
 const t=performance.now()/1000;
 /* Profondeur d'eau (mer en pente douce, piscines) */
 let depth=0;if(!IN){const zd=-pos.z,dr=zd-B.shoreZ(pos.x);if(dr<0)depth=Math.min(1.6,-dr/22);if((poolT++%5)===0)inPool=B.items.some(i=>i.type==='pool'&&B.itemHit(i,pos.x,zd,0));if(inPool)depth=Math.max(depth,1.3)}
 if(boat){depth=0;inPool=false}
 if(IN&&IN.key==='recif')depth=1.6;
 const swim=depth>1.05;
 /* Déplacement relatif à la caméra */
 let spd=0;
 if(seated&&!paused&&!dlg&&(k.ArrowUp||k.ArrowDown||k.ArrowLeft||k.ArrowRight||k.w||k.a||k.s||k.d||k.z||k.q))(seated.kind==='chair'?leaveChair:seated.kind==='tub'?tubLeave:seated.kind==='train'?()=>{}:leaveStool)();
 if(gaze&&!paused&&!dlg&&(k.ArrowUp||k.ArrowDown||k.ArrowLeft||k.ArrowRight||k.w||k.a||k.s||k.d||k.z||k.q))endGaze();
 if(lying&&!paused&&!dlg&&(k.ArrowUp||k.ArrowDown||k.ArrowLeft||k.ArrowRight||k.w||k.a||k.s||k.d||k.z||k.q))standUp();
 if(!paused&&!dlg&&!lying&&!seated&&!gaze&&!slide){const ix=((k.ArrowRight||k.d)?1:0)-((k.ArrowLeft||k.a||k.q)?1:0),iz=((k.ArrowUp||k.w||k.z)?1:0)-((k.ArrowDown||k.s)?1:0);
  if(ix||iz){const fx=-Math.sin(cy),fz=-Math.cos(cy),rx=Math.cos(cy),rz=-Math.sin(cy);let dx=rx*ix+fx*iz,dz=rz*ix+fz*iz;const n=Math.hypot(dx,dz);dx/=n;dz/=n;
   const tgt=Math.atan2(-dx,-dz);heading+=ang(tgt,heading)*Math.min(1,dt*10);
   const base=IN?1.7:2.7;spd=boat?(boat.type==='cat'?4.2*((runOn||k.Shift)?1.8:1):boat.type==='pedalo'?1.5*((runOn||k.Shift)?1.4:1):2.2*((runOn||k.Shift)?1.6:1)):base*((runOn||k.Shift)?2.3:1)*(swim?.5:depth>.3?1-depth*.35:1);
   const st=spd*dt,nx=pos.x+dx*st,nz=pos.z+dz*st,bl=IN?(x,z)=>B.insideBlocked(x,z):boat?boatBlocked:blockedOut;
   if(!bl(nx,pos.z))pos.x=nx;if(!bl(pos.x,nz))pos.z=nz;if(IN){pos.x=THREE.MathUtils.clamp(pos.x,-70,70);pos.z=THREE.MathUtils.clamp(pos.z,-70,70)}
   if(performance.now()-lastDrag>1200){const d=ang(heading,cy);if(Math.abs(d)<2.3)cy+=d*Math.min(1,dt*1.7)}}}
 if(seated&&seated.kind==='train'&&performance.now()-lastDrag>1500)cy+=ang(heading+1.15,cy)*Math.min(1,dt*2);
 w.yaw=heading;
 /* Avatar et animation */
 swimK+=((swim?1:0)-swimK)*Math.min(1,dt*3);
 let fy=0;if(IN&&IN.hAt){fy=IN.hAt(pos.x,pos.z,IN.cy||0);IN.cy=fy}if(IN&&IN.anim)for(const o of IN.anim)o.rotation.y+=dt*(o.userData.spin||2);const tY=IN&&IN.key==='recif'?3.6:IN&&IN.hAt?fy:-Math.min(depth,1.05)-swimK*.22;avY+=(tY-avY)*Math.min(1,dt*(IN&&IN.hAt?10:4));
 av.g.position.set(pos.x,avY+(swimK>.5?waveBob(t):0),pos.z);av.g.rotation.y=heading+Math.PI;
 const mov=spd>.05;const ph0=phase;phase+=dt*(mov?spd*3.1:0);if(mov&&Math.floor(ph0/Math.PI)!==Math.floor(phase/Math.PI))stepSound({inside:!!IN,depth,sand:!IN&&(-pos.z)-B.shoreZ(pos.x)<B.sandZ(pos.x)-B.shoreZ(pos.x)});const amp=mov?Math.min(.95,.38+spd*.08):0,sn=Math.sin(phase);
 const L=av.legs,A=av.arms;
 if(swimK>.5){const s2=Math.sin(t*3.2);A[0].rotation.set(-1.35+s2*.25,0,-.5-s2*.45);A[1].rotation.set(-1.35+s2*.25,0,.5+s2*.45);L[0].rotation.x=Math.sin(t*3.2)*.35;L[1].rotation.x=-Math.sin(t*3.2)*.35;av.body.position.y=Math.sin(t*1.6)*.03}
 else{const ease=(o,v)=>o+(v-o)*Math.min(1,dt*12);L[0].rotation.x=ease(L[0].rotation.x,sn*amp);L[1].rotation.x=ease(L[1].rotation.x,-sn*amp);
  A[0].rotation.x=ease(A[0].rotation.x,-sn*amp*.8);A[1].rotation.x=ease(A[1].rotation.x,sn*amp*.8);A[0].rotation.z=ease(A[0].rotation.z,-.08-(mov?0:Math.sin(t*1.4)*.02));A[1].rotation.z=ease(A[1].rotation.z,.08+(mov?0:Math.sin(t*1.4)*.02));
  if(av.eyes){const bl=(t%3.7)<.12;av.eyes[0].scale.y=av.eyes[1].scale.y=bl?.12:(av.face.lid||1)}{const hS=nowMin()/60%24;av.base=!IN&&hS>=10.5&&hS<15.5&&!cfgNow.glasses&&cfgNow.hat==='aucun'?'plisse':'neutre'}for(const a of AVS){if(a.g.parent)joints(a,t)}if((envT%20)===0)outlineLOD();av.body.position.y=mov?Math.abs(sn)*.045*Math.min(1,spd/3):Math.sin(t*2)*.004;av.body.rotation.x=mov&&(runOn||k.Shift)?.12:0}
 if(slide&&updSlide(dt)){}
 if(av.carry)av.carry.visible=!boat&&!(IN&&IN.key==='recif');
 if(av.carry&&swimK<.5){A[1].rotation.x=.45;A[1].rotation.z=.18}
 if(lying){const[lx,lz,ly]=lying.l;const f=new THREE.Vector3(0,0,.95).applyAxisAngle(new THREE.Vector3(0,1,0),ly);av.g.position.set(lx+f.x,.45,-lz+f.z);av.g.rotation.y=ly;av.body.rotation.x=-Math.PI/2+.3;av.body.position.y=0;
  L[0].rotation.x=L[1].rotation.x=0;A[0].rotation.set(.2,0,-.25);A[1].rotation.set(.2,0,.25);if(performance.now()-lying.t0>30000)award('farniente')}
 if(seated&&seated.kind==='train'&&ride&&ride.car){const c=ride.car;av.g.position.set(c.position.x,c.position.y+2.15-.47*av.H,c.position.z);av.g.quaternion.copy(c.quaternion);const fw=new THREE.Vector3(0,0,1).applyQuaternion(c.quaternion);heading=Math.atan2(-fw.x,-fw.z);seated.x=c.position.x;seated.z=c.position.z;seated.yaw=Math.atan2(fw.x,fw.z)}
 if(seated){av.g.position.set(seated.x,(seated.seatY||.36)-.47*av.H+(seated.kind==='train'&&ride&&ride.car?ride.car.position.y:0),seated.z);av.g.rotation.y=seated.yaw;av.body.rotation.x=0;av.body.position.y=0;L[0].rotation.x=L[1].rotation.x=seated.kind==='chair'?-1.5:seated.kind==='tub'?-1.25:-.9;
  A[0].rotation.set(-1.5,0,.22);if(!av.drink)A[1].rotation.set(-1.5,0,-.22);if(seated.kind==='tub'){A[0].rotation.set(-.2,0,-1.25);A[1].rotation.set(-.2,0,1.25);av.body.position.y=Math.sin(t*1.4)*.01}if(seated.kind==='chair'&&dine&&dine.plates&&dine.plates.children.length){const e=Math.sin(t*2.2);A[1].rotation.set(e>.6?-2.1:-1.4,0,e>.6?-.4:-.22)}}
 if(IN&&IN.key==='recif'){av.g.position.y=3.6;av.body.rotation.x=1.35;av.body.position.y=Math.sin(t*1.5)*.05;const k2=Math.sin(t*3);L[0].rotation.x=k2*.35;L[1].rotation.x=-k2*.35;A[0].rotation.set(-2.9,0,-.2);A[1].rotation.set(-2.9,0,.2)}
 if(boat){const bt=boat.type,bob=Math.sin(t*1.7)*.04;boat.g.position.set(pos.x,bob,pos.z);boat.g.rotation.y=heading+(bt==='cat'?0:Math.PI);if(bt==='cat')boat.g.rotation.z=Math.sin(t*.9)*.05+(mov?.08:0);
  const sy=bt==='kayak'?.12:bt==='pedalo'?.42:.72;av.g.position.set(pos.x,sy-.47*av.H+bob,pos.z);av.body.rotation.x=0;
  if(mov)boat.ph+=dt*4;if(bt==='kayak'){L[0].rotation.x=L[1].rotation.x=-1.5;const pa=Math.sin(boat.ph)*.6;boat.pad.rotation.set(0,0,pa);A[0].rotation.set(-1.3,0,-.2+pa*.3);A[1].rotation.set(-1.3,0,.2+pa*.3)}
  else if(bt==='pedalo'){const pd=Math.sin(boat.ph*1.5)*.45;L[0].rotation.x=-1.25+pd;L[1].rotation.x=-1.25-pd;A[0].rotation.set(-.4,0,-.15);A[1].rotation.set(-.4,0,.15)}
  else{L[0].rotation.x=L[1].rotation.x=-1.5;A[0].rotation.set(-1,0,-.3);A[1].rotation.set(-1.7,0,.2)}}
 if(gaze){av.g.position.set(pos.x,.14,pos.z);av.g.rotation.y=heading+Math.PI;av.body.rotation.x=-Math.PI/2;av.body.position.y=0;L[0].rotation.x=L[1].rotation.x=0;A[0].rotation.set(0,0,-2.6);A[1].rotation.set(0,0,2.6)}
 if(pose!=null)applyPose(A,L);if(photoPose!=null)applyPhotoPose(A);
 if(av.drink&&!mov&&!lying){const now=performance.now();if(now>sipT){sipT=now+6000+Math.random()*4000}const k2=THREE.MathUtils.clamp(1-Math.abs(now-(sipT-5000))/700,0,1);if(k2>0){A[1].rotation.x=-1.9*k2;A[1].rotation.z=-.35*k2}}
 if(av.drink&&performance.now()>drinkUntil){av.drink.parent.remove(av.drink);av.drink=null;toast('Tu as fini ton verre de bienvenue.')}
 updNpcs(dt,t,IN);track(dt,spd,depth,IN,swim);sunT+=dt;if(sunT>.5){sunT=0;updSun(IN,depth)}updTowels(dt);if(!IN){updAnim(t);updVendors(dt)}updRain(dt,IN);updRide(dt);updFriends(dt);try{eventsUpd(dt,performance.now()/1000)}catch(e){console.warn(e)}updMosq(dt,IN);if(IN&&IN.key==='miramar')updChinchi(dt,t);if(IN&&dine&&dine.walkers)updMiramar(dt,t);if(!IN){updLiz(dt);updSarg(dt);updGaze(dt);updShells(dt);updBirds(dt,t);duoT+=dt;if(duoT>2){duoT=0;updDuo()}}if(IN&&IN.key==='teatro')updShow(dt,t);if(IN&&IN.key==='spa')updSpa(dt);if(IN&&IN.key==='disco')updDisco(t);updBus(dt);if(IN&&IN.key==='recif')updReef(dt,t);if(IN&&IN.key==='room'){updTub(dt,t);updShowerFx(dt)}crowdT+=dt;if(crowdT>2){crowdT=0;if(B.setCrowdFrac){const[bf,wf]=crowdLevels();B.setCrowdFrac(bf,wf)}}if(!IN)updShelter(dt);updSound(dt,{shoreD:IN?999:Math.max(0,(-pos.z)-B.shoreZ(pos.x)),inside:!!IN,night:nightK>.5,depth});if((bannerT%30)===0){const tt=$('#jgT');if(tt)tt.textContent=hhmm(nowMin());const q=Q();if(q.step===0&&q.wait&&!early()&&!q.readyMsg){q.readyMsg=1;putSave();objective();toast('📱 La réception : « Votre chambre est prête ! »')}}
 /* Caméra derrière l'avatar, rapprochée si un mur gêne */
 const cam=B.persp,hs=av.H/1.72,trS=seated&&seated.kind==='train',rfS=IN&&IN.key==='recif',thS=seated&&IN&&IN.key==='teatro',tubS=seated&&seated.kind==='tub',cpE=rfS?.55:trS?.0:tubS?.62:thS?.22:seated&&seated.kind==='chair'?.8:lying?.45:swimK>.5?Math.max(cp,.42):cp,dE=rfS?5:trS?6.5:tubS?2.3:lying?Math.min(dist,3.4):seated&&seated.kind==='chair'?Math.min(dist,2.6):dist;T.set(pos.x,rfS?3.0:trS?2.55:tubS?.75:thS?1.35:seated&&seated.kind==='chair'?.85:lying?.7:Math.max(avY+1.45*hs,IN?1.2:swimK>.5?1.1:.55),pos.z);
 const bx=Math.sin(cy),bz=Math.cos(cy),ch=Math.cos(cpE);let eff=dE;
 if(!rfS&&!(seated&&(seated.kind==='chair'||seated.kind==='tub'||seated.kind==='train')))for(let s=.5;s<=dE;s+=.25){const x=pos.x+bx*s*ch,z=pos.z+bz*s*ch;if(IN?B.insideBlocked(x,z):B.blockedAt(x,-z)){eff=Math.max(.7,s-.4);break}}
 distCur=eff<distCur?eff:distCur+(eff-distCur)*Math.min(1,dt*2);
 V.set(T.x+bx*distCur*ch,T.y+distCur*Math.sin(cpE),T.z+bz*distCur*ch);if(IN&&!rfS)V.y=Math.min(V.y,(IN.cy||0)+(IN.hAt?3.4:2.7));if(rfS)V.y=Math.min(V.y,7.5);if((nearNpc&&nearNpc.bar||seated&&seated.kind==='stool')&&!lying)V.y=Math.min(V.y,T.y+.45);V.y=Math.max(V.y,.3);
 if(slide){const u=Math.max(0,Math.min(1,slide.u)),ap=slide.c.getPointAt(u),bk=slide.c.getPointAt(Math.max(0,u-.06));T.set(ap.x,ap.y+.6,ap.z);V.set(bk.x,bk.y+1.8,bk.z)}
 if(gaze){V.set(pos.x,.7,pos.z-1.6);T.set(pos.x+8,30,pos.z+60)}
 cam.position.copy(V);cam.lookAt(T);av.head.visible=distCur>.9;
 /* Bandeau et sauvegarde */
 if((bannerT++%6)===0){const name=cfgNow.name||'Vacancier';
  if(IN){let zn=null,bd=1e9;for(const q of IN.zones||[]){const d=Math.hypot(q.x-pos.x,q.z-pos.z);if(d<q.r&&d<bd){bd=d;zn=q}}B.banner('Séjour de '+name+' · Jour '+jourNo()+' · '+hhmm(nowMin()),zn?zn.n:IN.def.n,(IN.def.note||'')+'  ·  Échap ou « Sortir du bâtiment » pour ressortir')}
  else if(ride&&(ride.phase==='ride'||ride.phase==='arrived')){B.banner('Séjour de '+name+' · Jour '+jourNo()+' · '+hhmm(nowMin()),'À bord du Bávaro Express','Destination : '+B.EXP_STOPS[ride.dest][0])}
  else{const x=pos.x,zd=-pos.z,dr=zd-B.shoreZ(x),NB=B.nearby(4,260),f0=NB[0];
   const where=swim?(inPool?'Tu nages dans la piscine':'Tu nages dans la mer'):depth>.15?'Les pieds dans l\'eau':f0&&f0.d<70?'Tu es près de : '+f0.it.name:dr<B.sandZ(x)-B.shoreZ(x)?'Sur la plage':'En balade';
   B.banner('Séjour de '+name+' · Jour '+jourNo()+' · '+hhmm(nowMin())+((runOn||k.Shift)?' · tu cours':''),where,B.fmtNear(f0&&f0.d<70?NB.slice(1):NB.slice(0,3)))}}
 saveT+=dt;if(saveT>30){saveT=0;doSave()}}

/* ---------- Quête d'arrivée : bagagiste, réception, chambre ---------- */
let dlg=null,nearNpc=null,drinkUntil=0;const npcs={out:[],in:[]};
const st2=document.createElement('style');st2.textContent=`
#jeuDlg{position:fixed;left:50%;transform:translateX(-50%);z-index:11;width:min(640px,calc(100vw - 16px));padding:14px 16px}
#jeuDlg .who{margin:0;font:650 13px Figtree,sans-serif;color:var(--sea);text-transform:uppercase;letter-spacing:.04em}
#jeuDlg .txt{margin:4px 0 10px;font-size:17px;line-height:1.4}
#jeuDlg .ch{display:flex;flex-direction:column;gap:6px}
#jeuDlg .ch .b{text-align:left;min-height:42px;font-size:15px}
#jeuTalk{position:fixed;left:50%;transform:translateX(-50%);z-index:10}
#jeuObj{position:fixed;left:12px;z-index:7;max-width:min(300px,calc(100vw - 24px));padding:10px 14px;font-size:14px}
#jeuObj b{display:block;font:650 12px Figtree,sans-serif;color:var(--coral);text-transform:uppercase;letter-spacing:.05em;margin-bottom:2px}
#jeuObj .b{margin-top:8px;min-height:36px;font-size:14px}
@media (max-width:759px){#jeuObj{font-size:13px;padding:8px 10px;max-width:220px}#jeuDlg .txt{font-size:15px}}`;document.head.appendChild(st2);
const Q=()=>{if(!save)save={v:1,q:{step:0}};if(!save.q)save.q={step:0};return save.q};
const putSave=()=>{if(save)writeSave(save)};
const who=()=>cfgNow&&cfgNow.name||'vacancier';
function ui(id,cls){let e=$('#'+id);if(!e){e=document.createElement('div');e.id=id;if(cls)e.className=cls;document.body.appendChild(e)}return e}
function bottomOf(){const mb=$('#modeBar');return(mb&&!mb.hidden?mb.offsetHeight:0)+24}
/* Boîte de dialogue à choix */
function talk(name,text,ch){lexScan(text);dlg={ch:ch&&ch.length?ch:[{t:'Continuer'}]};const el=ui('jeuDlg','panel');el.setAttribute('role','dialog');el.setAttribute('aria-live','polite');
 el.innerHTML='<p class="who"></p><p class="txt"></p><div class="ch"></div>';el.querySelector('.who').textContent=name;el.querySelector('.txt').textContent=text;
 const box=el.querySelector('.ch');dlg.ch.forEach((c,i)=>{const b=document.createElement('button');b.className='b'+(i===0?' pri':'');b.textContent=(dlg.ch.length>1?(i+1)+'. ':'')+c.t+(dlg.ch.length===1?'  (E)':'');b.onclick=()=>choose(i);box.appendChild(b)});
 el.style.bottom=bottomOf()+'px';el.hidden=false;const tk=$('#jeuTalk');if(tk)tk.hidden=true}
function closeDlg(){dlg=null;const el=$('#jeuDlg');if(el)el.hidden=true}
function choose(i){if(!dlg||!dlg.ch[i])return;const c=dlg.ch[i];closeDlg();if(c.f)c.f()}
addEventListener('keydown',e=>{if(!dlg||cr)return;if(/^[1-6]$/.test(e.key)){choose(+e.key-1);e.preventDefault()}else if(e.key==='Enter'&&dlg.ch.length===1){choose(0);e.preventDefault()}});
/* Objets portés : bracelet, verre, valise */
function addProps(){if(!av)return;setTimeout(()=>styleAvatar(av),0);const q=Q(),L=av.arms[0],Rr=av.arms[1];av.carry=null;av.drink=null;
 if(q.bracelet){const br=new THREE.Mesh(new THREE.TorusGeometry(av.rA*1.15,av.rA*.28,6,14),mat('#1f8fd6',.5));br.rotation.x=Math.PI/2;br.position.y=-av.armL*.8;L.add(br)}
 if(owned().includes('larimar')){const lm=new THREE.Mesh(new THREE.TorusGeometry(av.rA*1.15,av.rA*.32,6,14),mat('#7fd3e6',.3));lm.rotation.x=Math.PI/2;lm.position.y=-av.armL*.8;Rr.add(lm)}
 if(drinkUntil>performance.now()){const gl=new THREE.Group();const cup=new THREE.Mesh(new THREE.CylinderGeometry(.04,.03,.12,10),new THREE.MeshStandardMaterial({color:'#e8f4f6',transparent:true,opacity:.45,roughness:.1}));const liq=new THREE.Mesh(new THREE.CylinderGeometry(.034,.027,.08,10),mat(q.drinkC||'#ffa53a',.4));liq.position.y=-.015;gl.add(cup,liq);gl.position.set(0,-av.armL-.02,.05);Rr.add(gl);av.drink=gl}
 if(q.step<2&&q.bags!=='porteur'&&q.bags!=='consigne'){const sc=new THREE.Group(),c=mat(cfgNow.col==='#222222'?'#3a4a5c':'#2b2f36',.6);const bx=new THREE.Mesh(new THREE.BoxGeometry(.38,.55,.22),c);bx.castShadow=true;bx.position.y=.3;sc.add(bx);
  const h=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.42,6),mat('#888',.3));h.position.y=.78;sc.add(h);[-1,1].forEach(sd=>{const wl=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.03,10),mat('#111'));wl.rotation.z=Math.PI/2;wl.position.set(sd*.14,.03,-.08);sc.add(wl)});
  sc.position.set(.32,0,-.42);sc.rotation.x=.55;av.g.add(sc);av.carry=sc}}
/* Personnel */
function npc(where,id,name,c,x,z,ry,talkFn){const a=makeAvatar(cleanCfg(Object.assign({outfit:'staff',hat:'aucun',glasses:false,eyes:'',beard:'aucune',freck:'0',acc:'aucun'},c)));a.g.position.set(x,0,z);a.g.rotation.y=ry;const n={id,name,a,x,z,ry,talk:talkFn,where};npcs[where].push(n);return n}
function clearNpcs(where){for(const n of npcs[where]){disposeAvatar(n.a);if(n.extra){n.extra.forEach(o=>{if(o.parent)o.parent.remove(o);o.traverse(m=>{if(m.isMesh)m.geometry.dispose()})})}}npcs[where]=[]}
function cart(n){const g=new THREE.Group(),gold=mat('#d4a93a',.35);const base=new THREE.Mesh(new THREE.BoxGeometry(.8,.06,1.3),mat('#7a1f24',.8));base.position.y=.22;g.add(base);
 [[-.38,-.6],[.38,-.6],[-.38,.6],[.38,.6]].forEach(([x,z])=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.04,12),mat('#111'));w.rotation.z=Math.PI/2;w.position.set(x,.08,z);g.add(w)});
 [-.6,.6].forEach(z=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.6,8),gold);p.position.set(0,1.02,z);g.add(p)});const top=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.2,8),gold);top.rotation.x=Math.PI/2;top.position.y=1.82;g.add(top);
 const bags=new THREE.Group();[['#2b2f36',.0,.25],['#a33b2b',.0,-.3],['#1f3b73',.05,.0]].forEach(([c,x,z],i)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.32,.4),mat(c,.6));b.position.set(x,.42+(i===2?.34:0),z);b.castShadow=true;bags.add(b)});g.add(bags);g.userData.bags=bags;
 g.position.set(n.x+Math.cos(n.ry)*1.1,0,n.z-Math.sin(n.ry)*1.1);g.rotation.y=n.ry;return g}
function setupOutside(){clearNpcs('out');const lob=B.items.find(i=>/^Lobby Palace/.test(i.name||''));if(!lob)return;const w=B.walk,keep=w.pos.clone(),ky=w.yaw;B.teleport(lob);
 const sx=w.pos.x,sz=w.pos.z,fy=w.yaw;w.pos.copy(keep);w.yaw=ky;const fx=-Math.sin(fy),fz=-Math.cos(fy),rx=Math.cos(fy),rz=-Math.sin(fy);
 let bx=sx+fx*5+rx*3,bz=sz+fz*5+rz*3;if(B.blockedAt(bx,-bz)){bx=sx+fx*3-rx*3;bz=sz+fz*3-rz*3}
 const bell=npc('out','bell','Rafael, bagagiste',{skin:'#9b6244',hair:'court',hairC:'#1b1612',col:'#1f3b73',h:1.72,b:1},bx,bz,Math.atan2(sx-bx,sz-bz),talkBell);
 const ct=cart(bell);bell.extra=[ct];ct.userData.bags.visible=Q().bags==='porteur'&&Q().step<1;B.scene.add(ct);B.scene.add(bell.a.g)}
function onInside(IN){if(disco){musicStop();disco=null}if(lastIn&&lastIn.key==='saona'&&!IN)saonaBack();coffee=null;showerFx=null;lobbyX=null;if(tub)tubJets(false);tub=null;if(seated&&seated.kind==='tub')seated=null;fridgeM=null;clearNpcs('in');nearNpc=null;if(seated&&seated.kind==='chair'){seated=null}dine=null;if(!IN)return;const q=Q();dineInside(IN);chinchis(IN);teatroInside(IN);spaInside(IN);xoneInside(IN);discoInside(IN);casinoExtra(IN);lobbyBars(IN);reefInside(IN);corridorInside(IN);lobbyExtras(IN);
 if(IN.key==='lobby'){const D2=30,AN=IN.anchors||{};[['rec','María, réception',{skin:'#c68863',hair:'chignon',hairC:'#1b1612',col:'#ffffff',h:1.6,b:.88},-3],['rec2','José, réception',{skin:'#6e432c',hair:'rase',hairC:'#1b1612',col:'#ffffff',h:1.85,b:1},3.2]].forEach(([id,nm,c,x],i)=>{const P=AN.rec?AN.rec[i]:[x,-D2/2+4.95];const n=npc('in',id,nm,c,P[0],P[1],0,talkDesk);n.r=3;IN.scene.add(n.a.g)});
  if(AN.svc){const n=npc('in','svc','Luisa · Service à la clientèle',{skin:'#e0ac85',hair:'queue',hairC:'#4a2f1f',col:'#1f3b73',h:1.66,b:.9},AN.svc[0],AN.svc[1],AN.svc[2],svcTalk);n.r=3;IN.scene.add(n.a.g)}}
 if(IN.key==='room'&&q.step>=1){const g=new THREE.Group();
  roomService();towelAnimal(g,svcDay());
  g.position.set(1.05,.72,1.0);IN.scene.add(g);roomExtras(IN);
  const sc=new THREE.Mesh(new THREE.BoxGeometry(.45,.65,.26),mat('#2b2f36',.6));sc.position.set(1.95,.33,-1.7);sc.castShadow=true;IN.scene.add(sc);
  if(q.step===1){q.step=2;q.done=(q.done||[]).concat(['arrivee']);putSave();B.clearRoute();setTimeout(()=>{rebuild();objective();
   talk('Chambre '+q.room,(q.bags==='porteur'?'Rafael a déjà monté tes valises. ':q.bags==='consigne'?'Ta valise gardée à la réception t\'attend déjà. ':'Tu poses enfin ta valise ! ')+'Sur le lit, le personnel a plié une serviette en forme de cygne, avec des pétales de fleurs. La baie vitrée donne sur un balcon. Bienvenue chez toi pour le séjour, '+who()+' !',[{t:'Super, je m\'installe !',f:()=>award('arrivee')}])},700)}}}
function canEnter(key,it){if(DINE[key])return mealGate(key);if(key==='disco'||key==='casino'||key==='xone')return adultGate(key);if(key==='spa'&&!openIn('u-spa',null)){talk('U-Spa','Le spa est ouvert de 8 h à 20 h.',[{t:'D\'accord'}]);return false}if(key==='couloir'){const q=Q();if(!q.key){toast('🔴 La porte du bâtiment reste fermée : il te faut une carte-clé. Passe d\'abord à la réception du Lobby Palace.');return false}corBloc=+(((it&&it.name)||'').match(/block (\d)/)||[0,1])[1];corFloor=1;if(corBloc!==q.bloc)toast('Attention : ta chambre est au bloc '+q.bloc+', ici c\'est le bloc '+corBloc+'.');return true}if(key==='teatro'&&!Q().bracelet){talk('Gran Teatro','Le spectacle est inclus, mais il faut ton bracelet tout-inclus : passe d\'abord à la réception !',[{t:'D\'accord'}]);return false}if(key!=='room')return true;const q=Q();
 if(q.step<1){toast('🔴 La porte reste fermée : il te faut une carte-clé. Passe d\'abord à la réception du Lobby Palace.');return false}
 if(!it||it.name!=='Palace — block '+q.bloc){toast('🔴 Voyant rouge : ta carte n\'ouvre pas ici. Ta chambre '+q.room+' est au Palace, bloc '+q.bloc+'.');return false}
 toast('🟢 Voyant vert : chambre '+q.room+', bienvenue !');return true}
function blocItem(q){return B.items.find(i=>i.name==='Palace — block '+q.bloc)}
function showRoute(){const q=Q(),it=blocItem(q);if(!it)return false;const o=B.INSIDE&&B.walkOut?B.walkOut:{x:B.walk.pos.x,z:B.walk.pos.z};const len=B.gameRoute(o.x,-o.z,it.x,it.z,'Chambre '+q.room);q.route=len>0;objective();if(len>0)toast('Suis la ligne orange : environ '+Math.round(len)+' m jusqu\'au bloc '+q.bloc+'.');return len>0}
function objective(){const el=ui('jeuObj','panel');const q=Q();let h='';
 if(q.step===0&&q.wait)h=early()?'<b>En attendant ta chambre</b>Elle sera prête à 15 h. Profite du complexe : plage, piscines, buffet…':'<b>Objectif</b>Ta chambre est prête ! Retourne à la réception du Lobby Palace chercher ta carte-clé.';
 else if(q.step===0)h='<b>Objectif</b>Présente-toi à la réception, dans le Lobby Palace (touche E devant l\'entrée).'+(q.bags!=='porteur'?'<br><small>Tu traînes ta valise. Le bagagiste peut s\'en occuper.</small>':'');
 else if(q.step===1)h=`<b>Objectif</b>Rejoins ta chambre ${q.room} : Palace, bloc ${q.bloc}, niveau ${q.niv}.<br><button class="b" id="joR">${q.route?'Masquer le chemin':'🧭 Montrer le chemin'}</button>`;
 else if(q.demag===jourNo())h='<b>Objectif</b>Ta carte-clé est démagnétisée : fais-la reprogrammer à la réception du Lobby Palace.';
 else h='<b>Séjour</b>Tu es bien installé ! Commande un verre à un bar, allonge-toi sur une chaise longue, explore… et remplis ton 📔 Carnet de vacances.';
 el.innerHTML=h+'<div id="joSun" style="margin-top:6px;font-size:13px"></div>';el.hidden=false;const r=el.querySelector('#joR');if(r)r.onclick=()=>{if(q.route){B.clearRoute();q.route=false;objective()}else showRoute()}}
function talkBell(){const q=Q(),n=who();
 if(q.step===0&&!q.bags)talk('Rafael, bagagiste','¡Bienvenido, '+n+' ! Je suis Rafael. Je peux monter vos valises à votre chambre pendant que vous faites le check-in à la réception.',[
  {t:'Oui, merci ! (pourboire de 2 $)',f:()=>bags(2)},{t:'Oui, merci ! (pourboire de 5 $)',f:()=>bags(5)},{t:'Oui, merci !',f:()=>bags(0)},
  {t:'Non merci, je les garde.',f:()=>{q.bags='moi';putSave();talk('Rafael, bagagiste','¡Claro! Comme vous voulez. La réception est juste à l\'intérieur du lobby. ¡Buen viaje!')}}]);
 else talk('Rafael, bagagiste','¡Hola de nuevo! La réception est à l\'intérieur du lobby, et le petit train Bávaro Express s\'arrête juste devant. Bon séjour !',[{t:'¡Gracias, Rafael!'}])
 function bags(tip){q.bags='porteur';q.tip=tip;if(tip)spend(tip,'Pourboire bagagiste','pourboire');putSave();rebuild();const ct=npcs.out[0]&&npcs.out[0].extra&&npcs.out[0].extra[0];if(ct)ct.userData.bags.visible=true;
  talk('Rafael, bagagiste',tip?(tip>=5?'¡Wow, muchas gracias! ':'¡Muchas gracias! ')+'Vos valises vous attendront dans la chambre. Allez faire votre check-in tranquille !':'Avec plaisir ! Vos valises vous attendront dans la chambre. La réception est juste à l\'intérieur.')}}
function talkDesk(){const q=Q(),n=who(),R0=this&&this.name||'Réception';
 if(q.step>=1){talk(R0,'¡Hola, '+n+'! Que puis-je faire pour vous ? (Chambre '+q.room+', bloc '+q.bloc+'.)',(q.demag===jourNo()?[{t:'💳 Ma carte-clé ne fonctionne plus',f:()=>{q.demag=0;putSave();objective();talk(R0,'Ah, elle s\'est démagnétisée ! Gardez-la loin de votre téléphone. Un petit coup dans la machine… et voilà, elle fonctionne de nouveau !',[{t:'¡Gracias!'}])}}]:[]).concat([{t:'🍽️ Réserver un restaurant à la carte',f:()=>resaMenu(R0,n)},{t:'📋 Mes réservations',f:()=>myResa(R0)},{t:'🧭 Le chemin vers ma chambre',f:()=>{showRoute();talk(R0,'C\'est tracé sur votre plan : suivez la ligne orange pointillée jusqu\'au bloc '+q.bloc+'.')}},{t:'Rien, merci !'}]));return}
 if(q.wait){if(early()){talk(R0,'Votre chambre n\'est pas encore prête, '+n+' : il est '+hhmm(nowMin())+' et les chambres sont prêtes à 15 h. Profitez du complexe en attendant, votre bracelet est déjà actif !',[{t:'D\'accord, je reviens à 15 h.'},{t:'Y a-t-il moyen de l\'avoir plus tôt ?',f:()=>talk(R0,'Je regarde… Désolée, pas encore. Allez prendre un verre ou voir la plage, on vous attend à 15 h !')}])}else talk(R0,'¡Buenas noticias! Votre chambre est prête, '+n+'.',[{t:'Super !',f:s4}]);return}
 talk(R0,'¡Buenas tardes y bienvenido! Bienvenue au Barceló Bávaro Palace. Vous arrivez pour votre séjour ?',[{t:'Oui, j\'ai une réservation au nom de '+n+'.',f:s2},{t:'Je regarde seulement, merci.',f:()=>talk(R0,'¡Claro! Revenez quand vous voulez.')}]);
 function s2(){q.bracelet=1;putSave();rebuild();talk(R0,'Parfait, '+n+', je vous ai trouvé ! Je vous attache votre bracelet tout-inclus : il vous donne accès aux restaurants, aux bars et aux activités du complexe.',[{t:'Merci !',f:s3}])}
 function s3(){talk(R0,'Un verre de bienvenue pendant que je prépare votre carte-clé ?',[{t:'Un jus de mangue',f:()=>dr('#ffa53a')},SANS?{t:'Une limonade',f:()=>dr('#f4f0a8')}:{t:'Un mimosa',f:()=>dr('#ffd34d')},{t:'Non merci',f:s35}])}
 function s35(){if(!early()){s4();return}q.wait=1;if(q.bags!=='porteur')q.bags='consigne';putSave();rebuild();objective();talk(R0,'Petit détail : il est '+hhmm(nowMin())+' et les chambres sont prêtes à 15 h. '+(q.bags==='consigne'?'Je garde votre valise ici, elle sera montée dans votre chambre. ':'Rafael garde vos valises en attendant. ')+'Votre bracelet est actif : allez manger un morceau ou voir la plage, et revenez me voir à 15 h !',[{t:'Parfait, à tantôt !'}])}
 function dr(c){q.drinkC=c;drinkUntil=performance.now()+120000;putSave();rebuild();talk(R0,'¡Salud! Voici votre verre.',[{t:'Merci !',f:s35}])}
 function s4(){if(!q.room){const b=1+((Math.random()*6)|0),v=1+((Math.random()*4)|0),k=1+((Math.random()*30)|0);q.bloc=b;q.niv=v;q.room=''+b+v+String(k).padStart(2,'0')}
  if(!q.bags)q.bags='moi';q.step=1;q.key=1;q.wait=0;ROOMS().svc=0;putSave();rebuild();objective();
  talk(R0,'Votre chambre est la '+q.room+' : Palace, bloc '+q.bloc+', niveau '+q.niv+'. Voici votre carte-clé. '+(q.bags==='porteur'?'Rafael y montera vos valises.':q.bags==='consigne'?'Votre valise vous y attendra.':'Vous pouvez y aller avec votre valise.'),[
   {t:'Comment je m\'y rends ?',f:()=>{showRoute();talk(R0,'Je vous l\'ai tracé sur votre plan : suivez la ligne orange pointillée jusqu\'au bloc '+q.bloc+'. ¡Feliz estadía, '+n+'!')}},
   {t:'Merci, je vais trouver !',f:()=>talk(R0,'¡Feliz estadía, '+n+'! Le bouton « Montrer le chemin » est là si vous changez d\'idée.')}])}}
let barT=9;function updNpcs(dt,t,IN){barT+=dt;if(!IN&&barT>.6){barT=0;updBars()}const list=IN?npcs.in:npcs.out,pos=B.walk.pos;let best=null,bd=1e9;
 for(const n of list){const dx=pos.x-n.x,dz=pos.z-n.z,d=Math.hypot(dx,dz);const A=n.a.arms;if(n.a.eyes&&d<30){const bl=(((t+n.x*.37+n.z*.11)%4.3)+4.3)%4.3<.13;n.a.eyes[0].scale.y=n.a.eyes[1].scale.y=bl?.12:(n.a.face&&n.a.face.lid||1)}
  const rel=Math.max(-1,Math.min(1,ang(Math.atan2(dx,dz),n.ry)));n.a.head.rotation.y+=((d<8?rel:0)-n.a.head.rotation.y)*Math.min(1,dt*4);
  if(n.sit){const L2=n.a.legs;L2[0].rotation.x=L2[1].rotation.x=n.chair?-1.5:-.9;A[0].rotation.set(-1.5+Math.sin(t*.7+n.x)*.06,0,.22);A[1].rotation.set(-1.5+(Math.sin(t*.9+n.z)>.85?-.6:0),0,-.25);n.a.head.rotation.y+=Math.sin(t*.5+n.x)*.002;if(d<bd&&d<2.2){bd=d;best=n}continue}
  A[0].rotation.x=Math.sin(t*1.3+n.x)*.05;n.a.body.position.y=Math.sin(t*2+n.z)*.004;
  if(n.id==='bell'&&!Q().bags&&d<14&&d>3){A[1].rotation.z=2.5+Math.sin(t*7)*.3;A[1].rotation.x=0}else{A[1].rotation.z+=(.08-A[1].rotation.z)*Math.min(1,dt*6);A[1].rotation.x=-A[0].rotation.x}
  if(d<(n.r||3.2)&&d<bd){bd=d;best=n}}
 nearNpc=best;promptUpd(best);if(best&&best.id==='bell'&&Q().step>=2)staffGreet('bell','👋 Rafael, le bagagiste : « ¡Hola, '+who()+'! ¿Todo bien? »');if(best&&best.id==='anim'&&Q().step>=1)staffGreet('anim','📣 Johan, au micro : « ¡Un aplauso para '+who()+'! »');const ob=$('#jeuObj');if(ob&&!ob.hidden&&(bannerT%10)===0){const bn=$('#banner');ob.style.top=((bn&&!bn.hidden?bn.getBoundingClientRect().bottom:80)+10)+'px'}}


/* ---------- Bars, chaises longues, carnet de vacances ---------- */
const BADGES=[
 ['arrivee','Bien arrivé','Faire ton check-in et entrer dans ta chambre','Découverte','🧳'],
 ['explo','Explorateur','Découvrir 15 lieux du complexe','Découverte','🧭'],
 ['leve','Lève-tôt','Être dehors au lever du soleil','Découverte','🌅'],
 ['coucher','Coucher de soleil','Être sur la plage au coucher du soleil','Découverte','🌇'],
 ['nuit','Oiseau de nuit','Te promener après 23 h','Découverte','🌙'],
 ['etoiles','Sous les étoiles','Regarder les étoiles allongé sur la plage','Découverte','✨'],
 ['spectacle','Soirée au Gran Teatro','Assister à un spectacle complet','Découverte','🎭'],
 ['farniente','Farniente','Rester 30 secondes sur une chaise longue','Détente','🏖️'],
 ['pieds','Les pieds dans l\'eau','Marcher dans la mer','Détente','🌊'],
 ['abri','À l\'abri !','Te mettre sous une palapa pendant l\'averse','Détente','☂️'],
 ['pluie','Danser sous la pluie','Rester sous l\'averse tropicale','Découverte','🌧️'],
 ['nogracias','No, gracias','Dire non merci à 3 vendeurs de plage','Découverte','🙅'],
 ['perroquet','Coco le perroquet','Te faire photographier avec un perroquet','Souvenirs','🦜'],
 ['swimup','Bar dans l\'eau','Commander au Coco Bar en nageant','Détente','🍍'],
 ['remous','Bain à remous','Te prélasser 20 secondes dans le jacuzzi de la terrasse','Détente','🛁'],
 ['cafe','Petit café','Boire un café dominicain','Gastronomie','☕'],
 ['programme','Bien informé','Lire le programme d\'animation du lobby','Découverte','📋'],
 ['douche','Tout propre','Prendre une douche dans ta chambre','Détente','🚿'],
 ['sieste','Sieste au soleil','Faire une sieste sur une chaise longue','Détente','💤'],
 ['serviette','La serviette de 7 h','Réserver une chaise longue avant 8 h 30','Détente','🧺'],
 ['creme','Prudent','Mettre de la crème solaire','Détente','🧴'],
 ['homard','Rouge homard','Attraper un coup de soleil','Découverte','🦞'],
 ['cocktail1','Premier verre','Commander une boisson à un bar','Gastronomie','🍹'],
 ['mixo','Mixologue','Goûter 5 boissons différentes','Gastronomie','🍸'],
 ['gourmet','Gourmet','Visiter 3 restaurants','Gastronomie','🍽️'],
 ['hoyo19','Le 19e trou','Manger au Hoyo 19, le bar du golf','Gastronomie','🍔'],
 ['buffet','Plateau bien rempli','Manger au buffet Miramar','Gastronomie','🥞'],
 ['alacarte','Soirée à la carte','Dîner dans un restaurant à la carte réservé','Gastronomie','🍷'],
 ['refoule','Tenue correcte exigée','Te faire refuser à l\'entrée pour ta tenue','Découverte','👔'],
 ['nage','Nageur','Nager dans la mer','Sport','🤽'],
 ['danse','¡A bailar!','Réussir le cours de merengue ou de bachata','Sport','💃'],
 ['golf','Golfeur','Jouer 3 trous sur The Lakes','Sport','⛳'],
 ['birdie','Birdie !','Réussir un trou sous la normale','Sport','🐦'],
 ['trouun','Trou d\'un coup','Rentrer la balle en un seul coup','Sport','🎯'],
 ['minigolf','Mini-golfeur','Finir un parcours de mini-golf','Sport','⛳'],
 ['mini18','Les 18 trous','Finir les 18 trous du mini-golf','Sport','🏁'],
 ['tennis','Jeu, set et match','Battre Marco au tennis','Sport','🎾'],
 ['penalty','Buteur','Marquer 3 pénalités sur 5','Sport','⚽'],
 ['circuit','¡Jonrón!','Frapper un circuit','Sport','⚾'],
 ['frappeur','Bon frappeur','Frapper 5 coups sûrs sur 10','Sport','🧢'],
 ['aquagym','Aquagym','Réussir une séance d\'aquagym avec Johan','Sport','💪'],
 ['kayak','Pagayeur','Faire du kayak en mer','Sport','🛶'],
 ['pedalo','Pédalo','Faire un tour de pédalo','Sport','🚲'],
 ['catamaran','Capitaine','Naviguer en catamaran Hobie Wave','Sport','⛵'],
 ['masque','Masque et tuba','Explorer le récif','Sport','🤿'],
 ['tuba','Poisson dans l\'eau','Rester 20 secondes au-dessus du récif','Sport','🐠'],
 ['tortue','Tortue de mer','Voir une tortue de mer au récif','Découverte','🐢'],
 ['piscine','Plouf !','Nager dans une piscine','Sport','💦'],
 ['marche','Grand marcheur','Parcourir 2 km à pied','Sport','👟'],
 ['lexique','¡Hablo español!','Apprendre 15 expressions en espagnol','Découverte','📖'],
 ['hablo','As du quiz','Réussir le quiz d\'espagnol (4 sur 5)','Découverte','🧠'],
 ['sargasses','Jour de sargasses','Voir les algues échouées sur la plage','Découverte','🟤'],
 ['train','Tchou tchou !','Voyager à bord du Bávaro Express','Découverte','🚂'],
 ['ascenseur','Ding !','Prendre l\'ascenseur de ton bloc','Découverte','🛗'],
 ['escalier','Mollets d\'acier','Prendre l\'escalier','Sport','🪜'],
 ['demag','Carte démagnétisée','Te faire bloquer par ta propre porte','Découverte','💳'],
 ['iguane','Iguane','Observer un iguane au soleil','Découverte','🦎'],
 ['maringouins','Festin de maringouins','Te faire piquer 3 fois au coucher du soleil','Découverte','🦟'],
 ['repel','Bien protégé','Mettre du chasse-moustiques','Détente','🧴'],
 ['chinchilin','Voleur de miettes','Te faire chiper une miette par un chinchilín','Gastronomie','🐦'],
 ['spa','Zen absolu','Faire les 6 étapes du circuit d\'hydrothérapie du U-Spa','Détente','🧖'],
 ['massage','Massage','Te faire masser au U-Spa','Détente','💆'],
 ['pirates','À l\'abordage !','Entrer sur l\'île des Pirates','Sport','🏴‍☠️'],
 ['glissade','Toboggan','Descendre la grande glissade','Sport','🌊'],
 ['glissade3','Accro aux glissades','Descendre 3 fois la glissade','Sport','💦'],
 ['vagues','Piscine à vagues','Nager dans les vagues de l\'île des Pirates','Sport','🌊'],
 ['xone','The Xone','Entrer dans l\'espace ados','Découverte','🎮'],
 ['airhockey','Champion d\'air hockey','Gagner au air hockey du Xone','Sport','🏒'],
 ['disco','Soirée disco','Entrer à la discothèque Bávaro','Découverte','🪩'],
 ['roidisco','Roi de la piste','Réussir 60 % à la discothèque','Sport','🕺'],
 ['magasinage','Magasinage','Faire 3 achats dans la galerie du lobby','Souvenirs','🛍️'],
 ['autobus','Bienvenue !','Arriver en autobus depuis l\'aéroport','Découverte','🚌'],
 ['saona','Île Saona','Faire l\'excursion à l\'île Saona','Découverte','🏝️'],
 ['carnetvoyage','Souvenirs pour toujours','Télécharger ton carnet de voyage','Souvenirs','📔'],
 ['aurevoir','¡Hasta pronto!','Terminer ton séjour','Découverte','✈️'],
 ['photo1','Clic !','Prendre ta première photo souvenir','Souvenirs','📷'],
 ['photographe','Photographe','Photographier 5 endroits différents','Souvenirs','🖼️'],
 ['cartepostale','Carte postale','Photo sur la plage au coucher du soleil','Souvenirs','🌅'],
 ['coquillage1','Premier coquillage','Ramasser un coquillage sur la plage','Souvenirs','🐚'],
 ['coquillages','Collectionneur','Trouver les 7 sortes de coquillages','Souvenirs','🦪'],
 ['soireevue','Noctambule','Passer à une soirée thématique sur la plage','Découverte','🎉'],
 ['soiree','Dans l\'ambiance','Danser à une soirée thématique','Découverte','💃'],
 ['fetard','Fêtard','Danser à 3 soirées thématiques différentes','Découverte','🪩'],
 ['semaine','La semaine complète','Danser aux 7 soirées thématiques','Découverte','🏆'],
 ['toutblanc','Tout en blanc','Venir en blanc à la soirée blanche','Découverte','🤍'],
 ['feux','Feux d\'artifice','Voir les feux d\'artifice du gala','Découverte','🎆'],
 ['tempete','Après la tempête','Survivre à la tempête tropicale','Découverte','⛈️'],
 ['barman','Apprenti barman','Apprendre une recette avec un barman devenu ami','Gastronomie','🍹'],
 ['adieux','Au revoir, l\'ami','Dire au revoir à un ami au lobby','Découverte','👋'],
 ['entremetteur','Entremetteur','Présenter deux amis l\'un à l\'autre','Découverte','🫱'],
 ['pardon','Faute avouée','T\'excuser pour un rendez-vous manqué','Découverte','🙏'],
 ['photoamis','Photo souvenir','Prendre une photo avec un ami','Souvenirs','📸'],
 ['photogroupe','Photo de groupe','Prendre une photo avec deux amis ou plus','Souvenirs','👨‍👩‍👧'],
 ['rdv','Rendez-vous tenu','Honorer une invitation d\'un ami','Découverte','📅'],
 ['rdv3','Agenda chargé','Honorer 3 invitations','Découverte','🗓️'],
 ['chaise','Chaise gardée','T\'installer sur la chaise qu\'un ami t\'a gardée','Découverte','🏖️'],
 ['quete','Petit service','Rendre service à un ami','Découverte','🙋'],
 ['quetes3','Bon Samaritain','Rendre 3 petits services','Découverte','🌟'],
 ['ami1','Première rencontre','Te faire une connaissance de vacances','Découverte','👋'],
 ['habitue','Habitués','Revoir le même vacancier 3 jours différents','Découverte','🔁'],
 ['vraiami','Un vrai ami','Atteindre le niveau « Ami » avec quelqu\'un','Découverte','🤝'],
 ['bande','La bande du Barceló','Être ami avec 3 vacanciers','Découverte','🎉'],
 ['cadeau','Petite attention','Offrir un souvenir à un ami','Souvenirs','🎁'],
 ['habitude','¿Lo de siempre?','Te faire servir « comme d\'habitude »','Gastronomie','🍹'],
 ['amis','Nouveaux amis','Recroiser Martin et Sophie 3 jours différents','Découverte','🤝'],
 ['pourboire','Généreux','Laisser un pourboire à la femme de chambre','Détente','💵'],
 ['bonclient','Bon client','Laisser 5 pourboires au personnel','Détente','💵'],
 ['econome','Économe','Finir ton séjour avec au moins le quart de ton budget','Souvenirs','🐷'],
 ['frigo','Le mini-frigo','Prendre une boisson dans le mini-frigo','Gastronomie','🧊'],
 ['souvenir','Souvenir','Acheter un souvenir à la boutique de plage','Souvenirs','🎁']];
const RESTOS=['miramar','coral','mexico','fuente','comedie','cava'];
const CARN=()=>{const s=save||{};if(!s.carnet)s.carnet={b:{},drinks:[],places:[],restos:[],km:0};return s.carnet};
function award(id,silent){if(!silent)try{friendActivity(id);logEv(id);invEvent('b:'+id)}catch(e){}const c=CARN();if(id==='iguane'&&av)setExpr(av,'surprise',2.5);if(c.b[id])return;const d=BADGES.find(b=>b[0]===id);try{DL().b.push(id)}catch(e){}if(av)setExpr(av,['homard','maringouins','refoule','demag','sargasses'].includes(id)?'grimace':id==='iguane'||id==='tortue'?'surprise':'joie',3);if(!d)return;c.b[id]=Date.now();putSave();if(!silent){toast('🏅 Badge : '+d[4]+' '+d[1]);blip('bird',{f:1800,up:true,v:.06});blip('bird',{at:.12,f:2400,up:true,v:.06})}}
function carnet(focus){if($('#jeuCar'))return;const c=CARN(),q=Q();const el=document.createElement('div');el.id='jeuCar';el.setAttribute('role','dialog');el.setAttribute('aria-labelledby','jkT');
 const cats=['Découverte','Détente','Gastronomie','Sport','Souvenirs'],nb=Object.keys(c.b).length,tot=BADGES.length;
 const nPoi=B.items.filter(i=>i.poi).length;
 el.innerHTML=`<div class="jb1"><div class="hd"><h2 id="jkT">📔 Carnet de vacances</h2><button class="b" id="jkX" aria-label="Fermer">✕</button></div>
 <p class="js" id="jkSub"></p>
 <div class="stats"><div><b>${jourNo()}</b><span>jour${jourNo()>1?'s':''}</span></div><div><b>${(c.km/1000).toFixed(1).replace('.',',')} km</b><span>à pied</span></div><div><b>${c.places.length}</b><span>lieux découverts</span></div><div><b>${c.drinks.length}</b><span>boissons goûtées</span></div><div><b>${nb}/${tot}</b><span>badges</span></div><div><b>${usd(money())}</b><span>argent de poche</span></div></div>
 ${cats.map(ct=>`<h3>${ct}</h3><div class="bg">${BADGES.filter(b=>b[3]===ct).map(b=>`<div class="bd${c.b[b[0]]?' on':''}"><span class="ic" aria-hidden="true">${c.b[b[0]]?b[4]:'🔒'}</span><b>${b[1]}</b><small>${b[2]}</small></div>`).join('')}</div>`).join('')}
 <h3>🤝 Mes amis de vacances</h3>${friendsCarnetHTML()}<h3 id="jkBudH">💵 Mon budget de vacances</h3>${budgetHTML()}<h3>Boissons goûtées</h3><p class="js" id="jkDr"></p><h3>Coquillages (${(c.shells||[]).length}/7)</h3><p class="js">${(c.shells||[]).length?c.shells.join(' · '):'Ramasse-les sur le sable, surtout le matin !'}</p><h3>Lexique espagnol (${(c.lex||[]).length}/${LEX.length})</h3><p class="js" id="jkLx"></p><p><button class="b" id="jkQz">🧠 Quiz d\'espagnol</button></p><h3>Mon séjour</h3><p><button class="b" id="jkEnd">🧳 Fin du séjour et carnet de voyage</button> <button class="b" id="jkEx">💾 Exporter ma partie</button> <button class="b" id="jkIm">📂 Importer une partie</button></p><h3>Album photo</h3><p class="js">${photos().length} carte${photos().length>1?'s':''} postale${photos().length>1?'s':''} · <button class="b" id="jkAl">📸 Ouvrir l\'album</button></p><h3>Souvenirs achetés</h3><p class="js">${owned().length?owned().map(id=>(SHOP.find(x=>x[0]===id)||[0,id])[1]).join(' · '):'Rien encore : passe à la boutique de plage !'}</p></div>`;
 document.body.appendChild(el);el.querySelector('#jkSub').textContent='Le séjour de '+who()+(q.room?' · chambre '+q.room:'');el.querySelector('#jkDr').textContent=c.drinks.length?c.drinks.join(' · '):'Aucune pour l\'instant : passe à un bar !';
 const close=()=>{el.remove();paused=false};el.querySelector('#jkX').onclick=close;el.querySelector('#jkAl').onclick=()=>{close();album()};el.querySelector('#jkQz').onclick=()=>{close();lexQuiz()};el.querySelector('#jkEnd').onclick=()=>{close();endStay()};el.querySelector('#jkEx').onclick=exportSave;budgetBind(el);if(focus==='budget'){const h=el.querySelector('#jkBudH');if(h)setTimeout(()=>h.scrollIntoView({block:'start'}),50)}el.querySelector('#jkIm').onclick=()=>{close();importSave()};el.querySelector('#jkLx').textContent=(c.lex||[]).length?(c.lex||[]).map(es=>{const x=LEX.find(l=>l[0]===es);return es+' = '+(x?x[1]:'')}).join(' · '):'Écoute le personnel : chaque expression en espagnol s\'ajoute ici avec sa traduction.';el.addEventListener('click',e=>{if(e.target===el)close()});el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();close()}});paused=true;el.querySelector('#jkX').focus()}
const st3=document.createElement('style');st3.textContent=`
#jeuCar{position:fixed;inset:0;z-index:31;display:grid;place-items:center;padding:12px;background:rgba(8,40,45,.5)}
#jeuCar .jb1{background:var(--bg);color:var(--ink);border-radius:22px;max-width:820px;width:100%;max-height:calc(100dvh - 24px);overflow:auto;padding:18px 22px;box-shadow:0 20px 60px rgba(0,0,0,.35)}
#jeuCar .hd{display:flex;justify-content:space-between;align-items:center;gap:10px}#jeuCar h2{font:650 26px/1.1 Outfit,sans-serif;margin:0}
#jeuCar h3{font:650 15px Figtree,sans-serif;margin:16px 0 8px;color:var(--sea)}#jeuCar .js{margin:4px 0 0;color:var(--mut);font-size:14px}
#jeuCar .stats{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin-top:14px}#jeuCar .stats div{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:8px;text-align:center}
#jeuCar .stats b{display:block;font:650 20px Outfit,sans-serif}#jeuCar .stats span{font-size:12px;color:var(--mut)}
#jeuCar .bg{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}
#jeuCar .bd{border:1.5px dashed var(--line);border-radius:12px;padding:8px 10px;opacity:.6;display:grid;grid-template-columns:auto 1fr;column-gap:8px}
#jeuCar .bd.on{opacity:1;border-style:solid;border-color:var(--sea);background:light-dark(#e6f6f8,#12393d)}
#jeuCar .bd .ic{grid-row:span 2;font-size:24px;line-height:1.3}#jeuCar .bd b{font-size:14px}#jeuCar .bd small{font-size:12px;color:var(--mut)}
@media (max-width:759px){#jeuCar .stats{grid-template-columns:repeat(3,minmax(0,1fr))}#jeuCar .jb1{padding:14px}}`;document.head.appendChild(st3);
/* Boissons */
const DAILY=[['Coco loco','#f3ead2'],['Daiquiri à la mangue','#ffb347'],['Blue Hawaiian','#2fa8e0'],['Mai tai','#e8742a'],['Bahama Mama','#e94e3c'],['Margarita à la fraise','#f2596b'],['Limonade à la menthe','#d8f0b8']];
const daily=()=>DAILY[(jourNo()-1)%DAILY.length];
function serve(bar,name,col,note){if(av)setExpr(av,'joie',3.5);try{DL().dr++}catch(e){}{const S=STAFF(),b2=S.bars[bar.short]||(S.bars[bar.short]={n:0,last:''});b2.n=b2.last===name?b2.n+1:1;b2.last=name;if(b2.n===2)setTimeout(()=>toast('🍹 Le barman du '+bar.short+' retiendra ton verre : '+name+' !'),1500)}const q=Q(),c=CARN();q.drinkC=col;drinkUntil=performance.now()+150000;sipT=performance.now()+4000;if(!c.drinks.includes(name))c.drinks.push(name);putSave();rebuild();
 award('cocktail1');if(c.drinks.length>=5)award('mixo');if(/Coco Bar/.test(bar.name)&&(lastDepth>1||seated))award('swimup');
 bmAdd(bar,3);talk(bmTitle(bar),'Voilà : '+name.toLowerCase()+' ! ¡Salud! '+(note||''),[{t:'¡Gracias!'},{t:'¡Gracias! (pourboire de 1 $)',f:()=>{if(spend(1,'Pourboire au '+bar.short,'pourboire')){bmAdd(bar,4);toast('💵 '+(BM(bar.short).pts>=15?bmName(bar.short):'Le barman')+' sourit : « ¡Muchas gracias, '+(BM(bar.short).pts>=15?who():'amigo')+'! »')}}}])}
function barMenu(bar,noLesson){const q=Q(),n=who(),T=bmTitle(bar);
 if(!q.bracelet){talk(T,'¡Hola! Pour commander, il me faut voir votre bracelet tout-inclus. Passez d\'abord à la réception du Lobby Palace, on vous en donnera un.',[{t:'D\'accord, j\'y vais !'}]);return}
 const d=daily();
 {const b0=BM(bar.short);if(!noLesson&&q.bracelet&&b0.pts>=30&&!b0.lesson&&b0.lessonDay!==jourNo()){bmLesson(bar,()=>barMenu(bar,1));return}}const mem=STAFF().bars[bar.short];if(mem&&mem.n>=2&&q.bracelet){talk(T,'¡Hola, '+n+'! ¿Lo de siempre? Un '+mem.last.toLowerCase()+', comme d\'habitude ?',[{t:'¡Sí! Comme d\'habitude',f:()=>{const c=(DAILY.find(x=>x[0]===mem.last)||[0,'#ffb347'])[1];serve(bar,mem.last,c,'Je l\'avais préparé avant même que tu le demandes !');award('habitude')}},{t:'Non, autre chose aujourd\'hui',f:()=>{mem.n=0;putSave();barMenu(bar)}}]);return}
 talk(T,'¡Hola, '+n+'! Qu\'est-ce que je vous sers ?'+(lastDepth>1?' Restez dans l\'eau, je vous l\'apporte au comptoir !':''),[
  SANS?{t:'Un cocktail sans alcool',f:()=>talk(T,'Avec plaisir ! Lequel ?',[{t:'Mojito sans alcool',f:()=>serve(bar,'Mojito sans alcool','#cfeec0','Menthe fraîche, lime et soda.')},{t:'Daiquiri à la fraise sans alcool',f:()=>serve(bar,'Daiquiri à la fraise sans alcool','#f2596b')},{t:'Piña colada sans alcool',f:()=>serve(bar,'Piña colada sans alcool','#fbf3dc','Ananas et lait de coco, sans rhum.')},{t:'Limonade à la menthe',f:()=>serve(bar,'Limonade à la menthe','#d8f0b8')}])}:{t:'Un cocktail',f:()=>talk(T,'Avec plaisir ! Lequel ?',[{t:'Piña colada',f:()=>serve(bar,'Piña colada','#f6efd6','Ananas et lait de coco, le classique des Caraïbes.')},{t:'Mojito',f:()=>serve(bar,'Mojito','#cfeec0')},{t:'Cuba libre',f:()=>serve(bar,'Cuba libre','#5a2a14','Rhum, cola et un trait de lime.')},{t:'Daiquiri à la fraise',f:()=>serve(bar,'Daiquiri à la fraise','#f2596b')}])},
  {t:'Une boisson sans alcool',f:()=>talk(T,'Bien sûr ! Je vous propose :',[{t:'Morir soñando',f:()=>serve(bar,'Morir soñando','#ffcf96','Une spécialité dominicaine : jus d\'orange et lait, bien glacé.')},{t:'Jus de chinola',f:()=>serve(bar,'Jus de chinola','#ffb21e','« Chinola », c\'est le nom dominicain du fruit de la passion.')},{t:'Piña colada sans alcool',f:()=>serve(bar,'Piña colada sans alcool','#fbf3dc')},{t:'Eau de coco',f:()=>serve(bar,'Eau de coco','#f4f7ee','Fraîche, directement de la noix.')}])},
  {t:'Le cocktail du jour : '+d[0]+(SANS&&!/Limonade/.test(d[0])?' sans alcool':''),f:()=>serve(bar,d[0]+(SANS&&!/Limonade/.test(d[0])?' sans alcool':''),d[1],'C\'est le cocktail du jour '+jourNo()+' : demain, il change !')},
  {t:'Rien pour l\'instant, merci.'}])}
let barsCache=null,sipT=0,lastDepth=0,lying=null,nearAct=null;
function bars(){if(barsCache)return barsCache;barsCache=B.items.filter(i=>i.cat==='bar').map(i=>({it:i,name:i.name,short:i.name.replace(/\s*\([A-Z]\)$/,'').replace(/, wet bar/,''),x:i.x,z:i.z,hut:i.type==='bldg'})).filter(b=>b.hut?b.it.style==='thatch':!B.blockedAt(b.x,b.z));return barsCache}
function updBars(){const pos=B.walk.pos,px=pos.x,pz=-pos.z;if(coco){const d=Math.hypot(coco.it.x-px,coco.it.z-pz);cocoGuests(d<70)}
 for(const b of bars()){const d=Math.hypot(b.x-px,b.z-pz),has=npcs.out.find(n=>n.id==='bar_'+b.it.id);
  if(d<55&&!has){const sk=SKINS[(b.it.id+'').length%SKINS.length];const n=npc('out','bar_'+b.it.id,'Barman · '+b.short,{skin:['#9b6244','#6e432c','#c68863'][(b.x|0)%3],hair:['court','rase','queue'][(b.z|0)%3],hairC:'#1b1612',col:'#f2c14e',h:1.72,b:1},b.x,-b.z,Math.atan2(px-b.x,-(pz-b.z)),function(){barMenu(b)});n.r=b.hut?Math.max(4.5,Math.min(9,b.it.w/2+2)):4;n.bar=1;if(b.hut)n.a.g.position.y=.4;B.scene.add(n.a.g)}
  else if(d>75&&has){disposeAvatar(has.a);npcs.out.splice(npcs.out.indexOf(has),1)}}}
/* Chaises longues */
function freeLounger(){const L=B.LOUNGE,px=B.walk.pos.x,pz=-B.walk.pos.z;let best=null,bd=1.9;for(const l of L){if(l[3])continue;const d=Math.hypot(l[0]-px,l[1]-pz);if(d<bd){bd=d;best=l}}return best}
function lieDown(l){lying={l,t0:performance.now(),sieste:false};B.walk.pos.set(l[0],0,-l[1]);cy=l[2]+Math.PI*.75;closeDlg();toast('Tu t\'installes sur la chaise longue… Bouge pour te relever.')}
function standUp(){if(!lying)return;const[x,z,yaw]=lying.l;const w=B.walk;w.pos.set(x+Math.cos(yaw)*1.15,0,-z-Math.sin(yaw)*1.15);heading=yaw+Math.PI;av.body.rotation.x=0;av.body.position.set(0,0,0);lying=null}
function sieste(){const c=CLK();if(c.mode==='reel'){toast('En heure réelle, le temps ne peut pas avancer plus vite. Change l\'horloge pour faire une sieste.');return}
 const f=$('#fade');if(f){f.style.opacity=1;setTimeout(()=>{c.min+=60;putSave();applyEnv();award('sieste');f.style.opacity=0;toast('💤 Une heure plus tard… il est '+hhmm(nowMin())+'.')},700)}else{c.min+=60;award('sieste')}}
/* Invite d'action unique (personnel, bar, chaise longue) */
function promptUpd(npcBest){let act=null;
 if(ride&&ride.phase==='board'&&!seated)act={id:'tboard',btns:[['🚂 Monter dans le train (E)',boardTrain]]};
 else if(ride&&ride.phase==='ride')act={id:'tride'+(ride.fast?1:0),btns:[[ride.fast?'Vitesse normale':'⏩ Accélérer le trajet',()=>{ride.fast=!ride.fast}]]};
 else if(ride&&ride.phase==='arrived')act={id:'tarr',btns:[['🚶 Descendre du train (E)',leaveTrain]]};
 else if(ride&&ride.phase==='wait')act={id:'twait',btns:[['⏳ Tu attends le train…',()=>{}],['Ne plus attendre',()=>{ride=null}]]};
 else if(!ride&&nearStop()){const st=nearStop();act={id:'tst'+st.i,btns:[['🚂 Attendre le Bávaro Express (E)',()=>waitTrain(st)]]}}
 else if(lying)act={id:'lie',btns:[['Se relever (E)',standUp],['💤 Sieste d\'une heure',sieste]]};
 else if(B.INSIDE&&dine&&(act=mealPrompt())){}
 else if(B.INSIDE&&B.INSIDE.key==='spa'&&nearSpaSpot()){const sp=nearSpaSpot();act={id:'spa'+sp[0],btns:[['🧖 '+sp[1]+' (E)',()=>spaStation(sp)]]}}
 else if(B.INSIDE&&B.INSIDE.key==='xone'&&XSPOTS.find(sp=>Math.hypot(sp[2]-B.walk.pos.x,sp[3]-B.walk.pos.z)<sp[4])){const sp=XSPOTS.find(sp=>Math.hypot(sp[2]-B.walk.pos.x,sp[3]-B.walk.pos.z)<sp[4]);act={id:'x'+sp[0],btns:[['🎮 '+sp[1]+' (E)',()=>xoneSpot(sp)]]}}
 else if(B.INSIDE&&B.INSIDE.key==='disco'&&Math.hypot(B.walk.pos.x,B.walk.pos.z)<4.5)act={id:'dfloor',btns:[['🕺 Danser sur la piste (E)',()=>{rhythm({title:'🕺 Discothèque Bávaro',cues:['À gauche !','On descend !','Les bras en l\'air !','À droite !'],n:20,gap:.8,onPose:i=>setPose(i),onEnd:sc=>{if(sc>=60)award('roidisco');toast('🪩 '+sc+' % ! La foule t\'applaudit.')}})}]]};
 else if(!B.INSIDE&&nearTower()&&!slide)act={id:'slide',btns:[['🌊 Descendre la grande glissade (E)',()=>{if(save.pir!==jourNo()){toast('Il faut le bracelet du parc : parle au Capitán Barcy.');return}if(!pirOpen()){toast('Les glissades sont fermées (9 h à 18 h).');return}slideGo()}]]};
 else if(!B.INSIDE&&owned().includes('saona')&&save.saonaDone!==jourNo()&&nowMin()%1440>=6*60+30&&nowMin()%1440<9*60&&Math.hypot((B.items.find(i=>/^Lobby Palace/.test(i.name||''))||{x:1e9}).x-B.walk.pos.x,(B.items.find(i=>/^Lobby Palace/.test(i.name||''))||{z:1e9}).z+B.walk.pos.z)<70)act={id:'saona',btns:[['🏝️ Partir en excursion à l\'île Saona (E)',saonaGo]]};
 else if(B.INSIDE&&B.INSIDE.key==='couloir'&&Math.abs(B.walk.pos.z-19.2)<1.6)act={id:'lift'+corFloor,btns:[['🛗 Prendre l\'ascenseur (E)',()=>goFloor(false)]]};
 else if(B.INSIDE&&B.INSIDE.key==='couloir'&&Math.abs(B.walk.pos.z+19.2)<1.6)act={id:'stairs'+corFloor,btns:[['🪜 Prendre l\'escalier (E)',()=>goFloor(true)]]};
 else if(B.INSIDE&&B.INSIDE.key==='couloir'&&nearDoor()){const d=nearDoor();act={id:'door'+d.k+corFloor,btns:[['💳 Carte-clé sur la porte '+roomNo(d.k)+' (E)',()=>tryDoor(d)]]}}
 else if(!B.INSIDE&&nearIguana())act={id:'igu',btns:[['🦎 Observer l\'iguane (E)',()=>{award('iguane');toast('🦎 Un iguane se dore au soleil. Il te regarde… puis s\'éloigne tranquillement.');const l=nearIguana();if(l)l.run=1.5}]]};
 else if(boat){const near=coachN&&Math.hypot(coachN.x-B.walk.pos.x,coachN.z-B.walk.pos.z)<40;act={id:'boat'+(near?1:0),btns:near?[['Rendre l\'embarcation (E)',endBoat]]:[[{kayak:'🛶 Tu pagaies…',pedalo:'🚲 Tu pédales…',cat:'⛵ Tu navigues…'}[boat.type]+' (reviens au centre nautique pour rendre l\'embarcation)',()=>{}]]}}
 else if(anim&&aquaOn()&&inPool&&lastDepth>.8&&Math.hypot(anim.n.x-B.walk.pos.x,anim.n.z-B.walk.pos.z)<25)act={id:'aqua',btns:[['💪 Faire l\'aquagym avec Johan (E)',startAqua]]};
 else if(B.INSIDE&&B.INSIDE.key==='teatro'&&seated)act={id:'tseat'+(show&&show.t>=0?1:0),btns:[['Se lever',leaveChair]]};
 else if(B.INSIDE&&B.INSIDE.key==='teatro'&&teatroSeat()){const st=teatroSeat();act={id:'tst',btns:[['🎭 S\'asseoir pour le spectacle (E)',()=>sitTheatre(st)]]}}
 else if(gaze)act={id:'gaze',btns:[['Se relever (E)',endGaze]]};
 else if(seated&&seated.kind==='tub')act={id:'tub'+(tub&&tub.jets?1:0),btns:[['Sortir du bain (E)',tubLeave],[tub&&tub.jets?'Arrêter les jets':'💨 Démarrer les jets',()=>{tubJets(!tub.jets);nearAct=null}]]};
 else if(B.INSIDE&&B.INSIDE.key==='room'&&tub&&Math.hypot(B.walk.pos.x-tub.x,B.walk.pos.z-tub.z)<1.7)act={id:'tubin',btns:[['🛁 Entrer dans le bain à remous (E)',tubEnter]]};
 else if(B.INSIDE&&B.INSIDE.key==='room'&&fridgeM&&Math.hypot(B.walk.pos.x+1.6,B.walk.pos.z+.1)<1.1)act={id:'fridge',btns:[['🧊 Ouvrir le mini-frigo (E)',fridgeMenu]]};
 else if(B.INSIDE&&B.INSIDE.key==='room'&&Q().step>=2&&Math.hypot(B.walk.pos.x-.2,B.walk.pos.z-.6)<1.2)act={id:'tip',btns:[['💵 Laisser un pourboire sur l\'oreiller (E)',tipMenu]]};
 else if(!B.INSIDE&&nearShell()){const o=nearShell();act={id:'sh'+o.i,btns:[['🐚 Ramasser : '+SHELLS[o.k][0].toLowerCase()+' (E)',()=>pickShell(o)]]}}
 else if(B.INSIDE&&B.INSIDE.key==='room'&&Math.hypot(B.walk.pos.x+1.5,B.walk.pos.z+2.3)<1.2)act={id:'shower',btns:[['🚿 Douche à effet pluie (E)',rainShower]]};
 else if(B.INSIDE&&B.INSIDE.key==='room'&&coffee&&Math.hypot(B.walk.pos.x+1.5,B.walk.pos.z-2.2)<1.1)act={id:'coffee',btns:[['☕ Se faire un café (E)',makeCoffee]]};
 else if(B.INSIDE&&B.INSIDE.key==='lobby'&&lobbyX&&Math.hypot(B.walk.pos.x-lobbyX.board[0],B.walk.pos.z-lobbyX.board[1])<2)act={id:'prog',btns:[['📋 Programme d\'animation du jour (E)',programme]]};
 else if(!B.INSIDE&&danceN&&danceOn()&&Math.hypot(danceN.x-B.walk.pos.x,danceN.z-B.walk.pos.z)<12)act={id:'dance',btns:[['💃 Cours de '+danceStyle()+' avec Yanet (E)',danceTalk]]};
 else if(!B.INSIDE&&party&&party.anim&&Math.hypot(party.anim.x-B.walk.pos.x,party.anim.z-B.walk.pos.z)<7)act={id:'party',btns:[['🎉 '+themeOf()[1]+' : parler à Johan (E)',partyTalk]]};
 else if(canGaze())act={id:'gz',btns:[['✨ S\'allonger sur le sable et regarder les étoiles (E)',startGaze]]};
 else if(B.INSIDE&&B.INSIDE.key==='room'&&Math.hypot(B.walk.pos.x-1.6,B.walk.pos.z+2.8)<1.6)act={id:'closet',btns:[['👔 Penderie : changer de tenue (E)',()=>{doSave();openCreator(true)}]]};
 else if(seated){const cb=cocoBar();act={id:'seat',btns:[['🍹 Commander au Coco Bar (E)',()=>{if(cb)barMenu(cb)}],['Se lever',leaveStool]]}}
 else if(!B.INSIDE&&freeStool()){const st=freeStool();act={id:'stool',btns:[['🪑 S\'asseoir au bar (E)',()=>sitStool(st)]]}}
 else if(npcBest)act={id:npcBest.id,btns:[[(npcBest.bar?'🍹 Commander à ':'💬 Parler à ')+npcBest.name.replace(/^Barman · /,npcBest.bar?'':'Barman · ')+' (E)',()=>npcBest.talk()]]};
 else if(!B.INSIDE&&lastDepth<.3){const i=nearLounger();if(i>=0){const l=B.LOUNGE[i],tw=towelOf(i),h=nowMin()/60%24;
   if(tw==='other')act={id:'lgr'+i,btns:[['🧺 Chaise réservée (serviette)',()=>toast('Une serviette est déjà posée : quelqu\'un l\'a réservée ce matin. Lève-toi plus tôt demain !')]]};
   else{const b=[['🛏️ S\'allonger sur la chaise longue (E)',()=>lieDown(l)]];if(!tw&&h>=6&&h<8.5&&!(save.towel&&save.towel.day===jourNo()))b.push(['🧺 Réserver avec ma serviette',()=>reserveTowel(i)]);act={id:'lg'+i+(tw||'')+b.length,l,btns:b}}}}
 nearAct=act;const tk=ui('jeuTalk');
 if(act&&!dlg&&!cr&&!$('#jeuCar')){if(tk.dataset.id!==act.id){tk.dataset.id=act.id;tk.innerHTML='';act.btns.forEach(([t,f],i)=>{const b=document.createElement('button');b.className='b'+(i===0?' pri':'');b.textContent=t;b.onclick=f;b.style.margin='0 4px';tk.appendChild(b)})}
  const eb=$('#enterBox');tk.style.bottom=(bottomOf()+(eb&&!eb.hidden?56:0))+'px';tk.hidden=false}else if(!tk.hidden){tk.hidden=true;tk.dataset.id=''}}
/* Suivi des badges liés au déplacement et à l'heure */
function track(dt,spd,depth,IN,swim){const c=CARN();if(depth>.3&&save)save.wetAt=nowMin();if(spd>0){c.km+=spd*dt;if(c.km>=2000)award('marche')}lastDepth=depth;
 if((bannerT%20)!==0)return;const h=nowMin()/60%24,pos=B.walk.pos;
 if(IN){if(RESTOS.includes(IN.key)&&!c.restos.includes(IN.key)){c.restos.push(IN.key);putSave();if(c.restos.length>=3)award('gourmet')}return}
 const zd=-pos.z,dr=zd-B.shoreZ(pos.x),onBeach=dr<B.sandZ(pos.x)-B.shoreZ(pos.x);
 if(depth>.15&&!inPool)award('pieds');if(swim&&!inPool)award('nage');if(swim&&inPool)award('piscine');
 if(h>=5.75&&h<7)award('leve');if(onBeach&&h>=17.6&&h<18.8){award('coucher');invEvent('sunset')}if(h>=23||h<4)award('nuit');
 const f=B.nearby(1,30)[0];if(f&&f.d<30&&f.it.poi&&!c.places.includes(f.it.id)){c.places.push(f.it.id);putSave();if(c.places.length>=15)award('explo')}}

/* ---------- Coco Bar : comptoir, tabourets immergés, vacanciers assis ---------- */
let coco=null,seated=null;
const GUESTS=[['Julie (Québec)','Première fois à Punta Cana ? Moi c\'est ma troisième. On revient toujours pour cette piscine !'],['Marc (Ontario)','Le cocktail du jour est pas mal pantoute. Demande-le au barman !'],['Sofía (Espagne)','¡Hola! Ici, on peut rester dans l\'eau toute l\'après-midi, c\'est le paradis.'],['Tom (Angleterre)','Lovely! Je ne sors plus de l\'eau avant le coucher du soleil.'],['Carmen (Mexique)','Le soir, va voir le spectacle au Gran Teatro, ça vaut la peine.'],['Luc (France)','Attention au soleil de midi, ça tape fort ici. De la crème, et vite !'],['Ana (Brésil)','Tu as essayé le morir soñando ? Jus d\'orange et lait, c\'est surprenant !']];
function cocoSetup(){if(coco)return;const it=B.items.find(i=>/^Coco Bar/.test(i.name||''));if(!it)return;const cx=it.x,cz=-it.z,g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=it.rot||0;
 const wood=mat('#7a5a3a',.7),top=mat('#efe3c8',.4),tile=mat('#2b8fb3',.35),seat=mat('#f4efe2',.5);
 for(let k=0;k<4;k++){const a=k*Math.PI/2,nx=Math.sin(a),nz=Math.cos(a);const side=new THREE.Group();side.rotation.y=a;
  const body=new THREE.Mesh(new THREE.BoxGeometry(11.8,.55,.6),wood);body.position.set(0,.5,5.55);body.castShadow=true;side.add(body);
  const t=new THREE.Mesh(new THREE.BoxGeometry(12.2,.08,.95),top);t.position.set(0,.82,5.6);t.castShadow=true;side.add(t);
  const band=new THREE.Mesh(new THREE.BoxGeometry(11.82,.18,.02),tile);band.position.set(0,.4,5.86);side.add(band);g.add(side)}
 const stools=[];for(let k=0;k<4;k++){const a=k*Math.PI/2;for(let j=-2;j<=2;j++){const lx=j*2.1,lz=6.45;const x=lx*Math.cos(a)+lz*Math.sin(a),z=-lx*Math.sin(a)+lz*Math.cos(a);
  const st=new THREE.Mesh(new THREE.CylinderGeometry(.24,.2,.12,14),seat);st.position.set(x,.36,z);g.add(st);const leg=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,1.3,8),tile);leg.position.set(x,-.3,z);g.add(leg);
  stools.push({lx:x,lz:z,yaw:a+Math.PI,occ:false})}}
 B.scene.add(g);g.updateMatrixWorld(true);
 const v=new THREE.Vector3();stools.forEach(st=>{v.set(st.lx,0,st.lz).applyMatrix4(g.matrixWorld);st.x=v.x;st.z=v.z;st.yaw+=g.rotation.y});
 const pools=B.items.filter(i=>i.type==='pool');const wet=st=>pools.some(pl=>B.itemHit(pl,st.x,-st.z,-1.2));const keep=[];stools.forEach((st,i)=>{if(wet(st))keep.push(st);else{g.children.filter(o=>o.position.x===st.lx&&o.position.z===st.lz).forEach(o=>{g.remove(o);o.geometry.dispose()})}});
 coco={it,g,stools:keep,guests:[]};}
function cocoGuests(near){if(!coco)return;if(near&&!coco.guests.length){const S=coco.stools,pick=S.map((_,i)=>i).filter(i=>i%3===1).slice(0,7);pick.forEach((si,i)=>{const st=S[si];if(!st)return;const[name,line]=GUESTS[i%GUESTS.length];
  const c=cleanCfg({skin:SKINS[(i*3+1)%SKINS.length],hair:HAIRS[(i*2)%HAIRS.length][0],hairC:HAIRC[(i*5)%HAIRC.length][0],h:TAILLES[i%3][0],b:SILH[(i+1)%3][0],outfit:['bain','piece','deux','bain','piece','bain','deux'][i],col:CLOTH[(i*3+2)%CLOTH.length],hat:i%3===0?'casquette':'aucun',glasses:i%2===0});
  const a=makeAvatar(c);a.g.position.set(st.x,.36-.47*a.H,st.z);a.g.rotation.y=st.yaw;st.occ=true;B.scene.add(a.g);
  const n={id:'guest'+i,name,a,x:st.x,z:st.z,ry:st.yaw,where:'out',sit:true,talk(){talk(name,line,[{t:'¡Salud!'}])}};npcs.out.push(n);coco.guests.push(n);
  if(i%2===0){const gl=new THREE.Mesh(new THREE.CylinderGeometry(.04,.03,.13,10),mat(['#f6efd6','#ffb21e','#f2596b','#cfeec0'][i%4],.4));gl.position.set(0,-a.armL-.02,.05);a.arms[1].add(gl)}})}
 else if(!near&&coco.guests.length){coco.guests.forEach(n=>{disposeAvatar(n.a);const k=npcs.out.indexOf(n);if(k>=0)npcs.out.splice(k,1)});coco.guests=[];coco.stools.forEach(s=>s.occ=false)}}
function cocoClear(){if(!coco)return;cocoGuests(false);coco.g.parent&&coco.g.parent.remove(coco.g);coco.g.traverse(o=>{if(o.isMesh)o.geometry.dispose()});coco=null;seated=null}
function freeStool(){if(!coco||lastDepth<.3)return null;const p=B.walk.pos;let best=null,bd=1.7;for(const st of coco.stools){if(st.occ)continue;const d=Math.hypot(st.x-p.x,st.z-p.z);if(d<bd){bd=d;best=st}}return best}
function sitStool(st){seated=st;st.kind='stool';st.occ=true;B.walk.pos.set(st.x,0,st.z);heading=st.yaw+Math.PI;cy=st.yaw+Math.PI;cp=.3;toast('Tu t\'assois au bar, de l\'eau jusqu\'à la taille. Bouge pour te relever.')}
function leaveStool(){if(!seated)return;const st=seated;st.occ=false;const p=B.walk.pos;p.x=st.x-Math.sin(st.yaw)*1.3;p.z=st.z-Math.cos(st.yaw)*1.3;av.body.rotation.x=0;seated=null}
function cocoBar(){return bars().find(b=>/^Coco Bar/.test(b.name))}

/* ---------- Argent de poche et boutique de plage ---------- */
const QS=new URLSearchParams(location.search);const DEF_BUDGET=Math.max(20,Math.min(5000,+QS.get('budget')||200));const BUDGET_FIXE=QS.get('budgetfixe')==='1';
const BCAT={pourboire:'Pourboires',boutique:'Boutiques et souvenirs',activite:'Activités et suppléments',excursion:'Excursions',resto:'Restaurants (suppléments)'};
const money=()=>{const s=save||{};if(s.budget==null)s.budget=s.money!=null?Math.max(s.money,DEF_BUDGET):DEF_BUDGET;if(s.money==null)s.money=s.budget;return s.money};
let lowWarn=0;
function spend(n,label,cat){if(!save)return false;if(money()<n){toast('💵 Budget insuffisant : il te reste '+usd(money())+'.');return false}save.money=money()-n;save.dep=save.dep||[];save.dep.push({d:jourNo(),h:Math.round(nowMin()%1440),l:label||'Achat',c:cat||'boutique',n});if(save.dep.length>200)save.dep.shift();
 const r=save.money/save.budget;if(r<.2&&lowWarn<2){lowWarn=2;setTimeout(()=>toast('⚠️ Attention : il te reste moins de 20 % de ton budget ('+usd(save.money)+').'),1500)}else if(r<.5&&lowWarn<1){lowWarn=1;setTimeout(()=>toast('💡 Tu as dépensé la moitié de ton budget de vacances.'),1500)}
 if(cat==='pourboire'){const c=CARN();c.tips=(c.tips||0)+1;if(c.tips>=5)award('bonclient')}bar();putSave();return true}
const owned=()=>{if(!save)return[];if(!save.items)save.items=[];return save.items};
const usd=n=>n+' $';
const SHOP=[
 ['creme','Crème solaire FPS 50 (4 applications)',18,'protect'],['repel','Chasse-moustiques (3 applications)',12,'protect'],['aloes','Gel d\'aloès après-soleil',15,'protect'],
 ['paille','Chapeau de paille',25,'style'],['casquette','Casquette',20,'style'],['bob','Bob de plage',18,'style'],['lunettes','Lunettes de soleil',22,'style'],
 ['tshirt','T-shirt « Punta Cana »',25,'souv'],['larimar','Bracelet de larimar',40,'souv'],['maracas','Maracas peintes',12,'souv'],['cigares','Boîte de chocolat dominicain',14,'souv']];
let shop=null;
function shopSetup(){if(shop)return;const it=B.items.find(i=>i.id==='bshop')||B.items.find(i=>/Beach Shop/i.test(i.name||''));if(!it)return;
 let spot=null;for(let r=Math.max(it.w,it.d)/2+2;r<14&&!spot;r+=1)for(let k=0;k<16;k++){const a=k/16*Math.PI*2,x=it.x+Math.cos(a)*r,z=it.z+Math.sin(a)*r;if(!B.blockedAt(x,z)&&!B.items.some(i=>i.type==='pool'&&B.itemHit(i,x,z,1))){spot=[x,z,a];break}}
 if(!spot)return;const[x,z,a]=spot;
 const n=npc('out','shop','Yasmín, boutique de plage',{skin:'#c68863',hair:'long',hairC:'#1b1612',col:'#0d8ea6',h:1.6,b:1},x,-z,Math.atan2(x-it.x,-(z-it.z)),()=>shopMenu());n.r=3.6;
 const tb=new THREE.Group();const top=new THREE.Mesh(new THREE.BoxGeometry(1.8,.08,.8),mat('#c9a77a',.7));top.position.y=.85;tb.add(top);[[-.8,-.32],[.8,-.32],[-.8,.32],[.8,.32]].forEach(([u,v])=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.85,6),mat('#6f5235'));l.position.set(u,.42,v);tb.add(l)});
 [['#d9b878',-.55],['#ff6b4a',0],['#0d8ea6',.55]].forEach(([c,u],i)=>{const h=new THREE.Mesh(new THREE.CylinderGeometry(.2,.24,.12,14),mat(c,.9));h.position.set(u,.95,0);tb.add(h)});
 tb.position.set(x+Math.cos(a)*1.2,0,-(z+Math.sin(a)*1.2));tb.rotation.y=n.ry;n.extra=[tb];B.scene.add(tb,n.a.g);shop=n}
function shopMenu(){const T='Yasmín, boutique de plage',c=CARN();
 const list=cat=>SHOP.filter(i=>i[3]===cat).map(([id,name,price])=>({t:name+' · '+usd(price)+((id==='tshirt'||id==='larimar'||id==='maracas'||id==='cigares')&&owned().includes(id)?' (déjà acheté)':''),f:()=>buy(id,name,price)}));
 talk(T,'¡Hola! Bienvenue à la boutique. Il te reste '+usd(money())+' d\'argent de poche. Qu\'est-ce qui te ferait plaisir ?',[
  {t:'☀️ Protection solaire',f:()=>talk(T,'Le soleil tape fort ici, même quand il y a des nuages !',list('protect').concat([{t:'Retour',f:shopMenu}]))},
  {t:'🕶️ Chapeaux et lunettes',f:()=>talk(T,'Pour être à la mode sur la plage :',list('style').concat([{t:'Retour',f:shopMenu}]))},
  {t:'🎁 Souvenirs',f:()=>talk(T,'Le larimar, c\'est une pierre bleue qu\'on trouve seulement en République dominicaine.',list('souv').concat([{t:'Retour',f:shopMenu}]))},
  {t:'Juste regarder, merci.'}])}
function buy(id,name,price){const T='Yasmín, boutique de plage';
 if(['tshirt','larimar','maracas','cigares'].includes(id)&&owned().includes(id)){talk(T,'Tu l\'as déjà ! Regarde autre chose ?',[{t:'Retour',f:shopMenu}]);return}
 if(!spend(price,name,'boutique')){talk(T,'Oh… il te manque '+usd(price-money())+'. Désolée !',[{t:'Retour',f:shopMenu}]);return}
 const sv=save,sun=SUN();let msg='Merci ! Voici : '+name.toLowerCase()+'.';
 if(id==='creme'){sun.cream=(sun.cream||0)+4;msg+=' Applique-la avec le bouton 🧴 en bas de l\'écran.'}
 else if(id==='repel'){sun.repel=(sun.repel||0)+3;msg+=' Applique-le avec le bouton 🦟, surtout au coucher du soleil.'}
 else if(id==='aloes'){sun.aloe=(sun.aloe||0)+1;msg+=sun.burn?' Mets-en tout de suite avec le bouton 🌿 !':' Garde-le pour les coups de soleil (bouton 🌿).'}
 else if(['paille','casquette','bob'].includes(id)){sv.av.hat=id;msg+=' Je te le mets tout de suite !'}
 else if(id==='lunettes'){sv.av.glasses=true;msg+=' Elles te vont très bien !'}
 else{if(!owned().includes(id))owned().push(id);if(id==='tshirt'){sv.av.outfit='tshirt';msg+=' Tu le portes déjà ! Tu pourras le remettre dans « Mon vacancier ».'}if(id==='larimar')msg+=' Il est à ton poignet.';award('souvenir')}
 putSave();rebuild();bar();talk(T,msg+' Il te reste '+usd(money())+'.',[{t:'Autre chose',f:shopMenu},{t:'¡Gracias!'}])}

/* ---------- Soleil : jauge, crème, coup de soleil, aloès ---------- */
const SUN=()=>{const s=save||{};if(!s.sun)s.sun={v:0,cream:0,aloe:0,on:0,burn:0,lastMin:null};return s.sun};
let sunWarned=false,sunT=0;
function updSun(IN,depth){const sn=SUN(),m=nowMin();if(sn.lastMin==null){sn.lastMin=m;return}let dm=m-sn.lastMin;sn.lastMin=m;if(dm<0||dm>240)return;if(lying&&B.INSIDE)return;
 const h=m/60%24,pw=h<7||h>18?0:Math.sin(Math.PI*(h-7)/11)**2;const creamOn=sn.on>m;
 let rate=IN?0:(1-rainK)*pw*1.1*(cfgNow.hat!=='aucun'?.75:1)*(depth>.3?.6:1)*(creamOn?.12:1);
 if(rate>0)sn.v=Math.min(100,sn.v+rate*dm);else sn.v=Math.max(0,sn.v-.5*dm);
 if(creamOn&&depth>.3)sn.on-=dm;
 if(sn.v>=70&&!sunWarned&&!sn.burn){sunWarned=true;toast('☀️ Ta peau chauffe ! Mets de la crème, un chapeau, ou va à l\'ombre.')}if(sn.v<50)sunWarned=false;
 if(sn.v>=100&&!sn.burn){sn.burn=m;putSave();rebuild();toast('🦞 Aïe ! Coup de soleil… Un gel d\'aloès à la boutique de plage aidera.');award('homard')}
 if(sn.burn&&m-sn.burn>1440){sn.burn=0;sn.v=30;putSave();rebuild();toast('Ton coup de soleil est passé.')}
 const el=$('#joSun');if(el){const hot=sn.v>=70;el.innerHTML='☀️ Soleil <span style="display:inline-block;vertical-align:middle;width:70px;height:8px;border-radius:4px;background:var(--line);overflow:hidden"><i style="display:block;height:100%;width:'+Math.round(sn.v)+'%;background:'+(hot?'var(--coral)':'#f2c14e')+'"></i></span> <span></span>';el.lastChild.textContent=sn.burn?'coup de soleil':creamOn?'crème active':'';el.style.color=hot?'var(--coral)':''}}
function applyCream(){const sn=SUN();if(!sn.cream)return;sn.cream--;sn.on=nowMin()+180;sn.v=Math.max(0,sn.v-10);putSave();bar();award('creme');toast('🧴 Crème appliquée : protégé pour 3 heures (moins si tu te baignes).')}
function applyAloe(){const sn=SUN();if(!sn.aloe)return;sn.aloe--;const was=sn.burn;sn.burn=0;sn.v=Math.min(sn.v,35);putSave();rebuild();bar();toast(was?'🌿 Ahhh, ça fait du bien ! Ta peau redevient normale.':'🌿 Gel d\'aloès appliqué : ta peau est rafraîchie.')}

/* ---------- Serviettes sur les chaises longues ---------- */
let towels=null,towelT=9;const TOWC=['#ff6b4a','#0d8ea6','#f2c14e','#2e8b57','#c2185b','#ffffff','#1f3b73'];
const hashI=(i,d)=>{let x=(i*2654435761+d*97531)>>>0;x^=x>>>13;x=Math.imul(x,1274126177)>>>0;return x%100};
function towelOf(i){const h=nowMin()/60%24,d=jourNo(),me=save&&save.towel;if(me&&me.i===i&&me.day===d&&h<18)return'me';if(B.LOUNGE[i]&&B.LOUNGE[i][3])return null;return h>=8.5&&h<18&&hashI(i,d)<55?'other':null}
function updTowels(dt){towelT+=dt;if(towelT<1.5)return;towelT=0;const L=B.LOUNGE;if(!L||!L.length)return;
 if(!towels){towels=new THREE.InstancedMesh(new THREE.BoxGeometry(.62,.03,1.7),new THREE.MeshStandardMaterial({roughness:.95}),220);towels.instanceMatrix.setUsage(THREE.DynamicDrawUsage);towels.frustumCulled=false;B.scene.add(towels)}
 const p=B.walk.pos,px=p.x,pz=-p.z,m=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color(),e=new THREE.Euler();let n=0;
 if(!B.INSIDE)for(let i=0;i<L.length&&n<220;i++){const l=L[i];if(Math.abs(l[0]-px)>90||Math.abs(l[1]-pz)>90)continue;const t=towelOf(i);if(!t)continue;
  e.set(0,l[2],0,'YXZ');q.setFromEuler(e);const off=new THREE.Vector3(0,0,.25).applyQuaternion(q);m.compose(new THREE.Vector3(l[0]+off.x,.47,-l[1]+off.z),q,new THREE.Vector3(1,1,1));towels.setMatrixAt(n,m);towels.setColorAt(n,c.set(t==='me'?cfgNow.col:TOWC[hashI(i,3)%TOWC.length]));n++}
 towels.count=n;towels.instanceMatrix.needsUpdate=true;if(towels.instanceColor)towels.instanceColor.needsUpdate=true}
function towelClear(){if(towels){B.scene.remove(towels);towels.geometry.dispose();towels=null}}
function nearLounger(){const L=B.LOUNGE,px=B.walk.pos.x,pz=-B.walk.pos.z,night=nightK>.6;let best=-1,bd=1.9;for(let i=0;i<L.length;i++){const l=L[i];if(l[3]&&!night)continue;const d=Math.hypot(l[0]-px,l[1]-pz);if(d<bd){bd=d;best=i}}return best}
function reserveTowel(i){const d=jourNo();save.towel={i,day:d};putSave();towelT=9;award('serviette');toast('🧺 Ta serviette est posée : cette chaise longue est à toi jusqu\'à 18 h !')}

/* ---------- Repas : buffet Miramar et restaurants à la carte ---------- */
const hm=t=>{const[a,b]=t.split(':');return +a*60+ +b};
const infoOf=re=>(B.INFO||[]).find(e=>e.m&&e.m.source===re)||null;
const DINE={
 miramar:{nm:'Buffet Miramar',info:'miramar',buffet:true,tY:.75},
 coral:{nm:'El Coral',info:'coral',dress:'formal_closed',tY:.76,menu:[['Ceviche de poisson blanc','Carpaccio de poulpe','Salade de crabe','Bisque de homard'],['Mérou grillé','Vivaneau grillé','Crevettes géantes à l\'ail','Riz créole aux fruits de mer'],['Dessert du jour']]},
 mexico:{nm:'México Lindo',info:'m[ée]xico lindo',dress:'semi',tY:.76,menu:[['Guacamole préparé à table','Ceviche d\'Acapulco','Soupe aztèque','Quesadillas'],['Fajitas grésillantes','Enchiladas verdes','Mole poblano','Tacos al pastor','Cochinita pibil'],['Dessert du jour']]},
 fuente:{nm:'La Fuente',info:'la fuente',dress:'formal',tY:.76,menu:[['Jambon serrano et manchego','Tortilla española','Croquettes','Gambas al ajillo','Poulpe à la galicienne'],['Paella valenciana','Paella aux fruits de mer','Joue de porc ibérique','Morue confite'],['Crème catalane']]},
 comedie:{nm:'La Comédie',info:'com[ée]die',dress:'strict',fee:35,tY:.76,menu:[['Coquilles Saint-Jacques gratinées','Terrine de foie gras','Soupe à l\'oignon','Escargots de Bourgogne'],['Confit de canard','Filet de bœuf sauce marchand de vin','Bar rôti'],['Dessert du jour']]}};
DINE.santafe={nm:'Santa Fe Steak House',info:'santa f[eé]',dress:'semi',tY:.76,menu:[['Buffet d\'entrées et salades','Soupe de haricots noirs','Ailes de poulet BBQ'],['Faux-filet grillé','Filet mignon','Entrecôte','Côtes levées BBQ','Brochettes de bœuf'],['Buffet de desserts','Crème glacée']]};
DINE.strikers={nm:'Strikers Sports Bar',info:'striker',buffet:true,tY:.76};
const ALC_KEYS=['coral','mexico','fuente','comedie','santafe'];
function grid(cols,rows,x0,z0,dx,dz){const T=[];for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const x=x0+i*dx,z=z0+j*dz;T.push({x,z,chairs:[[0,-.95],[0,.95],[-.95,0],[.95,0]].map(([ox,oz])=>({x:x+ox,z:z+oz,yaw:Math.atan2(-ox,-oz)}))})}return T}
function tablesFor(key,IN){IN=IN||B.INSIDE;if(IN&&IN.key===key&&key!=='miramar'&&IN.anchors&&IN.anchors.tables)return IN.anchors.tables.map(t=>({x:t.x,z:t.z,y:t.y||0,chairs:t.chairs.map(c=>({...c,y:t.y||0}))}));if(key==='miramar'&&B.INSIDE&&B.INSIDE.anchors&&B.INSIDE.anchors.tables)return B.INSIDE.anchors.tables.map(t=>({x:t.x,z:t.z,chairs:t.chairs.map(c=>({...c}))}));if(key==='miramar'){const T=[];for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=-11+i*7,z=4+j*2.8;T.push({x,z,chairs:[{x:x-1.035,z,yaw:Math.PI/2},{x:x+1.035,z,yaw:-Math.PI/2}]})}return T}
 if(key==='coral')return grid(4,2,-7.5,-5.5,5,3).concat(grid(4,1,-7.5,5,5,3));if(key==='mexico')return grid(3,2,-5,-1.5,5,3.6);if(key==='fuente')return grid(3,2,-5,1.5,5,3);if(key==='comedie')return grid(3,2,-5,-2,5,3.8);return[]}
function meals(key){const inf=infoOf(DINE[key].info);return inf&&inf.h?inf.h.map(([l,a,b])=>[l,hm(a),hm(b)]):[]}
function openSlot(key){const m=nowMin()%1440;for(const[l,a,b]of meals(key))if(m>=a&&m<b)return l;return null}
function nextSlot(key){const m=nowMin()%1440,L=meals(key);let best=null;for(const[l,a]of L){const d=(a-m+1440)%1440;if(!best||d<best[0])best=[d,l,a]}return best?best[1]+' à '+hhmm(best[2]):''}
const OUT_OK={semi:['ville','soiree','robe','plage'],formal:['ville','soiree','robe'],formal_closed:['ville','soiree'],strict:['soiree','robe']};
function dressOk(key){const o=cfgNow.outfit,D=DINE[key];if(D.buffet)return!['bain','piece','deux','peignoir'].includes(o);return(OUT_OK[D.dress]||[]).includes(o)}
let dine=null;/* {key,table,chair,tray:[],eaten,phase} */
const resaOf=key=>{const r=(save.resa||[]).find(r=>r.key===key&&r.day===jourNo());return r||null};
function mealGate(key){const D=DINE[key],q=Q(),T='Hôtesse · '+D.nm,inf=infoOf(D.info);
 if(!q.bracelet){talk(T,'¡Buenas! Pour entrer, il me faut voir ton bracelet tout-inclus. Passe d\'abord à la réception du Lobby Palace.',[{t:'D\'accord'}]);return false}
 const sl=openSlot(key);if(!sl){talk(T,'Désolée, '+D.nm+' est fermé pour l\'instant. Prochain service : '+nextSlot(key)+'.',[{t:'Je reviendrai !'}]);return false}
 if(!D.buffet){if(/coral/.test(key)&&!/dîner/i.test(sl)){/* buffet de jour réservé Premium */talk(T,'Le buffet de jour d\'El Coral est réservé aux clients Premium Level et My Barceló. Le soir, c\'est le restaurant à la carte, sur réservation.',[{t:'Compris'}]);return false}
  const r=resaOf(key);if(!r){talk(T,'Bonsoir ! Avez-vous une réservation ? Je ne vois rien à votre nom… Les réservations se font à la conciergerie, à la réception du lobby.',[{t:'Oups, j\'y vais !'}]);return false}
  const m=nowMin()%1440;if(m<r.min-30){talk(T,'Votre table est réservée pour '+hhmm(r.min)+'. Revenez un peu plus tard !',[{t:'D\'accord'}]);return false}
  if(m>r.min+75){talk(T,'Oh… votre réservation de '+hhmm(r.min)+' est passée, la table a été donnée. Vous pouvez en refaire une à la conciergerie.',[{t:'Dommage…'}]);return false}}
 if(cfgNow.outfit==='peignoir'){award('refoule');talk(T,'Ha ha ! On ne vient pas au restaurant en peignoir et en pantoufles… Va te changer dans ta chambre !',[{t:'Oups, d\'accord'}]);return false}
 if(!dressOk(key)){award('refoule');talk(T,'Désolée ! Code vestimentaire : '+(inf&&inf.dress||'tenue correcte exigée.')+' Va te changer dans ta chambre (penderie) et reviens !',[{t:'Je vais me changer'}]);return false}
 if(D.buffet&&save.wetAt!=null&&nowMin()-save.wetAt<15){talk(T,'Tu dégoulines un peu ! Le maillot doit être sec : sèche-toi quelques minutes au soleil et reviens.',[{t:'Ha ha, d\'accord'}]);return false}
 return true}
function dineInside(IN){dine=null;const D=DINE[IN.key];if(!D)return;if(D.buffet){STATIONS=IN.anchors&&IN.anchors.stations?IN.anchors.stations:STATIONS0;if(IN.anchors&&IN.anchors.tY)D.tY=IN.anchors.tY}const T=tablesFor(IN.key,IN);if(!T.length)return;
 const rnd=n=>{let x=Math.sin(n*99.1+jourNo()*7.3)*1e4;return x-Math.floor(x)};
 dine={key:IN.key,tables:T,tray:[],res:null,ate:false};invEvent(D.buffet?'buffet':'alacarte');try{miramarLife(IN)}catch(e){console.warn(e)}
 if(D.buffet){const ms2=nowMin()%1440,sl2=openSlot(IN.key),st2=(meals(IN.key).find(m=>m[0]===sl2)||[0,ms2])[1];if(sl2&&ms2-st2>20&&ms2-st2<110){STATIONS.forEach(([sx,sz],si)=>{for(let q2=0;q2<2;q2++){const a=makeAvatar(cleanCfg({skin:SKINS[(si*2+q2)%7],hair:HAIRS[(si+q2)%HAIRS.length][0],outfit:['plage','ville','sport'][(si+q2)%3],col:CLOTH[(si*3+q2)%10]}));a.g.position.set(sx-1+q2*1.6,0,sz+1.3);a.g.rotation.y=Math.PI;IN.scene.add(a.g);const n=npcs.in;n.push({id:'q'+si+q2,name:'Vacancier',a,x:sx-1+q2*1.6,z:sz+1.3,ry:Math.PI,where:'in',talk(){talk('Vacancier','Il y a du monde à cette heure-ci ! Mais l\'omelette vaut l\'attente.',[{t:'Ha ha, ¡buen provecho!'}])}})}});setTimeout(()=>toast('🍽️ C\'est l\'heure de pointe : le buffet est bondé !'),900)}}
 if(!D.buffet){dine.res=T.slice().sort((a,b)=>Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z))[0];const cv=document.createElement('canvas');cv.width=256;cv.height=128;const g=cv.getContext('2d');g.fillStyle='#fffdf8';g.fillRect(0,0,256,128);g.fillStyle='#7a5438';g.font='italic 700 44px Georgia';g.textAlign='center';g.fillText('Réservé',128,58);g.font='28px Georgia';g.fillText(who(),128,100);
  const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const card=new THREE.Mesh(new THREE.BoxGeometry(.32,.16,.02),new THREE.MeshStandardMaterial({map:tx}));card.position.set(dine.res.x,D.tY+(dine.res.y||0)+.1,dine.res.z);card.rotation.x=-.3;IN.scene.add(card)}
 /* autres convives */
 const pool=[];T.forEach((t,ti)=>{if(t===dine.res)return;t.chairs.forEach(c=>pool.push([ti,c]))});let k=0;
 const sl0=openSlot(IN.key),ms=nowMin()%1440,st0=(meals(IN.key).find(m=>m[0]===sl0)||[0,ms])[1],peak=D.buffet&&sl0&&ms-st0>20&&ms-st0<110,dens=peak?.62:.3,cap=peak?20:9;
 pool.forEach(([ti,c],i)=>{if(rnd(i)>dens||k>=cap)return;k++;const cfg=cleanCfg({skin:SKINS[i%SKINS.length],hair:HAIRS[i%HAIRS.length][0],hairC:HAIRC[(i*3)%HAIRC.length][0],h:TAILLES[i%3][0],b:SILH[(i+2)%3][0],outfit:D.buffet?['plage','ville','sport','robe'][i%4]:['soiree','robe','ville'][i%3],col:CLOTH[(i*7)%CLOTH.length],hat:'aucun',glasses:false});
  const a=makeAvatar(cfg);a.g.position.set(c.x,.46-.47*a.H+(c.y||0),c.z);a.g.rotation.y=c.yaw;c.occ=true;IN.scene.add(a.g);const n={id:'din'+i,name:'Convive',a,x:c.x,z:c.z,ry:c.yaw,where:'in',sit:true,chair:true,talk(){talk('Convive',['C\'est délicieux ici !','On revient demain, c\'est sûr.','Tu as goûté les desserts ?','¡Buen provecho!'][i%4],[{t:'¡Buen provecho!'}])}};npcs.in.push(n);
  const pl=new THREE.Mesh(new THREE.CylinderGeometry(.13,.11,.02,14),mat('#ffffff',.4));const tt=T[ti];pl.position.set(c.x+(tt.x-c.x)*.55,D.tY+(tt.y||0)+.02,c.z+(tt.z-c.z)*.55);IN.scene.add(pl);const fd=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),mat(['#e4572e','#f2b134','#3ab26e','#c68863'][i%4],.8));fd.scale.y=.45;fd.position.copy(pl.position);fd.position.y+=.03;IN.scene.add(fd)})}
const STATIONS0=[[-6,-6,'Cuisson minute'],[4,-6,'Pâtes et grillades'],[-6,-1,'Salades'],[4,-1,'Pâtisseries']];let STATIONS=STATIONS0;
function stationFood(st,meal){const bk=/petit/i.test(meal);
 const AL={'Cuisine ouverte':'Cuisson minute','Comptoir arrondi':'Cuisson minute','Plats chauds':'Pâtes et grillades','Desserts':'Pâtisseries'};
 if(st==='Snack américain')return[['Hamburger','#a0623a'],['Hot-dog','#c8452e'],['Ailes de poulet','#c8742e'],['Nachos','#f2c14e'],['Frites','#f6d36b'],['Cornet de crème glacée','#f8e8d8']];
 if(st==='Station italienne')return bk?[['Gnocchis sautés','#f4e6c0'],['Focaccia','#e0b070']]:[['Spaghetti bolognaise','#c8452e'],['Penne au pesto','#6b9a3a'],['Lasagne','#d9783e'],['Parmesan râpé','#f6e7a8']];
 if(st==='Poisson')return[['Poisson du jour grillé (pescado)','#e8e0d0'],['Crevettes à l\'ail','#f0905a'],['Calmars frits','#e8c88a'],['Riz aux fruits de mer','#f2c14e']];
 if(st==='Fromages')return[['Plateau de fromages dominicains (queso de hoja)','#f6e7a8'],['Gouda et cheddar','#f2d16b'],['Fromage frais','#fff4d0'],['Raisins et noix','#7a3b6a']];
 if(st==='Entrées')return bk?[['Charcuteries froides','#e88a8a'],['Saumon fumé','#f0a080']]:[['Ceviche','#f0a080'],['Avocat farci','#7cc36b'],['Tostones (bananes plantains frites)','#e8c070'],['Croquettes de poulet','#c98a4a']];
 if(st==='Pains')return[['Pain de mie dominicain (pan sobao)','#e8c48a'],['Croissant','#e0a64e'],['Pain au chocolat','#c48a4a'],['Baguette','#d9a35a'],['Pain au maïs','#f2c14e']];
 if(st==='Boissons')return bk?[['Jus d\'orange pressé','#ffb21e'],['Jus de chinola','#f2d16b'],['Café dominicain','#3a2414'],['Chocolat chaud','#6b3e22']]:[['Jus de fruits tropicaux','#ffb21e'],['Limonade','#f2e6a0'],['Thé glacé','#a0522d'],['Eau citronnée','#e8f6fa']];
 if(AL[st])st=AL[st];
 if(st==='Cuisson minute')return bk?[['Omelette faite devant toi','#f2d16b',1],['Œufs brouillés','#f6dc7a'],['Crêpes','#e8c48a'],['Bacon et saucisses','#a8522e']]:[['Plat du chef au wok','#c68863',1],['Poisson grillé minute','#e8e0d0',1],['Légumes sautés','#3ab26e']];
 if(st==='Pâtes et grillades')return bk?[['Pain grillé','#d9a35a'],['Gruau','#efe6d2']]:[['Pâtes sauce tomate','#e4572e'],['Poulet grillé','#c98a4a'],['Côtelettes de porc','#a8642e'],['Riz','#f4f0e6']];
 if(st==='Salades')return bk?[['Fruits tropicaux (mangue, ananas, papaye)','#ffb21e'],['Yogourt','#fbf8f0']]:[['Salade verte','#4caf50'],['Salade de fruits de mer','#f0a080'],['Fruits tropicaux','#ffb21e']];
 return bk?[['Croissant','#e0a64e'],['Muffin','#8a5a34'],['Pain au chocolat','#c48a4a']]:[['Gâteau au chocolat','#5a3420'],['Flan','#f2c14e'],['Crème glacée','#f8e8d8']]}
function nearStation(){if(!dine||!DINE[dine.key].buffet)return null;const p=B.walk.pos;for(const[x,z,n]of STATIONS){if(Math.abs(p.x-x)<4&&Math.abs(p.z-z)<1.9)return n}return null}
function serveStation(st){const meal=openSlot('miramar')||'Déjeuner';const L=stationFood(st,meal);const T='Buffet · '+st;
 if(dine.tray.length>=4){talk(T,'Ton plateau est plein ! Va t\'asseoir à une table libre pour manger.',[{t:'D\'accord'}]);return}
 talk(T,(dine.tray.length?'Encore un peu ? ':'Tu prends un plateau. ')+'Qu\'est-ce qui te tente ?',L.map(([nm,c,wait])=>({t:nm,f:()=>{const add=()=>{dine.tray.push([nm,c]);trayProps();toast('🍽️ '+nm+' sur ton plateau ('+dine.tray.length+'/4).')};if(wait){toast('👨‍🍳 Le chef prépare : '+nm.toLowerCase()+'…');setTimeout(add,2500)}else add()}})).concat([{t:'Rien ici, merci'}]))}
function trayProps(){if(!av)return;if(av.tray){av.tray.parent&&av.tray.parent.remove(av.tray);av.tray=null}if(!dine||!dine.tray.length||seated)return;
 const g=new THREE.Group();const t=new THREE.Mesh(new THREE.BoxGeometry(.46,.025,.34),mat('#8a6a44',.6));g.add(t);dine.tray.forEach(([n,c],i)=>{const pl=new THREE.Mesh(new THREE.CylinderGeometry(.08,.07,.015,12),mat('#ffffff',.4));pl.position.set(-.11+(i%2)*.22,.02,-.08+((i/2)|0)*.16);g.add(pl);const f=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),mat(c,.8));f.scale.y=.5;f.position.copy(pl.position);f.position.y+=.02;g.add(f)});
 g.position.set(0,.47*av.H+.29*av.H*.55,.36);av.g.add(g);av.tray=g}
function freeChair(){if(!dine)return null;const p=B.walk.pos;let best=null,bd=1.3;for(const t of dine.tables){if(!DINE[dine.key].buffet&&t!==dine.res)continue;for(const c of t.chairs){if(c.occ)continue;const d=Math.hypot(c.x-p.x,c.z-p.z);if(d<bd){bd=d;best={t,c}}}}return best}
function sitChair(tc){const{t,c}=tc,D=DINE[dine.key];seated={x:c.x,z:c.z,yaw:c.yaw,seatY:.46,kind:'chair',chairRef:c,table:t};c.occ=true;B.walk.pos.set(c.x,0,c.z);heading=c.yaw+Math.PI;cy=c.yaw+Math.PI;cp=.35;distCur=2.6;
 dine.plates=new THREE.Group();(B.INSIDE&&B.INSIDE.scene).add(dine.plates);const putFood=(items)=>{dine.plates.clear();items.forEach(([n,cc],i)=>{const pl=new THREE.Mesh(new THREE.CylinderGeometry(.13,.11,.02,14),mat('#ffffff',.4));const fx=c.x+(t.x-c.x)*.55,fz=c.z+(t.z-c.z)*.55;const off=(i-(items.length-1)/2)*.28,ox=Math.cos(c.yaw)*off,oz=-Math.sin(c.yaw)*off;pl.position.set(fx+ox,D.tY+(t.y||0)+.02,fz+oz);dine.plates.add(pl);const f=new THREE.Mesh(new THREE.SphereGeometry(.075,8,6),mat(cc,.8));f.scale.y=.45;f.position.copy(pl.position);f.position.y+=.03;dine.plates.add(f)})};dine.putFood=putFood;
 if(D.buffet){dine.served=dine.tray.slice();putFood(dine.served);dine.tray=[];trayProps();setTimeout(()=>waiter(),2200)}else setTimeout(()=>waiter(),1500)}
function waiter(){if(!seated||seated.kind!=='chair'||!dine)return;const D=DINE[dine.key],c=seated.chairRef,t=seated.table;const wx=t.x+(t.x-c.x)*.0+Math.cos(c.yaw)*1.1,wz=t.z-Math.sin(c.yaw)*1.1;
 if(!dine.w){const n=npc('in','waiter','Serveur',{skin:'#9b6244',hair:'court',hairC:'#1b1612',col:'#ffffff',h:1.75,b:.95},wx,wz,Math.atan2(c.x-wx,c.z-wz),()=>waiter());n.r=0;B.INSIDE.scene.add(n.a.g);dine.w=n}
 const W='Serveur · '+D.nm,meal=openSlot(dine.key)||'';
 if(D.buffet){const bk=/petit/i.test(meal);talk(W,'¡Buen provecho! Je vous sers quelque chose à boire ?',(bk?[['Café','#4a2c1a'],['Jus d\'orange','#ffa53a'],['Thé','#c8a46a'],['Eau','#e8f4f6']]:[['Eau','#e8f4f6'],['Jus de fruits','#ffa53a'],['Boisson gazeuse','#3a1e12'],SANS?['Limonade','#f4f0a8']:['Verre de vin','#7a1f2e']]).map(([nm,col])=>({t:nm,f:()=>{dine.served.push([nm,col]);dine.putFood(dine.served);eatTimer(9000,'buffet')}})));return}
 if(!dine.order){dine.order=[];const ask=(i)=>{if(i>=D.menu.length){talk(W,'Excellent choix ! Je reviens avec votre entrée.',[{t:'Merci !',f:()=>serveCourses()}]);return}const L=D.menu[i];if(L.length===1){dine.order.push(L[0]);ask(i+1);return}
  talk(W,['Pour commencer, une entrée ?','Et comme plat principal ?','Un dessert ?'][i],L.map(nm=>({t:nm,f:()=>{dine.order.push(nm);ask(i+1)}})))};
  talk(W,'Bonsoir et bienvenue à '+D.nm+(D.fee?' (supplément de 35 $ réglé à la réservation)':'')+' ! Voici le menu.',[{t:'Voyons voir…',f:()=>ask(0)}])}}
function currentPlates(){return dine.trayDone||[]}
function serveCourses(){const cols=['#f0a080','#c98a4a','#f2c14e'];let i=0;const next=()=>{if(!seated||!dine)return;if(i>=dine.order.length){talk('Serveur · '+DINE[dine.key].nm,'Tout est inclus : ¡buen provecho, '+who()+'! Nous espérons vous revoir bientôt.',[{t:'C\'était délicieux !'},{t:'Délicieux ! (pourboire de 3 $)',f:()=>{if(spend(3,'Pourboire serveur '+DINE[dine.key].nm,'pourboire'))toast('💵 « ¡Mil gracias! » Le serveur te salue.')}},{t:'Délicieux ! (pourboire de 5 $)',f:()=>{if(spend(5,'Pourboire serveur '+DINE[dine.key].nm,'pourboire'))toast('💵 « ¡Mil gracias! » Le serveur te salue.')}}]);done('alacarte');return}
  const nm=dine.order[i];dine.putFood([[nm,cols[i%3]]]);toast('🍽️ '+nm);i++;dine.eatT=setTimeout(next,5000)};next()}
function eatTimer(ms,badge){dine.eatT=setTimeout(()=>{if(!seated||!dine)return;dine.putFood([]);done(badge);toast('😋 Bien mangé ! Tu peux te lever quand tu veux.')},ms)}
function done(badge){dine.ate=true;award(badge);const c=CARN();c.meals=(c.meals||0)+1;putSave()}
function leaveChair(){if(!seated||seated.kind!=='chair')return;const c=seated.chairRef;c.occ=false;if(show&&show.t>=0&&!show.end){musicStop();show.dancers.forEach(a=>disposeAvatar(a));show.dancers=[];show.t=-1;show.conf=false;show.clap=false;if(show.confP){show.confP.parent&&show.confP.parent.remove(show.confP);show.confP=null}}clearTimeout(dine&&dine.eatT);const p=B.walk.pos;p.x=c.x-Math.sin(c.yaw)*.9;p.z=c.z-Math.cos(c.yaw)*.9;av.body.rotation.x=0;seated=null;if(dine){if(dine.plates){dine.plates.parent&&dine.plates.parent.remove(dine.plates)}if(dine.w){disposeAvatar(dine.w.a);npcs.in.splice(npcs.in.indexOf(dine.w),1);dine.w=null}dine.order=null}}
function mealPrompt(){if(!dine)return null;if(seated&&seated.kind==='chair')return{id:'chair'+(dine.ate?1:0),btns:[['Se lever',leaveChair]].concat(dine.w?[]:[])};
 const st=nearStation();if(st)return{id:'st'+st+dine.tray.length,btns:[['🍽️ Se servir : '+st+' (E)',()=>serveStation(st)]]};
 const fc=freeChair();if(fc&&(!DINE[dine.key].buffet||dine.tray.length))return{id:'ch'+dine.tables.indexOf(fc.t),btns:[[DINE[dine.key].buffet?'🪑 S\'asseoir et manger (E)':'🪑 S\'asseoir à ta table (E)',()=>sitChair(fc)]]};
 if(DINE[dine.key].buffet&&!dine.tray.length&&!dine.ate&&B.walk.pos.z>-3&&B.walk.pos.z<4&&Math.abs(B.walk.pos.x)<10)return{id:'hint',btns:[['Prends un plateau aux comptoirs du buffet',()=>toast('Les comptoirs sont au fond de la salle : approche-toi et appuie sur E.')]]};return null}
/* Réservations à la conciergerie */
function resaMenu(R0,n){const list=save.resa||(save.resa=[]),week=list.filter(r=>jourNo()-r.day<7).length;
 if(week>=4){talk(R0,'Vous avez déjà utilisé vos 4 dîners à la carte garantis cette semaine. Pour d\'autres, c\'est selon disponibilité… et ce soir, tout est complet, désolée !',[{t:'Dommage, merci !'}]);return}
 const m=nowMin()%1440,day=m>21*60+30?jourNo()+1:jourNo();
 talk(R0,'Avec plaisir ! Quel restaurant ? (Dîner de 18 h à 23 h, '+(4-week)+' réservation'+(4-week>1?'s':'')+' garantie'+(4-week>1?'s':'')+' restante'+(4-week>1?'s':'')+' cette semaine.)',ALC_KEYS.map(k=>({t:DINE[k].nm+(DINE[k].fee?' (supplément de 35 $)':''),f:()=>{
   const slots=[1110,1170,1230,1290].filter(sm=>day>jourNo()||sm>m+10);if(!slots.length){talk(R0,'Il n\'y a plus de place ce soir.',[{t:'D\'accord'}]);return}
   talk(R0,'À quelle heure'+(day>jourNo()?' demain':' ce soir')+' ?',slots.map(sm=>({t:hhmm(sm),f:()=>{if(DINE[k].fee&&!spend(DINE[k].fee,'Supplément '+DINE[k].nm,'resto')){talk(R0,'Il manque de l\'argent de poche pour le supplément de 35 $.',[{t:'Oups'}]);return}
     list.push({key:k,day,min:sm});putSave();talk(R0,'C\'est noté : '+DINE[k].nm+', '+(day>jourNo()?'demain':'ce soir')+' à '+hhmm(sm)+', au nom de '+n+'. Code vestimentaire : '+((infoOf(DINE[k].info)||{}).dress||'tenue de soirée.'),[{t:'¡Perfecto!'}])}})))}})).concat([{t:'Finalement non'}]))}
function myResa(R0){const L=(save.resa||[]).filter(r=>r.day>=jourNo());talk(R0,L.length?'Vos réservations : '+L.map(r=>DINE[r.key].nm+', '+(r.day===jourNo()?'ce soir':'jour '+r.day)+' à '+hhmm(r.min)).join(' · ')+'.':'Vous n\'avez aucune réservation pour l\'instant.',[{t:'Merci'}])}

/* ---------- Mini-jeu de rythme (aquagym, danse) ---------- */
let rhy=null;
const st4=document.createElement('style');st4.textContent=`
#jeuRhy{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:30;width:min(420px,calc(100vw - 16px));padding:14px 16px;text-align:center}
#jeuRhy h3{margin:0;font:650 20px Outfit,sans-serif}#jeuRhy .cue{font:650 22px Figtree,sans-serif;color:var(--coral);min-height:30px;margin:6px 0}
#jeuRhy .lane{position:relative;height:230px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0;overflow:hidden}
#jeuRhy .col{position:relative;background:var(--panel);border:1px solid var(--line);border-radius:12px;touch-action:none}
#jeuRhy .hit{position:absolute;left:4px;right:4px;bottom:8px;height:44px;border:2px dashed var(--sea);border-radius:10px;display:grid;place-items:center;font-size:22px;color:var(--sea)}
#jeuRhy .n{position:absolute;left:6px;right:6px;height:40px;border-radius:10px;background:var(--sea);color:#fff;display:grid;place-items:center;font-size:22px;top:0}
#jeuRhy .fb{font:650 16px Figtree,sans-serif;min-height:22px}#jeuRhy .sc{font-size:14px;color:var(--mut)}`;document.head.appendChild(st4);
const RK=['ArrowLeft','ArrowDown','ArrowUp','ArrowRight'],RA=['◀','▼','▲','▶'];
function rhythm({title,cues,n=16,gap=1.0,onPose,onEnd}){if(rhy)return;paused=true;const el=document.createElement('div');el.id='jeuRhy';el.className='panel';el.setAttribute('role','dialog');
 el.innerHTML='<h3></h3><div class="cue" aria-live="polite"></div><div class="lane">'+RA.map((a,i)=>`<div class="col" data-i="${i}"><div class="hit">${a}</div></div>`).join('')+'</div><div class="fb"></div><div class="sc">Appuie sur la flèche quand la note arrive dans la case (ou touche la colonne).</div>';
 el.querySelector('h3').textContent=title;document.body.appendChild(el);
 const t0=performance.now()/1000+2.2,notes=[];let seed=jourNo()*13+n;for(let i=0;i<n;i++){seed=(seed*9301+49297)%233280;notes.push({t:t0+i*gap,k:seed%4,el:null,done:false})}
 const cols=[...el.querySelectorAll('.col')];let hits=0,perfect=0,cur=-1;const fb=el.querySelector('.fb'),cue=el.querySelector('.cue');
 const press=i=>{const now=performance.now()/1000;let best=null,bd=.42;for(const nt of notes){if(nt.done||nt.k!==i)continue;const d=Math.abs(nt.t-now);if(d<bd){bd=d;best=nt}}
  if(best){best.done=true;hits++;if(bd<.18)perfect++;fb.textContent=bd<.18?'✨ Parfait !':'👍 Bien !';fb.style.color='var(--sea)';if(best.el)best.el.remove();onPose&&onPose(i)}else{fb.textContent='Raté…';fb.style.color='var(--coral)'}};
 const kd=e=>{const i=RK.indexOf(e.key);if(i>=0){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)press(i)}};addEventListener('keydown',kd,true);
 cols.forEach((c,i)=>c.addEventListener('pointerdown',e=>{e.preventDefault();press(i)}));
 const H=230,hitY=H-52,speed=150;
 const frame=()=>{if(!rhy)return;const now=performance.now()/1000;let pending=0;
  notes.forEach((nt,i)=>{if(nt.done)return;const dy=(nt.t-now)*speed;const y=hitY-dy;if(y<-50){pending++;return}if(!nt.el){nt.el=document.createElement('div');nt.el.className='n';nt.el.textContent=RA[nt.k];cols[nt.k].appendChild(nt.el)}nt.el.style.transform='translateY('+y+'px)';
   if(i!==cur&&dy<speed*.6&&dy>-1){cur=i;cue.textContent=cues[nt.k]}if(now-nt.t>.45){nt.done=true;nt.el.remove();fb.textContent='Raté…';fb.style.color='var(--coral)'}else pending++});
  if(!pending&&now>t0){finish();return}requestAnimationFrame(frame)};
 const finish=()=>{removeEventListener('keydown',kd,true);const sc=Math.round(hits/n*100);el.remove();rhy=null;paused=false;onEnd&&onEnd(sc,perfect)};
 rhy={el,finish};cue.textContent='Prêt ? 3… 2… 1…';requestAnimationFrame(frame)}
let pose=null,poseT=0;/* pose demandée par le mini-jeu : 0 gauche, 1 bas, 2 haut, 3 droite */
function setPose(i){pose=i;poseT=performance.now()+600}
function applyPose(A,L){if(pose==null||performance.now()>poseT){pose=null;return}
 if(pose===2){A[0].rotation.set(0,0,-2.7);A[1].rotation.set(0,0,2.7)}else if(pose===1){A[0].rotation.set(-1.2,0,-.3);A[1].rotation.set(-1.2,0,.3);L[0].rotation.x=-.6;L[1].rotation.x=-.6}
 else if(pose===0){A[0].rotation.set(0,0,-1.5);A[1].rotation.set(0,0,.3)}else{A[0].rotation.set(0,0,-.3);A[1].rotation.set(0,0,1.5)}}

/* ---------- Aquagym à la piscine principale ---------- */
const AQUA=[[11*60,45],[15*60+30,45]];/* horaires du jeu (inventés) */
let anim=null;
function aquaOn(){const m=nowMin()%1440;return AQUA.some(([a,d])=>m>=a&&m<a+d)}
function aquaNext(){const m=nowMin()%1440;for(const[a]of AQUA)if(m<a)return hhmm(a);return'demain à '+hhmm(AQUA[0][0])}
function animSetup(){if(anim)return;const pool=B.items.find(i=>i.name==='Palace main pool'),hut=B.items.find(i=>/^Activities and entertainment/.test(i.name||''));if(!pool||!hut)return;
 let px=hut.x,pz=hut.z;const dx=pool.x-hut.x,dz=pool.z-hut.z,L=Math.hypot(dx,dz);for(let s2=0;s2<L;s2+=.5){const x=hut.x+dx/L*s2,z=hut.z+dz/L*s2;if(B.itemHit(pool,x,z,0)){px=x-dx/L*1.6;pz=z-dz/L*1.6;break}}
 const n=npc('out','anim','Johan, animateur',{skin:'#6e432c',hair:'rase',hairC:'#1b1612',col:'#ff6b4a',outfit:'sport',h:1.8,b:1,hat:'casquette'},px,-pz,Math.atan2(dx,-dz),()=>animTalk());n.r=5;n.anim=1;B.scene.add(n.a.g);
 anim={n,pool,swim:[],dir:[dx/L,dz/L]}}
function animTalk(){const T='Johan, animateur';if(aquaOn()){if(lastDepth>.8&&inPool)startAqua();else talk(T,'¡Vamos! L\'aquagym a commencé ! Saute dans la piscine et viens devant moi !',[{t:'J\'arrive !'}])}
 else talk(T,'¡Hola, '+who()+'! L\'aquagym, c\'est à 11 h et à 15 h 30 dans la piscine principale. Prochaine séance : '+aquaNext()+'. Je t\'attends !',[{t:'¡Nos vemos!'}])}
function startAqua(){const T='Johan, animateur';talk(T,'¡Bienvenido! Suis mes mouvements : bras à gauche, à droite, en haut, et on s\'accroupit dans l\'eau ! ¿Listos?',[{t:'¡Listo!',f:()=>rhythm({title:'💪 Aquagym avec Johan',cues:['À gauche !','On s\'accroupit !','Les bras en haut !','À droite !'],n:16,gap:1.05,onPose:i=>{setPose(i);anim.pose=i;anim.poseT=performance.now()+600},onEnd:(sc)=>{const c=CARN();c.aqua=Math.max(c.aqua||0,sc);putSave();if(sc>=50)award('aquagym');talk(T,sc>=85?'¡Increíble! '+sc+' % : tu es la star de la piscine !':sc>=50?'¡Muy bien! '+sc+' % : bravo, on recommence demain ?':'Pas grave, '+sc+' % : l\'important c\'est de bouger ! Reviens à la prochaine séance.',[{t:'¡Gracias, Johan!'}])}})}])}
function updAnim(t){if(!anim)return;const on=aquaOn(),n=anim.n,A=n.a.arms;
 if(on){const k=anim.poseT>performance.now()?anim.pose:Math.floor(t*1.2)%4;if(k===2){A[0].rotation.set(0,0,-2.7);A[1].rotation.set(0,0,2.7)}else if(k===0){A[0].rotation.set(0,0,-1.5)}else if(k===3){A[1].rotation.set(0,0,1.5)}else{A[0].rotation.set(-1.2,0,-.3);A[1].rotation.set(-1.2,0,.3)}n.a.body.position.y=Math.abs(Math.sin(t*4))*.08}
 const want=on?6:0;if(anim.swim.length!==want){anim.swim.forEach(o=>disposeAvatar(o));anim.swim=[];for(let i=0;i<want;i++){const a=makeAvatar(cleanCfg({skin:SKINS[(i*2+1)%7],hair:HAIRS[i%HAIRS.length][0],hairC:HAIRC[(i*3)%7][0],outfit:['bain','piece','deux'][i%3],col:CLOTH[(i*3+1)%10],h:TAILLES[i%3][0],b:SILH[i%3][0]}));
  const r=4+(i%3)*1.8,ang2=(i-2.5)*.35,bx=n.x+anim.dir[0]*r*Math.cos(ang2)-anim.dir[1]*r*Math.sin(ang2),bz=n.z-(anim.dir[1]*r*Math.cos(ang2)+anim.dir[0]*r*Math.sin(ang2));a.g.position.set(bx,-1.15,bz);a.g.rotation.y=Math.atan2(n.x-bx,n.z-bz);B.scene.add(a.g);anim.swim.push(a)}}
 if(on)anim.swim.forEach((a,i)=>{const k=Math.floor(t*1.2+i*.05)%4,AA=a.arms;if(k===2){AA[0].rotation.set(0,0,-2.7);AA[1].rotation.set(0,0,2.7)}else if(k===0)AA[0].rotation.set(0,0,-1.5);else if(k===3)AA[1].rotation.set(0,0,1.5);else{AA[0].rotation.set(-1.2,0,-.3);AA[1].rotation.set(-1.2,0,.3)}})}
function animClear(){if(!anim)return;anim.swim.forEach(o=>disposeAvatar(o));anim=null}

/* ---------- Averse tropicale ---------- */
let rain=null,rainK=0,rainOut=0,bow=null;
function rainInfo(){const d=jourNo(),h=hashI(d,77);if(stormDay(d))return{st:13.5*60,en:17*60,storm:1};if(h>=70)return null;const st=13*60+hashI(d,5)%240;return{st,en:st+25}}
function rainNow(){const r=rainInfo();if(!r)return 0;const m=nowMin()%1440;if(m<r.st-3||m>r.en+3)return 0;return THREE.MathUtils.clamp(Math.min(m-(r.st-3),(r.en+3)-m)/3,0,1)}
function updRain(dt,IN){const k=rainNow();rainK+=(k-rainK)*Math.min(1,dt*1.5);
 if(rainK>.02&&!rain){const N=2600,pos=new Float32Array(N*6);for(let i=0;i<N;i++){const x=(Math.random()-.5)*70,y=Math.random()*30,z=(Math.random()-.5)*70;pos.set([x,y,z,x,y-.7,z],i*6)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  rain=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#cfdbe6',transparent:true,opacity:0,depthWrite:false}));rain.frustumCulled=false;B.scene.add(rain);
  if(!IN)toast((rainInfo()||{}).storm?'⛈️ La tempête tropicale arrive ! Vent, tonnerre… tout le monde à l\'abri !':'🌧️ Averse tropicale ! Tout le monde court se mettre à l\'abri sous les palapas…');rainOut=0}
 if(rain){rain.material.opacity=((rainInfo()||{}).storm?.8:.55)*rainK*(IN?0:1);const c=B.persp.position;rain.position.set(c.x,c.y-12,c.z);const a=rain.geometry.attributes.position.array;for(let i=0;i<a.length;i+=6){a[i+1]-=22*dt;a[i+4]-=22*dt;if(a[i+1]<0){a[i+1]+=30;a[i+4]+=30}}rain.geometry.attributes.position.needsUpdate=true;
  if(rainK<.02&&k===0){B.scene.remove(rain);rain.geometry.dispose();rain=null;if(!IN&&nightK<.3){toast('☀️ Le soleil revient… regarde, un arc-en-ciel !');showBow()}}}
 if(rainK>.5&&!IN){const zd=-B.walk.pos.z,sh=B.items.some(i=>(i.style==='thatch'||i.style==='deck')&&B.itemHit(i,B.walk.pos.x,zd,0));if(sh)award('abri');else{rainOut+=dt;if(rainOut>8)award('pluie')}}
 if(bow){bow.t-=dt;bow.g.children.forEach(m=>m.material.opacity=Math.min(1,bow.t/6)*.42);if(bow.t<=0){B.scene.remove(bow.g);bow.g.traverse(o=>{if(o.isMesh)o.geometry.dispose()});bow=null}}
 if(SND.ctx&&SND.nodes){if(!SND.nodes.rg){const c=SND.ctx,s=c.createBufferSource();s.buffer=SND.noise;s.loop=true;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=1200;const g=c.createGain();g.gain.value=0;s.connect(f).connect(g).connect(SND.nodes.master);s.start();SND.nodes.rg=g}SND.nodes.rg.gain.setTargetAtTime(rainK*(IN?.06:.35),SND.ctx.currentTime,.5)}}
function showBow(){if(bow)return;const g=new THREE.Group(),cols=['#ff3b30','#ff9500','#ffd60a','#34c759','#0a84ff','#5e5ce6','#af52de'];cols.forEach((c,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(900-i*14,7,6,64,Math.PI),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.42,depthWrite:false,fog:false}));g.add(m)});
 const c=B.walk.pos;g.position.set(c.x,-60,c.z+1500);g.rotation.y=0;B.scene.add(g);bow={g,t:40}}
function rainClear(){if(rain){B.scene.remove(rain);rain.geometry.dispose();rain=null}if(bow){B.scene.remove(bow.g);bow=null}rainK=0;if(SND.nodes&&SND.nodes.rg)SND.nodes.rg.gain.value=0}

/* ---------- Vendeurs de plage ---------- */
const VEND=[['vManuel','Manuel, excursions','#2e8b57',-420],['vRosa','Rosa, tresses et perles','#c2185b',0],['vPedro','Pedro et son perroquet','#f2c14e',380]];
let vendors=[];
function vendSetup(){vendors.forEach(v=>{disposeAvatar(v.n.a);const k=npcs.out.indexOf(v.n);if(k>=0)npcs.out.splice(k,1)});vendors=[];
 VEND.forEach(([id,name,col,x0],i)=>{const z=B.shoreZ(x0)+13;const n=npc('out',id,name,{skin:['#6e432c','#9b6244','#4b2e20'][i],hair:['court','long','rase'][i],hairC:'#1b1612',col,outfit:i===1?'robe':'plage',h:TAILLES[(i+1)%3][0],b:1,hat:i===1?'aucun':'paille'},x0,-z,Math.PI/2,()=>vendTalk(v));n.r=2.4;
  const v={n,id,x0,dir:i%2?1:-1,cool:-1e9,walkPh:0};B.scene.add(n.a.g);vendors.push(v);
  if(id==='vPedro'){const par=parrot();par.position.set(.22,.47*n.a.H+.29*n.a.H+.02,0);n.a.g.add(par)}})}
function parrot(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),mat('#e8202a',.6));b.scale.set(1,1.4,1);g.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),mat('#e8202a',.6));h.position.set(0,.11,.02);g.add(h);const bk=new THREE.Mesh(new THREE.ConeGeometry(.02,.05,6),mat('#f4e4c8',.5));bk.rotation.x=Math.PI/2;bk.position.set(0,.1,.08);g.add(bk);const w=new THREE.Mesh(new THREE.BoxGeometry(.03,.09,.11),mat('#1f6fd6',.6));[-1,1].forEach(sd=>{const ww=w.clone();ww.position.set(sd*.07,0,-.01);g.add(ww)});const tl=new THREE.Mesh(new THREE.BoxGeometry(.03,.16,.03),mat('#f2c14e',.6));tl.position.set(0,-.13,-.04);tl.rotation.x=.4;g.add(tl);return g}
function updVendors(dt){const p=B.walk.pos,px=p.x,pzd=-p.z,onSand=!B.INSIDE&&pzd-B.shoreZ(px)<B.sandZ(px)-B.shoreZ(px)&&pzd-B.shoreZ(px)>0;const m=nowMin();
 for(const v of vendors){const n=v.n,dx=px-n.x,dz=p.z-n.z,d=Math.hypot(dx,dz);let sp=0,tx,tz;
  if(onSand&&d<18&&m>v.cool&&!dlg&&!rhy){if(d>2.2){sp=1.5;tx=dx/d;tz=dz/d}else{v.cool=m+60;n.ry=Math.atan2(dx,dz);vendTalk(v)}}
  else{const x=n.x+v.dir*.9*dt;if(Math.abs(x-v.x0)>120)v.dir*=-1;tx=v.dir;tz=0;sp=.9;const zt=-(B.shoreZ(n.x)+13);n.z+=(zt-n.z)*Math.min(1,dt)}
  if(sp){n.x+=tx*sp*dt;n.z+=tz*sp*dt;n.ry=Math.atan2(tx,tz);v.walkPh+=dt*sp*3.1;const s2=Math.sin(v.walkPh)*.5;n.a.legs[0].rotation.x=s2;n.a.legs[1].rotation.x=-s2;n.a.arms[0].rotation.x=-s2*.7;n.a.arms[1].rotation.x=s2*.7}else{n.a.legs[0].rotation.x=n.a.legs[1].rotation.x=0}
  n.a.g.position.set(n.x,0,n.z);n.a.g.rotation.y=n.ry}}
function noThanks(){const c=CARN();c.no=(c.no||0)+1;putSave();if(c.no>=3)award('nogracias')}
function vendTalk(v){const n=who(),T=v.n.name;
 if(v.id==='vManuel')talk(T,'¡Amigo! Une excursion à l\'île Saona demain ? Plage de carte postale, catamaran, piscine naturelle avec des étoiles de mer !',[{t:'Combien ?',f:()=>talk(T,'95 $ ! Prix spécial pour toi, '+n+'.',[{t:'Acheter (95 $)',f:()=>vBuy(T,'saona',95,'Billet pour l\'île Saona')},{t:'C\'est cher… 70 $ ?',f:()=>talk(T,'Ay… bon, 80 $, mais c\'est parce que c\'est toi !',[{t:'Marché conclu (80 $)',f:()=>vBuy(T,'saona',80,'Billet pour l\'île Saona')},{t:'No, gracias.',f:()=>{noThanks();talk(T,'¡Tranquilo! Je suis sur la plage tous les jours.')}}])},{t:'No, gracias.',f:()=>{noThanks();talk(T,'¡Tranquilo! Si tu changes d\'idée, je suis là.')}}])},{t:'No, gracias.',f:()=>{noThanks();talk(T,'¡Tranquilo, '+n+'! Bonne plage !')}}]);
 else if(v.id==='vRosa')talk(T,'¡Hola, mi amor! Des tresses avec des perles ? 20 minutes, et tu repars comme une star de la plage !',[{t:'Oui ! (20 $)',f:()=>{if(owned().includes('tresses')){talk(T,'Tu les as déjà, et elles sont superbes !');return}if(!spend(20,'Tresses (Rosa)','boutique')){talk(T,'Il te manque un peu d\'argent, une autre fois !');return}owned().push('tresses');save.av.hair='tresses';putSave();const f=$('#fade');if(f){f.style.opacity=1;setTimeout(()=>{f.style.opacity=0;rebuild()},700)}else rebuild();award('souvenir');talk(T,'¡Qué linda! Tes tresses sont prêtes. (Tu peux les retrouver dans « Mon vacancier ».)')}},{t:'No, gracias.',f:()=>{noThanks();talk(T,'¡Ok, mi amor! Bonne journée !')}}]);
 else talk(T,'¡Hola! Une photo avec Coco, mon perroquet ? Il parle espagnol ! 10 $ la photo.',[{t:'Oui ! (10 $)',f:()=>{if(!spend(10,'Photo avec le perroquet','activite')){talk(T,'Il te manque un peu d\'argent !');return}const c=CARN();c.photos=(c.photos||[]);c.photos.push({t:'Photo avec Coco le perroquet',day:jourNo(),min:Math.round(nowMin()%1440)});putSave();if(av){const pr=parrot();pr.position.set(.2,.47*av.H+.29*av.H+.04,0);av.g.add(pr);setTimeout(()=>{if(pr.parent)pr.parent.remove(pr)},45000)}award('perroquet');toast('📸 Clic ! « ¡Hola, guapo! » dit Coco. La photo est dans ton carnet.');talk(T,'¡Perfecto! Coco reste sur ton épaule un petit moment.')}},{t:'No, gracias.',f:()=>{noThanks();talk(T,'Coco dit : « ¡Adiós! » ')}}])}
function vBuy(T,id,price,name){if(!spend(price,name,'excursion')){talk(T,'Ay, il te manque un peu d\'argent…');return}if(!owned().includes(id))owned().push(id);putSave();award('souvenir');talk(T,'¡Excelente! Voici ton billet. Rendez-vous demain matin à 7 h devant le lobby. (Le billet est dans ton carnet.)')}

/* ---------- Kayak au centre nautique ---------- */
let boat=null,coachN=null;
function nautSetup(){const it=B.items.find(i=>/^Dive center/.test(i.name||''));if(!it)return;const sx=it.x,sz=it.z;let x=sx,z=sz-it.d/2-2;if(B.blockedAt(x,z))z=sz-it.d/2-4;
 coachN=npc('out','naut','Luis, sports nautiques',{skin:'#9b6244',hair:'court',hairC:'#1b1612',col:'#0d8ea6',outfit:'sport',h:1.75,b:1,hat:'casquette'},x,-z,0,()=>nautTalk());coachN.r=4;B.scene.add(coachN.a.g);coachN.it=it}
function nautTalk(){const T='Luis, sports nautiques',BN={kayak:'ton kayak',pedalo:'ton pédalo',cat:'le catamaran'};if(boat){talk(T,'Tu veux rendre '+BN[boat.type]+' ?',[{t:'Oui, merci !',f:endBoat},{t:'Pas encore'}]);return}
 const fl=flagOf();if(fl==='rouge'){talk(T,'Drapeau rouge aujourd\'hui : la mer est trop agitée, les embarcations restent sur le sable. Reviens un autre jour !',[{t:'Dommage, merci !'}]);return}
 talk(T,'¡Hola! Kayaks, pédalos, masque et tuba, catamaran : tout est inclus ! Qu\'est-ce qui te tente ?',[{t:'🛶 Un kayak',f:()=>startBoat('kayak')},{t:'🚲 Un pédalo',f:()=>startBoat('pedalo')},{t:'⛵ Le catamaran Hobie Wave',f:()=>fl==='jaune'?talk(T,'Avec le drapeau jaune, le vent est fort : le catamaran, c\'est seulement avec un moniteur. Prends plutôt un kayak ou un pédalo !',[{t:'D\'accord'}]):catIntro()},{t:'🤿 Masque et tuba au récif',f:()=>snorkel()},{t:'Pas aujourd\'hui'}])}
function catIntro(){talk('Luis, sports nautiques','Le Hobie Wave, c\'est parfait pour débuter : deux coques, une voile, et le vent fait le travail. Tiens bien la barre, et ne dépasse pas les bouées !',[{t:'⛵ ¡Vamos!',f:()=>startBoat('cat')}])}
function startBoat(type='kayak'){if(!coachN)return;const x=coachN.it.x,zs=B.shoreZ(x)-(type==='cat'?8:4);let g,pad=null;
 if(type==='kayak'){g=new THREE.Group();const hull=new THREE.Mesh(new THREE.CapsuleGeometry(.32,2.8,4,10).rotateX(Math.PI/2),mat('#f2b134',.5));hull.scale.y=.45;hull.position.y=.08;g.add(hull);
  const ck=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.1,14),mat('#222',.6));ck.position.y=.16;g.add(ck);pad=new THREE.Group();const sh=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,2.1,6).rotateZ(Math.PI/2),mat('#333',.4));pad.add(sh);[-1,1].forEach(sd=>{const bl=new THREE.Mesh(new THREE.BoxGeometry(.22,.02,.12),mat('#e4572e',.5));bl.position.x=sd*1.02;pad.add(bl)});pad.position.set(0,.75,.25);g.add(pad)}
 else if(type==='pedalo'){g=new THREE.Group();[-.65,.65].forEach(x2=>{const h=new THREE.Mesh(new THREE.CapsuleGeometry(.3,2.2,4,10).rotateX(Math.PI/2),mat('#ffffff',.4));h.scale.y=.6;h.position.set(x2,.12,0);g.add(h)});const dk=new THREE.Mesh(new THREE.BoxGeometry(1.6,.08,1.8),mat('#1f8fd6',.5));dk.position.y=.35;g.add(dk);const st=new THREE.Mesh(new THREE.BoxGeometry(1.4,.5,.12),mat('#1f8fd6',.5));st.position.set(0,.62,.75);g.add(st);
  const sl=new THREE.Mesh(new THREE.BoxGeometry(.9,.5,.9).translate(0,.25,0),mat('#f2c14e',.5));sl.position.set(.15,.4,-1.1);sl.rotation.x=-.25;g.add(sl)}
 else{g=B.makeCat('#ff6b4a');g.scale.setScalar(.82)}
 B.scene.add(g);boat={g,pad,ph:0,type};B.walk.pos.set(x,0,-zs);heading=Math.PI;cy=Math.PI;dist=Math.max(dist,type==='cat'?8:5);
 toast({kayak:'🛶 Tu montes dans le kayak ! Les flèches pour pagayer.',pedalo:'🚲 Tu montes dans le pédalo : pédale avec les flèches !',cat:'⛵ La voile se gonfle… Les flèches pour barrer, Maj pour prendre le vent !'}[type]+' Reviens au centre nautique pour rendre l\'embarcation.')}
function endBoat(){if(!boat)return;const tp=boat.type;B.scene.remove(boat.g);if(tp!=='cat')boat.g.traverse(o=>{if(o.isMesh)o.geometry.dispose()});boat=null;const x=coachN?coachN.x:B.walk.pos.x;B.walk.pos.set(x+1.5,0,coachN?coachN.z+1.5:B.walk.pos.z);award(tp==='cat'?'catamaran':tp==='pedalo'?'pedalo':'kayak');toast('Embarcation rendue : ¡gracias!')}
/* Récif en masque et tuba : un intérieur « sous l'eau » ajouté par le jeu */
let reefOK=false,reef=null;
function reefSetup(){if(reefOK||!B.IN_DEF||!B.IB)return;reefOK=true;
 B.IN_DEF.recif={n:'Récif de Bávaro (masque et tuba)',ph:[],note:'Récif imaginé pour le jeu : la barrière de corail au large de Bávaro existe, mais ces coraux et poissons sont illustratifs.'};
 B.IN_BUILD.recif=()=>{const b=B.IB(),W2=60,D=60;b.floor(W2,D,new THREE.MeshStandardMaterial({color:'#e8d8b0',roughness:1}));
  const cols=['#ff7a59','#f2c14e','#c2185b','#9b6bff','#2e8b57','#ff4fa0','#ffb27a'];for(let i=0;i<70;i++){const a=i*2.399,r=4+Math.sqrt(i)*3.2,x=Math.cos(a)*r,z=Math.sin(a)*r;const k=i%4,c=cols[i%cols.length];let m;
   if(k===0){m=new THREE.Mesh(new THREE.SphereGeometry(.6+(i%3)*.3,10,8),IMx(c));m.scale.y=.6}else if(k===1){m=new THREE.Group();for(let j=0;j<5;j++){const br=new THREE.Mesh(new THREE.CylinderGeometry(.06,.1,1.2,6),IMx(c));br.position.set(Math.cos(j)*.25,.6,Math.sin(j)*.25);br.rotation.set(Math.sin(j)*.5,0,Math.cos(j)*.5);m.add(br)}}
   else if(k===2){m=new THREE.Mesh(new THREE.CylinderGeometry(.5,.7,.6,10),IMx(c))}else{m=new THREE.Mesh(new THREE.ConeGeometry(.08,1.6,5),IMx('#3a8a4a'));m.position.y=.8}
   m.position.x=x;m.position.z=z;b.grp.add(m)}
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(W2,D).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:'#3fb6d4',transparent:true,opacity:.35,side:THREE.DoubleSide}));sea.position.y=4.2;b.grp.add(sea);
  b.zone(0,0,30,'Au-dessus du récif');return{...b,spawn:[0,24,0],bg:'#1d7f9c'}};}
function reefInside(IN){reef=null;if(IN.key!=='recif')return;IN.scene.fog=new THREE.Fog('#1d7f9c',10,60);const fish=[];const cols=['#f2c14e','#0d8ea6','#ff6b4a','#ffffff','#9b6bff','#2fd0e6'];
 for(let i=0;i<40;i++){const g=new THREE.Group();const c=cols[i%cols.length];const bd=new THREE.Mesh(new THREE.SphereGeometry(.18,8,6),IMx(c));bd.scale.set(.5,1,1.6);g.add(bd);const tl=new THREE.Mesh(new THREE.ConeGeometry(.12,.22,4),IMx(c));tl.rotation.x=-Math.PI/2;tl.position.z=-.3;g.add(tl);
  if(i%6===0){const st=new THREE.Mesh(new THREE.BoxGeometry(.37,.12,.12),IMx('#1a1a1a'));st.position.z=.05;g.add(st)}g.scale.setScalar(.7+(i%4)*.25);IN.scene.add(g);fish.push({g,r:3+(i%9)*2.2,a:i*.7,sp:(.25+(i%5)*.08)*(i%2?1:-1),y:.6+(i%5)*.5,cx:(i%3-1)*6,cz:(i%4-1.5)*5})}
 const tur=new THREE.Group();const sh=new THREE.Mesh(new THREE.SphereGeometry(.5,12,8),IMx('#6b5a2a'));sh.scale.y=.4;tur.add(sh);const hd=new THREE.Mesh(new THREE.SphereGeometry(.15,8,6),IMx('#8a9a5a'));hd.position.z=.55;tur.add(hd);IN.scene.add(tur);
 reef={fish,tur,seen:new Set(),t0:performance.now()}}
function updReef(dt,t){if(!reef)return;const p=B.walk.pos;reef.fish.forEach((f,i)=>{f.a+=f.sp*dt;const x=f.cx+Math.cos(f.a)*f.r,z=f.cz+Math.sin(f.a)*f.r;f.g.position.set(x,f.y+Math.sin(t+i)*.15,z);f.g.rotation.y=Math.atan2(-Math.sin(f.a)*Math.sign(f.sp),Math.cos(f.a)*Math.sign(f.sp))+Math.PI/2;if(Math.hypot(x-p.x,z-p.z)<2.5)reef.seen.add(i%6)});
 const ta=t*.08;reef.tur.position.set(Math.cos(ta)*12,1.4,Math.sin(ta)*12);reef.tur.rotation.y=-ta;if(Math.hypot(reef.tur.position.x-p.x,reef.tur.position.z-p.z)<4&&!reef.turSeen){reef.turSeen=1;toast('🐢 Une tortue de mer passe sous toi !');award('tortue')}
 if(reef.seen.size>=5&&!reef.fishDone){reef.fishDone=1;toast('🐠 Tu as vu 5 sortes de poissons tropicaux !')}if(performance.now()-reef.t0>20000)award('tuba')}
function snorkel(){const T='Luis, sports nautiques';talk(T,'Voici ton masque et ton tuba. Le récif est juste au large, au-dessus des coraux. Respire calmement par le tuba, et ne touche pas aux coraux !',[{t:'🤿 Aller au récif',f:()=>{reefSetup();B.enterInterior('recif',null);award('masque')}},{t:'Plus tard'}])}
function boatBlocked(x,z){const dr=-z-B.shoreZ(x);return dr>-1.2||dr<-190||x<-1800||x>1800}

/* ---------- Musique générée (merengue, bachata, spectacle) ---------- */
let mus=null;
function musicStart(style){musicStop();const c=SND.ctx;if(!c||!SND.on)return;const out=c.createGain();out.gain.value=0;out.connect(SND.nodes.master);out.gain.setTargetAtTime(.5,c.currentTime,.4);
 const P={merengue:{bpm:132,bass:[110,82.4,110,82.4,98,82.4,110,123.5],mel:[440,494,554,659,740]},bachata:{bpm:126,bass:[98,98,73.4,73.4,82.4,82.4,73.4,73.4],mel:[392,440,494,587,659]},show:{bpm:120,bass:[65.4,65.4,87.3,98,65.4,65.4,98,87.3],mel:[523,587,659,784,880]},kids:{bpm:112,bass:[130.8,98,110,98,130.8,98,110,123.5],mel:[523,587,659,698,784]}}[style]||{bpm:120,bass:[110],mel:[440]};
 const step=60/P.bpm/4;let next=c.currentTime+.1,i=0;
 const nz=(t,dur,f,v,type='highpass')=>{const s=c.createBufferSource();s.buffer=SND.noise;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+dur);s.connect(fl).connect(g).connect(out);s.start(t,Math.random()*2);s.stop(t+dur+.02)};
 const tone=(t,f,dur,v,type)=>{const o=c.createOscillator();o.type=type;o.frequency.value=f;const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0004,t+dur);o.connect(g).connect(out);o.start(t);o.stop(t+dur+.02)};
 const drum=(t,f,v)=>{const o=c.createOscillator();o.type='sine';o.frequency.setValueAtTime(f*2.2,t);o.frequency.exponentialRampToValueAtTime(f,t+.08);const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+.25);o.connect(g).connect(out);o.start(t);o.stop(t+.3)};
 const id=setInterval(()=>{while(next<c.currentTime+.15){const k=i%16;
  if(style==='bachata'){if(k%4===0)drum(next,k===12?90:60,.35);nz(next,.04,7000,k%2?.03:.06);if(k%2===0)tone(next,P.mel[(i*3+k)%P.mel.length]*(k%8===0?1:.5),.25,.07,'triangle')}
  else{if(k===0||k===8)drum(next,55,.4);if(k===6||k===14)drum(next,95,.3);nz(next,.05,6000,k%2?.025:.06);if(k%2===0&&style!=='kids')tone(next,P.mel[(i*5+k)%P.mel.length],.11,.05,'square');if(style==='kids'&&k%4===0)tone(next,P.mel[(i/4|0)%P.mel.length],.2,.07,'triangle')}
  if(k%4===0)tone(next,P.bass[(i/4|0)%P.bass.length],step*3.5,.16,'triangle');
  if(style==='show'&&(k===0||k===10)&&(i/16|0)%2===0)[1,1.26,1.5].forEach(m=>tone(next,P.bass[0]*4*m,.3,.04,'sawtooth'));
  next+=step;i++}},25);mus={id,out}}
function musicStop(){if(!mus)return;clearInterval(mus.id);const o=mus.out;try{o.gain.setTargetAtTime(0,SND.ctx.currentTime,.3);setTimeout(()=>{try{o.disconnect()}catch(e){}},1500)}catch(e){}mus=null}
function applause(){const c=SND.ctx;if(!c||c.state!=='running')return;for(let i=0;i<60;i++)blip('step',{at:Math.random()*3.2,hard:true,v:.05+Math.random()*.05,pan:Math.random()*1.6-.8})}

/* ---------- Douche dans la chambre ---------- */
function shower(){const f=$('#fade');if(f){f.hidden=false;f.style.opacity=1}const c=SND.ctx;let src=null;if(c&&c.state==='running'){src=c.createBufferSource();src.buffer=SND.noise;src.loop=true;const fl=c.createBiquadFilter();fl.type='bandpass';fl.frequency.value=2500;fl.Q.value=.5;const g=c.createGain();g.gain.value=.25;src.connect(fl).connect(g).connect(SND.nodes.master);src.start()}
 setTimeout(()=>{if(src)try{src.stop()}catch(e){}if(f)f.style.opacity=0;const sn=SUN();sn.v=Math.max(0,sn.v-20);save.wetAt=null;putSave();award('douche');toast('🚿 Ahhh… tout propre et frais ! Une tenue de soirée à la penderie, peut-être ?')},2600)}

/* ---------- Le Gran Teatro (intérieur ajouté par le jeu) ---------- */
const SHOWS=()=>{const inf=infoOf('gran teatro');return inf&&inf.h?inf.h.map(([l,a,b])=>[l,hm(a),hm(b)]):[['Spectacle enfants',1200,1260],['Grand spectacle',1290,1380]]};
function showNow(){const m=nowMin()%1440;return SHOWS().find(([l,a,b])=>m>=a&&m<b)||null}
function showNext(){const m=nowMin()%1440;const L=SHOWS();for(const s2 of L)if(m<s2[1])return s2;return L[0]}
let teatroOK=false,show=null;
function teatroSetup(){if(teatroOK||!B.IN_DEF||!B.IB)return;teatroOK=true;
 B.IN_DEF.teatro={n:'Gran Teatro Bávaro',ph:[],note:'Salle reconstituée pour le jeu : la salle réelle (1 400 places sur 2 niveaux) n\'a pas été photographiée ; disposition imaginée.'};
 B.IN_BUILD.teatro=()=>{const b=B.IB(),W2=36,D=30,H=12;b.floor(W2,D,new THREE.MeshStandardMaterial({color:'#5a1424',roughness:.95}));b.box(W2,.2,D,'#140c12',0,H,0,{solid:false});
  b.box(.4,H,D,'#2a1520',-W2/2,0,0);b.box(.4,H,D,'#2a1520',W2/2,0,0);b.box(W2,H,.4,'#2a1520',0,0,-D/2);b.box(W2,H,.4,'#2a1520',0,0,D/2);
  const sz=-D/2+4.5;b.box(22,1.2,8,'#2b2320',0,0,sz);b.box(22,.06,8,'#6b4a2a',0,1.2,sz,{solid:false});b.box(24,H-8,.5,'#7a1f2e',0,8,sz+4.2,{solid:false});
  [-11.5,11.5].forEach(x=>b.box(1.2,8,1.2,'#c9962e',x,0,sz+4.1));
  const curt=[];[-1,1].forEach(sd=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(11,7.4,1,1),new THREE.MeshStandardMaterial({color:'#b0102a',roughness:.7,side:THREE.DoubleSide}));m.position.set(sd*5.5,1.2+3.7,sz+3.95);b.grp.add(m);curt.push(m)});
  b.sign('GRAN TEATRO BÁVARO',10,1.2,0,9.4,sz+4.5,0,{bg:'#7a1f2e',font:'800 90px Georgia, serif'});
  const seatG=new THREE.BoxGeometry(.55,.45,.5),backG=new THREE.BoxGeometry(.55,.6,.08),seats=[];const rows=8;let n=0;for(let r=0;r<rows;r++){const R=9+r*1.3,N=Math.floor(R*2.1/.72);for(let j=0;j<N;j++){const a=-1.05+2.1*j/(N-1);if(Math.abs(a)<.07)continue;seats.push({x:Math.sin(a)*R,z:sz+4+Math.cos(a)*R,yaw:Math.PI+a})}}
  const im=new THREE.InstancedMesh(seatG,IMx('#a3162b'),seats.length),ib=new THREE.InstancedMesh(backG,IMx('#a3162b'),seats.length),mm=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),one=new THREE.Vector3(1,1,1);
  seats.forEach((st,i)=>{e.set(0,st.yaw,0);q.setFromEuler(e);mm.compose(new THREE.Vector3(st.x,.22,st.z),q,one);im.setMatrixAt(i,mm);const off=new THREE.Vector3(0,0,-.28).applyQuaternion(q);mm.compose(new THREE.Vector3(st.x+off.x,.6,st.z+off.z),q,one);ib.setMatrixAt(i,mm)});b.grp.add(im,ib);
  /* public : silhouettes simples */
  const occ=seats.filter((_,i)=>(i*7919)%10<6&&i%9!==4);const bodyI=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.2,.45,3,8),IMx('#ffffff'),occ.length),headI=new THREE.InstancedMesh(new THREE.SphereGeometry(.13,8,6),IMx('#ffffff'),occ.length);const cc=new THREE.Color();
  occ.forEach((st,i)=>{e.set(0,st.yaw,0);q.setFromEuler(e);mm.compose(new THREE.Vector3(st.x,.85,st.z),q,one);bodyI.setMatrixAt(i,mm);bodyI.setColorAt(i,cc.set(CLOTH[i%CLOTH.length]));mm.compose(new THREE.Vector3(st.x,1.32,st.z),q,one);headI.setMatrixAt(i,mm);headI.setColorAt(i,cc.set(SKINS[(i*3)%SKINS.length]));st.occ=true});b.grp.add(bodyI,headI);
  [[-W2/2+3,D/2-3],[W2/2-3,D/2-3]].forEach(([x,z])=>{b.box(3.4,1.1,1,'#3a2a20',x,0,z);b.box(3.6,.08,1.2,'#d9c9a8',x,1.1,z,{solid:false});b.sign('Bar du théâtre',2.6,.45,x,2.4,z-.6,0,{bg:'#c9962e',font:'700 70px Figtree, Arial'})});
  const spots=[];['#ff4fa0','#4fc3ff','#ffd24f','#9b6bff'].forEach((c,i)=>{const cone=new THREE.Mesh(new THREE.ConeGeometry(2.2,9,20,1,true),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));cone.position.set(-7.5+i*5,1.2+4.5,sz);b.grp.add(cone);spots.push(cone)});
  b.zone(0,sz,7,'Scène');b.zone(0,sz+12,9,'Salle (1 400 places dans la vraie salle)');b.zone(-W2/2+3,D/2-3,3,'Bar du théâtre');
  return{...b,spawn:[0,D/2-2.5,0],bg:'#140c12',dark:true,curt,seats,spots,stageZ:sz}};
 const prev=B.getInFor();B.setInFor(it=>{const n=(it&&it.name)||'';if(B.mode==='jeu'&&/^Gran Teatro/.test(n))return['teatro'];if(B.mode==='jeu'&&/^Palace — block [1-6]$/.test(n))return['couloir'];if(B.mode==='jeu'&&/^U-Spa/.test(n))return['spa'];if(B.mode==='jeu'&&/^Casino and nightclub/.test(n))return['casino','disco','xone'];return prev(it)})}
const IMxC={};function IMx(c){return IMxC[c]||(IMxC[c]=new THREE.MeshStandardMaterial({color:c,roughness:.85}))}
function teatroInside(IN){show=null;['#banner','#jeuObj'].forEach(q=>{const e=$(q);if(e)e.style.visibility=''});if(IN.key!=='teatro')return;const blt=IN.scene.children.find(o=>o.isGroup);/* retrouve les rideaux et projecteurs */
 const B2=IN;B2.extra=IN.scene.userData;const grp=IN.scene.children.find(o=>o.type==='Group');const curt=[],spots=[];grp.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.material.color&&o.material.color.getHexString()==='b0102a')curt.push(o);if(o.isMesh&&o.geometry.type==='ConeGeometry')spots.push(o)});
 const sz=-30/2+4.5,seats=[];const rows=8;for(let r=0;r<rows;r++){const R=9+r*1.3,N=Math.floor(R*2.1/.72);for(let j=0;j<N;j++){const a=-1.05+2.1*j/(N-1);if(Math.abs(a)<.07)continue;seats.push({x:Math.sin(a)*R,z:sz+4+Math.cos(a)*R,yaw:Math.PI+a})}}
 seats.forEach((st,i)=>{st.occ=(i*7919)%10<6&&i%9!==4});show={curt,spots,seats,sz,t:-1,dancers:[],title:''};
 const w=npc('in','tbar','Serveur du théâtre',{skin:'#6e432c',hair:'court',hairC:'#1b1612',col:'#ffffff',h:1.75,b:1},-36/2+3,30/2-2.1,Math.PI,()=>barMenu({name:'Bar du Gran Teatro',short:'Bar du théâtre'}));w.r=3;w.bar=1;IN.scene.add(w.a.g)}
function teatroSeat(){if(!show)return null;const p=B.walk.pos;let best=null,bd=1.1;for(const st of show.seats){if(st.occ)continue;const d=Math.hypot(st.x-p.x,st.z-p.z);if(d<bd){bd=d;best=st}}return best}
function sitTheatre(st){seated={x:st.x,z:st.z,yaw:st.yaw,seatY:.45,kind:'chair',chairRef:st,table:{x:0,z:show.sz}};st.occ=true;B.walk.pos.set(st.x,0,st.z);heading=st.yaw+Math.PI;cy=st.yaw+Math.PI;cp=.25;distCur=2.6;
 const now=showNow();if(now)startShow(now[0]);else{const nx=showNext();talk('Gran Teatro','Le prochain spectacle : '+nx[0].toLowerCase()+' à '+hhmm(nx[1])+'. '+(CLK().mode==='reel'?'Reviens à ce moment-là !':'Tu veux attendre ici ?'),CLK().mode==='reel'?[{t:'D\'accord'}]:[{t:'⏩ Attendre le spectacle',f:()=>{setClock(null,nx[1]+1);setTimeout(()=>{if(seated&&show)startShow(nx[0])},600)}},{t:'Non merci'}])}}
function startShow(kind){if(!show||show.t>=0)return;show.t=0;show.kids=/enfant/i.test(kind);show.title=kind;musicStart(show.kids?'kids':'show');toast('🎭 Les lumières baissent… '+kind+' !');
 const IN=B.INSIDE;for(let i=0;i<8;i++){const a=makeAvatar(cleanCfg({skin:SKINS[(i*2)%7],hair:['chignon','long','court','queue'][i%4],hairC:HAIRC[i%3][0],outfit:show.kids?['plage','sport'][i%2]:['robe','soiree'][i%2],col:['#ff4fa0','#f2c14e','#0d8ea6','#ff6b4a','#9b6bff','#2e8b57','#ffffff','#c2185b'][i],h:TAILLES[i%3][0],b:.88,hat:show.kids&&i%2?'paille':'aucun'}));
  if(!show.kids){const pl=new THREE.Group();for(let k=0;k<5;k++){const f=new THREE.Mesh(new THREE.ConeGeometry(.06,.6,6),mat(['#ff4fa0','#f2c14e','#0d8ea6','#ffffff','#ff6b4a'][k],.6));f.position.set((k-2)*.09,.35,-.02);f.rotation.z=(k-2)*.25;pl.add(f)}pl.position.y=.05*a.H;a.head.add(pl)}
  a.g.position.set(-7+i*2,1.2,show.sz+(i%2?1:-.5));a.g.rotation.y=0;IN.scene.add(a.g);show.dancers.push(a)}}
function updShow(dt,t){if(!show)return;const S=show;const hideUI=S.t>=0&&!S.end;['#banner','#jeuObj'].forEach(q=>{const e=$(q);if(e)e.style.visibility=hideUI?'hidden':''});
 if(S.t<0){S.curt.forEach((c,i)=>{c.position.x+=((i?5.5:-5.5)-c.position.x)*Math.min(1,dt*2)});return}
 S.t+=dt;const T=S.t,open=T>3&&T<48,ph=T<18?1:T<34?2:3;
 S.curt.forEach((c,i)=>{const tgt=open?(i?11.5:-11.5):(i?5.5:-5.5);c.position.x+=(tgt-c.position.x)*Math.min(1,dt*1.2)});
 S.spots.forEach((sp,i)=>{sp.material.opacity=open?.18+.1*Math.sin(t*3+i):0;sp.rotation.z=Math.sin(t*1.3+i)*.25});
 S.dancers.forEach((a,i)=>{const b2=t*(ph===2?2.4:2.1)+i*.4,s2=Math.sin(b2*Math.PI);a.legs[0].rotation.x=s2*.5;a.legs[1].rotation.x=-s2*.5;a.body.position.y=Math.abs(s2)*.06;
  if(ph===1){a.arms[0].rotation.set(-1.2,0,-.4+s2*.3);a.arms[1].rotation.set(-1.2,0,.4+s2*.3);a.g.rotation.y=Math.sin(t*.8+i)*.5}
  else if(ph===2){a.arms[0].rotation.set(0,0,-2.4-s2*.2);a.arms[1].rotation.set(0,0,2.4+s2*.2);a.g.position.x=-7+i*2+Math.sin(t*.9+i*.7)*1.3;a.g.rotation.y=t*2+i}
  else{a.arms[0].rotation.set(0,0,-2.8);a.arms[1].rotation.set(0,0,2.8);a.g.rotation.y=0;a.g.position.x=-7+i*2}});
 if(ph===3&&!S.conf){S.conf=true;const N=500,pos=new Float32Array(N*3),col=new Float32Array(N*3),cc=new THREE.Color();for(let i=0;i<N;i++){pos.set([(Math.random()-.5)*24,10+Math.random()*6,S.sz+Math.random()*16],i*3);cc.set(['#ff4fa0','#f2c14e','#0d8ea6','#ffffff','#ff6b4a'][i%5]);col.set([cc.r,cc.g,cc.b],i*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));S.confP=new THREE.Points(g,new THREE.PointsMaterial({size:.18,vertexColors:true}));B.INSIDE.scene.add(S.confP)}
 if(S.confP){const a=S.confP.geometry.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i+1]=Math.max(.05,a[i+1]-2.2*dt);a[i]+=Math.sin(t*3+i)*.01}S.confP.geometry.attributes.position.needsUpdate=true}
 if(T>44&&!S.clap){S.clap=true;musicStop();applause();toast('👏 Bravo ! Le public applaudit.')}
 if(T>50&&!S.end){S.end=true;award('spectacle');invEvent('show');S.dancers.forEach(a=>disposeAvatar(a));S.dancers=[];talk('Gran Teatro','Quel spectacle ! '+(S.kids?'Les enfants ont adoré.':'Musique, plumes et confettis : une vraie soirée à la Las Vegas.')+' Les bars du théâtre restent ouverts.',[{t:'¡Bravo!'}])}}

/* ---------- Cours de merengue / bachata ---------- */
const DANCE=[20*60,45];/* horaire du jeu (inventé) */
let danceN=null,couples=[];
function danceOn(){const m=nowMin()%1440;return m>=DANCE[0]&&m<DANCE[0]+DANCE[1]}
const danceStyle=()=>jourNo()%2?'merengue':'bachata';
function danceSetup(){if(!anim)return;const n0=anim.n;const ox=n0.x-anim.dir[0]*6,oz=n0.z+anim.dir[1]*6;
 danceN=npc('out','yanet','Yanet, prof de danse',{skin:'#9b6244',hair:'queue',hairC:'#1b1612',col:'#c2185b',outfit:'robe',h:1.68,b:.88},ox,oz,Math.atan2(n0.x-ox,n0.z-oz)+Math.PI,()=>danceTalk());danceN.r=6;danceN.danceT=1;B.scene.add(danceN.a.g)}
function danceTalk(){const T='Yanet, prof de danse',st=danceStyle();if(danceOn())talk(T,'¡Hola, '+who()+'! Ce soir, c\'est '+st+' ! Je te montre les pas : à gauche, à droite, un tour, et les hanches ! ¿Bailamos?',[{t:'¡Vamos a bailar!',f:startDance},{t:'Je regarde d\'abord'}]);
 else talk(T,'Le cours de danse, c\'est tous les soirs à 20 h, ici près de la piscine : merengue un soir, bachata le lendemain. ¡Te espero!',[{t:'¡Hasta luego!'}])}
function startDance(){const st=danceStyle();musicStart(st);rhythm({title:'💃 Cours de '+st+' avec Yanet',cues:['Pas à gauche !','Les hanches !','Un tour !','Pas à droite !'],n:20,gap:st==='merengue'?.9:1.1,onPose:i=>setPose(i),onEnd:(sc)=>{musicStop();if(sc>=50)award('danse');talk('Yanet, prof de danse',sc>=85?'¡Wepa! '+sc+' % : tu danses comme un Dominicain !':sc>=50?'¡Muy bien! '+sc+' %. Tu es prêt pour la discothèque !':sc+' %… ¡Poco a poco! Reviens demain, on recommence.',[{t:'¡Gracias, Yanet!'}])}})}
function updDance(t){if(!danceN)return;const on=danceOn(),A=danceN.a.arms;if(on){const s2=Math.sin(t*4.4);A[0].rotation.set(-1,0,-.5+s2*.2);A[1].rotation.set(-1,0,.5-s2*.2);danceN.a.legs[0].rotation.x=s2*.35;danceN.a.legs[1].rotation.x=-s2*.35;danceN.a.body.rotation.y=Math.sin(t*2.2)*.3}
 const want=on?4:0;if(couples.length!==want*2){couples.forEach(a=>disposeAvatar(a));couples=[];for(let i=0;i<want;i++)for(let k=0;k<2;k++){const a=makeAvatar(cleanCfg({skin:SKINS[(i*2+k*3)%7],hair:k?['long','chignon','queue','tresses'][i]:['court','rase','court','boucles'][i],hairC:HAIRC[(i+k)%5][0],outfit:k?'robe':'soiree',col:CLOTH[(i*3+k*5)%10],h:k?1.62:1.8,b:1}));
   const bx=danceN.x+Math.cos(i*1.57)*4+(k?.35:-.35),bz=danceN.z+Math.sin(i*1.57)*4;a.g.position.set(bx,0,bz);a.base=[bx,bz,i,k];B.scene.add(a.g);couples.push(a)}}
 if(on)couples.forEach(a=>{const[bx,bz,i,k]=a.base,s2=Math.sin(t*4.4+i);a.legs[0].rotation.x=s2*.35;a.legs[1].rotation.x=-s2*.35;const r=t*.6+i;a.g.position.set(bx+Math.cos(r)*.25*(k?1:-1),0,bz+Math.sin(r)*.25*(k?1:-1));a.g.rotation.y=r+(k?Math.PI:0)+Math.PI/2;a.arms[0].rotation.set(-1.3,0,-.3);a.arms[1].rotation.set(-1.3,0,.3)})}
function danceClear(){couples.forEach(a=>disposeAvatar(a));couples=[];danceN=null}

/* ---------- Les étoiles sur la plage ---------- */
let gaze=null;
function canGaze(){if(B.INSIDE||nightK<.6||lying||seated||boat)return false;const p=B.walk.pos,zd=-p.z,dr=zd-B.shoreZ(p.x);return dr>2&&dr<B.sandZ(p.x)-B.shoreZ(p.x)}
function startGaze(){heading=Math.PI;['#labels','#banner','#jeuObj'].forEach(q=>{const e=$(q);if(e)e.style.visibility='hidden'});gaze={t0:performance.now(),shoot:performance.now()+3000,lines:[]};toast('✨ Tu t\'allonges sur le sable tiède. Écoute les vagues… Bouge pour te relever.')}
function endGaze(){if(!gaze)return;['#labels','#banner','#jeuObj'].forEach(q=>{const e=$(q);if(e)e.style.visibility=''});gaze.lines.forEach(l=>{B.scene.remove(l.m);l.m.geometry.dispose()});gaze=null;av.body.rotation.x=0;av.body.position.set(0,0,0)}
function updGaze(dt){if(!gaze)return;const now=performance.now(),cam=B.persp.position;
 if(now>gaze.shoot){gaze.shoot=now+4000+Math.random()*6000;const a=Math.random()*6.28,el=.9+Math.random()*.4,R=3000,o=new THREE.Vector3(Math.cos(a)*Math.cos(el),Math.sin(el),Math.sin(a)*Math.cos(el)).multiplyScalar(R).add(cam);const d=new THREE.Vector3(Math.random()-.5,-.25,Math.random()-.5).normalize().multiplyScalar(420);
  const g=new THREE.BufferGeometry().setFromPoints([o.clone(),o.clone().add(d)]);const m=new THREE.Line(g,new THREE.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:1,fog:false}));B.scene.add(m);gaze.lines.push({m,t:1.2,d})}
 gaze.lines=gaze.lines.filter(l=>{l.t-=dt;l.m.position.addScaledVector(l.d,dt*1.3);l.m.material.opacity=Math.max(0,l.t/1.2);if(l.t<=0){B.scene.remove(l.m);l.m.geometry.dispose();if(!gaze.seen){gaze.seen=1;toast('🌠 Une étoile filante ! Fais un vœu…')}return false}return true});
 if(now-gaze.t0>15000)award('etoiles')}

/* ---------- La chambre : femme de chambre, mini-frigo, serviette-animal, pourboire ---------- */
const ROOMS=()=>{const s=save||{};if(!s.room)s.room={svc:0,fridge:null,tip:null,thanks:null,open:false};return s.room};
const svcDay=()=>{const h=nowMin()/60%24;return h>=12?jourNo():jourNo()-1};
const FRIDGE0=()=>({eau:2,gaz:2,biere:2,jus:1});
const FRIDGE_N={eau:['Bouteille d\'eau','#e8f4f6'],gaz:['Boisson gazeuse','#3a1e12'],biere:SANS?['Jus d\'ananas','#f6d64a']:['Bière dominicaine','#f2b134'],jus:['Jus de fruits','#ffa53a']};
function roomService(){const r=ROOMS(),d=Math.max(1,svcDay());if(r.svc>=d)return;const first=!r.svc;r.svc=d;r.fridge=FRIDGE0();if(r.tip&&r.tip.day<d){r.thanks={day:d,amt:r.tip.amt};award('pourboire');r.tip=null}putSave();
 if(!first)setTimeout(()=>toast('🧹 La femme de chambre est passée : lit fait, serviettes changées, mini-frigo rempli !'),900)}
function towelAnimal(g,d){const wt=mat('#ffffff',.95),k=((d-1)%6+6)%6;const S=(r,x,y,z,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),wt);m.position.set(x,y,z);m.scale.set(sx,sy,sz);g.add(m);return m};const eye=(x,y,z)=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.018,6,5),mat('#1a1410',.4));e.position.set(x,y,z);g.add(e)};
 g.userData.animal=['Cygne','Éléphant','Cœur de deux cygnes','Tortue','Crabe','Singe'][k];
 if(k===0||k===2){const sw=(ox,ry)=>{const b=S(.16,ox,0,0,1,.55,1.5);const n=new THREE.Mesh(new THREE.TorusGeometry(.12,.035,6,14,Math.PI*1.2),wt);n.position.set(ox,.12,.12);n.rotation.y=Math.PI/2+ry;g.add(n);const h=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),mat('#e86a4a'));h.position.set(ox+Math.sin(ry)*.05,.24,.27);g.add(h)};if(k===0)sw(0,0);else{sw(-.13,.5);sw(.13,-.5)}}
 else if(k===1){S(.2,0,.05,0,1.2,.9,1.4);S(.12,0,.14,.26);const tr=new THREE.Mesh(new THREE.CylinderGeometry(.03,.045,.2,8),wt);tr.position.set(0,.05,.36);tr.rotation.x=1.2;g.add(tr);[-1,1].forEach(sd=>{const e=S(.09,sd*.13,.15,.2,.3,1,.9)});eye(-.05,.18,.36);eye(.05,.18,.36)}
 else if(k===3){S(.2,0,.02,0,1.2,.45,1.3);S(.07,0,.04,.28);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>S(.05,a*.18,0,b*.15,1.4,.4,1));eye(-.03,.07,.33);eye(.03,.07,.33)}
 else if(k===4){S(.17,0,.03,0,1.5,.55,1);[-1,1].forEach(sd=>{S(.07,sd*.3,.04,.14,1.2,.6,1);for(let i=0;i<3;i++)S(.03,sd*(.14+i*.05),0,-.12-i*.02,1,.6,2)});eye(-.05,.12,.12);eye(.05,.12,.12)}
 else{S(.15,0,.05,0,1,.8,1);S(.1,0,.2,.06);[-1,1].forEach(sd=>S(.04,sd*.1,.22,.06));eye(-.035,.22,.15);eye(.035,.22,.15);const sg=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),mat('#1a1410',.4));sg.position.set(.02,.35,.1);sg.scale.set(1.4,.5,1);g.add(sg)}
 const pet=new THREE.Group();for(let i=0;i<7;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.035,6,5),mat(i%2?'#e8344a':'#ff7a8a'));p.position.set(Math.cos(i)*.3,0,Math.sin(i)*.3-.05);pet.add(p)}g.add(pet)}
let fridgeM=null;
function roomExtras(IN){tubSetup(IN);roomCoffee(IN);const r=ROOMS();const fz=new THREE.Group();const body=new THREE.Mesh(new THREE.BoxGeometry(.5,.62,.5),mat('#f1f1ef',.4));body.position.y=.31;fz.add(body);
 const door=new THREE.Group();const dm=new THREE.Mesh(new THREE.BoxGeometry(.5,.6,.04),mat('#e4e4e2',.35));dm.position.set(.25,.31,0);door.add(dm);const hd=new THREE.Mesh(new THREE.BoxGeometry(.03,.25,.03),mat('#888',.3));hd.position.set(.45,.33,.03);door.add(hd);door.position.set(-.25,0,.27);fz.add(door);
 const inside=new THREE.Group();fz.add(inside);fz.position.set(-1.95,0,-.1);fz.rotation.y=Math.PI/2;IN.scene.add(fz);fridgeM={fz,door,inside};fillFridge();
 if(r.thanks&&r.thanks.day===svcDay()){const cv=document.createElement('canvas');cv.width=256;cv.height=160;const g2=cv.getContext('2d');g2.fillStyle='#fffdf6';g2.fillRect(0,0,256,160);g2.fillStyle='#2b4a6b';g2.font='italic 30px Georgia';g2.textAlign='center';g2.fillText('¡Muchas gracias!',128,62);g2.font='22px Georgia';g2.fillText('Bonne journée — Marisol',128,108);g2.fillText('♥',128,140);
  const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const card=new THREE.Mesh(new THREE.BoxGeometry(.3,.005,.19),new THREE.MeshStandardMaterial({map:tx}));card.position.set(.6,.73,1.25);card.rotation.y=-.3;IN.scene.add(card)}}
function fillFridge(){if(!fridgeM)return;const r=ROOMS(),f=r.fridge||{};fridgeM.inside.clear();let i=0;Object.entries(f).forEach(([k,n])=>{for(let j=0;j<n;j++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.17,10),mat(FRIDGE_N[k][1],.3));b.position.set(-.16+(i%5)*.08,.15+((i/5)|0)*.25,.05);fridgeM.inside.add(b);i++}})}
function fridgeMenu(){const r=ROOMS(),f=r.fridge||{};fridgeM&&(fridgeM.door.rotation.y=-1.6);const items=Object.entries(f).filter(([k,n])=>n>0);
 if(!items.length){talk('Mini-frigo','Il est vide ! La femme de chambre le remplira demain, après midi.',[{t:'Fermer',f:closeFridge}]);return}
 talk('Mini-frigo','Il fait bien frais là-dedans ! La femme de chambre le remplit chaque jour. Tu prends quoi ?',items.map(([k,n])=>({t:FRIDGE_N[k][0]+' ('+n+')',f:()=>{f[k]--;const c=CARN(),nm=FRIDGE_N[k][0];if(!c.drinks.includes(nm))c.drinks.push(nm);Q().drinkC=FRIDGE_N[k][1];drinkUntil=performance.now()+120000;putSave();rebuild();fillFridge();award('frigo');closeFridge();toast('🧊 '+nm+' bien froide, ahhh !')}})).concat([{t:'Rien, je referme',f:closeFridge}]))}
function closeFridge(){if(fridgeM)fridgeM.door.rotation.y=0}
function tipMenu(){const r=ROOMS();if(r.tip){talk('Pourboire','Tu as déjà laissé '+usd(r.tip.amt)+' sur l\'oreiller pour Marisol, la femme de chambre.',[{t:'Parfait'}]);return}
 talk('Pourboire','Laisser un petit pourboire sur l\'oreiller pour la femme de chambre ?',[1,2,5].map(a=>({t:usd(a),f:()=>{if(!spend(a,'Pourboire femme de chambre','pourboire')){talk('Pourboire','Il te manque de l\'argent de poche.');return}r.tip={day:jourNo(),amt:a};putSave();toast('💵 '+usd(a)+' posés sur l\'oreiller. Elle les trouvera demain en faisant la chambre.')}})).concat([{t:'Pas aujourd\'hui'}]))}

/* ---------- Mode photo et album de cartes postales ---------- */
const PH_KEY='bbp-jeu-photos-v1';
function photos(){try{return JSON.parse(localStorage.getItem(PH_KEY)||'[]')}catch(e){return[]}}
function savePhotos(L){for(let n=L.length;n>0;n--){try{localStorage.setItem(PH_KEY,JSON.stringify(L.slice(-n)));return n}catch(e){}}return 0}
let photoM=null,photoPose=null;
function photoMode(){if(photoM||dlg)return;photoM=true;paused=true;const hide=['#modeBar','#banner','#jeuObj','#jeuTalk','#enterBox','#labels','#mini','#reel','.brand'];hide.forEach(q=>document.querySelectorAll(q).forEach(e=>{e.dataset.phv=e.style.visibility;e.style.visibility='hidden'}));
 const el=document.createElement('div');el.id='jeuPh';el.className='panel';el.style.cssText='position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:30;padding:10px 12px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:calc(100vw - 16px)';
 el.innerHTML='<span style="width:100%;text-align:center;font-size:13px;color:var(--mut)">Glisse pour cadrer, molette pour zoomer, choisis une pose.</span><button class="b" data-p="0">👋 Salut</button><button class="b" data-p="1">🙌 Bras en l\'air</button><button class="b" data-p="2">💪 Les biceps</button><button class="b" data-p="3">🧍 Naturel</button><button class="b pri" id="phGo">📸 Clic !</button><button class="b" id="phX">Annuler</button>';
 document.body.appendChild(el);el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{photoPose=+b.dataset.p;if(photoPose===3)photoPose=null});el.querySelector('#phX').onclick=endPhoto;el.querySelector('#phGo').onclick=snap}
function endPhoto(){const el=$('#jeuPh');if(el)el.remove();document.querySelectorAll('[data-phv]').forEach(e=>{e.style.visibility=e.dataset.phv||'';delete e.dataset.phv});photoM=false;photoPose=null;paused=false;bar()}
function placeName(){const IN=B.INSIDE;if(IN)return IN.def.n;const f=B.nearby(1,80)[0];const p=B.walk.pos,zd=-p.z,dr=zd-B.shoreZ(p.x);if(dr<B.sandZ(p.x)-B.shoreZ(p.x)&&dr>-5)return'Playa Bávaro';return f&&f.d<80?f.it.name.replace(/\s*\([A-Z]\)$/,''):'Barceló Bávaro Palace'}
function snap(){const sc=B.INSIDE?B.INSIDE.scene:B.scene;B.renderer.render(sc,B.persp);const src=B.renderer.domElement;const W=640,H=420,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 g.fillStyle='#fffdf8';g.fillRect(0,0,W,H);const iw=W-24,ih=H-74,ar=src.width/src.height;let sw=src.width,sh=src.height,sx=0,sy=0;if(ar>iw/ih){sw=src.height*iw/ih;sx=(src.width-sw)/2}else{sh=src.width*ih/iw;sy=(src.height-sh)/2}g.drawImage(src,sx,sy,sw,sh,12,12,iw,ih);
 const place=placeName(),cap='¡Saludos desde Punta Cana! · '+place+' · Jour '+jourNo()+' · '+hhmm(nowMin());g.fillStyle='#0d8ea6';g.font='italic 700 24px Georgia';g.fillText('¡Saludos desde Punta Cana!',16,H-30);g.fillStyle='#6b6b6b';g.font='16px Arial';g.fillText(place+' · Jour '+jourNo()+' · '+hhmm(nowMin()),16,H-10);
 const d=cv.toDataURL('image/jpeg',.72);const L=photos();L.push({d,cap,place,day:jourNo()});const kept=savePhotos(L);questEv('photo');try{DL().ph++}catch(e){}const f=$('#fade');if(f){f.style.background='#fff';f.hidden=false;f.style.opacity=1;setTimeout(()=>{f.style.opacity=0;setTimeout(()=>f.style.background='',400)},120)}blip('step',{hard:true,v:.15});
 const c=CARN();c.phPlaces=c.phPlaces||[];if(!c.phPlaces.includes(place))c.phPlaces.push(place);putSave();award('photo1');if(c.phPlaces.length>=5)award('photographe');const h=nowMin()/60%24;if(/Playa/.test(place)&&h>=17.6&&h<18.8)award('cartepostale');
 toast(kept<L.length?'📸 Photo ajoutée ! (album plein : les plus anciennes sont retirées)':'📸 Photo ajoutée à ton album ('+Math.min(kept,L.length)+').');endPhoto()}
function applyPhotoPose(A){if(photoPose==null)return;if(photoPose===0){A[1].rotation.set(0,0,2.6+Math.sin(performance.now()/120)*.25)}else if(photoPose===1){A[0].rotation.set(0,0,-2.7);A[1].rotation.set(0,0,2.7)}else if(photoPose===2){A[0].rotation.set(0,0,-1.5);A[1].rotation.set(0,0,1.5)}}
function album(){const L=photos();const el=document.createElement('div');el.id='jeuAlb';el.style.cssText='position:fixed;inset:0;z-index:32;display:grid;place-items:center;padding:12px;background:rgba(8,40,45,.6)';
 el.innerHTML='<div class="panel" style="max-width:860px;width:100%;max-height:calc(100dvh - 24px);overflow:auto;padding:16px 18px"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font:650 24px Outfit,sans-serif">📸 Album de cartes postales</h2><button class="b" id="alX">✕</button></div><div id="alG" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;margin-top:12px"></div></div>';
 document.body.appendChild(el);const G=el.querySelector('#alG');if(!L.length)G.textContent='Aucune photo pour l\'instant : utilise le bouton 📷 Photo pendant ton séjour !';
 L.slice().reverse().forEach(p=>{const a=document.createElement('a');a.href=p.d;a.download='punta-cana-jour'+p.day+'.jpg';a.title='Télécharger';const im=document.createElement('img');im.src=p.d;im.alt=p.cap;im.style.cssText='width:100%;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.2)';const sp=document.createElement('small');sp.textContent=p.place+' · jour '+p.day;sp.style.color='var(--mut)';a.append(im,sp);a.style.cssText='display:grid;gap:4px;color:inherit;text-decoration:none';G.appendChild(a)});
 const close=()=>el.remove();el.querySelector('#alX').onclick=close;el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')close()});el.querySelector('#alX').focus()}

/* ---------- Coquillages et pélicans ---------- */
const SHELLS=[['Porcelaine tachetée','#e9d3b0'],['Murex','#f2e6d8'],['Olive','#cbb38f'],['Coque','#f0c9a8'],['Peigne','#f28f6b'],['Turritelle','#d9c2a0'],['Dollar des sables','#efe7d4']];
let shellObjs=[],shellDay=-1,shellT=9,birds=null;
const SHL=()=>{const s=save||{};if(!s.shells)s.shells={day:0,got:[]};return s.shells};
function shellGeo(k){if(k===5)return new THREE.ConeGeometry(.03,.12,8).rotateZ(Math.PI/2);if(k===6)return new THREE.CylinderGeometry(.05,.05,.01,16);if(k===4){const g=new THREE.SphereGeometry(.05,10,6,0,Math.PI*2,0,Math.PI/2);g.scale(1,.35,1);return g}const g=new THREE.SphereGeometry(.04,10,8);g.scale(1.4,.6,1);return g}
function updShells(dt){shellT+=dt;if(shellT<1)return;shellT=0;const d=jourNo(),S=SHL();if(S.day!==d){S.day=d;S.got=[]}
 const p=B.walk.pos,px=p.x,h=nowMin()/60%24;if(d!==shellDay){shellObjs.forEach(o=>{B.scene.remove(o.m);o.m.geometry.dispose()});shellObjs=[];shellDay=d}
 for(let i=0;i<90;i++){const x=-750+(hashI(i,d*3+1)/100)*1700+((hashI(i,d+11)%10)-5);const near=Math.abs(x-px)<70;let o=shellObjs.find(o=>o.i===i);const gone=S.got.includes(i)||(h>=10&&hashI(i,d+5)<45)||nightK>.7;
  if(near&&!gone&&!o){const k=hashI(i,d+7)%7,zs=B.shoreZ(x)+1.5+(hashI(i,d+9)%90)/10;const m=new THREE.Mesh(shellGeo(k),mat(SHELLS[k][1],.6));m.position.set(x,.03,-zs);m.rotation.y=i;m.castShadow=true;B.scene.add(m);shellObjs.push({i,k,m,x,z:-zs})}
  else if(o&&(!near||gone)){B.scene.remove(o.m);o.m.geometry.dispose();shellObjs.splice(shellObjs.indexOf(o),1)}}}
function nearShell(){const p=B.walk.pos;let best=null,bd=1.4;for(const o of shellObjs){const d=Math.hypot(o.x-p.x,o.z-p.z);if(d<bd){bd=d;best=o}}return best}
function pickShell(o){const S=SHL(),c=CARN();S.got.push(o.i);B.scene.remove(o.m);o.m.geometry.dispose();shellObjs.splice(shellObjs.indexOf(o),1);c.shells=c.shells||[];const nm=SHELLS[o.k][0],isNew=!c.shells.includes(nm);if(isNew)c.shells.push(nm);c.shellN=(c.shellN||0)+1;putSave();questEv('shell');
 toast('🐚 '+nm+(isNew?' : nouveau dans ta collection ('+c.shells.length+'/7) !':' : tu en as déjà un.'));if(c.shells.length>=7)award('coquillages');else award('coquillage1')}
function shellClear(){shellObjs.forEach(o=>{B.scene.remove(o.m);o.m.geometry.dispose()});shellObjs=[];shellDay=-1;if(birds){B.scene.remove(birds.g);birds=null}}
function updBirds(dt,t){if(nightK>.5||B.INSIDE){if(birds)birds.g.visible=false;return}if(!birds){const g=new THREE.Group();const list=[];for(let i=0;i<5;i++){const b=new THREE.Group();const bm=mat('#6f6a62',.8);const bd=new THREE.Mesh(new THREE.CapsuleGeometry(.18,.7,3,8).rotateX(Math.PI/2),bm);b.add(bd);const bk=new THREE.Mesh(new THREE.ConeGeometry(.06,.5,6).rotateX(Math.PI/2),mat('#d9a35a',.6));bk.position.z=.7;b.add(bk);
  const wl=[-1,1].map(sd=>{const w=new THREE.Mesh(new THREE.BoxGeometry(1.6,.04,.45),bm);w.geometry.translate(sd*.8,0,0);b.add(w);return w});b.userData.w=wl;b.position.set((i%3)*2.5-(i>2?1.2:0),(i%2)*.6,-i*1.8);g.add(b);list.push(b)}B.scene.add(g);birds={g,list,x:-700,dir:1}}
 birds.g.visible=true;birds.x+=birds.dir*9*dt;if(birds.x>900)birds.dir=-1;if(birds.x<-800)birds.dir=1;const zs=B.shoreZ(birds.x)-40;birds.g.position.set(birds.x,16+Math.sin(t*.3)*2,-zs);birds.g.rotation.y=birds.dir>0?Math.PI/2:-Math.PI/2;
 birds.list.forEach((b,i)=>{const fl=Math.sin(t*3+i)>.7?Math.sin(t*12+i)*.5:.08;b.userData.w[0].rotation.z=fl;b.userData.w[1].rotation.z=-fl})}

/* ---------- Martin et Sophie, les vacanciers qu'on recroise ---------- */
let duo=null;
const FR=()=>{const s=save||{};if(!s.friends)s.friends={met:0,days:[],last:''};return s.friends};
function duoSpot(){const h=nowMin()/60%24;if(h<6.5||h>=23)return null;if(h<11){const x=120;return['matin',x,B.shoreZ(x)+14]}if(h<17){const it=B.items.find(i=>/^Taíno Pool Bar/.test(i.name||''));return it?['aprem',it.x+12,it.z+6]:null}const it=B.items.find(i=>/^Lobby Palace/.test(i.name||''));if(!it)return null;const w=B.walk,k=w.pos.clone(),ky=w.yaw;B.teleport(it);const r=['soir',w.pos.x-4,-w.pos.z+3];w.pos.copy(k);w.yaw=ky;return r}
function updDuo(){const fw=farewellSpot('ms'),sp=B.INSIDE||goneF('ms')?null:fw?['soir',fw[0],fw[1]]:duoSpot(),key=sp?sp[0]+jourNo():'';if(duo&&duo.key===key)return;if(duo){duo.list.forEach(n=>{disposeAvatar(n.a);const k=npcs.out.indexOf(n);if(k>=0)npcs.out.splice(k,1)});duo=null}if(!sp)return;
 let[_,x,z]=sp;if(B.blockedAt(x,z)){for(let r=1;r<12;r++){if(!B.blockedAt(x+r,z)){x+=r;break}}}
 const m=npc('out','martin','Martin et Sophie (Montréal)',{skin:'#f1c7a3',hair:'court',hairC:'#7a5232',col:'#1f3b73',outfit:sp[0]==='soir'?'ville':'plage',h:1.82,b:1.18,hat:sp[0]==='soir'?'aucun':'casquette',glasses:true},x,-z,Math.PI/2,()=>duoTalk());
 const so=npc('out','sophie','Martin et Sophie (Montréal)',{skin:'#f6d7bd',hair:'long',hairC:'#d9b26a',col:'#c2185b',outfit:sp[0]==='soir'?'robe':sp[0]==='aprem'?'piece':'plage',h:1.65,b:.88,hat:'paille'},x+.8,-z,-Math.PI/2,()=>duoTalk());
 m.r=so.r=3;B.scene.add(m.a.g,so.a.g);duo={key,list:[m,so]}}
function duoTalk(){const F=FR(),c=CARN(),n=who(),T='Martin et Sophie (Montréal)',sn=SUN();const d=jourNo();const firstToday=!F.days.includes(d);if(firstToday){F.days.push(d);F.met++;putSave();if(F.days.length>=3)award('amis');addPts('ms',F.days.length===1?10:6)}
 if(F.met<=1&&firstToday){talk(T,'Allô ! On est Martin et Sophie, de Montréal. Toi aussi t\'es du Québec ? C\'est notre troisième fois au Barceló, on connaît toutes les places !',[{t:'Enchanté ! Moi c\'est '+n+'.',f:()=>talk(T,'Enchantés, '+n+' ! On va sûrement se recroiser. Petit conseil : la serviette sur la chaise longue, faut la mettre avant 8 h 30 !',[{t:'Merci du tuyau !'}])}]);return}
 const L=[];if(sn.burn)L.push('Ouch, t\'as pogné un méchant coup de soleil ! Va chercher de l\'aloès à la boutique de plage.');if(c.b.danse)L.push('On t\'a vu danser au cours de Yanet, pas pire pantoute !');if(c.b.spectacle)L.push('Pis, le spectacle au Gran Teatro ? Les plumes, c\'est quelque chose, hein ?');
 if(!c.b.alacarte)L.push('As-tu réservé un resto à la carte ? Ça se fait à la conciergerie du lobby. Nous, on aime ben La Fuente.');else L.push('On a vu que t\'avais réservé un resto à la carte, bon choix !');if(c.b.serviette)L.push('Toi aussi tu cours mettre ta serviette à 7 h ? Ha ha, on est pareils !');
 if((c.shells||[]).length)L.push('Tu ramasses des coquillages ? Le matin, y en a plein sur la plage !');if(c.b.kayak)L.push('C\'est toi qu\'on a vu en kayak ? Ça a l\'air le fun !');L.push('Encore toi ! On se croise partout, c\'est drôle. Bonne journée, '+n+' !');
 const line=L.find(l=>l!==F.last)||L[0];F.last=line;putSave();talk(T,line,[{t:'Ha ha, bonne journée !'}])}

/* ---------- Bain à remous sur la terrasse (Junior Suite) ---------- */
let tub=null;
function tubSetup(IN){tub=null;const g=IN.scene.getObjectByName('jacuzzi');if(!g)return;const w=IN.scene.getObjectByName('jacuzziWater');const N=160,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*.7;pos.set([Math.cos(a)*r,.5+Math.random()*.08,Math.sin(a)*r],i*3)}
 const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.BufferAttribute(pos,3));const bub=new THREE.Points(bg,new THREE.PointsMaterial({color:'#ffffff',size:.028,transparent:true,opacity:.8}));bub.visible=false;g.add(bub);tub={g,w,bub,jets:false,x:g.position.x,z:g.position.z,snd:null}}
const SWIMWEAR=['bain','piece','deux'];
function tubEnter(){if(!tub)return;if(!SWIMWEAR.includes(cfgNow.outfit)){talk('Bain à remous','Tu ne vas pas entrer là-dedans tout habillé ! Mets ton maillot : la penderie est juste là.',[{t:'Ha ha, d\'accord'}]);return}
 seated={x:tub.x,z:tub.z+.12,yaw:0,seatY:.12,kind:'tub'};B.walk.pos.set(tub.x,0,tub.z);heading=Math.PI;cy=Math.PI;cp=.35;distCur=2.4;tubJets(true);tub.t0=performance.now();distCur=2.3;toast('🛁 Ahhh… l\'eau est bonne. Vue sur le complexe et la mer !')}
function tubJets(on){if(!tub)return;tub.jets=on;tub.bub.visible=on;const c=SND.ctx;if(on&&c&&c.state==='running'&&!tub.snd){const sN=c.createBufferSource();sN.buffer=SND.noise;sN.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=450;const g=c.createGain();g.gain.value=.22;sN.connect(f).connect(g).connect(SND.nodes.master);sN.start();tub.snd=sN}else if(!on&&tub.snd){try{tub.snd.stop()}catch(e){}tub.snd=null}}
function tubLeave(){if(!seated||seated.kind!=='tub')return;tubJets(false);seated=null;av.body.rotation.x=0;B.walk.pos.set(tub?tub.x-1.25:0,0,tub?tub.z-.4:0);heading=Math.PI/2;save.wetAt=nowMin();putSave()}
function updTub(dt,t){if(!tub)return;tub.w.material.emissiveIntensity=.25+nightK*1.1;if(tub.jets){const a=tub.bub.geometry.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i+1]+=dt*.25;if(a[i+1]>.6){a[i+1]=.5;const an=Math.random()*6.28,r=Math.sqrt(Math.random())*.7;a[i]=Math.cos(an)*r;a[i+2]=Math.sin(an)*r}}tub.bub.geometry.attributes.position.needsUpdate=true;tub.w.position.y=.5+Math.sin(t*9)*.006}
 if(seated&&seated.kind==='tub'&&performance.now()-tub.t0>20000)award('remous')}

/* ---------- Lexique espagnol (expressions entendues pendant le séjour) ---------- */
const LEX=[['¡Hola!','Salut !'],['¡Hola de nuevo!','Rebonjour !'],['¡Bienvenido!','Bienvenue !'],['¡Buenas tardes!','Bon après-midi !'],['¡Buenas noticias!','Bonne nouvelle !'],['¡Gracias!','Merci !'],['¡Muchas gracias!','Merci beaucoup !'],['¡Salud!','Santé !'],['¡Buen provecho!','Bon appétit !'],['¡Claro!','Bien sûr !'],['¡Tranquilo!','Pas de souci, relaxe !'],['¡Vamos!','Allons-y !'],['¿Listos?','Prêts ?'],['¡Qué linda!','Qu\'elle est jolie !'],['¡Increíble!','Incroyable !'],['¡Muy bien!','Très bien !'],['¡Poco a poco!','Petit à petit !'],['¿Bailamos?','On danse ?'],['¡A bailar!','Dansons !'],['¡Feliz estadía!','Bon séjour !'],['¡Perfecto!','Parfait !'],['¡Excelente!','Excellent !'],['¡Hasta luego!','À plus tard !'],['¡Nos vemos!','On se revoit !'],['¡Adiós!','Au revoir !'],['¡Te espero!','Je t\'attends !'],['¡Wepa!','Youpi ! (expression caribéenne)'],['¡Buen viaje!','Bon voyage !'],['chinola','fruit de la passion (mot dominicain)'],['mi amor','mon amour (façon affectueuse de parler)'],['amigo','ami'],['No, gracias','Non, merci'],['¡Bravo!','Bravo !'],['¡Bienvenidos!','Bienvenue (à plusieurs) !']];
const normL=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[¡!¿?.,:;«»"]/g,' ').replace(/\s+/g,' ').trim();
const LEXN=LEX.map(([es,fr])=>[es,fr,' '+normL(es)+' ']);
function lexScan(text){if(!save||!text)return;const c=CARN();c.lex=c.lex||[];const T=' '+normL(text)+' ';let nw=null;for(const[es,fr,n]of LEXN){if(T.includes(n)&&!c.lex.includes(es)){c.lex.push(es);nw=[es,fr]}}if(nw){putSave();setTimeout(()=>toast('📖 Nouveau mot espagnol : « '+nw[0]+' » = '+nw[1]),1200);if(c.lex.length>=15)award('lexique')}}
function lexQuiz(){const c=CARN(),L=(c.lex||[]).map(es=>LEX.find(x=>x[0]===es)).filter(Boolean);if(L.length<4){talk('Quiz d\'espagnol','Il te faut au moins 4 expressions dans ton lexique. Parle avec le personnel pour en apprendre !',[{t:'D\'accord'}]);return}
 const qs=L.slice().sort(()=>Math.random()-.5).slice(0,5);let i=0,ok=0;const ask=()=>{if(i>=qs.length){const c2=CARN();c2.quiz=Math.max(c2.quiz||0,ok);putSave();if(ok>=4)award('hablo');talk('Quiz d\'espagnol',ok+' / '+qs.length+(ok===qs.length?' : ¡Perfecto! Tu parles comme un vrai Dominicain !':ok>=4?' : ¡Muy bien!':' : ¡Poco a poco! Réessaie quand tu veux.'),[{t:'¡Gracias!'}]);return}
  const q=qs[i],wrong=LEX.filter(x=>x[0]!==q[0]).sort(()=>Math.random()-.5).slice(0,3),opts=[q].concat(wrong).sort(()=>Math.random()-.5);
  talk('Quiz d\'espagnol · question '+(i+1)+'/'+qs.length,'Que veut dire « '+q[0]+' » ?',opts.map(o=>({t:o[1],f:()=>{const good=o===q;if(good)ok++;i++;toast(good?'✅ Bonne réponse !':'❌ « '+q[0]+' » veut dire : '+q[1]);ask()}})))};ask()}

/* ---------- Sargasses et drapeau de baignade ---------- */
const sargDay=()=>hashI(jourNo(),201)<35;
const flagOf=()=>{if(stormDay(jourNo())&&mod()>=11*60&&mod()<19*60)return'rouge';const h=hashI(jourNo(),203);return h<55?'vert':h<85?'jaune':'rouge'};
const FLAGC={vert:'#2e9e4f',jaune:'#f2c14e',rouge:'#d62d2d'};
let towers=[],sarg=null,sargT=9,whistleT=0,workers=[];
function towersSetup(){towers.forEach(t=>{B.scene.remove(t.g);t.g.traverse(o=>{if(o.isMesh)o.geometry.dispose()})});towers=[];
 [-320,180,640].forEach((x,i)=>{const zs=B.shoreZ(x)+18,g=new THREE.Group(),wd=mat('#f4efe2',.7);[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].forEach(([a,b])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.14,2.2,.14),wd);l.position.set(a,1.1,b);g.add(l)});
  const pl=new THREE.Mesh(new THREE.BoxGeometry(2,.14,2),mat('#e0d6c2',.7));pl.position.y=2.2;g.add(pl);const rf=new THREE.Mesh(new THREE.ConeGeometry(1.7,.8,4),mat('#d62d2d',.7));rf.position.y=4.1;rf.rotation.y=Math.PI/4;g.add(rf);[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].forEach(([a,b])=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.08,1.5,.08),wd);p.position.set(a,2.95,b);g.add(p)});
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,6,8),mat('#d9d9d9',.3));pole.position.set(1.6,3,-.6);g.add(pole);const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.7),new THREE.MeshStandardMaterial({color:FLAGC[flagOf()],side:THREE.DoubleSide,roughness:.8}));fl.position.set(2.17,5.6,-.6);g.add(fl);
  const lad=new THREE.Mesh(new THREE.BoxGeometry(.6,2.4,.06),mat('#c9b48c',.8));lad.position.set(0,1.1,1.2);lad.rotation.x=-.4;g.add(lad);g.position.set(x,0,-zs);B.scene.add(g);
  const n=npc('out','guard'+i,'Maître-nageur',{skin:['#6e432c','#9b6244','#4b2e20'][i],hair:'rase',hairC:'#1b1612',outfit:'bain',col:'#d62d2d',h:1.82,b:1,hat:'casquette',glasses:true},x,-zs,Math.PI,()=>guardTalk());n.r=4;n.guard=1;n.a.g.position.y=2.27;B.scene.add(n.a.g);towers.push({g,fl,x,z:-zs,n})})}
function guardTalk(){const f=flagOf(),T='Maître-nageur';talk(T,{vert:'¡Hola! Drapeau vert aujourd\'hui : mer calme, baignade sans souci. Reste quand même dans la zone surveillée !',jaune:'Drapeau jaune aujourd\'hui : il y a des vagues et du courant. Baigne-toi avec prudence, pas trop loin du bord.',rouge:'Drapeau rouge aujourd\'hui : la mer est dangereuse. Tu peux te mouiller les pieds, mais pas nager au large. Je surveille, et je siffle !'}[f]+(sargDay()?' Et oui, il y a des sargasses ce matin : ce sont des algues qui arrivent avec les courants. L\'équipe les ramasse tôt.':''),[{t:'¡Gracias!'}])}
function seaLimit(){const f=flagOf();return f==='rouge'?-14:f==='jaune'?-45:-95}
function whistle(){const c=SND.ctx;if(c&&c.state==='running')[0,.32].forEach(d=>{const o=c.createOscillator();o.type='square';o.frequency.value=2900;const g=c.createGain();const t0=c.currentTime+d;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.05,t0+.02);g.gain.setValueAtTime(.05,t0+.22);g.gain.linearRampToValueAtTime(0,t0+.26);o.connect(g).connect(SND.nodes.master);o.start(t0);o.stop(t0+.3)})}
function updSarg(dt){sargT+=dt;if(sargT<1.5)return;sargT=0;const on=sargDay()&&nightK<.8,h=nowMin()/60%24;
 if(!sarg){sarg=new THREE.InstancedMesh(new THREE.SphereGeometry(.5,6,4),new THREE.MeshStandardMaterial({color:'#5e4520',roughness:1}),320);sarg.instanceMatrix.setUsage(THREE.DynamicDrawUsage);sarg.frustumCulled=false;B.scene.add(sarg)}
 if(!on||B.INSIDE){sarg.count=0;sarg.instanceMatrix.needsUpdate=true;return}
 const keep=h<6.5?1:h<10?1-(h-6.5)/3.5*.75:.25,px=B.walk.pos.x,m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();let n=0;
 for(let i=0;i<900&&n<320;i++){const x=-760+i*1.9+(hashI(i,jourNo()+40)%10)/5;if(Math.abs(x-px)>110)continue;if(hashI(i,jourNo()+41)/100>keep*.85)continue;const dr=-1.5+(hashI(i,jourNo()+42)%60)/10;const zs=B.shoreZ(x)+dr;
  e.set(0,i,0);q.setFromEuler(e);const sc=.5+(hashI(i,jourNo()+43)%10)/10;m.compose(new THREE.Vector3(x,dr<0?.06:.13,-zs),q,new THREE.Vector3(sc*1.7,.16,sc*1.1));sarg.setMatrixAt(n++,m)}
 sarg.count=n;sarg.instanceMatrix.needsUpdate=true;
 const p=B.walk.pos,dr0=(-p.z)-B.shoreZ(p.x);if(n&&dr0<15&&dr0>-5){if(!SARGSEEN){SARGSEEN=1;toast('🟤 Jour de sargasses : des algues brunes se sont échouées cette nuit. L\'équipe de plage les ramasse le matin.');award('sargasses')}}
 /* employés qui ratissent le matin */
 const wantW=h>=6.5&&h<10;if(wantW&&!workers.length){[0,1].forEach(k=>{const x=px+18+k*6,zs=B.shoreZ(x)+3;const n2=npc('out','rake'+k,'Équipe de plage',{skin:['#4b2e20','#6e432c'][k],hair:'rase',hairC:'#1b1612',col:'#0d8ea6',outfit:'sport',h:1.75,b:1,hat:'casquette'},x,-zs,Math.PI/2,()=>talk('Équipe de plage','¡Buenos días! Ce sont des sargasses : elles arrivent avec les courants certains jours. On nettoie tout avant que la plage se remplisse !',[{t:'¡Gracias, buen trabajo!'}]));
  const rk=new THREE.Group();const sh=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,1.6,6),mat('#8a6a44'));sh.rotation.x=1.1;sh.position.set(0,.2,.6);rk.add(sh);const hd=new THREE.Mesh(new THREE.BoxGeometry(.5,.05,.08),mat('#555'));hd.position.set(0,-.35,1.2);rk.add(hd);rk.position.y=-n2.a.armL;n2.a.arms[1].add(rk);n2.rake=1;B.scene.add(n2.a.g);workers.push(n2)})}
 else if(!wantW&&workers.length){workers.forEach(w=>{disposeAvatar(w.a);const k=npcs.out.indexOf(w);if(k>=0)npcs.out.splice(k,1)});workers=[]}}
let SARGSEEN=0;
function sargClear(){if(sarg){B.scene.remove(sarg);sarg.geometry.dispose();sarg=null}towers.forEach(t=>{B.scene.remove(t.g)});towers=[];workers=[];SARGSEEN=0}

/* ---------- Le Bávaro Express, comme passager ---------- */
let ride=null;
function nearStop(){if(B.INSIDE||ride)return null;const p=B.walk.pos;for(let i=0;i<B.EXP_STOPS.length;i++){const it=B.items.find(x=>x.id==='exp'+i);if(it&&Math.hypot(it.x-p.x,it.z+p.z)<9)return{i,it}}return null}
function trainRuns(){const h=nowMin()/60%24;return!(h>=4&&h<8)}
function waitTrain(st){if(!trainRuns()){talk('Arrêt du train','Le Bávaro Express circule de 8 h à 4 h du matin. Reviens à partir de 8 h !',[{t:'D\'accord'}]);return}
 const wait=3+((Math.random()*10)|0);ride={phase:'wait',i:st.i,it:st.it,t:Math.min(12,wait),sI:B.EXP_S[st.i]};toast('🚂 Le prochain Bávaro Express arrive dans environ '+wait+' minutes… (gratuit, toutes les 15 à 20 minutes)')}
function updRide(dt){if(!ride)return;const R=ride,L=B.expLen;
 if(R.phase==='wait'){R.t-=dt;if(R.t<=0){B.setTrainHold(true);R.fwd=R.sI>40;R.s=R.fwd?Math.max(0,R.sI-110):Math.min(L,R.sI+110);if(!R.fwd&&R.sI>L-40){R.fwd=true;R.s=Math.max(0,R.sI-110)}R.phase='come';blip('bird',{f:900,v:.06});blip('bird',{at:.3,f:700,v:.06})}return}
 if(R.phase==='come'){const d=R.sI-R.s,sp=Math.min(10,Math.max(1.2,Math.abs(d)*.25));R.s+=Math.sign(d)*Math.min(Math.abs(d),sp*dt);B.placeOnExp(B.train,R.s,R.fwd);if(Math.abs(d)<.05){R.phase='board';R.t=30;toast('🚂 Le train est arrivé ! Monte à bord.')}return}
 if(R.phase==='board'){R.t-=dt;B.placeOnExp(B.train,R.s,R.fwd);if(R.t<=0){R.phase='leave';R.tg=R.fwd?Math.min(L,R.s+120):Math.max(0,R.s-120);toast('Le train repart sans toi…')}return}
 if(R.phase==='leave'){const d=R.tg-R.s;R.s+=Math.sign(d)*Math.min(Math.abs(d),6*dt);B.placeOnExp(B.train,R.s,R.fwd);if(Math.abs(d)<.1){B.setTrainHold(false);ride=null}return}
 if(R.phase==='ride'){const d=R.tg-R.s,sp=B.XV*2.2*(R.fast?4:1);R.s+=Math.sign(d)*Math.min(Math.abs(d),sp*dt*(Math.abs(d)<15?Math.max(.25,Math.abs(d)/15):1));B.placeOnExp(B.train,R.s,R.fwd);seatOnTrain();if(Math.abs(d)<.05){R.phase='arrived';toast('🚂 Arrêt : '+B.EXP_STOPS[R.dest][0]+' !')}return}
 if(R.phase==='arrived'){B.placeOnExp(B.train,R.s,R.fwd);seatOnTrain()}}
function seatOnTrain(){const cars=B.train.children;const car=cars[Math.min(1,cars.length-1)];if(!car)return;const p=car.position;B.walk.pos.set(p.x,0,p.z);ride.car=car}
function boardTrain(){const R=ride;if(!R)return;const opts=B.EXP_STOPS.map((s2,j)=>[s2[0],j]).filter(([n,j])=>j!==R.i);
 talk('Bávaro Express','¡Bienvenidos a bordo! Où veux-tu descendre ?',opts.map(([n,j])=>({t:n,f:()=>{R.dest=j;R.tg=B.EXP_S[j];const nf=R.tg>R.s;R.fwd=nf;R.phase='ride';R.fast=false;seated={x:0,z:0,yaw:0,seatY:2.15,kind:'train'};B.walk.auto=1;distCur=6.5;award('train');toast('🚂 En route vers : '+n+'. Profite de la vue !')}})).slice(0,6).concat(opts.length>6?[{t:'Autres arrêts…',f:()=>talk('Bávaro Express','Où veux-tu descendre ?',opts.slice(6).map(([n,j])=>({t:n,f:()=>{R.dest=j;R.tg=B.EXP_S[j];R.fwd=R.tg>R.s;R.phase='ride';R.fast=false;seated={x:0,z:0,yaw:0,seatY:2.15,kind:'train'};B.walk.auto=1;distCur=6.5;award('train');toast('🚂 En route vers : '+n+' !')}})))}]:[]))}
function leaveTrain(){const R=ride;if(!R)return;seated=null;B.walk.auto=null;av.body.rotation.x=0;const it=B.items.find(x=>x.id==='exp'+R.dest)||R.it;B.teleport(it);heading=B.walk.yaw;cy=heading;R.phase='leave';R.tg=R.fwd?Math.min(B.expLen,R.s+120):Math.max(0,R.s-120)}

/* ---------- 1.30 : machine à café, douche à effet pluie, Coffee Lounge, programme du jour ---------- */
let coffee=null,showerFx=null,lobbyX=null;
function roomCoffee(IN){const g=new THREE.Group();const bd=new THREE.Mesh(new THREE.BoxGeometry(.2,.3,.26),mat('#222222',.3));bd.position.y=.15;g.add(bd);const sp=new THREE.Mesh(new THREE.BoxGeometry(.06,.05,.08),mat('#9a9a9a',.2));sp.position.set(0,.2,.15);g.add(sp);const tray=new THREE.Mesh(new THREE.BoxGeometry(.16,.02,.12),mat('#9a9a9a',.2));tray.position.set(0,.01,.17);g.add(tray);
 const cup=new THREE.Mesh(new THREE.CylinderGeometry(.04,.032,.07,12),mat('#ffffff',.3));cup.position.set(0,.055,.17);cup.visible=false;g.add(cup);g.position.set(-2.0,.76,2.2);g.rotation.y=Math.PI/2;IN.scene.add(g);
 const head=new THREE.Mesh(new THREE.BoxGeometry(.32,.02,.32),mat('#cfd4d6',.15));head.position.set(-1.65,2.2,-2.55);IN.scene.add(head);coffee={g,cup,head};
 const st=[];const N=60,pos=new Float32Array(N*6);for(let i=0;i<N;i++){const x=-1.65+(Math.random()-.5)*.3,z=-2.55+(Math.random()-.5)*.3,y=Math.random()*2;pos.set([x,y,z,x,y-.18,z],i*6)}const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.BufferAttribute(pos,3));showerFx=new THREE.LineSegments(gg,new THREE.LineBasicMaterial({color:'#bfe6f2',transparent:true,opacity:.75}));showerFx.visible=false;IN.scene.add(showerFx)}
function makeCoffee(){if(!coffee)return;talk('Machine à café','Une capsule, un bouton… Qu\'est-ce qui te ferait plaisir ce matin ?',[['Café dominicain bien serré','#3a2414'],['Café allongé','#4a2c1a'],['Café au lait','#b88a5e'],['Chocolat chaud','#6b3e22']].map(([nm,c])=>({t:nm,f:()=>{coffee.cup.visible=true;const cx=SND.ctx;if(cx&&cx.state==='running'){blip('splash',{v:.05});blip('splash',{at:.6,v:.04});blip('splash',{at:1.2,v:.04})}toast('☕ La machine ronronne…');
  setTimeout(()=>{coffee.cup.visible=false;const q=Q(),c=CARN();q.drinkC=c2hex(c);drinkUntil=performance.now()+120000;if(!c.drinks.includes(nm))c.drinks.push(nm);putSave();rebuild();award('cafe');toast('☕ '+nm+' : parfait pour commencer la journée !')},2200)}})).concat([{t:'Rien, merci'}]))}
const c2hex=c=>c;
function rainShower(){if(!coffee||!showerFx)return;const p=B.walk.pos,keep=[p.x,p.z,heading];p.set(-1.65,0,-2.45);heading=0;cy=0;showerFx.visible=true;paused=true;const cx=SND.ctx;let src=null;if(cx&&cx.state==='running'){src=cx.createBufferSource();src.buffer=SND.noise;src.loop=true;const f=cx.createBiquadFilter();f.type='bandpass';f.frequency.value=1800;f.Q.value=.4;const g=cx.createGain();g.gain.value=.3;src.connect(f).connect(g).connect(SND.nodes.master);src.start()}
 toast('🚿 Douche à effet pluie : une vraie averse tiède…');showerFx.userData.on=true;
 setTimeout(()=>{if(src)try{src.stop()}catch(e){}showerFx.visible=false;showerFx.userData.on=false;paused=false;B.walk.pos.set(keep[0],0,keep[1]);heading=keep[2];const sn=SUN();sn.v=Math.max(0,sn.v-20);save.wetAt=null;putSave();award('douche');toast('🚿 Ahhh… tout propre ! Le peignoir t\'attend à la penderie.')},4500)}
function updShowerFx(dt){if(!showerFx||!showerFx.userData.on)return;const a=showerFx.geometry.attributes.position.array;for(let i=0;i<a.length;i+=6){a[i+1]-=5*dt;a[i+4]-=5*dt;if(a[i+4]<0){a[i+1]+=2.1;a[i+4]+=2.1}}showerFx.geometry.attributes.position.needsUpdate=true}
function lobbyExtras(IN){lobbyX=null;if(IN.key!=='lobby')return;const g=new THREE.Group(),AN=IN.anchors||{},CO=AN.coffee?[AN.coffee[0]-14.5,AN.coffee[1]-6]:[0,0],BO=AN.board?[AN.board[0]+5,AN.board[1]-11]:[0,0];
 const ctr=new THREE.Mesh(new THREE.BoxGeometry(1,1.05,3.6),mat('#5a3a24',.6));ctr.position.set(14.5,.52,6);g.add(ctr);const tp=new THREE.Mesh(new THREE.BoxGeometry(1.2,.06,3.8),mat('#e9dcc4',.35));tp.position.set(14.5,1.08,6);g.add(tp);
 const mach=new THREE.Mesh(new THREE.BoxGeometry(.5,.45,.6),mat('#c9ccd0',.2));mach.position.set(15.6,1.3,5);g.add(mach);
 const cv=document.createElement('canvas');cv.width=512;cv.height=128;const c2=cv.getContext('2d');c2.fillStyle='#3a2414';c2.fillRect(0,0,512,128);c2.fillStyle='#f2e3c4';c2.font='700 52px Georgia';c2.textAlign='center';c2.fillText('Coffee Lounge',256,80);const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(3,.75),new THREE.MeshBasicMaterial({map:tx}));sg.position.set(16.3,2.8,6);sg.rotation.y=-Math.PI/2;g.add(sg);
 for(let k=0;k<3;k++){const tb=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.05,16),mat('#e9dcc4',.4));tb.position.set(11.5,.72,3.5+k*2.2);g.add(tb);const ft=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.7,8),mat('#333'));ft.position.set(11.5,.36,3.5+k*2.2);g.add(ft)}
 const bd=new THREE.Mesh(new THREE.BoxGeometry(1.6,1.1,.08),mat('#1f3b73',.6));bd.position.set(-5,1.45,11);g.add(bd);const leg=new THREE.Mesh(new THREE.BoxGeometry(.08,1,.08),mat('#c9962e',.4));leg.position.set(-5,.5,11);g.add(leg);
 const cv2=document.createElement('canvas');cv2.width=256;cv2.height=176;const p2=cv2.getContext('2d');p2.fillStyle='#fffdf6';p2.fillRect(8,8,240,160);p2.fillStyle='#1f3b73';p2.font='700 24px Figtree, Arial';p2.textAlign='center';p2.fillText('PROGRAMME',128,44);p2.fillText('DU JOUR',128,72);p2.font='18px Arial';p2.fillStyle='#ff6b4a';['Aquagym · Danse','Spectacles · Bars'].forEach((t,i)=>p2.fillText(t,128,108+i*26));
 const tx2=new THREE.CanvasTexture(cv2);tx2.colorSpace=THREE.SRGBColorSpace;const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.03),new THREE.MeshBasicMaterial({map:tx2}));pl.position.set(-5,1.45,11.05);g.add(pl);
 g.children.forEach(o=>{const isB=Math.abs(o.position.x+5)<1.2&&Math.abs(o.position.z-11)<.2;o.position.x+=isB?BO[0]:CO[0];o.position.z+=isB?BO[1]:CO[1]});IN.scene.add(g);const n=npc('in','barista','Barista · Coffee Lounge',{skin:'#9b6244',hair:'chignon',hairC:'#1b1612',col:'#3a2414',h:1.66,b:.95},15.6+CO[0],6+CO[1],-Math.PI/2,()=>baristaMenu());n.r=4.5;IN.scene.add(n.a.g);lobbyX={board:[-5+BO[0],11.6+BO[1]]}}
function svcTalk(){const T='Luisa · Service à la clientèle';talk(T,'¡Bienvenido, '+who()+'! Service à la clientèle et Vacaciones Barceló. Comment puis-je vous aider ?',[
 {t:'🕐 Horaires de la réception',f:()=>talk(T,'La réception est ouverte 24 heures sur 24. Le Bar Carey, ici dans le lobby, ouvre de 8 h à minuit.',[{t:'Merci !'}])},
 {t:'🏝️ Les excursions',f:()=>talk(T,'Pour l\'île Saona, voyez Manuel, le vendeur sur la plage. Le petit train « Bávaro Express » relie tout le complexe gratuitement.',[{t:'Parfait'}])},
 {t:'🗺️ Le lobby',f:()=>talk(T,'Derrière vous, l\'atrium : la galerie commerciale est en haut du grand escalier, et la mezzanine offre un beau salon avec vue. Le Coffee Lounge est sous la mezzanine.',[{t:'Je vais visiter !'}])},
 {t:'Merci, au revoir'}])}
function baristaMenu(){const T='Barista · Coffee Lounge';talk(T,'¡Buenos días! Un café dominicain, ça te dit ? Ici, il est cultivé dans les montagnes du pays.',[['Café dominicain','#3a2414'],['Cappuccino','#c9a27a'],['Café con leche','#b88a5e'],['Chocolat chaud','#6b3e22']].map(([nm,c])=>({t:nm,f:()=>{const q=Q(),cc=CARN();q.drinkC=c;drinkUntil=performance.now()+150000;if(!cc.drinks.includes(nm))cc.drinks.push(nm);putSave();rebuild();award('cafe');talk(T,'¡Aquí tienes! '+nm+', bien chaud. ¡Que tengas un buen día!',[{t:'¡Gracias!'}])}})).concat([{t:'Plus tard, merci'}]))}
function programme(){const d=jourNo(),st=danceStyle(),sh=SHOWS(),mir=meals('miramar'),fl=flagOf(),dly=daily();
 const lines=['Buffet Miramar : '+mir.map(([l,a,b])=>l.toLowerCase()+' '+hhmm(a)+'–'+hhmm(b)).join(', '),'11 h et 15 h 30 · Aquagym avec Johan, piscine principale','20 h · Cours de '+st+' avec Yanet, près de la piscine'].concat(sh.map(([l,a,b])=>hhmm(a)+' · '+l+' au Gran Teatro')).concat(['Cocktail du jour : '+dly[0]+(SANS?' (sans alcool)':''),'Plage : drapeau '+fl+(sargDay()?' · sargasses ce matin':'')]);
 talk('Programme du jour · jour '+d,lines.join('  ·  '),[{t:'Merci, je note !',f:()=>award('programme')}])}

/* ---------- 1.31 : couloir, ascenseur, lecteur de carte-clé ---------- */
let corOK=false,cor=null,corBloc=1,corFloor=1;
function corSetup(){if(corOK||!B.IN_DEF||!B.IB)return;corOK=true;
 B.IN_DEF.couloir={n:'Couloir du Palace',ph:[],note:'Couloir et ascenseur imaginés pour le jeu (aucune photo) ; numéros de chambre selon le système bloc + niveau + 2 chiffres.'};
 B.IN_BUILD.couloir=()=>{const b=B.IB(),L=42;b.floor(2.6,L,new THREE.MeshStandardMaterial({color:'#1f4f6e',roughness:.95}));b.box(2.8,.15,L,'#f4f2ec',0,2.7,0,{solid:false});
  b.box(.2,2.7,L,'#efe6d6',-1.4,0,0);b.box(.2,2.7,L,'#efe6d6',1.4,0,0);b.box(2.8,2.7,.2,'#efe6d6',0,0,-L/2);b.box(2.8,2.7,.2,'#efe6d6',0,0,L/2);
  for(let z=-18;z<=18;z+=6)b.box(.5,.03,.5,new THREE.MeshStandardMaterial({color:'#fff6dc',emissive:'#ffe9b0',emissiveIntensity:1}),0,2.66,z,{solid:false});
  const doors=[];for(let k=1;k<=30;k++){const sd=k%2?-1:1,z=16-Math.floor((k-1)/2)*2.4;b.box(.06,2.1,1,'#8a5a34',sd*1.29,0,z,{solid:false});
   const cv=document.createElement('canvas');cv.width=128;cv.height=64;const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const pl=new THREE.Mesh(new THREE.PlaneGeometry(.28,.14),new THREE.MeshBasicMaterial({map:tx}));pl.position.set(sd*1.25,1.62,z+.62);pl.rotation.y=-sd*Math.PI/2;b.grp.add(pl);
   const led=new THREE.Mesh(new THREE.BoxGeometry(.03,.14,.08),new THREE.MeshBasicMaterial({color:'#333333'}));led.position.set(sd*1.24,1.15,z-.62);b.grp.add(led);doors.push({k,sd,z,cv,tx,led})}
  b.box(1.6,2.3,.1,'#b8bcc2',0,0,L/2-.12,{solid:false});b.box(.04,2.3,.12,'#555',0,0,L/2-.18,{solid:false});b.box(.12,.3,.06,'#333',.95,1.1,L/2-.2,{solid:false});
  b.sign('ASCENSEUR',1.2,.25,0,2.45,L/2-.2,Math.PI,{bg:'#1f3b73',font:'700 80px Figtree, Arial'});b.sign('ESCALIER',1.2,.25,0,2.45,-L/2+.2,0,{bg:'#2e8b57',font:'700 80px Figtree, Arial'});
  b.zone(0,L/2-2,2,'Palier de l\'ascenseur');b.zone(0,-L/2+2,2,'Escalier');b.zone(0,0,20,'Couloir');
  return{...b,spawn:[0,L/2-2,0],bg:'#efe6d6',doors}};}
function corridorInside(IN){cor=null;if(IN.key!=='couloir')return;const doors=[];IN.scene.traverse(o=>{});cor={IN,doors:null};
 /* retrouve les plaques par position */const pls=[],leds=[];IN.scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.material.map&&o.material.map.image&&o.material.map.image.width===128)pls.push(o);if(o.isMesh&&o.geometry.parameters&&o.geometry.parameters.width===.03)leds.push(o)});
 cor.doors=[];for(let k=1;k<=30;k++){const sd=k%2?-1:1,z=16-Math.floor((k-1)/2)*2.4;const pl=pls.find(o=>Math.abs(o.position.z-(z+.62))<.01&&Math.sign(o.position.x)===sd),led=leds.find(o=>Math.abs(o.position.z-(z-.62))<.01&&Math.sign(o.position.x)===sd);cor.doors.push({k,sd,z,pl,led})}
 drawFloor()}
function roomNo(k){return''+corBloc+corFloor+String(k).padStart(2,'0')}
function drawFloor(){if(!cor)return;cor.doors.forEach(d=>{if(!d.pl)return;const cv=d.pl.material.map.image,g=cv.getContext('2d');g.fillStyle='#c9962e';g.fillRect(0,0,128,64);g.fillStyle='#ffffff';g.font='700 40px Georgia';g.textAlign='center';g.fillText(roomNo(d.k),64,46);d.pl.material.map.needsUpdate=true;if(d.led)d.led.material.color.set('#333333')});
 B.INSIDE&&(B.INSIDE.def.n='Couloir — bloc '+corBloc+', niveau '+corFloor)}
function ding(){const c=SND.ctx;if(!c||c.state!=='running')return;[0,.35].forEach((d,i)=>{const o=c.createOscillator();o.type='sine';o.frequency.value=i?1046:1318;const g=c.createGain();const t0=c.currentTime+d;g.gain.setValueAtTime(.12,t0);g.gain.exponentialRampToValueAtTime(.0005,t0+1);o.connect(g).connect(SND.nodes.master);o.start(t0);o.stop(t0+1.1)})}
function goFloor(stairs){const q=Q();talk(stairs?'Escalier':'Ascenseur',(stairs?'Tu prends l\'escalier. ':'Les portes s\'ouvrent. ')+'Quel niveau ? (Tu es au niveau '+corFloor+'.'+(q.room&&corBloc===q.bloc?' Ta chambre '+q.room+' est au niveau '+q.niv+'.':'')+')',[1,2,3,4].filter(n=>n!==corFloor).map(n=>({t:'Niveau '+n+(n===1?' (rez-de-chaussée)':''),f:()=>{const f=$('#fade');if(f){f.hidden=false;f.style.opacity=1}setTimeout(()=>{corFloor=n;drawFloor();B.walk.pos.set(0,0,stairs?-18.5:18.5);heading=stairs?Math.PI:0;cy=heading;if(f)f.style.opacity=0;if(stairs){award('escalier');toast('🪜 Ouf, '+Math.abs(n-1)*18+' marches plus tard… niveau '+n+' !')}else{ding();award('ascenseur');toast('🛗 Ding ! Niveau '+n+'.')}},stairs?1400:900)}})).concat([{t:'Rester ici'}]))}
function nearDoor(){if(!cor)return null;const p=B.walk.pos;for(const d of cor.doors){if(Math.abs(p.z-d.z)<.9&&Math.abs(p.x-d.sd*1.29)<1.1)return d}return null}
function tryDoor(d){const q=Q(),no=roomNo(d.k);const set=c=>{if(d.led){d.led.material.color.set(c);setTimeout(()=>d.led&&d.led.material.color.set('#333333'),1800)}};
 if(!q.key){set('#e02020');toast('🔴 Pas de carte-clé : passe à la réception du Lobby Palace.');return}
 if(no!==q.room){set('#e02020');blip('bird',{f:400,v:.05});toast('🔴 Voyant rouge : la '+no+' n\'est pas ta chambre (la tienne : '+q.room+').');return}
 if(q.demag===jourNo()){set('#e02020');blip('bird',{f:400,v:.05});blip('bird',{at:.2,f:350,v:.05});talk('Lecteur de carte','Bip-bip… voyant rouge. Ta carte-clé s\'est démagnétisée (ça arrive souvent quand on la garde près du téléphone !). Retourne à la réception, ils la reprogrammeront en deux secondes.',[{t:'Argh… j\'y vais'}]);award('demag');objective();return}
 if(q.step>=2&&q.demagDone!==jourNo()&&hashI(jourNo(),301)<25&&jourNo()>1){q.demag=jourNo();q.demagDone=jourNo();putSave();tryDoor(d);return}
 set('#20c040');blip('bird',{f:1600,up:true,v:.05});toast('🟢 Clic ! Voyant vert : chambre '+no+'.');setTimeout(()=>{const wo=B.walkOut;B.enterInterior('room',null);B.setWalkOut(wo)},500)}

/* ---------- 1.32 : lézards, iguanes, maringouins, chinchilines ---------- */
let liz=[],lizT=9,mosq=null,mosqT=0,biteT=0;
function lizardMesh(big){const g=new THREE.Group(),c=big?'#7f8f6a':['#5aa84a','#8a7a4a','#3a8a5a'][(Math.random()*3)|0],m=mat(c,.8),s2=big?3.2:1;const bd=new THREE.Mesh(new THREE.CapsuleGeometry(.03*s2,.13*s2,3,6).rotateX(Math.PI/2),m);bd.position.y=.03*s2;g.add(bd);
 const hd=new THREE.Mesh(new THREE.SphereGeometry(.03*s2,6,5),m);hd.scale.z=1.4;hd.position.set(0,.035*s2,.12*s2);g.add(hd);const tl=new THREE.Mesh(new THREE.ConeGeometry(.02*s2,.22*s2,5).rotateX(-Math.PI/2),m);tl.position.set(0,.025*s2,-.2*s2);g.add(tl);
 [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b2])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.06*s2,.012*s2,.015*s2),m);l.position.set(a*.04*s2,.012*s2,b2*.05*s2);g.add(l)});if(big){for(let i=0;i<6;i++){const sp=new THREE.Mesh(new THREE.ConeGeometry(.012*s2,.04*s2,4),mat('#5a6a4a'));sp.position.set(0,.07*s2,.08*s2-i*.03*s2);g.add(sp)}}return g}
function updLiz(dt){lizT+=dt;const p=B.walk.pos,day=nightK<.4&&rainK<.3;
 if(lizT>3){lizT=0;liz=liz.filter(l=>{if(!day||Math.hypot(l.g.position.x-p.x,l.g.position.z-p.z)>45){B.scene.remove(l.g);l.g.traverse(o=>{if(o.isMesh)o.geometry.dispose()});return false}return true});
  while(day&&liz.length<6){const a=Math.random()*6.28,r=8+Math.random()*25,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r,zd=-z;if(B.blockedAt(x,zd)||zd-B.shoreZ(x)<B.sandZ(x)-B.shoreZ(x)+4||B.items.some(i=>i.type==='pool'&&B.itemHit(i,x,zd,1)))break;const big=liz.filter(l=>l.big).length<1&&Math.random()<.35;const g=lizardMesh(big);g.position.set(x,0,z);g.rotation.y=Math.random()*6.28;B.scene.add(g);liz.push({g,big,run:0})}}
 for(const l of liz){const d=Math.hypot(l.g.position.x-p.x,l.g.position.z-p.z);if(d<(l.big?2:3)&&!l.run){l.run=l.big?1.2:.8;l.g.rotation.y=Math.atan2(l.g.position.x-p.x,l.g.position.z-p.z)}
  if(l.run>0){l.run-=dt;const sp=l.big?2.5:6;l.g.position.x+=Math.sin(l.g.rotation.y)*sp*dt;l.g.position.z+=Math.cos(l.g.rotation.y)*sp*dt;l.g.rotation.z=Math.sin(performance.now()/40)*.15}else{l.g.rotation.z=0;if(Math.random()<dt*.3)l.g.position.y=Math.random()<.5?.0:.0}}}
function nearIguana(){const p=B.walk.pos;return liz.find(l=>l.big&&Math.hypot(l.g.position.x-p.x,l.g.position.z-p.z)<4.5)}
function lizClear(){liz.forEach(l=>B.scene.remove(l.g));liz=[];if(mosq){B.scene.remove(mosq.pts);mosq=null}}
function mosqOn(IN){if(IN)return false;const h=nowMin()/60%24;if(h<17.6||h>19.8)return false;const p=B.walk.pos,dr=(-p.z)-B.shoreZ(p.x);return dr>18}
function updMosq(dt,IN){const on=mosqOn(IN)&&!(SUN().repelOn>nowMin());if(!mosq){const N=26,pos=new Float32Array(N*3);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({color:'#222222',size:.05}));B.scene.add(pts);mosq={pts,ph:Array.from({length:N},()=>[Math.random()*6.28,Math.random()*6.28,.3+Math.random()*.7])}}
 mosq.pts.visible=on;if(!on){if(mosq.buzz){try{mosq.buzz.o.stop()}catch(e){}mosq.buzz=null}return}const p=B.walk.pos,a=mosq.pts.geometry.attributes.position.array,t=performance.now()/1000;
 mosq.ph.forEach((ph,i)=>{a[i*3]=p.x+Math.cos(t*3*ph[2]+ph[0])*.6*ph[2];a[i*3+1]=1+Math.sin(t*4+ph[1])*.6;a[i*3+2]=p.z+Math.sin(t*2.6*ph[2]+ph[1])*.6*ph[2]});mosq.pts.geometry.attributes.position.needsUpdate=true;
 const c=SND.ctx;if(c&&c.state==='running'&&SND.on&&!mosq.buzz){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=620;const lf=c.createOscillator();lf.frequency.value=7;const lg=c.createGain();lg.gain.value=40;lf.connect(lg).connect(o.frequency);const g=c.createGain();g.gain.value=.012;o.connect(g).connect(SND.nodes.master);o.start();lf.start();mosq.buzz={o}}
 biteT+=dt;if(biteT>7){biteT=0;const sn=SUN();sn.bites=(sn.bites||0)+1;putSave();toast(sn.bites===1?'🦟 Ouch, une piqûre de maringouin ! Au coucher du soleil, ils sortent loin de la mer. La boutique vend du chasse-moustiques.':'🦟 Encore une piqûre… ('+sn.bites+')');if(sn.bites>=3)award('maringouins')}}
function applyRepel(){const sn=SUN();if(!sn.repel)return;sn.repel--;sn.repelOn=nowMin()+240;putSave();bar();award('repel');toast('🦟 Chasse-moustiques appliqué : tranquille pour 4 heures.')}
function chinchis(IN){if(!dine||IN.key!=='miramar')return;dine.birds=[];for(let i=0;i<4;i++){const g=new THREE.Group(),m=mat('#141414',.5);const bd=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),m);bd.scale.set(.9,1,1.5);g.add(bd);const hd=new THREE.Mesh(new THREE.SphereGeometry(.045,8,6),m);hd.position.set(0,.06,.09);g.add(hd);const ey=new THREE.Mesh(new THREE.SphereGeometry(.012,5,4),mat('#f2e14e',.3));ey.position.set(.03,.07,.12);g.add(ey);const tl=new THREE.Mesh(new THREE.BoxGeometry(.05,.015,.18),m);tl.position.set(0,.02,-.15);tl.rotation.x=.3;g.add(tl);
 const t=dine.tables[(i*5)%dine.tables.length];g.position.set(t.x+(i%2?.3:-.3),i%2?DINE.miramar.tY+.06:.06,t.z+.2);IN.scene.add(g);dine.birds.push({g,base:g.position.clone(),i})}}
function updChinchi(dt,t){if(!dine||!dine.birds)return;dine.birds.forEach(b2=>{const hop=Math.max(0,Math.sin(t*3+b2.i*1.7));b2.g.position.y=b2.base.y+hop*.06;b2.g.rotation.y+=Math.sin(t*.7+b2.i)*.02});
 if(seated&&seated.kind==='chair'&&dine.plates&&dine.plates.children.length&&!dine.stole&&dine.key==='miramar'){dine.stT=(dine.stT||0)+dt;if(dine.stT>4){dine.stole=1;const b2=dine.birds[0];if(b2){const c=seated.chairRef,tt=seated.table;b2.base.set(c.x+(tt.x-c.x)*.75,DINE.miramar.tY+.06,c.z+(tt.z-c.z)*.75)}toast('🐦‍⬛ Un chinchilín saute sur ta table et chipe une miette dans ton assiette ! Ils sont partout au buffet.');award('chinchilin')}}}

/* ---------- 1.34 : monde vivant (foule selon l'heure, abris sous la pluie) ---------- */
function crowdLevels(){const h=nowMin()/60%24;const beach=h<6.5?0:h<8?.15:h<10?.5:h<11?.8:h<16?1:h<17.5?.75:h<18.5?.35:h<19.2?.12:0;
 const walk=h<6?.1:h<7?.3:(h>=7.5&&h<10.5)||(h>=12.5&&h<15)||(h>=19&&h<22.5)?1:h>=23||h<6?.15:.7;return[beach*(1-rainK*.95),walk*(1-rainK*.6)]}
let shelterN=[],shelterT=0;
function updShelter(dt){shelterT+=dt;if(shelterT<1)return;shelterT=0;const want=rainK>.4&&!B.INSIDE;
 if(want&&!shelterN.length){const p=B.walk.pos,huts=B.items.filter(i=>i.style==='thatch'&&Math.hypot(i.x-p.x,i.z+p.z)<90).sort((a,b)=>Math.hypot(a.x-p.x,a.z+p.z)-Math.hypot(b.x-p.x,b.z+p.z)).slice(0,3);
  let i=0;huts.forEach(hu=>{const n=4;for(let j=0;j<n;j++){const a=j/n*6.28+i,r=Math.min(hu.w||4,6)*.3;const c=cleanCfg({skin:SKINS[(i*3)%7],hair:HAIRS[i%HAIRS.length][0],hairC:HAIRC[i%7][0],outfit:['bain','piece','deux','plage'][i%4],col:CLOTH[(i*7)%10],h:TAILLES[i%3][0],b:SILH[i%3][0]});const av2=makeAvatar(c);
   const x=hu.x+Math.cos(a)*r,z=-(hu.z+Math.sin(a)*r);av2.g.position.set(x,0,z);av2.g.rotation.y=a+Math.PI/2;av2.arms[0].rotation.set(-1.2,0,.9);av2.arms[1].rotation.set(-1.2,0,-.9);B.scene.add(av2.g);shelterN.push(av2);i++}})}
 else if(!want&&shelterN.length){shelterN.forEach(a=>disposeAvatar(a));shelterN=[]}}

/* ---------- Mini-jeux sur canevas (putting, mini-golf, tennis, penalties, baseball) ---------- */
let mg=null;
const st5=document.createElement('style');st5.textContent=`#jeuMg{position:fixed;inset:0;z-index:33;display:grid;place-items:center;background:rgba(8,40,45,.55);padding:10px}
#jeuMg .box{background:var(--bg);color:var(--ink);border-radius:18px;padding:12px;max-width:min(560px,100%);width:100%;box-shadow:0 20px 60px rgba(0,0,0,.35)}
#jeuMg h3{margin:0 0 2px;font:650 20px Outfit,sans-serif}#jeuMg .hud{display:flex;justify-content:space-between;font:600 14px Figtree,sans-serif;margin:4px 0 6px;color:var(--mut)}
#jeuMg canvas{width:100%;aspect-ratio:4/3;border-radius:12px;touch-action:none;display:block;background:#2e8b57}#jeuMg .hint{font-size:13px;color:var(--mut);margin:6px 0 0}#jeuMg .row{display:flex;gap:6px;justify-content:flex-end;margin-top:8px}`;document.head.appendChild(st5);
function miniGame(title,hint,game){if(mg)return;paused=true;const el=document.createElement('div');el.id='jeuMg';el.innerHTML='<div class="box" role="dialog"><h3></h3><div class="hud"><span id="mgL"></span><span id="mgR"></span></div><canvas width="640" height="480"></canvas><p class="hint"></p><div class="row"><button class="b" id="mgX">Abandonner</button></div></div>';
 el.querySelector('h3').textContent=title;el.querySelector('.hint').textContent=hint;document.body.appendChild(el);const cv=el.querySelector('canvas'),g=cv.getContext('2d');const keys={};
 const kd=e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Enter','Escape'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation()}if(e.key==='Escape'){end(null);return}if(!keys[e.key]&&game.key)game.key(e.key,true);keys[e.key]=true},ku=e=>{if(keys[e.key]&&game.key)game.key(e.key,false);keys[e.key]=false};
 addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
 const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*640,(e.clientY-r.top)/r.height*480]};
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);game.down&&game.down(...pt(e))});cv.addEventListener('pointermove',e=>game.move&&game.move(...pt(e),e.buttons));cv.addEventListener('pointerup',e=>game.up&&game.up(...pt(e)));
 let last=performance.now(),done=false;const hud=(l,r)=>{el.querySelector('#mgL').textContent=l;el.querySelector('#mgR').textContent=r};
 const end=res=>{if(done)return;done=true;removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);el.remove();mg=null;paused=false;game.end&&game.end(res)};el.querySelector('#mgX').onclick=()=>end(null);
 game.init&&game.init({g,hud,end,keys});const loop=()=>{if(done)return;const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;game.step(dt,g,keys);requestAnimationFrame(loop)};mg={end};loop()}
/* Putting : vise et frappe. Clavier : flèches pour viser, Espace maintenu puis relâché pour la force. Souris/doigt : tire en arrière depuis la balle et relâche. */
function puttGame(title,holes,onEnd,mini){let hi=0,strokes=0,total=0,parT=0,ball,hole,obs,aim=-Math.PI/2,pow=0,charging=false,vx=0,vy=0,drag=null,G,H,E,msgT=0,msg='',spin=0;
 const seedH=i=>{let x=Math.sin(i*91.7+jourNo()*3.1+(mini?7:0))*1e4;return x-Math.floor(x)};
 const setup=()=>{const r=seedH(hi+1),r2=seedH(hi+11);ball={x:120+r*60,y:390-r2*40};hole={x:470+r2*80,y:90+r*120,r:11};obs=[];spin=0;
  if(mini){const k=hi%6;if(k===1)obs.push({x:260,y:150,w:30,h:220});else if(k===2)obs.push({x:180,y:220,w:280,h:24});else if(k===3){obs.push({x:300,y:60,w:24,h:180});obs.push({x:300,y:300,w:24,h:130})}else if(k===4)obs.push({mill:1,x:320,y:240,L:120});else if(k===5){obs.push({x:220,y:120,w:24,h:240});obs.push({x:400,y:120,w:24,h:240})}}
  else if(hi%2)obs.push({sand:1,x:300,y:200,r:50});const par=mini?2+(hi%3===2?1:0):3;parT+=par;strokes=0;vx=vy=0;aim=Math.atan2(hole.y-ball.y,hole.x-ball.x);upd()};
 const upd=()=>H('Trou '+(hi+1)+' / '+holes+' · normale '+(mini?2+(hi%3===2?1:0):3),'Coups : '+strokes+' · total '+total);
 const shoot=p=>{if(Math.hypot(vx,vy)>1)return;vx=Math.cos(aim)*p;vy=Math.sin(aim)*p;strokes++;upd()};
 return{init(c){H=c.hud;E=c.end;setup()},
  key(k,dn){if(k===' '&&dn&&!Math.hypot(vx,vy)){charging=true;pow=0}if(k===' '&&!dn&&charging){charging=false;shoot(60+pow*520)}},
  down(x,y){if(Math.hypot(x-ball.x,y-ball.y)<40&&!Math.hypot(vx,vy))drag=[x,y]},move(x,y,b){if(drag&&b){aim=Math.atan2(ball.y-y,ball.x-x)}},up(x,y){if(drag){const d=Math.min(160,Math.hypot(x-ball.x,y-ball.y));drag=null;if(d>8)shoot(d*3.6)}},
  step(dt,g,k){if(k.ArrowLeft)aim-=dt*1.6;if(k.ArrowRight)aim+=dt*1.6;if(charging)pow=(Math.sin(performance.now()/350-Math.PI/2)+1)/2;spin+=dt*1.4;
   if(Math.hypot(vx,vy)>0){const sand=obs.some(o=>o.sand&&Math.hypot(ball.x-o.x,ball.y-o.y)<o.r);const fr=sand?3.2:.9;ball.x+=vx*dt;ball.y+=vy*dt;const sp=Math.hypot(vx,vy),ns=Math.max(0,sp-sp*fr*dt-35*dt);vx=sp?vx/sp*ns:0;vy=sp?vy/sp*ns:0;
    if(ball.x<10||ball.x>630){vx=-vx;ball.x=Math.max(10,Math.min(630,ball.x))}if(ball.y<10||ball.y>470){vy=-vy;ball.y=Math.max(10,Math.min(470,ball.y))}
    for(const o of obs){if(o.w&&ball.x>o.x-6&&ball.x<o.x+o.w+6&&ball.y>o.y-6&&ball.y<o.y+o.h+6){const dl=ball.x-(o.x-6),dr=o.x+o.w+6-ball.x,dtp=ball.y-(o.y-6),db=o.y+o.h+6-ball.y,m=Math.min(dl,dr,dtp,db);if(m===dl||m===dr){vx=-vx;ball.x+=m===dl?-dl:dr}else{vy=-vy;ball.y+=m===dtp?-dtp:db}}
     if(o.mill){const ax=Math.cos(spin),ay=Math.sin(spin);for(const sg of[1,-1]){const px=ball.x-o.x,py=ball.y-o.y,t2=px*ax*sg+py*ay*sg;if(t2>0&&t2<o.L){const d=Math.abs(-px*ay+py*ax);if(d<10){vx=-vx;vy=-vy;ball.x+=vx*.05;ball.y+=vy*.05}}}}}
    const dh=Math.hypot(ball.x-hole.x,ball.y-hole.y);if(dh<hole.r&&Math.hypot(vx,vy)<330){vx=vy=0;total+=strokes;const par=mini?2+(hi%3===2?1:0):3;msg=strokes===1?'Trou d\'un coup !':strokes<par?'Birdie !':strokes===par?'Normale.':'Bogey…';msgT=1.6;if(strokes===1)onEnd&&(onEnd.ace=1);if(strokes<par)onEnd&&(onEnd.birdie=1);ball.x=-99}}
   if(msgT>0){msgT-=dt;if(msgT<=0){hi++;if(hi>=holes){E({total,par:parT});return}setup()}}
   g.fillStyle=mini?'#2fa35a':'#3aa860';g.fillRect(0,0,640,480);if(!mini){g.fillStyle='#4cbb70';g.beginPath();g.ellipse(320,240,300,220,0,0,7);g.fill()}else{g.strokeStyle='#d9c9a8';g.lineWidth=12;g.strokeRect(6,6,628,468)}
   for(const o of obs){if(o.sand){g.fillStyle='#e8d8a8';g.beginPath();g.arc(o.x,o.y,o.r,0,7);g.fill()}else if(o.mill){g.save();g.translate(o.x,o.y);g.rotate(spin);g.fillStyle='#c2185b';g.fillRect(-o.L,-6,o.L*2,12);g.restore();g.fillStyle='#7a1f24';g.beginPath();g.arc(o.x,o.y,14,0,7);g.fill()}else{g.fillStyle='#d9c9a8';g.fillRect(o.x,o.y,o.w,o.h)}}
   g.fillStyle='#1a1a1a';g.beginPath();g.arc(hole.x,hole.y,hole.r,0,7);g.fill();g.strokeStyle='#eee';g.beginPath();g.moveTo(hole.x,hole.y);g.lineTo(hole.x,hole.y-55);g.stroke();g.fillStyle='#ff6b4a';g.beginPath();g.moveTo(hole.x,hole.y-55);g.lineTo(hole.x+28,hole.y-46);g.lineTo(hole.x,hole.y-37);g.fill();
   if(ball.x>0){if(!Math.hypot(vx,vy)&&msgT<=0){g.strokeStyle='rgba(255,255,255,.8)';g.setLineDash([6,6]);g.beginPath();g.moveTo(ball.x,ball.y);g.lineTo(ball.x+Math.cos(aim)*90,ball.y+Math.sin(aim)*90);g.stroke();g.setLineDash([])}
    g.fillStyle='#fff';g.beginPath();g.arc(ball.x,ball.y,7,0,7);g.fill()}
   if(charging){g.fillStyle='rgba(0,0,0,.4)';g.fillRect(20,440,200,18);g.fillStyle=pow>.8?'#ff6b4a':'#f2c14e';g.fillRect(20,440,200*pow,18)}
   if(msgT>0){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(170,200,300,70);g.fillStyle='#fff';g.font='700 34px Figtree, Arial';g.textAlign='center';g.fillText(msg,320,248);g.textAlign='left'}},
  end:r=>{const f=mini?miniCb:golfCb;if(f)f(r)}}}
function tennisGame(onEnd){let px=320,cx=320,b,me=0,op=0,E,H,serve=1,msgT=0,msg='';const reset=()=>{b={x:320,y:serve?400:80,vx:(Math.random()-.5)*160,vy:serve?-260:260};serve^=1};
 return{init(c){E=c.end;H=c.hud;reset();H('Toi '+me+' · '+op+' Coach','Premier à 5 points')},move(x){px=x},down(x){px=x},
  step(dt,g,k){if(k.ArrowLeft)px-=420*dt;if(k.ArrowRight)px+=420*dt;px=Math.max(50,Math.min(590,px));const tgt=b.vy<0?b.x+(Math.sin(performance.now()/700)*35):320;cx+=Math.max(-250*dt,Math.min(250*dt,tgt-cx));
   if(msgT>0){msgT-=dt;if(msgT<=0){if(me>=5||op>=5){E({me,op});return}reset()}}else{b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<20||b.x>620)b.vx=-b.vx;
    if(b.vy>0&&b.y>420&&b.y<445&&Math.abs(b.x-px)<55){b.vy=-Math.abs(b.vy)*1.05;b.vx+= (b.x-px)*4}
    if(b.vy<0&&b.y<60&&b.y>35&&Math.abs(b.x-cx)<50){b.vy=Math.abs(b.vy)*1.04;b.vx+=(Math.random()-.5)*220}
    if(b.y>480){op++;msg='Point du coach';msgT=1.2}if(b.y<0){me++;msg='Point pour toi !';msgT=1.2}H('Toi '+me+' · '+op+' Coach','Premier à 5 points')}
   g.fillStyle='#2f6fb3';g.fillRect(0,0,640,480);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(40,20,560,440);g.beginPath();g.moveTo(40,240);g.lineTo(600,240);g.stroke();g.beginPath();g.moveTo(320,20);g.lineTo(320,460);g.stroke();
   g.fillStyle='#f2c14e';g.fillRect(px-50,425,100,14);g.fillStyle='#ff6b4a';g.fillRect(cx-45,40,90,14);g.fillStyle='#d7f04a';g.beginPath();g.arc(b.x,b.y,8,0,7);g.fill();
   if(msgT>0){g.fillStyle='#fff';g.font='700 30px Figtree, Arial';g.textAlign='center';g.fillText(msg,320,250);g.textAlign='left'}},end:onEnd}}
function penaltyGame(onEnd){let shot=0,goals=0,cur=0,dir=1,phase='aim',bx=320,by=420,tx=0,kx=320,kt=320,msgT=0,msg='',E,H;
 return{init(c){E=c.end;H=c.hud;H('Tir 1 / 5','Buts : 0')},key(k,dn){if(dn&&(k===' '||k==='Enter'))fire()},down(){fire()},
  step(dt,g){if(phase==='aim'){cur+=dir*dt*1.4;if(cur>1||cur<-1){dir=-dir;cur=Math.max(-1,Math.min(1,cur))}}
   if(phase==='fly'){by-=520*dt;bx+=(tx-bx)*Math.min(1,dt*6);kx+=(kt-kx)*Math.min(1,dt*5);if(by<120){const saved=Math.abs(bx-kx)<55,post=Math.abs(tx-320)>190;msg=post?'Poteau !':saved?'Arrêt du gardien !':'BUT !!!';if(!saved&&!post)goals++;shot++;phase='msg';msgT=1.4;H('Tir '+Math.min(5,shot+1)+' / 5','Buts : '+goals)}}
   if(phase==='msg'){msgT-=dt;if(msgT<=0){if(shot>=5){E({goals});return}phase='aim';bx=320;by=420;kx=kt=320}}
   g.fillStyle='#3aa860';g.fillRect(0,0,640,480);g.strokeStyle='#fff';g.lineWidth=6;g.strokeRect(110,60,420,80);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;for(let x=110;x<530;x+=20){g.beginPath();g.moveTo(x,60);g.lineTo(x,140);g.stroke()}
   g.fillStyle='#ff6b4a';g.fillRect(kx-35,85,70,50);g.fillStyle='#c68863';g.beginPath();g.arc(kx,75,13,0,7);g.fill();
   if(phase==='aim'){const ax=320+cur*200;g.fillStyle='#f2c14e';g.beginPath();g.moveTo(ax,150);g.lineTo(ax-12,175);g.lineTo(ax+12,175);g.fill()}
   g.fillStyle='#fff';g.beginPath();g.arc(bx,by,12,0,7);g.fill();
   if(phase==='msg'){g.fillStyle='#fff';g.font='700 36px Figtree, Arial';g.textAlign='center';g.fillText(msg,320,300);g.textAlign='left'}},end:onEnd};
 function fire(){if(phase!=='aim')return;tx=320+cur*200;kt=320+(Math.random()<.45?(Math.random()<.5?-1:1)*(120+Math.random()*70):(Math.random()-.5)*60);phase='fly'}}
function battingGame(onEnd){let n=0,hits=0,hr=0,phase='wait',t=0,by=0,spd=0,swing=0,res='',msgT=0,E,H,bxp=320,curve=0;
 return{init(c){E=c.end;H=c.hud;H('Lancer 1 / 10','Coups sûrs : 0 · circuits : 0')},key(k,dn){if(dn&&(k===' '||k==='Enter'))sw()},down(){sw()},
  step(dt,g){t+=dt;if(phase==='wait'&&t>1.2){phase='pitch';by=90;spd=300+Math.random()*260;curve=(Math.random()-.5)*90;t=0}
   if(phase==='pitch'){by+=spd*dt;bxp=320+curve*Math.sin((by-90)/320*Math.PI);if(by>470){res='Prise !';end1()}}
   if(swing>0)swing-=dt*4;if(phase==='msg'){msgT-=dt;if(msgT<=0){n++;if(n>=10){E({hits,hr});return}phase='wait';t=0;H('Lancer '+(n+1)+' / 10','Coups sûrs : '+hits+' · circuits : '+hr)}}
   g.fillStyle='#3aa860';g.fillRect(0,0,640,480);g.fillStyle='#c9a27a';g.beginPath();g.moveTo(320,40);g.lineTo(600,330);g.lineTo(320,470);g.lineTo(40,330);g.fill();g.fillStyle='#fff';g.fillRect(310,400,20,14);
   g.fillStyle='rgba(255,255,255,.25)';g.fillRect(270,385,100,40);g.fillStyle='#1f3b73';g.beginPath();g.arc(320,90,16,0,7);g.fill();
   g.save();g.translate(380,415);g.rotate(-1.2+(1-Math.max(0,swing))*0+Math.max(0,swing)*-1.8);g.fillStyle='#8a5a34';g.fillRect(-4,-70,8,70);g.restore();g.fillStyle='#f2c14e';g.beginPath();g.arc(395,430,14,0,7);g.fill();
   if(phase==='pitch'){g.fillStyle='#fff';g.beginPath();g.arc(bxp,by,8,0,7);g.fill()}
   if(phase==='msg'){g.fillStyle='#fff';g.font='700 34px Figtree, Arial';g.textAlign='center';g.fillText(res,320,250);g.textAlign='left'}},end:onEnd};
 function sw(){if(swing>0)return;swing=1;if(phase!=='pitch')return;const d=Math.abs(by-405);if(d<14){hits++;hr++;res='CIRCUIT ! ⚾';end1()}else if(d<32){hits++;res=['Simple !','Double !'][d<22?1:0];end1()}else if(d<55){res='Fausse balle';end1()}else{res='Élan manqué…';end1()}}
 function end1(){phase='msg';msgT=1.2}}

/* ---------- 1.35 : golf The Lakes et Hoyo 19 ; 1.36 : mini-golf et terrains ---------- */
let sportN=[];
function spotNear(it,rmin){for(let r=rmin;r<rmin+16;r+=1)for(let k=0;k<16;k++){const a=k/16*Math.PI*2,x=it.x+Math.cos(a)*r,z=it.z+Math.sin(a)*r;if(!B.blockedAt(x,z)&&!B.items.some(i=>i.type==='pool'&&B.itemHit(i,x,z,1)))return[x,z]}return[it.x,it.z]}
function sportSetup(){sportN.forEach(n=>{disposeAvatar(n.a);const k=npcs.out.indexOf(n);if(k>=0)npcs.out.splice(k,1)});sportN=[];
 const mk=(re,id,name,cfg,fn,rmin)=>{const it=B.items.find(i=>re.test(i.name||''));if(!it)return;const[x,z]=spotNear(it,rmin==null?Math.max(it.w||6,it.d||6)/2+1.5:rmin);const n=npc('out',id,name,cfg,x,-z,Math.atan2(it.x-x,-(it.z-z)),fn);n.r=4;n.it=it;B.scene.add(n.a.g);sportN.push(n)};
 mk(/^Club House Golf/,'golfpro','Diego, pro de golf',{skin:'#c68863',hair:'court',hairC:'#1b1612',col:'#ffffff',outfit:'ville',h:1.8,b:1,hat:'casquette'},golfTalk);
 mk(/^Hoyo 19/,'hoyo','Serveur · Hoyo 19',{skin:'#6e432c',hair:'court',hairC:'#1b1612',col:'#1f3b73',h:1.76,b:1},hoyoTalk,4);
 mk(/^Minigolf/,'mini','Carla, mini-golf',{skin:'#9b6244',hair:'queue',hairC:'#1b1612',col:'#2e8b57',outfit:'sport',h:1.65,b:.9,hat:'casquette'},miniTalk);
 mk(/^Tennis 1 \(W\)/,'tennis','Marco, prof de tennis',{skin:'#f1c7a3',hair:'court',hairC:'#7a5232',col:'#ffffff',outfit:'sport',h:1.83,b:.95,hat:'casquette'},tennisTalk);
 mk(/^Soccer field/,'soccer','Wilson, entraîneur de soccer',{skin:'#4b2e20',hair:'rase',hairC:'#1b1612',col:'#ff6b4a',outfit:'sport',h:1.8,b:1},soccerTalk);
 mk(/^Terrain de baseball/,'baseball','Rafy, entraîneur de baseball',{skin:'#6e432c',hair:'court',hairC:'#1b1612',col:'#1f3b73',outfit:'sport',h:1.78,b:1.1,hat:'casquette'},baseTalk)}
const openIn=(re,label)=>{const inf=infoOf(re);if(!inf||!inf.h)return true;const m=nowMin()%1440;return inf.h.some(([l,a,b])=>{if(label&&!label.test(l))return false;const A=hm(a),Bm=b==='24:00'?1440:hm(b);return Bm>A?m>=A&&m<Bm:m>=A||m<Bm})};
function golfTalk(){const T='Diego, pro de golf',q=Q();const day=openIn('the lakes golf',/^Golf$/),night=openIn('the lakes golf',/nocturne/);
 if(!day&&!night){talk(T,'Le parcours The Lakes est fermé pour l\'instant : golf de 10 h à 18 h, golf nocturne de 18 h à 23 h (avec supplément).',[{t:'D\'accord'}]);return}
 talk(T,'¡Bienvenido au Club House ! The Lakes : 18 trous, normale 72, dessiné par P.B. Dye. Avec ta Junior Suite, le droit de jeu est gratuit, mais la voiturette est obligatoire, avec un supplément'+(night&&!day?', et le golf nocturne aussi':'')+'. Tu fais quelques trous de putting ?',[
  {t:'⛳ Oui ! Voiturette et 3 trous (supplément de '+(night&&!day?'50':'35')+' $)',f:()=>{const pr=night&&!day?50:35;if(!spend(pr,'Voiturette de golf','activite')){talk(T,'Il te manque de l\'argent de poche pour la voiturette.',[{t:'Dommage'}]);return}
   const cb={};miniGame('⛳ The Lakes — 3 trous de putting','Flèches : viser · Espace maintenu puis relâché : force. Ou tire en arrière depuis la balle avec la souris ou le doigt.',puttGame('',3,cb,false));const orig=cb;
   setTimeout(()=>{},0);golfCb=r=>{if(!r)return;award('golf');if(cb.birdie)award('birdie');if(cb.ace)award('trouun');const d=r.total-r.par;talk(T,'Score : '+r.total+' coups pour une normale de '+r.par+' ('+(d===0?'à la normale':d<0?d+' sous la normale':'+'+d)+'). '+(d<=0?'¡Excelente! Tu as un bel élan.':'Pas mal pour une première fois ! Le Hoyo 19 est juste à côté pour récupérer.'),[{t:'¡Gracias, Diego!'}])}}},
  {t:'Juste regarder, merci.'}])}
let golfCb=null,miniCb=null;
function hoyoTalk(){const T='Serveur · Hoyo 19',q=Q();if(!q.bracelet){talk(T,'Il me faut voir ton bracelet tout-inclus. Passe d\'abord à la réception !',[{t:'D\'accord'}]);return}
 const inf=infoOf('club house golf|hoyo 19');const m=nowMin()%1440;const sl=inf&&inf.h.filter(([l])=>!/golf/i.test(l)).find(([l,a,b])=>m>=hm(a)&&m<hm(b));
 if(!sl){talk(T,'Le Hoyo 19 est fermé en ce moment. Petit-déjeuner de 7 h à 11 h, déjeuner de 12 h à 17 h, souper de 18 h 30 à 22 h 30 selon les soirs. Les heures exactes sont dans l\'application Barceló.',[{t:'Je reviendrai'}]);return}
 const L=/petit/i.test(sl[0])?[['Pancakes au sirop d\'érable','#e0a64e'],['Omelette western','#f2d16b'],['Bagel et fromage à la crème','#d9a35a']]:[['Burger du Club House','#a8642e'],['Club sandwich et frites','#e0b46a'],['Ailes de poulet et nachos','#c9622e'],['Salade César','#5aa84a']];
 talk(T,'¡Bienvenido au Hoyo 19, le bar américain du golf ! '+sl[0]+', vue sur les greens et les lacs. Qu\'est-ce que je te sers ?',L.map(([nm,c])=>({t:nm,f:()=>{const cc=CARN();cc.meals=(cc.meals||0)+1;cc.restos=cc.restos||[];if(!cc.restos.includes('hoyo19')){cc.restos.push('hoyo19');if(cc.restos.length>=3)award('gourmet')}putSave();award('hoyo19');toast('🍔 '+nm+' avec vue sur les lacs du golf. ¡Buen provecho!');talk(T,'Voilà : '+nm.toLowerCase()+'. Les plats de ce menu sont des exemples : la vraie carte est dans l\'application Barceló.',[{t:'¡Gracias!'}])}})).concat([{t:'Rien, merci'}]))}
function miniTalk(){const T='Carla, mini-golf',free=openIn('minigolf',/Gratuit/),lit=openIn('minigolf',/clair/);
 if(!free&&!lit){talk(T,'Le mini-golf ouvre à 9 h. Gratuit jusqu\'à 18 h, éclairé le soir avec supplément.',[{t:'D\'accord'}]);return}
 const go=n=>{if(!free&&!spend(8,'Mini-golf éclairé','activite')){talk(T,'Il te manque de l\'argent de poche pour le supplément du soir.',[{t:'Dommage'}]);return}const cb={};miniCb=r=>{if(!r)return;invEvent('minigolf');award('minigolf');if(n===18)award('mini18');if(cb.ace)award('trouun');talk(T,r.total+' coups sur '+n+' trous (normale '+r.par+'). '+(r.total<=r.par?'¡Campeón! Tu bats la normale !':'Bravo ! Le moulin rouge est piégeant, hein ?'),[{t:'¡Gracias!'}])};miniGame('⛳ Mini-golf Barceló — '+n+' trous','Flèches : viser · Espace maintenu puis relâché : force. Ou tire en arrière depuis la balle.',puttGame('',n,cb,true))};
 talk(T,'¡Hola! Le mini-golf de 18 trous'+(free?' est gratuit en journée':' est éclairé ce soir (supplément de 8 $)')+'. Attention au moulin rouge ! Tu fais le parcours complet ou un petit 6 trous ?',[{t:'⛳ Les 18 trous',f:()=>go(18)},{t:'Un parcours rapide de 6 trous',f:()=>go(6)},{t:'Plus tard'}])}
function tennisTalk(){const T='Marco, prof de tennis';if(!openIn('tennis',null)){talk(T,'Les courts sont fermés : éclairage jusqu\'à 22 h. Reviens demain !',[{t:'D\'accord'}]);return}
 talk(T,'¡Hola! 4 courts éclairés, raquettes et balles fournies. On échange quelques balles ? Le premier à 5 points gagne.',[{t:'🎾 On joue !',f:()=>miniGame('🎾 Tennis avec Marco','Flèches gauche/droite, ou glisse la souris ou le doigt, pour déplacer ta raquette.',tennisGame(r=>{if(!r)return;invEvent('tennis');if(r.me>r.op)award('tennis');talk(T,r.me>r.op?'¡Buen partido! '+r.me+'–'+r.op+' pour toi, joli revers !':'Pas mal ! '+r.me+'–'+r.op+'. On rejoue demain ?',[{t:'¡Gracias, Marco!'}])}))},{t:'Plus tard'}])}
const fieldOpen=()=>{const h=nowMin()/60%24;return h>=8&&h<19};
function soccerTalk(){const T='Wilson, entraîneur de soccer';if(!fieldOpen()){talk(T,'Le terrain est fermé pour la soirée. Reviens entre 8 h et 19 h !',[{t:'D\'accord'}]);return}
 talk(T,'Terrain professionnel de 100 × 55 m ! Séance de tirs de pénalité : 5 tirs contre notre gardien. ¿Listo?',[{t:'⚽ ¡Vamos!',f:()=>miniGame('⚽ Tirs de pénalité','Espace, Entrée ou un clic pour tirer quand la flèche jaune vise le bon coin.',penaltyGame(r=>{if(!r)return;if(r.goals>=3)award('penalty');talk(T,r.goals+' buts sur 5 ! '+(r.goals>=4?'¡Golazo! Le gardien veut une revanche.':r.goals>=3?'¡Muy bien!':'Le gardien était en forme aujourd\'hui…'),[{t:'¡Gracias!'}])}))},{t:'Plus tard'}])}
function baseTalk(){const T='Rafy, entraîneur de baseball';if(!fieldOpen()){talk(T,'Le terrain est fermé ce soir. Reviens entre 8 h et 19 h !',[{t:'D\'accord'}]);return}
 talk(T,'Ici, le baseball, c\'est le sport national ! Prends le bâton : 10 lancers, frappe au bon moment.',[{t:'⚾ Au bâton !',f:()=>miniGame('⚾ Au bâton avec Rafy','Espace, Entrée ou un clic pour frapper quand la balle arrive au marbre.',battingGame(r=>{if(!r)return;if(r.hr)award('circuit');if(r.hits>=5)award('frappeur');talk(T,r.hits+' coups sûrs, dont '+r.hr+' circuit'+(r.hr>1?'s':'')+' ! '+(r.hr?'¡Jonrón! Comme un vrai pelotero dominicain !':'Bel effort ! La balle courbe est traîtresse.'),[{t:'¡Gracias, Rafy!'}])}))},{t:'Plus tard'}])}

/* =========== 1.37 à 1.40 =========== */
const MIN_AGE=()=>save&&save.age||null;
function askAge(cb){const a=MIN_AGE();if(a){cb(a);return}talk('Petite question','Pour savoir à quels endroits ton vacancier a accès (spa dès 16 ans, discothèque et casino dès 18 ans, The Xone pour les 13 à 17 ans) : quel âge a-t-il ?',[{t:'Moins de 13 ans',f:()=>setA('enfant')},{t:'13 à 15 ans',f:()=>setA('ado')},{t:'16 ou 17 ans',f:()=>setA('ado16')},{t:'18 ans et plus',f:()=>setA('adulte')}]);function setA(a){save.age=a;putSave();cb(a)}}
const isAdult=a=>a==='adulte',isTeen=a=>a==='ado'||a==='ado16';
/* ----- 1.37 U-Spa ----- */
let spa=null;
function spaDefs(){if(B.IN_DEF.spa)return;
 B.IN_DEF.spa={n:'U-Spa Bávaro',ph:[],note:'Intérieur imaginé (aucune photo) ; services et âges selon la fiche validée : piscines à jets, jacuzzis chauds et froids, sauna, hammam, douches Vichy.'};
 B.IN_BUILD.spa=()=>{const b=B.IB();b.floor(30,24,new THREE.MeshStandardMaterial({color:'#e8e2d6',roughness:.5}));b.box(30,.2,24,'#f4efe6',0,4.2,0,{solid:false});
  b.box(.3,4.2,24,'#d9cdb8',-15,0,0);b.box(.3,4.2,24,'#d9cdb8',15,0,0);b.box(30,4.2,.3,'#d9cdb8',0,0,-12);b.box(30,4.2,.3,'#d9cdb8',0,0,12);
  b.box(4,1.05,1,'#8a6a44',-10,0,9);b.sign('U-SPA',3,.6,-10,2.6,11.8,Math.PI,{bg:'#7a9a8a',font:'700 100px Georgia'});
  const pool=(x,z,w,d,c,name)=>{b.box(w+.6,.5,d+.6,'#cfc6b4',x,0,z,{solid:false});const wm=new THREE.Mesh(new THREE.BoxGeometry(w,.06,d),new THREE.MeshStandardMaterial({color:c,roughness:.1,transparent:true,opacity:.85,emissive:c,emissiveIntensity:.15}));wm.position.set(x,.48,z);b.grp.add(wm);b.zone(x,z,Math.max(w,d)/2+.5,name)};
  pool(-4,-3,8,5,'#3fc1d8','Piscine thermale à jets');pool(6,-6,3.4,3.4,'#5fd2e0','Jacuzzi chaud');pool(10.5,-6,3,3,'#a8e6f0','Bassin froid');
  b.box(4.6,2.6,.2,'#a0703c',8,0,3);b.box(.2,2.6,4,'#a0703c',10.3,0,5);b.box(.2,2.6,4,'#a0703c',5.7,0,5);b.zone(8,5,2,'Sauna');b.box(3.6,.45,1,'#c08a4c',8,0,6.3,{solid:false});
  b.box(4.6,2.6,.2,'#bfc9cc',-1,0,3);b.box(.2,2.6,4,'#bfc9cc',1.3,0,5);b.box(.2,2.6,4,'#bfc9cc',-3.3,0,5);b.zone(-1,5,2,'Hammam');
  b.box(2.2,2.6,2.2,'#e9e1d2',-12.5,0,-8,{solid:false});b.zone(-12.5,-8,1.6,'Douche Vichy');
  for(let i=0;i<4;i++)b.box(.8,.4,2,'#ffffff',-12+i*1.6,0,2.5,{solid:false});b.zone(-10,2.5,3,'Salle de repos');
  for(let i=0;i<5;i++)b.plant(-14+i*7,-11,1);return{...b,spawn:[-10,10.5,0],bg:'#efe8dc',spaFx:1}}}
function spaInside(IN){spa=null;if(IN.key!=='spa')return;const n=npc('in','spar','Lucía, réception du spa',{skin:'#c68863',hair:'chignon',hairC:'#1b1612',col:'#7a9a8a',h:1.65,b:.9},-10,10.1,Math.PI,()=>spaDesk());n.r=3;IN.scene.add(n.a.g);
 const N=120,pos=new Float32Array(N*3);for(let i=0;i<N;i++)pos.set([-1+(Math.random()-.5)*4,Math.random()*2.4,5+(Math.random()-.5)*3.6],i*3);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));const steam=new THREE.Points(g,new THREE.PointsMaterial({color:'#ffffff',size:.35,transparent:true,opacity:.35,depthWrite:false}));IN.scene.add(steam);spa={steam,done:new Set(),pass:SPA().day===jourNo()}}
const SPA=()=>{const s=save||{};if(!s.spa)s.spa={day:0};return s.spa};
const SPOTS=[['jets','Piscine thermale à jets',-4,-3,3.5],['chaud','Jacuzzi chaud',6,-6,1.8],['froid','Bassin froid',10.5,-6,1.6],['sauna','Sauna',8,5,1.8],['hammam','Hammam',-1,5,1.8],['vichy','Douche Vichy',-12.5,-8,1.4]];
function spaDesk(){const T='Lucía, réception du spa';askAge(a=>{if(a==='enfant'||a==='ado'){talk(T,'Désolée, le spa est réservé aux 16 ans et plus. Il existe un Teen Spa avec des soins adaptés : demande à tes parents de réserver !',[{t:'D\'accord'}]);return}
 if(SPA().day===jourNo()){talk(T,'Ton accès au circuit est valide toute la journée. Profite bien ! Les soins se réservent 24 h à l\'avance.',[{t:'¡Gracias!'}]);return}
 talk(T,'Bienvenue au U-Spa, 5 000 m² de détente ! Le circuit d\'hydrothérapie est en supplément : piscines à jets, jacuzzis chauds et froids, sauna, hammam et douche Vichy. Je te prépare un accès pour la journée ?',[{t:'Oui (supplément de 30 $)',f:()=>{if(!spend(30,'Circuit du U-Spa','activite')){talk(T,'Il te manque de l\'argent de poche.',[{t:'Dommage'}]);return}SPA().day=jourNo();putSave();spa.pass=true;talk(T,'Voici ton peignoir et tes sandales. Fais les six étapes du circuit, à ton rythme !',[{t:'Parfait'}])}},{t:'Un massage (supplément de 70 $)',f:()=>{if(!spend(70,'Massage au U-Spa','activite')){talk(T,'Il te manque de l\'argent de poche.',[{t:'Dommage'}]);return}const f=$('#fade');if(f){f.hidden=false;f.style.opacity=1}musicStart('bachata');setTimeout(()=>{musicStop();if(f)f.style.opacity=0;CLK().mode!=='reel'&&(CLK().min+=50);applyEnv();award('massage');toast('💆 Cinquante minutes de massage aux huiles tropicales… tu flottes.')},3000)}},{t:'Non merci'}])})}
function spaStation(sp){if(!spa.pass){talk('U-Spa','Il faut d\'abord un accès au circuit : passe voir Lucía, à la réception du spa.',[{t:'D\'accord'}]);return}
 const[id,nm]=sp,f=$('#fade');const msg={jets:'Les jets te massent le dos… divin.',chaud:'38 °C : tes muscles fondent.',froid:'Brrr ! 14 °C, ça réveille !',sauna:'80 °C de chaleur sèche, ça sent le bois…',hammam:'La vapeur parfumée à l\'eucalyptus t\'enveloppe.',vichy:'Une pluie de jets tièdes te tombe dessus.'}[id];
 if(f){f.hidden=false;f.style.opacity=.85}setTimeout(()=>{if(f)f.style.opacity=0;spa.done.add(id);toast('🧖 '+nm+' : '+msg+' ('+spa.done.size+'/6)');if(spa.done.size>=6){award('spa');setTimeout(()=>toast('✨ Circuit d\'hydrothérapie complété ! Tu es détendu comme jamais.'),2500)}const sn=SUN();sn.v=Math.max(0,sn.v-8);putSave()},1800)}
function nearSpaSpot(){if(!spa)return null;const p=B.walk.pos;return SPOTS.find(sp=>Math.hypot(sp[2]-p.x,sp[3]-p.z)<sp[4]+.8)||null}
function updSpa(dt){if(!spa)return;const a=spa.steam.geometry.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i+1]+=dt*.3;if(a[i+1]>2.5)a[i+1]=0}spa.steam.geometry.attributes.position.needsUpdate=true}
/* ----- 1.38 Pirates Island, Barcy, The Xone ----- */
let slide=null,pirate=null;
function pirSetup(){const it=B.items.find(i=>/^Pirates Island/.test(i.name||''));const tw=B.items.find(i=>i.name==='Slide tower');if(!it||!tw)return;const[x,z]=spotNear(it,Math.max(it.w,it.d)/2+2);
 const n=npc('out','pirate','Capitán Barcy, île des Pirates',{skin:'#9b6244',hair:'long',hairC:'#1b1612',col:'#c8473a',outfit:'plage',h:1.8,b:1.1,hat:'bob'},x,-z,Math.atan2(it.x-x,-(it.z-z)),()=>pirTalk());n.r=4;B.scene.add(n.a.g);pirate={n,it,tw}}
const pirOpen=()=>openIn('pirates island',null);
function pirTalk(){const T='Capitán Barcy',P=save.pir||0;if(!pirOpen()){talk(T,'¡Ahoy! L\'île des Pirates ouvre de 9 h à 18 h. Reviens demain, moussaillon !',[{t:'¡Ahoy!'}]);return}
 if(P===jourNo()){talk(T,'¡Ahoy, '+who()+'! Ton bracelet du parc est valide aujourd\'hui. La tour des glissades t\'attend, et la piscine fait des vagues !',[{t:'¡Al abordaje!'}]);return}
 talk(T,'¡Ahoy! Bienvenue à l\'île des Pirates : piscine à vagues, galion et toboggans à sensations. Pour ta chambre, c\'est en supplément (inclus pour le Family Club et le Premium Level). Taille minimale : 1,20 m.',[{t:'Bracelet du parc pour la journée (supplément de 25 $)',f:()=>{if(!spend(25,'Bracelet île des Pirates','activite')){talk(T,'Il te manque quelques pièces d\'or…',[{t:'Dommage'}]);return}save.pir=jourNo();putSave();award('pirates');talk(T,'¡Al abordaje! Monte en haut de la tour des glissades, à côté du galion.',[{t:'¡Vamos!'}])}},{t:'Non merci'}])}
function slideGo(){cy=Math.atan2(pirate.tw.x-pirate.it.x,-pirate.tw.z+pirate.it.z);const tw=pirate.tw,it=pirate.it;const x0=tw.x,z0=-tw.z,pts=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI*3,r=3.2;pts.push(new THREE.Vector3(x0+Math.cos(a)*r,9-i*.3,z0+Math.sin(a)*r))}const ex=it.x,ez=-it.z;pts.push(new THREE.Vector3((x0+ex)/2,1.2,(z0+ez)/2));pts.push(new THREE.Vector3(ex,-.6,ez));
 slide={c:new THREE.CatmullRomCurve3(pts),u:0};toast('🏴‍☠️ 3… 2… 1… WAAAAH !');const c=SND.ctx;if(c&&c.state==='running'){const s2=c.createBufferSource();s2.buffer=SND.noise;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=900;const g=c.createGain();g.gain.value=.2;s2.connect(f).connect(g).connect(SND.nodes.master);s2.start();s2.stop(c.currentTime+3.4);slide.snd=s2}}
function updSlide(dt){if(!slide)return false;slide.u+=dt/3.4;const u=Math.min(1,slide.u),p=slide.c.getPointAt(u),tg=slide.c.getTangentAt(u);av.g.position.copy(p);av.g.position.y-=.1;av.g.rotation.y=Math.atan2(tg.x,tg.z);av.body.rotation.x=-.9;av.arms[0].rotation.set(0,0,-2.6);av.arms[1].rotation.set(0,0,2.6);
 B.walk.pos.set(p.x,0,p.z);heading=Math.atan2(-tg.x,-tg.z);if(u>=1){slide=null;av.body.rotation.x=0;blip('splash',{v:.2});blip('splash',{at:.15,v:.15});award('glissade');questEv('slide');const c=CARN();c.slides=(c.slides||0)+1;putSave();if(c.slides>=3)award('glissade3');toast('💦 PLOUF ! On remonte ?')}return true}
function nearTower(){if(!pirate||B.INSIDE)return false;const p=B.walk.pos;return Math.hypot(pirate.tw.x-p.x,pirate.tw.z+p.z)<8}
function waveBob(t){if(!pirate||!inPool||B.INSIDE)return 0;const p=B.walk.pos;if(Math.hypot(pirate.it.x-p.x,pirate.it.z+p.z)>Math.max(pirate.it.w,pirate.it.d)/2+2)return 0;const m=nowMin()%1440;if(!pirOpen())return 0;award('vagues');return Math.sin(t*1.8)*.28}
function xoneDefs(){if(B.IN_DEF.xone)return;B.IN_DEF.xone={n:'The Xone (ados 13-17 ans)',ph:[],note:'Espace ados imaginé (aucune photo) ; horaires, âge et « sans alcool » selon la fiche du casino.'};
 B.IN_BUILD.xone=()=>{const b=B.IB();b.floor(20,16,new THREE.MeshStandardMaterial({color:'#2a2a3a',roughness:.6}));b.box(20,.2,16,'#141420',0,3.6,0,{solid:false});[-10,10].forEach(x=>b.box(.3,3.6,16,'#3a2a5a',x,0,0));[-8,8].forEach(z=>b.box(20,3.6,.3,'#3a2a5a',0,0,z));
  b.sign('THE XONE',6,1,0,2.6,-7.8,0,{bg:'#7a2ae0',font:'800 120px Figtree, Arial'});b.box(2.4,.8,1.2,'#e0e0e0',-5,0,-2);b.zone(-5,-2,2,'Air hockey');b.box(3,1.6,.3,'#111',4,0,-7.5);b.zone(4,-6,2.4,'Jeux vidéo');for(let i=0;i<9;i++)b.box(1.2,.04,1.2,['#ff4fa0','#4fc3ff','#ffd24f'][i%3],-1.2+(i%3)*1.25,0,3+((i/3)|0)*1.25,{solid:false});b.zone(0,4.2,2.5,'Piste de danse');
  b.box(3,1,.8,'#5a3a7a',7,0,5);b.zone(7,5,2,'Bar sans alcool');return{...b,spawn:[0,6.8,0],bg:'#1a1a2a',dark:true}}}
const XSPOTS=[['air','Air hockey',-5,-2,2.4],['vid','Jeux vidéo',4,-6,2.4],['danse','Piste de danse',0,4.2,2.4]];
function xoneInside(IN){if(IN.key!=='xone')return;const n=npc('in','xbar','Barman du Xone',{skin:'#6e432c',hair:'rase',hairC:'#1b1612',col:'#7a2ae0',h:1.8,b:1},7,5.9,Math.PI,()=>talk('Barman du Xone','Ici, c\'est 100 % sans alcool ! Smoothie mangue-passion, limonade, ou mocktail fluo ?',[['Smoothie mangue-passion','#ffb21e'],['Limonade à la menthe','#d8f0b8'],['Mocktail fluo','#7af0c8']].map(([nm,c])=>({t:nm,f:()=>{const q=Q(),cc=CARN();q.drinkC=c;drinkUntil=performance.now()+120000;if(!cc.drinks.includes(nm))cc.drinks.push(nm);putSave();rebuild();toast('🥤 '+nm+' !')}}))));n.r=3;IN.scene.add(n.a.g);award('xone')}
function xoneSpot(sp){if(sp[0]==='air')miniGame('🏒 Air hockey au Xone','Flèches ou souris pour déplacer ton poussoir. Premier à 5 !',tennisGame(r=>{if(r&&r.me>r.op)award('airhockey')}));else if(sp[0]==='vid')miniGame('🎮 Jeu vidéo de soccer','Espace ou un clic pour tirer quand la flèche vise le bon coin.',penaltyGame(()=>{}));else{musicStart('merengue');rhythm({title:'💃 Danse au Xone',cues:['À gauche !','On descend !','Les bras en l\'air !','À droite !'],n:16,gap:.85,onPose:i=>setPose(i),onEnd:sc=>{musicStop();toast('🕺 '+sc+' % ! Le DJ te salue.')}})}}
/* ----- 1.39 Discothèque, casino, bars du lobby, galerie ----- */
function discoDefs(){if(B.IN_DEF.disco)return;B.IN_DEF.disco={n:'Discothèque Bávaro (18+)',ph:[],note:'Salle imaginée (aucune photo) ; horaires, âge et tenue selon la fiche validée.'};
 B.IN_BUILD.disco=()=>{const b=B.IB();b.floor(24,20,new THREE.MeshStandardMaterial({color:'#101018',roughness:.4}));b.box(24,.2,20,'#05050a',0,5,0,{solid:false});[-12,12].forEach(x=>b.box(.3,5,20,'#1a1a28',x,0,0));[-10,10].forEach(z=>b.box(24,5,.3,'#1a1a28',0,0,z));
  const tiles=[];for(let i=0;i<36;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1.4,.05,1.4),new THREE.MeshBasicMaterial({color:'#ff4fa0'}));m.position.set(-3.75+(i%6)*1.5,.03,-3.75+((i/6)|0)*1.5);m.userData.tile=i;b.grp.add(m);tiles.push(m)}
  b.box(4,1.3,1.4,'#222',0,0,-8.5);b.sign('DJ',1.6,.5,0,2.2,-9.7,0,{bg:'#7a2ae0',font:'800 100px Figtree, Arial'});b.box(5,1.05,1,'#2a2a40',8.5,0,6);b.zone(8.5,6,2.5,'Bar de la discothèque');b.zone(0,0,5,'Piste de danse');
  const ball=new THREE.Mesh(new THREE.IcosahedronGeometry(.6,1),new THREE.MeshStandardMaterial({color:'#dddddd',metalness:1,roughness:.1,flatShading:true}));ball.position.set(0,4.2,0);ball.userData.ball=1;b.grp.add(ball);
  return{...b,spawn:[0,8.5,0],bg:'#05050a',dark:true}}}
let disco=null;
function discoInside(IN){disco=null;if(IN.key!=='disco')return;const tiles=[],grp=IN.scene.children.find(o=>o.type==='Group');let ball=null;grp.traverse(o=>{if(o.userData.tile!=null)tiles.push(o);if(o.userData.ball)ball=o});disco={tiles,ball,dancers:[]};musicStart('merengue');
 const n=npc('in','dbar','Barman de la discothèque',{skin:'#4b2e20',hair:'rase',hairC:'#1b1612',col:'#222222',h:1.8,b:1},8.5,6.9,Math.PI,function(){barMenu({name:'Bar de la discothèque',short:'Discothèque'})});n.r=3;n.bar=1;IN.scene.add(n.a.g);
 for(let i=0;i<12;i++){const a=makeAvatar(cleanCfg({skin:SKINS[i%7],hair:HAIRS[i%HAIRS.length][0],hairC:HAIRC[(i*2)%7][0],outfit:i%2?'robe':'soiree',col:CLOTH[(i*3)%10],h:TAILLES[i%3][0],b:SILH[i%3][0]}));a.g.position.set(-4+(i%4)*2.6+(Math.random()-.5),0,-4+((i/4)|0)*2.6);IN.scene.add(a.g);disco.dancers.push(a)}award('disco')}
function updDisco(t){if(!disco)return;const cols=['#ff4fa0','#4fc3ff','#ffd24f','#7af0c8','#9b6bff'];const bt=Math.floor(t*2.2);disco.tiles.forEach((m,i)=>m.material.color.set(cols[(i*7+bt)%cols.length]));if(disco.ball)disco.ball.rotation.y=t*.8;
 disco.dancers.forEach((a,i)=>{const s2=Math.sin(t*4.4+i);a.legs[0].rotation.x=s2*.4;a.legs[1].rotation.x=-s2*.4;a.body.position.y=Math.abs(s2)*.05;a.arms[0].rotation.set(-1+Math.sin(t*2.2+i)*.6,0,-.4);a.arms[1].rotation.set(-1-Math.sin(t*2.2+i)*.6,0,.4);a.g.rotation.y=t*.4+i})}
function casinoExtra(IN){if(IN.key!=='casino')return;const p=B.walk.pos;const n=npc('in','bjbar','Barman · Black Jack Bar',{skin:'#6e432c',hair:'court',hairC:'#1b1612',col:'#8a1d1d',h:1.78,b:1},p.x-3,p.z-3,Math.PI/4,function(){if(!openIn('casino',/Black Jack/)){talk('Black Jack Bar','Le bar ouvre à 15 h.',[{t:'D\'accord'}]);return}barMenu({name:'Black Jack Bar',short:'Black Jack Bar'})});n.r=3;n.bar=1;IN.scene.add(n.a.g)}
function lobbyBars(IN){if(IN.key!=='lobby')return;const CA=(IN.anchors&&IN.anchors.carey)||[13,1.2,0];const c=npc('in','carey','Barman · Bar Carey',{skin:'#9b6244',hair:'court',hairC:'#1b1612',col:'#e2763f',h:1.78,b:1},CA[0],CA[1],CA[2],function(){if(!openIn('carey',null)){talk('Bar Carey','Le Carey ouvre à 8 h.',[{t:'D\'accord'}]);return}barMenu({name:'Bar Carey',short:'Bar Carey'})});c.r=3.4;c.bar=1;IN.scene.add(c.a.g);
 const G=[['org','Organic Caribbean',-16,[['cacao','Tablette de cacao dominicain bio',8],['cafeg','Sac de café dominicain moulu',12],['vanille','Vanille et épices des Caraïbes',9]]],['bout','Boutique',-8,[['lin','Ensemble en lin blanc (nouvelle tenue)',45],['robeb','Robe de plage brodée',35],['sandales','Sandales de cuir',30]]],['joy','Joyería',0,[['larimar','Bracelet de larimar',40],['ambre','Pendentif en ambre dominicain',55]]],['pharma','Pharmacie',8,[['creme','Crème solaire FPS 50 (4 applications)',18],['aloes','Gel d\'aloès après-soleil',15],['repel','Chasse-moustiques (3 applications)',12]]],['souv','Souvenirs',16,[['poupee','Poupée sans visage (artisanat dominicain)',20],['maracas','Maracas peintes',12],['tshirt','T-shirt « Punta Cana »',25]]]];
 const SA=IN.anchors&&IN.anchors.shops;G.forEach(([id,nm,x,list],i)=>{const P=SA&&SA[i]?SA[i]:{x,z:27.5,y:0,ry:Math.PI};const n=npc('in','g'+id,nm,{skin:SKINS[(i*2+1)%7],hair:['long','court','chignon','queue','court'][i],hairC:'#1b1612',col:['#6b8f3a','#c8473a','#7d5a8c','#2e6f95','#e2763f'][i],h:1.68,b:1},P.x,P.z,P.ry,()=>galShop(nm,list));n.a.g.position.y=P.y||0;n.lv=P.y||0;n.r=2.6;IN.scene.add(n.a.g)})}
function galShop(nm,list){talk(nm,'¡Bienvenido! Il te reste '+usd(money())+'. Qu\'est-ce qui te plaît ?'+(nm==='Souvenirs'?' La poupée sans visage est un symbole de l\'artisanat dominicain : elle représente toutes les femmes du pays.':''),list.map(([id,n2,pr])=>({t:n2+' · '+usd(pr)+(owned().includes(id)&&!['creme','aloes','repel'].includes(id)?' (déjà acheté)':''),f:()=>galBuy(nm,id,n2,pr)})).concat([{t:'Juste regarder'}]))}
function galBuy(nm,id,n2,pr){if(!['creme','aloes','repel'].includes(id)&&owned().includes(id)){talk(nm,'Tu l\'as déjà !',[{t:'Ah oui'}]);return}if(SHOP.find(x=>x[0]===id)){buy(id,n2,pr);return}if(!spend(pr,n2,'boutique')){talk(nm,'Il te manque '+usd(pr-money())+'.',[{t:'Dommage'}]);return}owned().push(id);let m='Merci ! Voici : '+n2.toLowerCase()+'.';
 if(id==='lin'){save.av.outfit='lin';m+=' Tu le portes déjà, et il est dans « Mon vacancier ».'}if(id==='robeb'){save.av.outfit='robe';save.av.col='#ffffff';m+=' Robe blanche brodée enfilée !'}if(id==='ambre')m+=' L\'ambre dominicain contient parfois des insectes vieux de millions d\'années !';
 putSave();rebuild();award('souvenir');const c=CARN();c.gal=(c.gal||0)+1;if(c.gal>=3)award('magasinage');talk(nm,m+' Il te reste '+usd(money())+'.',[{t:'¡Gracias!'}])}
function adultGate(key){const T={disco:'Discothèque Bávaro',casino:'Casino Bávaro',xone:'The Xone'}[key];
 if(key!=='xone'&&SANS){talk(T,'Cet endroit est réservé aux adultes et n\'est pas accessible dans cette version du jeu.',[{t:'D\'accord'}]);return false}
 const a=MIN_AGE();if(!a){askAge(()=>{});return false}
 if(key==='xone'){if(!isTeen(a)){talk(T,a==='adulte'?'The Xone, c\'est pour les 13 à 17 ans seulement ! Les adultes, c\'est la discothèque d\'à côté.':'The Xone, c\'est à partir de 13 ans. Le Barcy Kids Club est fait pour toi !',[{t:'D\'accord'}]);return false}if(!openIn('casino',/Xone/)){talk(T,'The Xone ouvre de 22 h à 1 h du matin.',[{t:'D\'accord'}]);return false}return true}
 if(!isAdult(a)){talk(T,'Désolé, c\'est réservé aux 18 ans et plus.'+(isTeen(a)?' Les ados ont The Xone, juste à côté, de 22 h à 1 h !':''),[{t:'D\'accord'}]);return false}
 if(key==='disco'&&!openIn('casino',/Discoth/)){talk(T,'La discothèque ouvre de 23 h à 3 h du matin.',[{t:'D\'accord'}]);return false}
 const o=cfgNow.outfit;if(key==='disco'&&!['soiree','robe','lin','ville'].includes(o)){award('refoule');talk(T,'Tenue de soirée exigée à la discothèque. Va te changer dans ta chambre !',[{t:'D\'accord'}]);return false}
 if(key==='casino'&&(['bain','piece','deux','plage','sport','peignoir','pyjama','tshirt'].includes(o)||OUTFITS[o].shoe==='sandal')){award('refoule');talk(T,'Tenue correcte au casino : shorts, sandales et débardeurs interdits.',[{t:'D\'accord'}]);return false}return true}
/* ----- 1.40 Début et fin du voyage ----- */
let bus=null;
function busArrival(){const lob=B.items.find(i=>/^Lobby Palace/.test(i.name||''));if(!lob)return;const w=B.walk;const g=new THREE.Group();const bd=new THREE.Mesh(new THREE.BoxGeometry(2.5,3,11),mat('#ffffff',.4));bd.position.y=1.8;g.add(bd);const st=new THREE.Mesh(new THREE.BoxGeometry(2.55,.5,11.02),mat('#0d8ea6',.4));st.position.y=1.2;g.add(st);
 const wnd=new THREE.Mesh(new THREE.BoxGeometry(2.56,.9,9),mat('#1a2a3a',.1));wnd.position.set(0,2.5,-.6);g.add(wnd);[[-1,-3.5],[1,-3.5],[-1,3.5],[1,3.5]].forEach(([a,b2])=>{const wh=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.3,14),mat('#111'));wh.rotation.z=Math.PI/2;wh.position.set(a*1.2,.5,b2);g.add(wh)});
 const fx=-Math.sin(w.yaw),fz=-Math.cos(w.yaw),rx=Math.cos(w.yaw),rz=-Math.sin(w.yaw);g.position.set(w.pos.x-rx*3,0,w.pos.z-rz*3);g.rotation.y=Math.atan2(fx,fz);B.scene.add(g);bus={g,t:0,dir:[fx,fz]};
 setTimeout(()=>talk('Chauffeur de l\'autobus','¡Llegamos! Bienvenue au Barceló Bávaro Palace ! 30 minutes depuis l\'aéroport de Punta Cana… Attention, il fait 30 °C dehors. ¡Feliz estadía!',[{t:'¡Gracias! (descendre)',f:()=>{toast('☀️ Tu descends de l\'autobus climatisé… la chaleur et l\'humidité te tombent dessus !');award('autobus')}}]),1200)}
function updBus(dt){if(!bus||dlg)return;bus.t+=dt;if(bus.t>4){bus.g.position.x+=bus.dir[0]*8*dt*Math.min(1,(bus.t-4)/2);bus.g.position.z+=bus.dir[1]*8*dt*Math.min(1,(bus.t-4)/2)}if(bus.t>14){B.scene.remove(bus.g);bus.g.traverse(o=>{if(o.isMesh)o.geometry.dispose()});bus=null}}
function saonaDefs(){if(B.IN_DEF.saona)return;B.IN_DEF.saona={n:'Île Saona (excursion)',ph:[],note:'Excursion facultative vendue sur la plage ; île Saona réelle (parc national de l\'Est), scène imaginée pour le jeu.'};
 B.IN_BUILD.saona=()=>{const b=B.IB();b.floor(80,60,new THREE.MeshStandardMaterial({color:'#f4ead0',roughness:1}));const sea=new THREE.Mesh(new THREE.PlaneGeometry(200,120).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#3fd0dc',roughness:.1,emissive:'#0aa',emissiveIntensity:.2}));sea.position.set(0,.02,-50);b.grp.add(sea);
  for(let i=0;i<26;i++){const x=-38+i*3+(i%3),z=10+(i%4)*4;const tr=new THREE.Mesh(new THREE.CylinderGeometry(.15,.22,7,6),IMx('#8a6a44'));tr.position.set(x,3.5,z);tr.rotation.z=(i%5-2)*.08;b.grp.add(tr);for(let k=0;k<6;k++){const lf=new THREE.Mesh(new THREE.BoxGeometry(.3,.05,2.8),IMx('#2e8b57'));lf.position.set(x,7,z);lf.rotation.y=k;lf.rotation.x=.4;lf.geometry.translate(0,0,1.2);b.grp.add(lf)}}
  const star=(x,z)=>{const g=new THREE.Group();for(let k=0;k<5;k++){const a=new THREE.Mesh(new THREE.ConeGeometry(.08,.35,4),IMx('#e4572e'));a.rotation.z=Math.PI/2;a.rotation.y=k*1.256;a.position.set(Math.cos(k*1.256)*.15,0,Math.sin(k*1.256)*.15);g.add(a)}g.position.set(x,.03,z);b.grp.add(g)};for(let i=0;i<8;i++)star(-10+i*3,-14-(i%3)*2);
  b.zone(0,-14,8,'Piscine naturelle aux étoiles de mer');b.zone(0,6,20,'Plage de l\'île Saona');return{...b,spawn:[0,0,Math.PI],bg:'#bfe6f2'}}}
function saonaGo(){saonaDefs();const lob=B.items.find(i=>/^Lobby Palace/.test(i.name||''));talk('Manuel, excursions','¡Buenos días! Le catamaran nous attend. Direction l\'île Saona : plage de carte postale et piscine naturelle aux étoiles de mer. Retour vers 17 h !',[{t:'⛵ ¡Vamos!',f:()=>{B.enterInterior('saona',null);save.saonaDone=jourNo();owned().splice(owned().indexOf('saona'),1);putSave();award('saona');invEvent('saona');setTimeout(()=>toast('🏝️ Île Saona ! Cherche les étoiles de mer dans la piscine naturelle. « Sortir » pour rentrer à l\'hôtel vers 17 h.'),1500)}},{t:'Pas aujourd\'hui'}])}
function saonaBack(){if(CLK().mode!=='reel'){const c=CLK(),m=c.min%1440;if(m<17*60)c.min+=17*60-m;applyEnv()}toast('⛵ Retour au Barceló après une journée de rêve sur l\'île Saona.')}
function endStay(){talk('Fin du séjour','Le dernier jour est arrivé… Tu veux faire ta valise et repartir ? Tu pourras télécharger ton carnet de voyage. (Ta partie reste sauvegardée : tu pourras revenir quand tu veux.)',[{t:'🧳 Faire ma valise',f:pack},{t:'Pas encore, je profite !'}])}
function pack(){const it=owned().map(id=>{const a=SHOP.find(x=>x[0]===id);return a?a[1]:({lin:'Ensemble en lin',robeb:'Robe brodée',ambre:'Pendentif en ambre',poupee:'Poupée sans visage',cacao:'Cacao bio',cafeg:'Café dominicain',vanille:'Vanille',sandales:'Sandales de cuir',tresses:'Tresses',saona:'Billet pour Saona'})[id]||id});const c=CARN();
 talk('Ta valise','Dans ta valise : '+(it.length?it.join(', '):'tes vêtements et… beaucoup de sable')+'. Avec '+(c.shells||[]).length+' coquillages, '+photos().length+' cartes postales et '+Object.keys(c.b).length+' badges. Budget : '+usd((save.dep||[]).reduce((a,x)=>a+x.n,0))+' dépensés sur '+usd(save.budget||DEF_BUDGET)+'. Une dernière baignade avant l\'autobus ?',[{t:'📔 Télécharger mon carnet de voyage',f:travelBook},{t:'🚌 Prendre l\'autobus pour l\'aéroport',f:()=>{award('aurevoir');if(money()>=(save.budget||DEF_BUDGET)/4)award('econome');toast('🚌 ¡Adiós, Punta Cana! Merci d\'avoir séjourné au Barceló Bávaro Palace.');setTimeout(()=>{doSave();B.setMode('orbit')},2500)}},{t:'Une dernière baignade !'}])}
function travelBook(){const c=CARN(),P=photos(),W=1200,H=1600,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.fillStyle='#fffdf6';g.fillRect(0,0,W,H);g.fillStyle='#0d8ea6';g.fillRect(0,0,W,180);g.fillStyle='#fff';g.font='700 64px Georgia';g.fillText('Mon carnet de voyage',60,100);g.font='32px Arial';g.fillText('Barceló Bávaro Palace · Punta Cana',60,150);
 g.fillStyle='#10292b';g.font='700 36px Arial';g.fillText(who()+' · '+jourNo()+' jour'+(jourNo()>1?'s':'')+' · '+(c.km/1000).toFixed(1).replace('.',',')+' km à pied',60,250);g.font='28px Arial';g.fillText('Budget : '+usd((save.dep||[]).reduce((a,x)=>a+x.n,0))+' dépensés sur '+usd(save.budget||DEF_BUDGET)+' · il reste '+usd(money()),60,340);g.fillText(Object.keys(c.b).length+' badges · '+c.drinks.length+' boissons · '+(c.shells||[]).length+'/7 coquillages · '+(c.lex||[]).length+' mots d\'espagnol',60,300);
 let y=400;g.font='700 30px Arial';g.fillText('Mes badges',60,y);y+=40;g.font='24px Arial';const bl=BADGES.filter(b=>c.b[b[0]]).map(b=>b[1]);for(let i=0;i<bl.length;i+=4){g.fillText(bl.slice(i,i+4).join(' · '),60,y);y+=32}
 y+=20;g.font='700 30px Arial';g.fillText('Mon espagnol',60,y);y+=40;g.font='24px Arial';const lx=(c.lex||[]).slice(0,12);for(let i=0;i<lx.length;i+=3){g.fillText(lx.slice(i,i+3).join('   '),60,y);y+=32}
 {const met=FRIENDS.filter(f=>frMet(f.id));if(met.length){y+=20;g.font='700 30px Arial';g.fillText('Mes amis de vacances',60,y);y+=40;g.font='24px Arial';met.forEach(f=>{g.fillText(f.name+' ('+f.from+') · '+LEVELS[frLvl(f.id)][1]+((frOf(f.id).contact||frLvl(f.id)>=2)?' · '+CONTACT[f.id]:''),60,y);y+=32})}}
 y+=20;const tw=360,th=240;const drawP=(i)=>new Promise(r=>{const im=new Image();im.onload=()=>{g.drawImage(im,60+(i%3)*(tw+20),y+((i/3)|0)*(th+20),tw,th);r()};im.onerror=r;im.src=P[P.length-1-i].d});
 Promise.all(P.slice(-6).map((_,i)=>drawP(i))).then(()=>{g.fillStyle='#6b6b6b';g.font='italic 24px Georgia';g.fillText('¡Hasta la próxima!',60,H-40);const a=document.createElement('a');a.href=cv.toDataURL('image/jpeg',.85);a.download='carnet-de-voyage-punta-cana.jpg';document.body.appendChild(a);a.click();a.remove();award('carnetvoyage');toast('📔 Carnet de voyage téléchargé !')})}
function exportSave(){const code=btoa(unescape(encodeURIComponent(JSON.stringify(save))));const a=document.createElement('a');a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(code);a.download='partie-barcelo-'+(who())+'.txt';document.body.appendChild(a);a.click();a.remove();try{navigator.clipboard&&navigator.clipboard.writeText(code)}catch(e){}toast('💾 Partie exportée : fichier téléchargé (et code copié).')}
function importSave(){const inp=document.createElement('input');inp.type='file';inp.accept='.txt,text/plain';inp.onchange=()=>{const f=inp.files[0];if(!f)return;f.text().then(t=>{try{const s2=JSON.parse(decodeURIComponent(escape(atob(t.trim()))));if(!s2||s2.v!==1||!s2.av)throw 0;writeSave(s2);toast('💾 Partie importée ! Relance le mode jeu.');setTimeout(()=>{const cr2=$('#jeuCr');if(cr2)cr2.remove();cr=null;paused=false;if(B.mode==='jeu')B.setMode('orbit');B.setMode('jeu')},800)}catch(e){toast('Ce fichier n\'est pas une partie valide.')}})};inp.click()}

/* ---------- Budget de vacances ---------- */
function budgetHTML(){const s=save||{},b=s.budget||DEF_BUDGET,m=money(),D=s.dep||[],sp=D.reduce((a,x)=>a+x.n,0),by={};D.forEach(x=>{by[x.c]=(by[x.c]||0)+x.n});
 const bar2=(v,mx,c)=>`<span style="display:inline-block;vertical-align:middle;width:140px;height:10px;border-radius:5px;background:var(--line);overflow:hidden"><i style="display:block;height:100%;width:${mx?Math.min(100,Math.round(v/mx*100)):0}%;background:${c}"></i></span>`;
 return`<div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div><b>${usd(b)}</b><span>budget de départ</span></div><div><b>${usd(sp)}</b><span>dépensé</span></div><div><b style="color:${m/b<.2?'var(--coral)':'inherit'}">${usd(m)}</b><span>il reste</span></div></div>
 <p class="js" style="margin-top:8px">${Object.keys(BCAT).map(k=>`${BCAT[k]} : ${bar2(by[k]||0,sp,'#0d8ea6')} ${usd(by[k]||0)}`).join('<br>')}</p>
 <p class="js">Moyenne par jour : ${usd(Math.round(sp/Math.max(1,jourNo())))}${s.retraits?` · retraits au guichet : ${usd(s.retraits)}`:''}</p>
 <details><summary class="js" style="cursor:pointer">Mes dernières dépenses (${D.length})</summary><ul class="js" id="jkDep" style="margin:6px 0 0 18px;padding:0"></ul></details>
 ${BUDGET_FIXE?'<p class="js">🔒 Budget fixé par ton enseignant.</p>':'<p><button class="b" id="jkAtm">🏧 Retirer 50 $ au guichet</button></p>'}`}
function budgetBind(el){const L=el.querySelector('#jkDep');if(L)(save.dep||[]).slice(-12).reverse().forEach(x=>{const li=document.createElement('li');li.textContent='Jour '+x.d+', '+hhmm(x.h)+' · '+x.l+' : '+usd(x.n);L.appendChild(li)});
 const a=el.querySelector('#jkAtm');if(a)a.onclick=()=>{save.money=money()+50;save.budget=(save.budget||DEF_BUDGET)+50;save.retraits=(save.retraits||0)+50;lowWarn=0;putSave();bar();el.remove();paused=false;toast('🏧 50 $ retirés au guichet du lobby. Ton budget total passe à '+usd(save.budget)+'.');carnet('budget')}}

/* ---------- 1.42 : amitiés ---------- */
const LEVELS=[[0,'Inconnu'],[10,'Connaissance'],[30,'Copain de vacances'],[60,'Ami'],[100,'Ami pour la vie']];
const lvlOf=p=>{let L=0;LEVELS.forEach(([v],i)=>{if(p>=v)L=i});return L};
const FRS=()=>{const s=save||{};if(!s.fr)s.fr={};return s.fr};
const frOf=id=>{const F=FRS();if(!F[id])F[id]={p:0,days:[],gift:0,drink:0,act:{},q:0};return F[id]};
const it_=re=>B.items.find(i=>re.test(i.name||''));
const beachAt=x=>[x,B.shoreZ(x)+14];
const FRIENDS=[
 {id:'ms',name:'Martin et Sophie',from:'Montréal',dup:1,friend:'Les meilleurs voisins de chaise longue du Barceló, c\'est toi, {n} !',likes:'tshirt',likeTxt:'les souvenirs drôles (un t-shirt « Punta Cana » !)',drink:'Cocktail du jour',
  route:'Le matin sur la plage, l\'après-midi au Taíno Pool Bar, le soir devant le lobby.'},
 {id:'gerard',name:'Gérard',from:'Lyon',cfg:{skin:'#f1c7a3',hair:'rase',hairC:'#e9e6df',col:'#ffffff',outfit:'ville',h:1.74,b:1.1,hat:'paille',glasses:true,beard:'courte',acc:'montre'},likes:'cigares',likeTxt:'le chocolat dominicain',drink:'Café dominicain',
  route:'Le matin au putting green du golf, l\'après-midi sous une palapa de la plage, le soir devant le lobby.',
  spot:h=>h>=7&&h<11.5?(i=>i&&[i.x+3,i.z+2])(it_(/^Putting green \(X\)/)):h>=13&&h<17.5?beachAt(-260):h>=19&&h<22.5?(i=>i&&[i.x-9,i.z+6])(it_(/^Lobby Palace/)):null,
  intro:'Bonjour ! Gérard, de Lyon. Retraité, veuf depuis trois ans… Mes enfants m\'ont offert ce voyage. Je fais mon putting tous les matins, c\'est ma petite routine !',
  lines:['Ce matin, j\'ai rentré un putt de dix mètres. Personne pour me voir, évidemment !','Vous savez, à mon âge, on apprécie les petits plaisirs : un café, le bruit des vagues…','Ma femme aurait adoré cet endroit. Elle collectionnait les coquillages.','Le barman du lobby connaît mon café par cœur. C\'est ça, les vacances !'],
  friend:'Vous êtes de bonne compagnie, '+'{n}. Ça fait du bien de jaser avec quelqu\'un. Merci, sincèrement.',
  qs:[['Vous préférez le golf ou la plage ?',[['Le golf, sans hésiter !',4],['La plage, avec un bon livre',2],['Ni l\'un ni l\'autre : la piscine !',0]]],['Vous avez déjà vu Lyon ?',[['Pas encore, mais ça me tente !',4],['Non, c\'est loin du Québec…',1]]]]},
 {id:'nguyen',name:'Linh et Kevin Nguyen',from:'Toronto',cfg:{skin:'#e0ac85',hair:'long',hairC:'#1b1612',col:'#0d8ea6',outfit:'plage',h:1.62,b:.9,hat:'bob',glasses:true},kid:{skin:'#e0ac85',hair:'court',hairC:'#1b1612',col:'#ff6b4a',outfit:'bain',h:1.6,b:.88},likes:'maracas',likeTxt:'tout ce qui amuse Kevin (des maracas, par exemple)',drink:'Jus de chinola',
  route:'Le matin à l\'île des Pirates, l\'après-midi à la piscine principale, le soir près du Gran Teatro.',
  spot:h=>h>=9&&h<12.5?(i=>i&&[i.x-24,i.z])(it_(/^Pirates Island/)):h>=14&&h<17.5?(i=>i&&[i.x+18,i.z-14])(it_(/^Palace main pool/)):h>=19.5&&h<21.5?(i=>i&&[i.x+20,i.z])(it_(/^Gran Teatro/)):null,
  intro:'Hi! Oh, pardon : bonjour ! Linh, de Toronto, et voici Kevin, 14 ans. Il ne lâche plus les glissades depuis qu\'on est arrivés !',
  lines:['Kevin a descendu la grande glissade douze fois hier. Douze !','Ce soir, Kevin veut aller au Xone. Moi, je vise le spectacle !','On parle un peu français à la maison : c\'est l\'occasion de pratiquer.','Kevin demande si tu as essayé le tennis. Il cherche un adversaire…'],
  friend:'Kevin dit que tu es « vraiment cool », {n}. Venant d\'un ado de 14 ans, c\'est un énorme compliment !',
  qs:[['Kevin veut savoir : tu as fait la grande glissade ?',[['Oui, c\'était génial !',4],['Pas encore, j\'ai un peu peur…',2],['Non, ce n\'est pas pour moi',0]]],['Tu viens d\'où ?',[['Du Québec !',3],['Je préfère garder le mystère',0]]]]},
 {id:'ines',name:'Inès',from:'Madrid',cfg:{skin:'#c68863',hair:'boucles',hairC:'#4a2f1f',col:'#c2185b',outfit:'deux',h:1.68,b:.9,hat:'aucun',glasses:true,acc:'anneaux'},likes:'larimar',likeTxt:'les bijoux artisanaux (le larimar !)',drink:'Mojito',
  route:'Le matin sur la plage, en milieu de journée au centre nautique, au coucher du soleil sur la plage.',
  spot:h=>h>=7&&h<9.5?beachAt(320):h>=10&&h<16?(i=>i&&[i.x+8,i.z-3])(it_(/^Dive center/)):h>=17.3&&h<19?beachAt(150):null,
  intro:'¡Hola! Inès, de Madrid. Je voyage seule, je fais toutes les excursions possibles : plongée, catamaran, Saona… Et toi, tu bouges ou tu bronzes ?',
  lines:['Hier, j\'ai vu une tortue au récif ! Tu dois absolument faire le masque et tuba.','En espagnol, on dit « ¡Qué chévere! » ici, pour dire que c\'est génial.','Le coucher du soleil sur cette plage… je viens tous les soirs, je ne m\'en lasse pas.','Je repars dans quatre jours. J\'ai déjà le cafard rien que d\'y penser !'],
  friend:'¡Eres un sol, {n}! Si tu viens un jour à Madrid, je te fais visiter. Promis.',
  qs:[['Tu as fait l\'excursion à l\'île Saona ?',[['Oui, ou bientôt !',4],['Non, je préfère rester à l\'hôtel',1]]],['Kayak ou catamaran ?',[['Catamaran, pour la vitesse !',4],['Kayak, tranquille',3],['Ni l\'un ni l\'autre',0]]]]},
 {id:'lune',name:'Camille et Antoine',from:'Sherbrooke',cfg:{skin:'#f6d7bd',hair:'long',hairC:'#d9b26a',col:'#ffffff',outfit:'piece',h:1.66,b:.9,hat:'paille'},kid:{skin:'#f1c7a3',hair:'court',hairC:'#7a5232',col:'#1f3b73',outfit:'bain',h:1.82,b:1,beard:'courte',eyes:'#2f5f7a'},likes:'poupee',likeTxt:'l\'artisanat dominicain (la poupée sans visage)',drink:'Piña colada',
  route:'En journée au bord de la piscine du Coco Bar, le soir devant le lobby.',
  spot:h=>h>=10.5&&h<17.5?(i=>i&&[i.x+16,i.z+4])(it_(/^Coco Bar/)):h>=19&&h<23?(i=>i&&[i.x+8,i.z+9])(it_(/^Lobby Palace/)):null,
  intro:'Allô ! On est Camille et Antoine, de Sherbrooke. On est en voyage de noces ! Mariés depuis… six jours, hihi.',
  lines:['Antoine a commandé la même piña colada quatre fois. Le barman le surnomme « el capitán ».','On a réservé La Fuente pour ce soir. La paella, paraît-il, c\'est quelque chose !','Notre serviette-animal ce matin : deux cygnes en cœur. Trop mignon !','On cherche des idées de souvenirs pour nos familles. Une idée ?'],
  friend:'Tu fais partie de nos souvenirs de voyage de noces maintenant, {n} ! On t\'envoie une carte de Sherbrooke, promis.',
  qs:[['Tu nous conseilles quel resto à la carte ?',[['La Fuente, pour la paella !',4],['México Lindo !',3],['Le buffet, c\'est parfait',1]]],['Tu crois qu\'on devrait faire le spa en couple ?',[['Oui, le circuit d\'hydrothérapie !',4],['Non, gardez votre argent',1]]]]},
 {id:'filles',name:'Mélanie et Karine',from:'Québec',arr:3,cfg:{skin:'#f1c7a3',hair:'long',hairC:'#a8502a',col:'#ff6b9a',outfit:'deux',h:1.66,b:.92,hat:'paille',glasses:true,freck:'1',acc:'collier'},kid:{skin:'#c68863',hair:'boucles',hairC:'#1b1612',col:'#ffd24f',outfit:'piece',h:1.7,b:.95,hat:'aucun',glasses:true},likes:'paille',likeTxt:'tout ce qui va avec le voile de la future mariée (un chapeau de paille !)',drink:'Mojito',
  route:'Le matin sur la plage, l\'après-midi au Taíno Pool Bar, le soir devant le casino.',
  spot:h=>h>=8.5&&h<12?beachAt(0):h>=13&&h<17.5?(i=>i&&[i.x+12,i.z-6])(it_(/^Taíno Pool Bar/)):h>=20&&h<23.9?(i=>i&&[i.x+10,i.z+12])(it_(/^Casino and nightclub/)):null,
  intro:'Allô ! Mélanie et Karine, de Québec ! On est là pour l\'enterrement de vie de jeune fille de Mélanie. Elle se marie en juin ! Les trois autres filles arrivent… euh, elles sont encore au buffet.',
  lines:['Mélanie a un voile de mariée en plastique. Elle le porte même dans la piscine.','Hier, on a dansé jusqu\'à la fermeture de la disco. Mes pieds !','Karine a promis de ne pas pleurer au mariage. Elle a déjà pleuré deux fois depuis l\'avion.','On fait un concours : la plus belle photo de coucher de soleil. Tu votes ?'],
  friend:'Toi, {n}, t\'es invité au mariage. Bon, pas vraiment… mais dans nos cœurs, oui !',
  qs:[['Tu danses le merengue ?',[['Oui, j\'ai suivi le cours !',4],['Un peu, mal',3],['Jamais de la vie',0]]],['Mojito ou piña colada ?',[['Mojito !',4],['Piña colada',2],['Une eau, merci',1]]]]},
 {id:'dupont',name:'Les Dupont',from:'Paris',arr:4,grump:1,cfg:{skin:'#f6d7bd',hair:'rase',hairC:'#8e8e8e',col:'#1f3b73',outfit:'ville',h:1.76,b:1.15,hat:'aucun',glasses:true,beard:'moustache',acc:'montre'},kid:{skin:'#f6d7bd',hair:'long',hairC:'#e9e6df',col:'#ffffff',outfit:'ville',h:1.62,b:.95,hat:'paille',glasses:true},likes:'cafeg',likeTxt:'le bon café… à condition qu\'il soit vraiment bon (le café dominicain, peut-être ?)',drink:'Café dominicain',
  route:'Dès 7 h sur la plage (ils posent leurs serviettes !), l\'après-midi à la piscine principale, le soir devant le lobby.',
  spot:h=>h>=7&&h<11?beachAt(-120):h>=14&&h<17?(i=>i&&[i.x-16,i.z+12])(it_(/^Palace main pool/)):h>=19.5&&h<22?(i=>i&&[i.x-14,i.z+4])(it_(/^Lobby Palace/)):null,
  intro:'Bonjour. Dupont, de Paris. Oui, oui, enchanté. Il fait trop chaud, le buffet est trop grand et la musique est trop forte. Sinon, tout va bien.',
  lines:['Le café du buffet ? Passable. Je dis bien : passable.','Ils mettent de la musique même au petit-déjeuner. Au petit-déjeuner !','Nous avons posé nos serviettes à 7 h. C\'est la seule façon d\'avoir de l\'ombre.','Ma femme trouve les Québécois sympathiques. Moi, je n\'ai pas d\'avis. Enfin… un peu, peut-être.'],
  warm:['Bon. Je l\'avoue : ce coucher de soleil, hier, n\'était pas désagréable du tout.','Ma femme dit que je souris plus depuis qu\'on vous connaît. Elle exagère. Un peu.','Vous savez quoi ? On reviendra peut-être l\'an prochain. Ne le répétez pas.','J\'ai dansé la bachata hier. Une fois. Une seule. N\'en parlons plus.'],
  friend:'Bon. Vous n\'êtes pas si mal, finalement, {n}. Venant de moi, c\'est presque une déclaration d\'amitié.',
  qs:[['Vous trouvez qu\'il fait trop chaud, vous aussi ?',[['Un peu, oui… mais la mer est bonne !',4],['Non, c\'est parfait !',1],['On est dans les Caraïbes…',0]]],['Le meilleur café, selon vous ?',[['Le café dominicain, sans hésiter',4],['Un bon espresso parisien',3],['Je bois du thé',1]]]]}];
const frById=id=>FRIENDS.find(f=>f.id===id);
let frN={},frT=9;
function addPts(id,n,why){if(n>0)try{const L=DL();L.f[id]=(L.f[id]||0)+n}catch(e){}const f=frOf(id),d=frById(id),L0=lvlOf(f.p);f.p=Math.min(120,f.p+n);const L1=lvlOf(f.p);putSave();if(L1>L0){toast('🤝 '+d.name+' : vous êtes maintenant « '+LEVELS[L1][1]+' » !');blip('bird',{f:1400,up:true,v:.06});blip('bird',{at:.15,f:2000,up:true,v:.06});if(L1>=1)award('ami1');if(L1>=3)award('vraiami');if(FRIENDS.filter(x=>lvlOf(frOf(x.id).p)>=3).length>=3)award('bande')}else if(why)toast('🤝 '+d.name+' '+why)}
function updFriends(dt){frT+=dt;if(frT<2)return;frT=0;try{telTick();sceneTick()}catch(e){console.warn(e)}if(B.INSIDE)return;const h=nowMin()/60%24,p=B.walk.pos;
 FRIENDS.forEach(f=>{if(f.dup)return;if(frN[f.id]&&!npcs.out.includes(frN[f.id].list[0]))delete frN[f.id];const sp=!B.INSIDE&&f.spot&&!goneF(f.id)&&jourNo()>=(f.arr||1)?(farewellSpot(f.id)||f.spot(h)):null,key=sp?Math.round(sp[0])+','+Math.round(sp[1]):'',cur=frN[f.id],near=sp&&Math.hypot(sp[0]-p.x,sp[1]+p.z)<140;
  if(cur&&(cur.key!==key||!near)){cur.list.forEach(n=>{disposeAvatar(n.a);const k=npcs.out.indexOf(n);if(k>=0)npcs.out.splice(k,1)});delete frN[f.id]}
  if(!frN[f.id]&&near){let[x,z]=sp;if(B.blockedAt(x,z)){for(let r=1;r<10;r++){if(!B.blockedAt(x+r,z)){x+=r;break}}}const list=[];const a=npc('out','fr_'+f.id,f.name+' ('+f.from+')',f.cfg,x,-z,Math.PI/2,()=>friendTalk(f));a.r=3;a.a.base=lvlOf(frOf(f.id).p)>=2?'joie':'neutre';B.scene.add(a.a.g);list.push(a);
   if(f.kid){const b2=npc('out','fr_'+f.id+'2',f.name+' ('+f.from+')',f.kid,x+.9,-z,-Math.PI/2,()=>friendTalk(f));b2.r=3;B.scene.add(b2.a.g);list.push(b2)}frN[f.id]={key,list}}})}
function friendClear(){Object.values(frN).forEach(c=>c.list.forEach(n=>{const k=npcs.out.indexOf(n);if(k>=0){npcs.out.splice(k,1);disposeAvatar(n.a)}}));frN={}}
const myGifts=()=>owned().filter(id=>['tshirt','maracas','cigares','larimar','poupee','ambre','cacao','cafeg','vanille'].includes(id));
const giftName=id=>((SHOP.find(x=>x[0]===id)||[])[1])||({poupee:'Poupée sans visage',ambre:'Pendentif en ambre',cacao:'Cacao dominicain',cafeg:'Café dominicain',vanille:'Vanille'})[id]||id;
function friendTalk(f){const F=frOf(f.id),d=jourNo(),n=who(),T=f.name+' ('+f.from+')',L=lvlOf(F.p);
 if(!F.days.length){F.days.push(d);putSave();talk(T,f.intro,[{t:'Enchanté ! Moi, c\'est '+n+'.',f:()=>{addPts(f.id,10);talk(T,'Enchanté, '+n+' ! On va sûrement se recroiser. Bonnes vacances !',[{t:'À bientôt !'}])}}]);return}
 if(!F.days.includes(d)){F.days.push(d);addPts(f.id,6,'est content de te revoir (+6)');if(F.days.length>=3)award('habitue')}
 const pool=f.grump&&L>=2&&f.warm?f.warm:f.lines,an=F.sorry?null:anecdote(f.id),line=F.sorry?'Ah, te voilà… On t\'a attendu, l\'autre fois.':L>=3&&!F.toldFriend?(F.toldFriend=1,f.friend.replace('{n}',n)):an||pool[(d+F.days.length+(F.q||0))%pool.length];
 const ch=[{t:'💬 Jaser',f:()=>chat(f)}];
 if(F.drink!==d)ch.push({t:'🍹 Offrir un verre ('+f.drink+')',f:()=>{if(!Q().bracelet){talk(T,'Il te faut ton bracelet tout-inclus !',[{t:'Ah oui'}]);return}F.drink=d;const q=Q();drinkUntil=performance.now()+120000;putSave();rebuild();addPts(f.id,6);talk(T,'Oh, '+f.drink.toLowerCase()+', mon préféré ! ¡Salud, '+n+'!',[{t:'¡Salud!'}])}});
 const gs=myGifts();if(gs.length)ch.push({t:'🎁 Offrir un souvenir',f:()=>talk(T,'Qu\'est-ce que tu veux offrir ?',gs.map(id=>({t:giftName(id),f:()=>{owned().splice(owned().indexOf(id),1);if(save.av.outfit==='tshirt'&&id==='tshirt')save.av.outfit='plage';F.gift++;putSave();rebuild();const love=id===f.likes;addPts(f.id,love?25:12);award('cadeau');talk(T,love?'Non ?! C\'est exactement ce que j\'aime ! Merci, '+n+', ça me touche beaucoup.':'C\'est gentil, merci '+n+' !',[{t:'Avec plaisir !'}])}})).concat([{t:'Finalement non'}]))});
 if(L>=2)ch.push({t:'❤️ Qu\'est-ce que tu aimes ?',f:()=>talk(T,'Moi ? J\'adore '+f.likeTxt+'. Et pour boire : '+f.drink.toLowerCase()+' !',[{t:'C\'est noté !'}])});
 ch.push({t:'À plus tard !'});chairOpt(f,ch);questOpt(f,ch);introOpt(f,ch);sorryOpt(f,ch);talk(T,(L>=1?'Salut '+n+' ! ':'')+line,ch)}
function chat(f){const F=frOf(f.id),T=f.name+' ('+f.from+')',Qs=f.qs,q=Qs[(F.q||0)%Qs.length];F.q=(F.q||0)+1;if(F.chatDay===jourNo()&&F.chatN>=2){talk(T,'On a déjà bien jasé aujourd\'hui ! On se reprend demain ?',[{t:'Bonne idée !'}]);return}if(F.chatDay!==jourNo()){F.chatDay=jourNo();F.chatN=0}F.chatN++;putSave();
 talk(T,q[0],q[1].map(([a,v])=>({t:a,f:()=>{addPts(f.id,f.grump&&lvlOf(F.p)<1?Math.ceil(v/2):v,v>=4?'a adoré ta réponse (+'+v+')':v?'(+'+v+')':'');talk(T,v>=4?'Ha ! On s\'entend bien, toi et moi.':v?'Ah oui ? Intéressant !':'Ah… chacun ses goûts !',[{t:'😄'}])}})))}
/* activités faites près d'un ami */
const ACT_B=['golf','minigolf','tennis','aquagym','danse','kayak','pedalo','catamaran','glissade','spectacle','masque','spa','penalty','circuit','sieste','etoiles'];
function friendActivity(id){if(!ACT_B.includes(id))return;const p=B.walk.pos;Object.entries(frN).forEach(([fid,c])=>{const n=c.list[0];if(n&&Math.hypot(n.x-p.x,n.z-p.z)<40){const F=frOf(fid);if(F.act[id])return;F.act[id]=1;addPts(fid,10,'était là avec toi (+10)')}})}
function friendsPanel(){if($('#jeuFr'))return;const el=document.createElement('div');el.id='jeuFr';el.style.cssText='position:fixed;inset:0;z-index:32;display:grid;place-items:center;padding:12px;background:rgba(8,40,45,.55)';
 const rows=FRIENDS.map(f=>{const F=frOf(f.id),L=lvlOf(f.dup?Math.max(F.p,(FR().days||[]).length*8):F.p),p=f.dup?Math.max(F.p,(FR().days||[]).length*8):F.p,met=f.dup?(FR().days||[]).length>0:F.days.length>0,nx=LEVELS[L+1];
  return`<div style="border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;opacity:${met?1:.55}"><b>${met?f.name:'???'}</b> <small style="color:var(--mut)">${met?f.from:'pas encore rencontré'}</small><br>
  <span style="font-size:13px;color:var(--sea);font-weight:650">${LEVELS[L][1]}</span> <span style="display:inline-block;vertical-align:middle;width:140px;height:8px;border-radius:4px;background:var(--line);overflow:hidden"><i style="display:block;height:100%;width:${nx?Math.round((p-LEVELS[L][0])/(nx[0]-LEVELS[L][0])*100):100}%;background:#ff6b4a"></i></span>
  <br><small style="color:var(--mut)">${met?(goneF(f.id)?'Reparti le jour '+departDay(f.id)+'. Contact (fictif) : '+CONTACT[f.id]:departDay(f.id)===jourNo()?'Dernier jour ! Départ du lobby à 15 h.':f.route):'Promène-toi dans le complexe pour faire des rencontres.'}${met&&L>=2?'<br>Aime : '+f.likeTxt+' · boisson : '+f.drink:''}</small></div>`}).join('');
 const staff=STAFF();const sl=Object.entries(staff.bars||{}).filter(([k,v])=>v.n>=2||(v.pts||0)>=15).map(([k,v])=>((v.pts||0)>=15?bmName(k)+', ':'')+k+(v.n>=2?' (« '+v.last+' »)':'')+((v.pts||0)>=30?' · habitué'+(v.lesson?' · apprenti barman 🍹':''):''));
 el.innerHTML=`<div class="panel" style="max-width:620px;width:100%;max-height:calc(100dvh - 24px);overflow:auto;padding:16px 18px"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font:650 24px Outfit,sans-serif">🤝 Mes amis de vacances</h2><span><button class="b" id="frMap">🗺️ Où sont-ils ?</button> <button class="b" id="frX">✕</button></span></div>
 <p class="js" style="color:var(--mut);font-size:14px">Jase avec eux chaque jour, offre un verre ou un souvenir, fais des activités près d'eux : l'amitié grandit.</p><div style="display:grid;gap:8px">${rows}</div>
 <h3 style="font:650 15px Figtree,sans-serif;color:var(--sea);margin:14px 0 6px">Le personnel qui te connaît</h3><p class="js" style="font-size:14px">${sl.length?'Barmans qui te connaissent : '+sl.join(' · '):'Commande deux fois la même chose au même bar : le barman s\'en souviendra.'}</p></div>`;
 document.body.appendChild(el);paused=true;const close=()=>{el.remove();paused=false};el.querySelector('#frX').onclick=close;el.querySelector('#frMap').onclick=()=>{close();friendsMap()};el.addEventListener('click',e=>{if(e.target===el)close()});el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')close()});el.querySelector('#frX').focus()}
/* le personnel se souvient */
const STAFF=()=>{const s=save||{};if(!s.staff)s.staff={bars:{},greet:{}};return s.staff};
function staffGreet(id,txt){const S=STAFF(),d=jourNo();if(S.greet[id]===d)return;S.greet[id]=d;putSave();toast(txt)}

/* ---------- 1.43 : téléphone, invitations, chaises gardées, petites quêtes ---------- */
const frLvl=id=>{const F=frOf(id);return lvlOf(id==='ms'?Math.max(F.p,((save&&save.friends&&FR().days)||[]).length*8):F.p)};
const frMet=id=>id==='ms'?(FR().days||[]).length>0:frOf(id).days.length>0;
const TEL=()=>{const s=save||{};if(!s.tel)s.tel={msg:[],inv:[],day:0,seq:0,done:0};return s.tel};
const mod=()=>nowMin()%1440;
function telMsg(from,txt,inv){const P=TEL();P.seq++;P.msg.push({id:P.seq,from,txt,day:jourNo(),min:mod(),inv:inv||0,read:0});if(P.msg.length>60)P.msg.splice(0,P.msg.length-60);putSave();toast('📱 Message de '+from+' : « '+(txt.length>70?txt.slice(0,68)+'…':txt)+' »');blip('bird',{f:2400,v:.04});blip('bird',{at:.12,f:2400,v:.04});try{if(!B.INSIDE||true)bar()}catch(e){}}
const unread=()=>TEL().msg.filter(m=>!m.read).length;
const showMain=()=>{const L=SHOWS();return L[L.length-1]};
const alcPick=d=>{const L=ALC_KEYS.filter(k=>!DINE[k].fee);return L[d%L.length]||ALC_KEYS[0]};
/* [ami, type, niveau minimal, événement, fenêtre (début, fin en minutes), texte de l'invitation, jour +] */
const INVS=[
 ['ms','dej',1,'buffet',450,600,'On déjeune au Buffet Miramar entre 7 h 30 et 10 h. Viens t\'asseoir avec nous, on garde une place !'],
 ['gerard','diner',1,'buffet',735,840,'Bonjour ! Je dîne au Buffet Miramar vers 12 h 30. Une table pour deux, ça vous dit ?'],
 ['gerard','show',2,'show',()=>showMain()[1]-30,()=>showMain()[2],()=>'Ce soir, le grand spectacle au Gran Teatro, à '+hhmm(showMain()[1])+'. Je vous garde une place à côté de moi ?'],
 ['nguyen','tennis',1,'tennis',960,1110,'Kevin te défie au tennis ! Rejoins-nous au court entre 16 h et 18 h 30. Il dit qu\'il va te battre 😅'],
 ['nguyen','minigolf',2,'minigolf',1140,1290,'Mini-golf en famille ce soir, après le souper (19 h – 21 h 30). Tu viens ? Kevin compte les points.'],
 ['ines','sunset',1,'sunset',1040,1130,'Coucher de soleil sur la plage ce soir, vers 17 h 30. J\'apporte la bonne humeur, toi le reste 🌅'],
 ['ines','saona',2,'saona',360,720,'Demain matin, je pars à l\'île Saona ! Prends un billet auprès de Manuel, le vendeur de la plage, et viens avec moi 🏝️',1],
 ['lune','alacarte',2,'alacarte',1140,1305,null],
 ['filles','disco',1,'b:disco',1320,1439,'Soirée de filles… et d\'amis ! On danse à la disco ce soir à partir de 22 h. Tu viens ? 💃'],
 ['dupont','golf',2,'b:golf',480,690,'Bonjour. Mon mari aimerait faire quelques trous de golf ce matin. Il ne le dira pas, mais il aimerait que vous veniez.']];
function invText(I,d){const t=I[6];if(I[1]==='alacarte'){const k=alcPick(d);return'On a réservé pour quatre à '+DINE[k].nm+' ce soir à 19 h 30. On t\'a ajouté à la réservation ! Tenue de soirée 😉'}return typeof t==='function'?t():t}
const winOf=I=>[typeof I[4]==='function'?I[4]():I[4],typeof I[5]==='function'?I[5]():I[5]];
function telDaily(){const P=TEL(),d=jourNo(),m=mod();if(m<7*60)return;
 const met=FRIENDS.filter(f=>frMet(f.id));
 /* programme du matin, une fois par jour */
 if(P.day!==d&&met.length){P.day=d;putSave();met.forEach((f,i)=>{if((d+i)%3)return;setTimeout(()=>telMsg(f.name,'Bon matin ! Mon programme : '+f.route.charAt(0).toLowerCase()+f.route.slice(1)+' Si tu passes, fais signe !'),1500+i*4000)})}
 /* invitations : deux au plus par jour, espacées d'au moins une heure et demie */
 const today=P.inv.filter(v=>v.made===d).length,now=nowMin();if(today>=2||m>=22*60||now-(P.last||-1e9)<90)return;
 const ok=INVS.filter(I=>frMet(I[0])&&!goneF(I[0])&&departDay(I[0])!==d+(I[7]||0)&&frLvl(I[0])>=I[2]&&!P.inv.some(v=>v.fid===I[0]&&(v.day>=d||v.made===d))&&m<winOf(I)[1]-30+(I[7]||0)*1440);if(!ok.length)return;
 ok.sort((a,b)=>((INVS.indexOf(a)*7+d*3)%11)-((INVS.indexOf(b)*7+d*3)%11));
 const I=ok[0],[a,b]=winOf(I);P.seq++;P.last=now;const v={id:P.seq,fid:I[0],type:I[1],ev:I[3],day:d+(I[7]||0),made:d,a,b,st:'new',rem:0,txt:invText(I,d)};if(I[1]==='alacarte')v.key=alcPick(d);P.inv.push(v);putSave();setTimeout(()=>telMsg(frById(I[0]).name,v.txt,v.id),3000)}
function telTick(){const P=TEL(),d=jourNo(),m=mod();telDaily();telFarewells();telArrivals();adieuCheck();
 P.inv.forEach(v=>{const f=frById(v.fid);if(!f)return;
  if(v.st==='ok'&&!v.rem&&v.day===d&&m>=v.a-30&&m<v.b){v.rem=1;putSave();toast('📱 Rappel : rendez-vous avec '+f.name+' bientôt !')}
  if((v.st==='ok'||v.st==='new')&&(v.day<d||(v.day===d&&m>v.b))){const was=v.st;v.st=was==='ok'?'missed':'exp';putSave();if(v.type==='adieu'){const F2=frOf(v.fid);F2.contact=1;putSave();telMsg(f.name,'Je suis dans l\'autobus… Je n\'ai pas pu te dire au revoir ! Garde contact : '+CONTACT[v.fid]+' (fictif).')}else if(was==='ok'){const F2=frOf(v.fid);F2.sorry=1;F2.p=Math.max(0,F2.p-5);putSave();telMsg(f.name,'On t\'a attendu… Bon, ce sera pour une prochaine fois.')}}});
 /* rappel de réservation à la carte */
 const r=(save.resa||[]).find(r=>r.day===d&&!r.tel&&m>=17*60&&m<r.min);if(r){r.tel=1;telMsg('Conciergerie','Rappel : votre table à '+DINE[r.key].nm+' est réservée ce soir à '+hhmm(r.min)+'. Code vestimentaire : '+((infoOf(DINE[r.key].info)||{}).dress||'tenue de soirée')+'.')}}
function invAnswer(v,yes){const f=frById(v.fid),P=TEL();if(v.st!=='new')return;v.st=yes?'ok':'no';
 if(yes){addPts(v.fid,2);if(v.key&&!(save.resa||[]).some(r=>r.key===v.key&&r.day===v.day)){(save.resa||(save.resa=[])).push({key:v.key,day:v.day,min:1170,grp:v.fid})}}
 putSave();telMsg(f.name,yes?['Super ! À tantôt 😄','Génial, on se voit là-bas !','Parfait ! Ne sois pas en retard 😉'][v.id%3]:'Pas de souci, une autre fois !')}
let sceneQ=[];
function invEvent(ev){const P=TEL(),d=jourNo(),m=mod();const v=P.inv.find(v=>v.ev===ev&&v.day===d&&(v.st==='ok'||v.st==='new')&&m>=v.a-20&&m<=v.b+20);if(!v)return;v.st='done';P.done=(P.done||0)+1;putSave();sceneQ.push(v)}
const SCN={
 dej:n=>[['Martin et Sophie','Hé, '+n+' ! Par ici ! On t\'a gardé une chaise. Les crêpes de la station du chef sont incroyables.'],['Sophie','Martin en est à sa troisième assiette. Ne le juge pas.'],['Martin','Je fais le plein pour l\'aquagym ! Bon, qu\'est-ce qu\'on fait aujourd\'hui ?']],
 diner:n=>[['Gérard (Lyon)','Ah, '+n+', vous êtes venu ! Asseyez-vous. Le poisson grillé est excellent aujourd\'hui.'],['Gérard (Lyon)','Vous savez, je mange souvent seul à la maison. Ici, avec vous, c\'est autre chose.'],['Gérard (Lyon)','Allez, un petit flan pour terminer ? C\'est moi qui… enfin, c\'est tout inclus, mais c\'est l\'intention !']],
 show:n=>[['Gérard (Lyon)','Psst, '+n+' ! Ici, deuxième rangée. Je vous ai gardé la meilleure place.'],['Gérard (Lyon)','Les costumes ! Les plumes ! Ma femme aurait chanté toutes les chansons.'],['Gérard (Lyon)','Merci d\'être venu. Un spectacle, c\'est meilleur à deux.']],
 tennis:n=>[['Kevin Nguyen','GG, '+n+' ! T\'es meilleur que ce que je pensais.'],['Linh Nguyen','Il ne parle que de ce match depuis ce matin. « Le joueur du court 2 », qu\'il t\'appelle.'],['Kevin Nguyen','Revanche demain ? Cette fois, je sers en premier.']],
 minigolf:n=>[['Kevin Nguyen','Trou du moulin : trois coups. Battu, '+n+' ! Bon… presque.'],['Linh Nguyen','Moi, j\'ai fait onze coups au dernier trou. On ne compte pas celui-là.'],['Kevin Nguyen','Photo de l\'équipe devant le moulin ! Allez, souris !']],
 sunset:n=>[['Inès (Madrid)','¡Mira, '+n+'! Le ciel devient orange, puis rose…'],['Inès (Madrid)','Chez moi, on dit « atardecer ». C\'est mon moment préféré de la journée, partout dans le monde.'],['Inès (Madrid)','Merci d\'être là. Voyager seule, c\'est bien, mais partager ça, c\'est mieux.']],
 saona:n=>[['Inès (Madrid)','¡Lo lograste, '+n+'! Tu as eu ton billet ! On s\'assoit ensemble sur le catamaran ?'],['Inès (Madrid)','Regarde l\'eau, elle est turquoise jusqu\'au fond ! Et la musique, et le rhum… ¡Qué chévere!'],['Inès (Madrid)','Si tu vois une étoile de mer dans la piscine naturelle, on ne la sort pas de l\'eau, hein !']],
 disco:n=>[['Mélanie','¡'+n+'! Viens danser ! Le DJ a mis notre chanson !'],['Karine','Mélanie a perdu son voile sur la piste. On l\'a retrouvé sur la tête du barman.'],['Mélanie','Meilleure soirée de l\'EVJF, officiellement. Grâce à toi !']],
 golf:n=>[['M. Dupont','Hm. Pas mal, ce coup de départ. Pour un débutant.'],['Mme Dupont','Il a dit « pas mal » ! Vous vous rendez compte ? C\'est son plus beau compliment.'],['M. Dupont','Bon. On remet ça demain ? Je vous offre le café. Enfin… il est inclus. Mais l\'intention y est.']],
 alacarte:n=>[['Camille',''+n+' ! Assieds-toi, on t\'a gardé la place avec la vue.'],['Antoine','Je propose un toast : aux nouveaux mariés… et aux nouveaux amis !'],['Camille','On va parler de toi dans notre album de voyage de noces, tu sais. Chapitre « Rencontres ».']]};
function runScene(lines,end){const L=lines.slice();const next=()=>{const x=L.shift();if(!x){end&&end();return}talk(x[0],x[1],[{t:L.length?'…':'😊',f:next}])};next()}
function sceneTick(){if(!sceneQ.length||dlg||mg||photoM)return;const v=sceneQ.shift(),f=frById(v.fid),n=who();runScene(SCN[v.type](n,v),()=>{if(v.type==='adieu'){adieuEnd(v);return}addPts(v.fid,15);award('rdv');if((TEL().done||0)>=3)award('rdv3');toast('🤝 Rendez-vous tenu avec '+f.name+' (+15)')})}
/* chaises gardées à la plage */
const BEACH={gerard:h=>h>=13&&h<17.5,ines:h=>(h>=7&&h<9.5)||(h>=17.3&&h<19),filles:h=>h>=8.5&&h<12,dupont:h=>h>=7&&h<11};
const CHAIRT={gerard:'Je l\'ai gardée avec ma serviette depuis midi ! Installez-vous. (Une demi-heure passe, entre le bruit des vagues et les histoires de Gérard.)',ines:'¡Por fin! Je l\'ai défendue contre trois Allemands 😄 (Une demi-heure passe, à jaser et à regarder la mer.)',filles:'On t\'a gardé une chaise entre nous deux ! Attention, Mélanie chante. (Une demi-heure passe, entre rires et chansons.)',dupont:'Serviette posée à 7 h précises. Pour vous. Ne vous habituez pas. (Une demi-heure passe. Monsieur Dupont sourit presque.)'};
function chairOpt(f,ch){const F=frOf(f.id),h=mod()/60;if(!BEACH[f.id]||!BEACH[f.id](h)||lvlOf(F.p)<2||F.chair===jourNo())return;ch.unshift({t:'🏖️ M\'installer sur la chaise que tu m\'as gardée',f:()=>{F.chair=jourNo();const c=CLK();if(c.mode==='acc'){c.min+=30;try{applyEnv()}catch(e){}}putSave();addPts(f.id,4);award('chaise');talk(f.name+' ('+f.from+')',CHAIRT[f.id],[{t:'Merci !'}])}})}
/* petites quêtes */
const QUESTS={
 gerard:{ask:'Ma femme cherchait toujours une conque rose sur les plages. Elle n\'en a jamais trouvé… Si jamais vous en voyez une en ramassant des coquillages, le matin surtout…',give:'🐚 Donner la conque rose',thanks:'Une conque rose… Je ne sais pas quoi dire. Je la mettrai près de sa photo, à la maison. Merci, du fond du cœur.',got:'🐚 Une conque rose ! Gérard va être ému.'},
 nguyen:{ask:'Kevin a un défi pour toi : descendre la grande glissade de l\'île des Pirates trois fois dans la même journée. Il l\'a fait douze fois, lui !',give:'💦 Raconter tes trois glissades à Kevin',thanks:'Kevin : « Trois fois ? Respect ! » Il te donne un high five sonore. Linh rit aux éclats.',got:'💦 Trois glissades aujourd\'hui ! Va le dire à Kevin.'},
 lune:{ask:'On n\'a presque aucune photo de nous deux ensemble ! Tu pourrais nous prendre en photo, avec le mode photo, quand tu nous croises ?',give:'📷 Leur montrer la photo',thanks:'Oh, elle est parfaite ! Ce sera la photo de notre faire-part de remerciements. Tu es officiellement notre photographe de voyage de noces !',got:'📷 Belle photo de Camille et Antoine ! Va la leur montrer.'},
 filles:{item:'paille',ask:'Mission spéciale : il manque un chapeau de paille pour la tenue de « future mariée » de Mélanie. Tu peux en trouver un à la boutique ?',give:'👒 Donner le chapeau de paille',thanks:'Parfait ! Avec le voile par-dessus, c\'est la plus belle future mariée des Caraïbes ! Merci, merci !',got:'👒 Tu as un chapeau de paille pour Mélanie !'},
 dupont:{item:'cafeg',ask:'Madame Dupont dit qu\'aucun café ne vaut le café parisien. Monsieur est d\'accord… mais il aimerait qu\'on le contredise. Un sac de vrai café dominicain, peut-être ?',give:'☕ Offrir le sac de café dominicain',thanks:'Monsieur Dupont goûte. Long silence. « …Bon. Il est excellent. Ne le dites à personne à Paris. »',got:'☕ Tu as du café dominicain pour les Dupont.'},
 ines:{ask:'Défi d\'Inès : apprendre cinq nouveaux mots d\'espagnol pendant tes vacances. Écoute bien le personnel, ils en disent plein !',give:'🗣️ Lui dire tes nouveaux mots',thanks:'¡Muy bien! Ton accent est… correct. ¡Ya hablas como un dominicano! Enfin, presque.',got:'🗣️ Cinq nouveaux mots ! Va voir Inès.'}};
function questOpt(f,ch){const Qd=QUESTS[f.id];if(!Qd)return;const F=frOf(f.id),T=f.name+' ('+f.from+')';
 if(Qd.item&&F.quest&&F.quest.st==='on'&&owned().includes(Qd.item)){F.quest.st='got';putSave()}
 if(f.id==='ines'&&F.quest&&F.quest.st==='on'&&(CARN().lex||[]).length>=F.quest.n0+5){F.quest.st='got';putSave()}
 if(!F.quest&&lvlOf(F.p)>=2)ch.splice(ch.length-1,0,{t:'🙋 Je peux t\'aider pour quelque chose ?',f:()=>{F.quest={st:'on',n:0,day:jourNo(),n0:(CARN().lex||[]).length};putSave();talk(T,Qd.ask,[{t:'Compte sur moi !'}])}});
 else if(F.quest&&F.quest.st==='got')ch.unshift({t:Qd.give,f:()=>{if(Qd.item){const k=owned().indexOf(Qd.item);if(k<0){talk(T,'Hum, tu ne l\'as plus ?',[{t:'Oups'}]);F.quest.st='on';putSave();return}owned().splice(k,1);if(save.av.hat===Qd.item)save.av.hat='aucun';rebuild()}F.quest.st='done';putSave();addPts(f.id,20);award('quete');const nd=Object.keys(QUESTS).filter(k=>(frOf(k).quest||{}).st==='done').length;if(nd>=3)award('quetes3');talk(T,Qd.thanks,[{t:'❤️'}])}})}
function questEv(ev){const p=B.walk.pos;
 const g=frOf('gerard').quest;if(ev==='shell'&&g&&g.st==='on'){g.n++;if(g.n>=2&&Math.random()<.6){g.st='got';putSave();setTimeout(()=>toast(QUESTS.gerard.got),1800)}}
 const k=frOf('nguyen').quest;if(ev==='slide'&&k&&k.st==='on'){if(k.day!==jourNo()){k.day=jourNo();k.n=0}k.n++;putSave();if(k.n>=3){k.st='got';putSave();setTimeout(()=>toast(QUESTS.nguyen.got),1800)}else setTimeout(()=>toast('💦 Défi de Kevin : '+k.n+'/3 aujourd\'hui'),1800)}
 if(ev==='photo'){const names=Object.entries(frN).filter(([id,c])=>{const n=c.list[0];return n&&Math.hypot(n.x-p.x,n.z-p.z)<18}).map(([id])=>frById(id).name);const dm=(typeof duo!=='undefined'&&duo&&duo.list[0]&&Math.hypot(duo.list[0].x-p.x,duo.list[0].z-p.z)<18);if(dm)names.push('Martin et Sophie');if(names.length){const L=photos();const last=L[L.length-1];if(last){last.amis=names;last.cap+=' · avec '+names.join(', ');savePhotos(L)}award('photoamis');if(names.length>=2)award('photogroupe');setTimeout(()=>toast('📷 Photo souvenir avec '+names.join(' et ')+' !'),900)}}
 const l=frOf('lune').quest;if(ev==='photo'&&l&&l.st==='on'){const c=frN.lune;const n=c&&c.list[0];if(n&&Math.hypot(n.x-p.x,n.z-p.z)<18){l.st='got';putSave();setTimeout(()=>toast(QUESTS.lune.got),1200)}}}
/* le téléphone */
function phonePanel(){if($('#jeuTel'))return;const P=TEL();const el=document.createElement('div');el.id='jeuTel';el.style.cssText='position:fixed;inset:0;z-index:32;display:grid;place-items:center;padding:12px;background:rgba(8,40,45,.55)';
 const draw=()=>{const L=P.msg.slice().reverse();const st={ok:'✅ Accepté',no:'Refusé',done:'🤝 Rendez-vous tenu',missed:'Manqué',exp:'Expiré'};
  el.innerHTML=`<div class="panel" style="max-width:420px;width:100%;max-height:calc(100dvh - 24px);overflow:auto;padding:14px 16px;border-radius:26px;border:6px solid #1d2b30"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font:650 20px Outfit,sans-serif">📱 Messages</h2><span><button class="b" id="telDay" title="Résumé de ma journée">🌙 Ma journée</button> <button class="b" id="telX">✕</button></span></div>
  <p class="js" style="color:var(--mut);font-size:13px;margin:4px 0 10px">Jour ${jourNo()} · ${hhmm(nowMin())}</p><div style="display:grid;gap:8px">${L.length?L.map(m=>{const v=m.inv&&P.inv.find(x=>x.id===m.inv);return`<div style="background:${m.read?'var(--line)':'#e7f1fb'};border-radius:14px;padding:8px 11px"><b style="font-size:13px">${B.esc(m.from)}</b> <small style="color:var(--mut)">jour ${m.day} · ${hhmm(m.min)}</small><br><span style="font-size:14px">${B.esc(m.txt)}</span>${v?(v.st==='new'?`<div style="display:flex;gap:6px;margin-top:6px"><button class="b" data-y="${v.id}">✅ J'y serai</button><button class="b" data-n="${v.id}">Pas cette fois</button></div>`:`<br><small style="color:var(--sea);font-weight:650">${st[v.st]||''}</small>`):''}</div>`}).join(''):'<p class="js">Aucun message pour l\'instant. Fais-toi des amis : ils t\'écriront !</p>'}</div></div>`;
  el.querySelector('#telX').onclick=close;el.querySelector('#telDay').onclick=()=>{close();daySummary()};el.querySelectorAll('[data-y],[data-n]').forEach(b=>b.onclick=()=>{const id=+(b.dataset.y||b.dataset.n);const v=P.inv.find(x=>x.id===id);if(v)invAnswer(v,!!b.dataset.y);P.msg.forEach(m=>m.read=1);draw()});};
 const close=()=>{P.msg.forEach(m=>m.read=1);putSave();el.remove();paused=false;try{bar()}catch(e){}};
 document.body.appendChild(el);paused=true;draw();el.addEventListener('click',e=>{if(e.target===el)close()});el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')close()});el.querySelector('#telX').focus()}

/* ---------- 1.44 : anecdotes, présentations, rendez-vous manqués, départs et adieux ---------- */
const STAY={ms:7,gerard:6,nguyen:4,ines:3,lune:5,filles:4,dupont:5};
const CONTACT={ms:'martin.sophie.mtl@exemple.ca',gerard:'une carte postale à Gérard, Lyon (4e arrondissement)',nguyen:'@kevin.nguyen.tdot',ines:'@ines.viaja',lune:'@camille.et.antoine',filles:'@evjf.melanie.2027',dupont:'une carte de vœux, Paris 7e (ils ont insisté)'};
const GIFTF={ms:'Un petit pot de sirop d\'érable (ils en avaient apporté !)',gerard:'Une balle de golf signée « Pour mon partenaire de putting »',nguyen:'Un bracelet tressé par Kevin',ines:'Une carte postale de Madrid avec un mot',lune:'Une photo imprimée de votre souper à quatre',filles:'Un voile de mariée en plastique, « pour porter chance »',dupont:'Un petit pot de confiture de Paris (avec un mot : « Merci. Vraiment. »)'};
const firstDay=id=>id==='ms'?((FR().days||[])[0]||0):(frOf(id).days[0]||0);
const departDay=id=>firstDay(id)?firstDay(id)+STAY[id]:0;
const goneF=id=>{const d=departDay(id);return d&&jourNo()>d};
const lobbyIt=()=>it_(/^Lobby Palace/);
function farewellSpot(id){const d=departDay(id),m=mod();if(d!==jourNo()||m<12*60||m>15.5*60)return null;const i=lobbyIt();return i?[i.x+({ms:-4,gerard:-8,nguyen:6,ines:10,lune:2,filles:-12,dupont:14})[id],i.z+12]:null}
const ANEC={tortue:'Il paraît que tu as vu une tortue de mer au récif ! Tout le monde en parle au bar.',masque:'Tu as fait du masque et tuba ? Il y avait beaucoup de poissons ?',homard:'Ouch, ton coup de soleil ! Mets de l\'aloès, hein, et de la crème demain.',refoule:'J\'ai entendu dire que l\'hôtesse t\'a refusé à l\'entrée du resto… en maillot ? 😄',roidisco:'Le roi de la piste à la disco hier soir, c\'était toi ? On m\'a raconté !',maringouins:'Les maringouins t\'ont dévoré, toi ! Le chasse-moustiques, c\'est pas pour rien.',demag:'Ta carte-clé s\'est démagnétisée ? Classique ! Ça m\'est arrivé aussi.',pluie:'C\'est toi qui dansais sous l\'averse ? On t\'a vu du bar !',birdie:'Un birdie au golf ! Bravo, ce n\'est pas donné à tout le monde.',circuit:'Un coup de circuit au baseball ! Wilson en parlait ce matin.',chinchilin:'Un petit oiseau noir t\'a volé tes miettes, paraît-il ? Les chinchilines sont culottés !',sargasses:'Les sargasses sur la plage, hier… heureusement qu\'ils nettoient tôt le matin.',saona:'Alors, la Saona ? La piscine naturelle, c\'était comment ?',spectacle:'Tu as aimé le spectacle au théâtre ? Les costumes !',penalty:'Tu as marqué au soccer ? Bravo, buteur !',iguane:'Tu as vu le gros iguane près du jardin ? Il a l\'air d\'un dinosaure !',xone:'Il paraît que tu es allé au Xone ? Kevin y passe ses soirées !',spa:'Le spa ! Tu as l\'air tellement détendu, on dirait une autre personne.'};
function logEv(id){if(!ANEC[id]||!save)return;const L=save.log||(save.log=[]);if(L.some(e=>e.id===id&&e.day===jourNo()))return;L.push({id,day:jourNo()});putSave();if(L.length>30)L.splice(0,L.length-30)}
function anecdote(fid){const F=frOf(fid),d=jourNo(),told=F.told||(F.told=[]);
 const pr=Object.entries(save.pairs||{}).find(([k,v])=>k.split('|').includes(fid)&&v<d&&!told.includes('p:'+k));if(pr){told.push('p:'+pr[0]);const o=frById(pr[0].split('|').find(x=>x!==fid));return'J\'ai revu '+o.name+' hier soir. Merci encore de nous avoir présentés !'}
 const e=(save.log||[]).slice().reverse().find(e=>e.day>=d-1&&!told.includes(e.id+':'+e.day));if(!e)return null;told.push(e.id+':'+e.day);if(told.length>40)told.splice(0,told.length-40);return ANEC[e.id]}
function introOpt(f,ch){const F=frOf(f.id);if(lvlOf(F.p)<2)return;const P=save.pairs||(save.pairs={});const others=FRIENDS.filter(o=>o.id!==f.id&&frMet(o.id)&&!goneF(o.id)&&departDay(o.id)!==jourNo()&&frLvl(o.id)>=2&&!P[[f.id,o.id].sort().join('|')]);if(!others.length)return;
 ch.splice(ch.length-1,0,{t:'👋 Te présenter quelqu\'un',f:()=>talk(f.name+' ('+f.from+')','Avec plaisir ! Qui veux-tu me présenter ?',others.map(o=>({t:o.name+' ('+o.from+')',f:()=>{P[[f.id,o.id].sort().join('|')]=jourNo();putSave();addPts(f.id,3);addPts(o.id,3);award('entremetteur');talk(f.name+' ('+f.from+')','Ah, '+o.name+' ? Oui, je les ai vus au bar ! Dis-leur de venir prendre un verre avec nous ce soir. Merci, '+who()+' !',[{t:'Avec plaisir !'}])}})).concat([{t:'Finalement non'}]))})}
function sorryOpt(f,ch){const F=frOf(f.id);if(!F.sorry)return;ch.unshift({t:'🙏 Désolé pour le rendez-vous manqué…',f:()=>{F.sorry=0;putSave();addPts(f.id,5);award('pardon');talk(f.name+' ('+f.from+')','Ah, ce n\'est rien ! Les vacances, on perd la notion du temps. Ce sera pour une prochaine fois. On est corrects !',[{t:'Merci 😊'}])}})}
function telFarewells(){const P=TEL(),d=jourNo();FRIENDS.forEach(f=>{if(!frMet(f.id)||departDay(f.id)!==d||P.inv.some(v=>v.fid===f.id&&v.type==='adieu'))return;P.seq++;const v={id:P.seq,fid:f.id,type:'adieu',ev:'adieu',day:d,made:d,a:12*60,b:15.25*60,st:'new',rem:0,txt:'C\'est déjà mon dernier jour… L\'autobus part du lobby à 15 h. Tu viens me dire au revoir ?'};P.inv.push(v);putSave();setTimeout(()=>telMsg(f.name,v.txt,v.id),2000)});
 const pr=Object.entries(save.pairs||{}).find(([k,v])=>v<d&&!(P.pairSent||(P.pairSent=[])).includes(k));if(pr&&mod()>=8*60){P.pairSent.push(pr[0]);const[a,b]=pr[0].split('|').map(frById);telMsg(a.name,'Petite nouvelle : '+b.name+' et moi, on a pris un verre ensemble hier soir. Merci de nous avoir présentés, '+who()+' !')}}
function adieuCheck(){if(B.INSIDE)return;const P=TEL(),d=jourNo(),m=mod();if(!P.inv.some(v=>v.type==='adieu'&&v.day===d&&(v.st==='ok'||v.st==='new')&&m>=v.a&&m<=v.b))return;const i=lobbyIt(),p=B.walk.pos;if(i&&Math.hypot(i.x-p.x,i.z+p.z)<55)invEvent('adieu')}
function adieuEnd(v){const f=frById(v.fid),F=frOf(v.fid);F.contact=1;if(frLvl(v.fid)>=3&&!F.giftL){F.giftL=1;const G=save.giftsFr||(save.giftsFr=[]);G.push({from:f.name,g:GIFTF[v.fid]});toast('🎁 '+f.name+' t\'a laissé un cadeau : '+GIFTF[v.fid].toLowerCase())}putSave();award('adieux')}
SCN.adieu=(n,v)=>{const f=frById(v.fid),L=frLvl(v.fid);return[[f.name+' ('+f.from+')',({ms:'Notre dernier jour, '+n+'… Martin a mis quatre chemises hawaïennes dans la valise, on n\'a plus de place pour le rhum !',gerard:'Ah, '+n+', vous êtes venu ! Je ne voulais pas partir sans vous serrer la main.',nguyen:'Kevin ne voulait pas partir sans te voir. Il a même enlevé ses écouteurs !',ines:'¡'+n+'! J\'espérais tellement te voir avant l\'autobus.',lune:'On rentre à Sherbrooke… On commence notre vraie vie de mariés ! Mais avant, un câlin !',filles:'C\'est fini, l\'EVJF ! Mélanie veut un dernier câlin de groupe. Viens ici, '+n+' !',dupont:'Ah, '+n+'. Nous partons. Ma femme voulait absolument vous dire au revoir. Moi aussi. Un peu. Beaucoup.'})[v.fid]],
 [f.name+' ('+f.from+')',L>=3?(['gerard','ines'].includes(v.fid)?'Tu as fait une grande différence dans mes vacances. Je ne t\'oublierai pas.':'Tu as fait une grande différence dans nos vacances. On ne t\'oubliera pas.'):'C\'était vraiment agréable de te croiser pendant le séjour.'],
 [f.name+' ('+f.from+')','On garde contact ? Note ça : '+CONTACT[v.fid]+'. (Coordonnées fictives, notées dans ton carnet.)'],
 [f.name+' ('+f.from+')','¡Hasta pronto, '+n+'! Profite bien du reste de tes vacances !']]};
function friendsCarnetHTML(){const met=FRIENDS.filter(f=>frMet(f.id));if(!met.length)return'<p class="js">Pas encore d\'amis : jase avec les autres vacanciers !</p>';
 return met.map(f=>{const F=frOf(f.id),L=frLvl(f.id),dd=departDay(f.id);return`<p class="js"><b>${f.name}</b> (${f.from}) · ${LEVELS[L][1]}${goneF(f.id)?' · reparti le jour '+dd:dd===jourNo()?' · part aujourd\'hui':''}${F.contact||L>=2?'<br><small>Contact (fictif) : '+B.esc(CONTACT[f.id])+'</small>':''}${L>=3?'<br><small><i>« '+B.esc((f.friend||'On ne t\'oubliera pas, {n} !').replace('{n}',who()))+' »</i></small>':''}</p>`}).join('')+((save.giftsFr||[]).length?'<p class="js"><b>Cadeaux d\'amis :</b> '+save.giftsFr.map(g=>B.esc(g.g)+' ('+B.esc(g.from)+')').join(' · ')+'</p>':'')+(()=>{const n=photos().filter(x=>x.amis&&x.amis.length).length;return n?'<p class="js">📷 '+n+' photo'+(n>1?'s':'')+' avec des amis dans l\'album.</p>':''})()}

/* ---------- 1.45 : nouveaux arrivants, amitié avec les barmans ---------- */
const ARRT={filles:'Tu as vu ? Un groupe de filles de Québec vient d\'arriver pour un enterrement de vie de jeune fille. On les entend jusqu\'à la plage 😄',dupont:'Nouveaux voisins de chaise : un couple de Parisiens. Serviettes posées à 7 h pile. Ils ont l\'air… exigeants 😅'};
function telArrivals(){const P=TEL(),d=jourNo();if(mod()<9*60)return;const sent=P.arrSent||(P.arrSent=[]);FRIENDS.forEach(f=>{if(!f.arr||f.arr>d||sent.includes(f.id)||frMet(f.id))return;const src=FRIENDS.find(o=>o.id!==f.id&&frMet(o.id)&&!goneF(o.id));sent.push(f.id);putSave();if(src)telMsg(src.name,ARRT[f.id])})}
const BMN=['Luis','Yokasta','Ramón','Wendy','Franklin','Yeison','Altagracia','Junior'];
const bmName=short=>{let h=0;for(const ch of short)h=(h*31+ch.charCodeAt(0))>>>0;return BMN[h%BMN.length]};
const BM=short=>{const S=STAFF(),b=S.bars[short]||(S.bars[short]={n:0,last:''});if(b.pts==null)b.pts=0;return b};
const bmTitle=bar=>{const b=BM(bar.short);return(b.pts>=15?bmName(bar.short):'Barman')+' · '+bar.short};
function bmAdd(bar,n){const b=BM(bar.short),d=jourNo();if(b.day!==d){b.day=d;b.today=0}if(b.today>=12)return;b.today+=n;const was=b.pts;b.pts+=n;putSave();
 if(was<15&&b.pts>=15)setTimeout(()=>toast('🍹 Au '+bar.short+', on se présente : « Moi, c\'est '+bmName(bar.short)+' ! »'),1800);
 if(was<30&&b.pts>=30)setTimeout(()=>toast('🍹 '+bmName(bar.short)+' te considère comme un habitué du '+bar.short+' !'),1800)}
function bmLesson(bar,then){const T=bmTitle(bar),b=BM(bar.short),nm=bmName(bar.short);b.lessonDay=jourNo();putSave();
 talk(T,'Psst, '+who()+' ! Tu veux que je te montre à faire un vrai morir soñando, comme ma grand-mère ? Sans alcool : c\'est la boisson des familles dominicaines.',[{t:'¡Sí! Montre-moi',f:()=>
  talk(T,'Première étape. On commence par quoi ?',[{t:'Le jus d\'orange',f:()=>fail()},{t:'Le lait, le sucre et beaucoup de glace',f:()=>
   talk(T,'¡Exacto! Le lait doit être très froid. Et maintenant, le jus d\'orange : comment on le verse ?',[{t:'D\'un seul coup',f:()=>fail()},{t:'Lentement, en brassant',f:()=>{b.lesson=1;putSave();award('barman');serve(bar,'Morir soñando maison','#ffcf8a','Lentement, en brassant : sinon, le lait caille ! « Morir soñando », ça veut dire « mourir en rêvant ». Tu es officiellement apprenti barman, '+who()+' ! — '+nm)}}])}]),
 },{t:'Une autre fois',f:then}]);
 const fail=()=>talk(T,'Ay, ay, ay… Le lait a caillé ! Le jus d\'orange est acide : il faut le verser à la fin, doucement. On réessaie demain !',[{t:'Ha ha, d\'accord'}])}

/* ---------- 1.49 : où sont mes amis ? et résumé de la journée ---------- */
const DL=()=>{const s=save||{};if(!s.dl)s.dl={};const d=jourNo();if(!s.dl[d])s.dl[d]={b:[],f:{},dr:0,ph:0,th:''};const ks=Object.keys(s.dl);if(ks.length>8)delete s.dl[ks[0]];return s.dl[d]};
function friendNow(f){const h=mod()/60;if(f.dup){if(goneF('ms'))return null;const fw=farewellSpot('ms');if(fw)return fw;const d=duoSpot();return d?[d[1],d[2]]:null}if(goneF(f.id)||jourNo()<(f.arr||1)||!f.spot)return null;return farewellSpot(f.id)||f.spot(h)}
function placeName(x,z){let best=null,bd=1e9;for(const i of B.items){if(!i.name||i.x==null)continue;const d=Math.hypot(i.x-x,i.z-z);if(d<bd){bd=d;best=i}}if(!best)return'quelque part';const nm=best.name.replace(/\s*\(.*?\)\s*/g,' ').trim();return(bd<25?'au ':'près du ')+nm.replace(/^(Le |La |L')/,'')}
function friendsMap(){if($('#jeuMap'))return;const el=document.createElement('div');el.id='jeuMap';el.style.cssText='position:fixed;inset:0;z-index:33;display:grid;place-items:center;padding:12px;background:rgba(8,40,45,.55)';
 const p=B.INSIDE&&B.walkOut?B.walkOut:{x:B.walk.pos.x,z:B.walk.pos.z},P=[p.x,-p.z];
 const met=FRIENDS.filter(f=>frMet(f.id)),COL=['#ff6b4a','#0d8ea6','#c2185b','#2e8b57','#6a4c93','#f2a541','#1f3b73'];
 const rows=met.map((f,i)=>{const sp=friendNow(f);return{f,sp,c:COL[i%COL.length]}});
 let xs=B.items.filter(i=>i.x!=null).map(i=>i.x),zs=B.items.filter(i=>i.z!=null).map(i=>i.z);const x0=Math.min(...xs)-40,x1=Math.max(...xs)+40,z0=Math.min(...zs)-60,z1=Math.max(...zs)+40;
 el.innerHTML=`<div class="panel" style="max-width:680px;width:100%;max-height:calc(100dvh - 24px);overflow:auto;padding:14px 16px"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font:650 22px Outfit,sans-serif">🗺️ Où sont mes amis ?</h2><button class="b" id="mapX">✕</button></div>
 <p class="js" style="color:var(--mut);font-size:13px;margin:4px 0 8px">Jour ${jourNo()} · ${hhmm(nowMin())} · la mer est en haut de la carte.</p><canvas id="mapCv" width="640" height="300" style="width:100%;border-radius:12px;background:#f3ead4" role="img" aria-label="Carte du complexe avec ta position et celle de tes amis"></canvas>
 <div style="display:grid;gap:6px;margin-top:8px">${rows.length?rows.map((r,i)=>`<div style="display:flex;align-items:center;gap:8px;border:1.5px solid var(--line);border-radius:10px;padding:6px 10px"><i style="width:14px;height:14px;border-radius:50%;background:${r.c};flex:none"></i><div style="flex:1"><b>${r.f.name}</b><br><small style="color:var(--mut)">${r.sp?placeName(r.sp[0],r.sp[1])+' · '+Math.round(Math.hypot(r.sp[0]-P[0],r.sp[1]-P[1]))+' m':goneF(r.f.id)?'Reparti à la maison':'Introuvable pour l\'instant (dans sa chambre ?)'}</small></div>${r.sp?`<button class="b" data-go="${i}">🧭 Y aller</button>`:''}</div>`).join(''):'<p class="js">Tu n\'as pas encore d\'amis de vacances. Va jaser avec les autres vacanciers !</p>'}</div></div>`;
 document.body.appendChild(el);paused=true;const close=()=>{el.remove();paused=false};el.querySelector('#mapX').onclick=close;el.addEventListener('click',e=>{if(e.target===el)close()});el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')close()});
 el.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const r=rows[+b.dataset.go];const len=B.gameRoute(P[0],P[1],r.sp[0],r.sp[1],r.f.name);close();if(len>0)toast('🧭 Suis la ligne orange : environ '+Math.round(len)+' m jusqu\'à '+r.f.name+'.')});
 const cv=el.querySelector('#mapCv'),g=cv.getContext('2d'),W=cv.width,H=cv.height;const X=x=>(x-x0)/(x1-x0)*W,Y=z=>(z-z0)/(z1-z0)*H;
 g.fillStyle='#8fd3e0';g.beginPath();g.moveTo(0,0);for(let x=x0;x<=x1;x+=20)g.lineTo(X(x),Y(B.shoreZ(x)));g.lineTo(W,0);g.closePath();g.fill();
 g.fillStyle='rgba(60,60,60,.28)';for(const i of B.items){if(i.x==null)continue;g.fillRect(X(i.x)-1.5,Y(i.z)-1.5,3,3)}
 rows.forEach(r=>{if(!r.sp)return;const cx=X(r.sp[0]),cy=Y(r.sp[1]);g.fillStyle=r.c;g.beginPath();g.arc(cx,cy,7,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();g.fillStyle='#1d2b30';g.font='600 12px Figtree,sans-serif';g.fillText(r.f.name.split(' ')[0],cx+9,cy+4)});
 g.fillStyle='#d62d2d';g.beginPath();g.arc(X(P[0]),Y(P[1]),8,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();g.fillStyle='#1d2b30';g.font='700 13px Figtree,sans-serif';g.fillText('Toi',X(P[0])+10,Y(P[1])+5);
 el.querySelector('#mapX').focus()}
function daySummary(d){if($('#jeuDay'))return;d=d||jourNo();const L=(save.dl||{})[d]||{b:[],f:{},dr:0,ph:0};const dep=(save.dep||[]).filter(x=>x.d===d),tot=dep.reduce((a,x)=>a+x.n,0);
 const bs=L.b.map(id=>BADGES.find(b=>b[0]===id)).filter(Boolean),fr=Object.entries(L.f).filter(([k,v])=>v>0).map(([k,v])=>[frById(k),v]).filter(x=>x[0]);const T=themeOf(d+1);
 const el=document.createElement('div');el.id='jeuDay';el.style.cssText='position:fixed;inset:0;z-index:33;display:grid;place-items:center;padding:12px;background:rgba(8,40,45,.55)';
 el.innerHTML=`<div class="panel" style="max-width:520px;width:100%;max-height:calc(100dvh - 24px);overflow:auto;padding:16px 18px"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font:650 22px Outfit,sans-serif">🌙 Ma journée ${d}</h2><button class="b" id="dayX">✕</button></div>
 ${L.storm?'<p class="js">⛈️ Tu as survécu à la tempête tropicale !</p>':''}${L.th?'<p class="js">🎉 Soirée de ce soir : '+L.th+'</p>':''}
 <h3 style="font:650 15px Figtree,sans-serif;color:var(--sea);margin:10px 0 4px">Nouveaux badges (${bs.length})</h3><p class="js">${bs.length?bs.map(b=>b[4]+' '+b[1]).join(' · '):'Aucun aujourd\'hui. Demain, peut-être ?'}</p>
 <h3 style="font:650 15px Figtree,sans-serif;color:var(--sea);margin:10px 0 4px">Amitiés</h3><p class="js">${fr.length?fr.map(([f,v])=>f.name+' +'+v+' ('+LEVELS[frLvl(f.id)][1]+')').join(' · '):'Pas de nouvelles jasettes aujourd\'hui.'}</p>
 <h3 style="font:650 15px Figtree,sans-serif;color:var(--sea);margin:10px 0 4px">En chiffres</h3><p class="js">🍹 ${L.dr} verre${L.dr>1?'s':''} · 📷 ${L.ph} photo${L.ph>1?'s':''} · 💵 ${usd(tot)} dépensé${dep.length?' ('+dep.slice(-3).map(x=>B.esc(x.l)).join(', ')+')':''} · reste ${usd(money())}</p>
 <h3 style="font:650 15px Figtree,sans-serif;color:var(--sea);margin:10px 0 4px">Demain</h3><p class="js">Soirée prévue : ${T[1]}.${stormDay(d+1)?' ⛈️ Météo : risque de tempête tropicale en après-midi.':''}</p>
 <p style="text-align:right"><button class="b" id="dayOk">Bonne nuit 🌙</button></p></div>`;
 document.body.appendChild(el);paused=true;const close=()=>{el.remove();paused=false};el.querySelector('#dayX').onclick=close;el.querySelector('#dayOk').onclick=close;el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')close()});el.querySelector('#dayOk').focus()}
/* ---------- 1.50 : soirées thématiques, feux d'artifice, tempête tropicale ---------- */
const THEMES=[['dominicaine','Soirée dominicaine','merengue et bachata au son de la güira','#ff6b4a',['#ff6b4a','#1f3b73','#ffffff']],['blanche','Soirée blanche','tout le monde en blanc','#ffffff',['#ffffff','#e8f4ff','#fff3c4']],['pirate','Soirée pirate','bandanas et chasse au trésor','#2b2b2b',['#d62d2d','#2b2b2b','#f2c14e']],['mexicaine','Fiesta mexicaine','sombreros et mariachis','#2e8b57',['#2e8b57','#ffffff','#d62d2d']],['fluo','Soirée fluo','peinture fluo et lumière noire','#c6ff00',['#c6ff00','#ff4fd8','#3df2ff']],['annees80','Soirée années 80','paillettes et boule disco','#ff4fd8',['#ff4fd8','#6a4c93','#3df2ff']],['gala','Gala caribéen','tenue chic, et feux d\'artifice à 22 h 30','#ffd24f',['#ffd24f','#ffffff','#ff6b4a']]];
const themeOf=d=>THEMES[((d||jourNo())-1)%7];
const stormDay=d=>d===3||(d>3&&d%6===3);
const PARTY={a:21.5*60,b:23.5*60};
let party=null,partyMus=false,fw=null,flashT=0,thunderT=9;
const partyPos=()=>[60,B.shoreZ(60)+6];
function partySetup(){partyClear();const T=themeOf(),[px,pz]=partyPos(),g=new THREE.Group();g.position.set(px,0,-pz);
 const st=mesh(new THREE.BoxGeometry(6,.5,3.2),mat('#3a2a1f',.8));st.position.set(0,.25,-4);g.add(st);
 const bulbs=[];for(let i=0;i<4;i++){const po=mesh(new THREE.CylinderGeometry(.06,.06,4,6),mat('#5a4a3a'));po.position.set(-7+i*14/3,2,i%2?3:-6);g.add(po)}
 for(let i=0;i<26;i++){const t=i/25,x=-7+t*14,y=3.6-Math.sin(t*Math.PI*3)*.35,z=-6+((i*3)%9);const c=T[4][i%3];const b=fm(SPHl(),new THREE.MeshBasicMaterial({color:c}));b.scale.setScalar(.12);b.position.set(x,y,z*.0-1.5+Math.sin(t*9)*2.2);g.add(b);bulbs.push(b)}
 const dancers=[];for(let i=0;i<10;i++){const c=cleanCfg(Object.assign(randomCfg(),{outfit:T[0]==='gala'?rnd(['soiree','robe']):rnd(['plage','robe','ville']),col:T[0]==='blanche'?'#ffffff':rnd(T[4]),hat:T[0]==='mexicaine'&&i%3===0?'paille':T[0]==='pirate'&&i%2?'bob':'aucun',eyes:'',beard:'aucune'}));const a=makeAvatar(c);const ang=i/10*Math.PI*2;a.g.position.set(Math.cos(ang)*3.2,0,Math.sin(ang)*2.4+.5);a.g.rotation.y=Math.random()*6;a.ph2=Math.random()*6;g.add(a.g);dancers.push(a)}
 B.scene.add(g);const anim=npc('out','partyAnim','Johan, animateur',{skin:'#9b6244',hair:'court',hairC:'#1b1612',col:T[3]==='#2b2b2b'?'#d62d2d':T[3],outfit:'staff',h:1.8,b:1},px,-(pz+4.6),0,()=>partyTalk());B.scene.add(anim.a.g);
 party={g,bulbs,dancers,anim,day:jourNo(),th:T[0]}}
function partyClear(){if(!party)return;party.dancers.forEach(a=>disposeAvatar(a));B.scene.remove(party.g);party.g.traverse(o=>{if(o.isMesh&&!o.geometry.userData.keep)o.geometry.dispose()});const k=npcs.out.indexOf(party.anim);if(k>=0){npcs.out.splice(k,1);disposeAvatar(party.anim.a)}party=null;if(partyMus){musicStop();partyMus=false}}
function partyTalk(){const T=themeOf(),n=who(),c=cfgNow;const white=T[0]==='blanche'&&(c.col==='#ffffff'||c.outfit==='lin');
 talk('Johan, animateur','¡Bienvenidos! Ce soir, c\'est la '+(T[0]==='gala'?'soirée « Gala caribéen »':T[1].toLowerCase())+' : '+T[2]+'. '+(T[0]==='blanche'?(white?'Bravo '+n+', tout en blanc, parfait !':'Psst… ce soir, c\'est en blanc ! Passe te changer à ta chambre si tu veux.'):'¿Listo, '+n+'?'),[
  {t:'💃 Entrer dans la danse',f:()=>{rhythm({title:'🎉 '+T[1],cues:['À gauche !','On descend !','Les bras en l\'air !','À droite !'],n:16,gap:.9,onPose:i=>setPose(i),onEnd:sc=>{const S=save.themes||(save.themes=[]);if(!S.includes(T[0]))S.push(T[0]);DL().th=T[1];putSave();award('soiree');if(S.length>=3)award('fetard');if(S.length>=7)award('semaine');if(white)award('toutblanc');toast('🎉 '+sc+' % ! La foule t\'applaudit.')}})}},
  {t:'Juste regarder'}])}
function partyUpd(dt,t){const m=mod(),on=!B.INSIDE&&m>=PARTY.a&&m<PARTY.b&&!(rainNow()>.3);
 if(on&&(!party||party.day!==jourNo()))partySetup();if(!on&&party)partyClear();if(!party)return;
 party.dancers.forEach((a,i)=>{const b=Math.sin(t*6+a.ph2);a.body.position.y=Math.abs(b)*.06;a.arms[0].rotation.x=-1.2+Math.sin(t*3+i)*.9;a.arms[1].rotation.x=-1.2-Math.sin(t*3+i)*.9;a.legs[0].rotation.x=Math.max(0,b)*.4;a.legs[1].rotation.x=Math.max(0,-b)*.4;a.g.rotation.y+=dt*.6});
 party.bulbs.forEach((b,i)=>b.visible=((t*3+i)|0)%4!==0);
 const p=B.walk.pos,d=Math.hypot(party.g.position.x-p.x,party.g.position.z-p.z);
 if(d<45&&!partyMus&&!mus&&SND.on){musicStart(party.th==='mexicaine'||party.th==='dominicaine'?'merengue':party.th==='gala'?'show':'bachata');partyMus=true}
 if(d>=55&&partyMus){musicStop();partyMus=false}
 if(d<30)award('soireevue')}
/* feux d'artifice (gala) */
function fwStart(){if(fw)return;const N=1400,pos=new Float32Array(N*3),col=new Float32Array(N*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));
 const pts=new THREE.Points(geo,new THREE.PointsMaterial({fog:false,size:2.8,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));pts.frustumCulled=false;B.scene.add(pts);
 fw={pts,N,v:new Float32Array(N*3),life:new Float32Array(N),base:new Float32Array(N*3),next:0,i:0,T:0,dur:45};toast('🎆 Les feux d\'artifice commencent au-dessus de la mer ! (Tourne la vue vers le ciel avec la souris.)')}
function fwUpd(dt){if(!fw)return;fw.T+=dt;const P=fw.pts.geometry.attributes.position.array,C=fw.pts.geometry.attributes.color.array;
 if(fw.T<fw.dur&&fw.T>=fw.next){fw.next=fw.T+.5+Math.random()*.9;const[px,pz]=partyPos();const cx=px+(Math.random()-.5)*120,cz=-(B.shoreZ(px)-70-Math.random()*45),cy=12+Math.random()*12;const hue=Math.random(),c=new THREE.Color().setHSL(hue,1,.6),sp=12+Math.random()*10;
  for(let k=0;k<90;k++){const j=fw.i;fw.i=(fw.i+1)%fw.N;const u=Math.random()*2-1,a=Math.random()*Math.PI*2,r=Math.sqrt(1-u*u);P[j*3]=cx;P[j*3+1]=cy;P[j*3+2]=cz;fw.v[j*3]=r*Math.cos(a)*sp;fw.v[j*3+1]=u*sp;fw.v[j*3+2]=r*Math.sin(a)*sp;fw.life[j]=1;fw.base[j*3]=c.r;fw.base[j*3+1]=c.g;fw.base[j*3+2]=c.b}
  const dd=Math.hypot(cx-B.walk.pos.x,cz-B.walk.pos.z);setTimeout(()=>boom(Math.max(.05,.5-dd/900),.8,260),Math.min(2500,dd*2.9))}
 for(let j=0;j<fw.N;j++){if(fw.life[j]<=0)continue;fw.life[j]-=dt*.55;fw.v[j*3+1]-=dt*6;for(let a=0;a<3;a++){fw.v[j*3+a]*=1-dt*.9;P[j*3+a]+=fw.v[j*3+a]*dt}const l=Math.max(0,fw.life[j]);C[j*3]=fw.base[j*3]*l;C[j*3+1]=fw.base[j*3+1]*l;C[j*3+2]=fw.base[j*3+2]*l}
 fw.pts.geometry.attributes.position.needsUpdate=true;fw.pts.geometry.attributes.color.needsUpdate=true;fw.pts.visible=!B.INSIDE;
 if(!B.INSIDE&&fw.T>3)award('feux');
 if(fw.T>fw.dur+3){B.scene.remove(fw.pts);fw.pts.geometry.dispose();fw.pts.material.dispose();fw=null}}
function boom(v,dur,f){const c=SND.ctx;if(!c||c.state!=='running')return;const s=c.createBufferSource();s.buffer=SND.noise;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=f||200;const g=c.createGain();const t=c.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0005,t+dur);s.connect(lp);lp.connect(g);g.connect(SND.nodes.master);s.start(t);s.stop(t+dur+.1)}
/* éclairs */
function flash(){let f=$('#jgFlash');if(!f){f=document.createElement('div');f.id='jgFlash';f.style.cssText='position:fixed;inset:0;pointer-events:none;background:#eef4ff;opacity:0;z-index:5;transition:opacity .25s';document.body.appendChild(f)}f.style.transition='none';f.style.opacity=.55;requestAnimationFrame(()=>{f.style.transition='opacity .35s';f.style.opacity=0})}
function eventsUpd(dt,t){const d=jourNo(),m=mod(),P=TEL();
 /* annonces sur le téléphone */
 if(m>=17*60&&P.themeDay!==d){P.themeDay=d;const T=themeOf();telMsg('Animation Barceló','Ce soir, 21 h 30 sur la plage : '+T[1]+' ! Au programme : '+T[2]+'. ¡Los esperamos!')}
 if(stormDay(d)&&m>=11*60&&m<13.5*60&&P.stormDay!==d){P.stormDay=d;telMsg('Conciergerie','⛈️ Alerte météo : une tempête tropicale est attendue de 13 h 30 à 17 h. Drapeau rouge sur la plage, activités nautiques annulées. Le spectacle de ce soir est maintenu. Restez à l\'abri !')}
 if(m>=22.5*60&&P.dayDay!==d&&!paused&&!dlg){P.dayDay=d;putSave();setTimeout(()=>daySummary(d),400)}
 /* tempête : éclairs et tonnerre */
 const r=rainInfo();if(r&&r.storm&&rainK>.5&&!B.INSIDE){thunderT-=dt;if(thunderT<=0){thunderT=4+Math.random()*9;flash();setTimeout(()=>boom(.7,2.6,120),400+Math.random()*1800)}}
 if(r&&r.storm&&m>r.en+5&&m<r.en+120){DL().storm=1;award('tempete')}
 /* feux d'artifice */
 if(themeOf()[0]==='gala'&&m>=22.5*60&&m<23.4*60&&P.fwDay!==d&&!B.INSIDE){P.fwDay=d;putSave();fwStart()}
 partyUpd(dt,t);fwUpd(dt)}

/* ---------- Buffet Miramar : serveurs, cuisiniers, chariots et clients animés ---------- */
function miramarLife(IN){if(!dine||!IN.anchors||!IN.anchors.waiters)return;const A=IN.anchors;dine.walkers=[];const WN=A.waiterNames||['Ramón, serveur','Yokasta, serveuse','Junior, serveur'],WL=A.waiterLines||['¿Le sirvo algo de tomar? Je repasse avec la carafe de jus !','Les desserts viennent de sortir, profitez-en !','¡Buen provecho! Je débarrasse dès que vous avez fini.'],CN=A.cookNames||['Chef Manuel, cuisine ouverte','Chef Altagracia','Chef Wilson'],CL=A.cookLines||['Omelette, pâtes ou wok : je vous le prépare devant vous !','Aujourd\'hui, le poisson vient d\'arriver de Bávaro.','Goûtez le sancocho, c\'est la recette de ma grand-mère.'];
 const staffCfg=(i,col)=>({skin:SKINS[(i*3+1)%SKINS.length],hair:['court','chignon','rase','queue'][i%4],hairC:'#1b1612',col,h:1.66+((i*7)%3)*.08,b:1,outfit:'staff'});
 const tray=()=>{const g=new THREE.Group();const t=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.02,18),mat('#c9ced3',.25));g.add(t);for(let k=0;k<3;k++){const gl=new THREE.Mesh(new THREE.CylinderGeometry(.03,.025,.12,8),mat('#e8f6fa',.1));gl.position.set(Math.cos(k*2.1)*.1,.07,Math.sin(k*2.1)*.1);g.add(gl)}return g};
 const add=(name,cfg,path,spd,extra)=>{const a=makeAvatar(cleanCfg(cfg));a.g.position.set(path[0][0],0,path[0][1]);IN.scene.add(a.g);const w={a,path,i:1%path.length,spd,ph:Math.random()*6,dir:1,...extra};
  const n={id:'mw'+dine.walkers.length,name,a,x:path[0][0],z:path[0][1],ry:0,where:'in',walker:1,talk(){talk(name,extra.line||'¡Buen provecho!',[{t:'¡Gracias!'}])}};npcs.in.push(n);w.n=n;dine.walkers.push(w);return w};
 A.waiters.forEach((p,i)=>{const w=add(WN[i%WN.length],staffCfg(i,A.waiterCol||'#ffffff'),p,1.1+i*.12,{line:WL[i%WL.length]});const tr=tray();tr.position.set(0,-w.a.armL-.04,.12);w.a.arms[1].add(tr);w.tray=1});
 (A.carts||[]).forEach((p,i)=>{const w=add('Chariot de service',staffCfg(i+5,'#1f3b73'),p,.7,{line:'Pardon, je passe avec le chariot !',pingpong:1});const c=new THREE.Group();const M1=mat('#c9ced3',.25);const bx=new THREE.Mesh(new THREE.BoxGeometry(.6,.05,1),M1);bx.position.y=.85;c.add(bx);const bx2=bx.clone();bx2.position.y=.35;c.add(bx2);
  for(const sx of[-.28,.28])for(const sz of[-.46,.46]){const p2=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.8,6),M1);p2.position.set(sx,.47,sz);c.add(p2);const wh=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.04,10),mat('#222'));wh.rotation.z=Math.PI/2;wh.position.set(sx,.06,sz);c.add(wh)}
  for(let k=0;k<4;k++){const pl=new THREE.Mesh(new THREE.CylinderGeometry(.11,.1,.02,12),mat('#ffffff',.3));pl.position.set((k%2-.5)*.3,.89+(k>1?.02:0),(k>1?.2:-.2));c.add(pl)}IN.scene.add(c);w.cart=c});
 (A.guests||[]).forEach((p,i)=>add('Vacancier',{skin:SKINS[(i*2+3)%SKINS.length],hair:HAIRS[(i+2)%HAIRS.length][0],hairC:HAIRC[(i*3)%HAIRC.length][0],outfit:['plage','robe','ville'][i%3],col:CLOTH[(i*4+1)%CLOTH.length],h:1.7,b:1},p,.75,{line:['J\'hésite entre la paella et le poisson…','Les croissants sont encore chauds !','Quelle vue sur la piscine, hein ?'][i%3],plate:1}));
 (A.cooks||[]).forEach(([x,z,ry],i)=>{const a=makeAvatar(cleanCfg(staffCfg(i+2,'#222222')));a.g.position.set(x,0,z);a.g.rotation.y=ry;const hat=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.12,14),mat('#1a1a1a',.8));hat.position.y=a.H*.075+.04;a.head.add(hat);IN.scene.add(a.g);
  const n={id:'cook'+i,name:CN[i%CN.length],a,x,z,ry,where:'in',cook:1,talk(){talk(this.name,CL[i%CL.length],[{t:'¡Gracias, chef!'}])}};npcs.in.push(n);dine.walkers.push({a,cook:1,ph:i*1.7,n})})}
function updMiramar(dt,t){if(!dine||!dine.walkers)return;const P=B.walk.pos;
 for(const w of dine.walkers){const a=w.a;
  if(w.cook){a.arms[1].rotation.x=-1.1+Math.sin(t*5+w.ph)*.35;a.arms[0].rotation.x=-.8+Math.sin(t*2.5+w.ph)*.15;a.body.position.y=Math.abs(Math.sin(t*2+w.ph))*.01;continue}
  const tg=w.path[w.i],dx=tg[0]-a.g.position.x,dz=tg[1]-a.g.position.z,d=Math.hypot(dx,dz);
  const near=Math.hypot(P.x-a.g.position.x,P.z-a.g.position.z)<1.2;const sp=near?0:w.spd;
  if(d<.15){if(w.pingpong){if(w.i===w.path.length-1||w.i===0)w.dir*=-1;w.i+=w.dir;if(w.i<0)w.i=1;if(w.i>=w.path.length)w.i=w.path.length-2}else w.i=(w.i+1)%w.path.length}
  else{const st=Math.min(d,sp*dt);a.g.position.x+=dx/d*st;a.g.position.z+=dz/d*st;const yaw=Math.atan2(dx,dz);let dy=yaw-a.g.rotation.y;dy=Math.atan2(Math.sin(dy),Math.cos(dy));a.g.rotation.y+=dy*Math.min(1,dt*6)}
  if(sp>0){w.ph+=dt*sp*5.5;const s=Math.sin(w.ph);a.legs[0].rotation.x=s*.45;a.legs[1].rotation.x=-s*.45;a.arms[0].rotation.x=-s*.3;if(!w.tray&&!w.cart&&!w.plate)a.arms[1].rotation.x=s*.3}else{a.legs[0].rotation.x=a.legs[1].rotation.x=0}
  if(w.tray){a.arms[1].rotation.x=-1.45;a.arms[1].rotation.z=.1}
  if(w.plate){a.arms[1].rotation.x=-1.2;a.arms[0].rotation.x=-1.2}
  if(w.cart){a.arms[0].rotation.x=a.arms[1].rotation.x=-1.25;const yv=a.g.rotation.y;w.cart.position.set(a.g.position.x+Math.sin(yv)*.95,0,a.g.position.z+Math.cos(yv)*.95);w.cart.rotation.y=yv}
  if(w.n){w.n.x=a.g.position.x;w.n.z=a.g.position.z;w.n.ry=a.g.rotation.y}}}
/* ---------- Horloge du séjour et cycle jour/nuit ---------- */
const early=()=>{const m=nowMin()%1440;return m>=360&&m<900};
/* Modes : 'acc' (journée de 24 min), 'reel' (heure réelle de Punta Cana, UTC-4), 'fige' (heure arrêtée) */
const CLK=()=>{const s=save||{};if(!s.clock)s.clock={mode:'acc',min:14*60};return s.clock};
const pcMin=()=>{const d=new Date(Date.now()-4*3600e3);return d.getUTCHours()*60+d.getUTCMinutes()+d.getUTCSeconds()/60};
function nowMin(){const c=CLK();return c.mode==='reel'?pcMin():c.min}
const hhmm=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0')};
function jourNo(){const c=CLK();return c.mode==='reel'?dayOf(save||{}):1+Math.floor(c.min/1440)}
function updClock(dt){const c=CLK();if(c.mode==='acc'&&!cr)c.min+=dt}
/* Images clés du ciel : heure, haut du ciel, horizon, brouillard, lumière du ciel (couleur, intensité), soleil (couleur, intensité), exposition */
const KEYS=[[0,'#050a1c','#141d3c','#0b1229','#3a4a78',.32,'#9fb4ff',.3,.85],[5.4,'#050a1c','#141d3c','#0b1229','#3a4a78',.32,'#9fb4ff',.3,.85],[6.2,'#3b5c99','#f6a96b','#d99a7a','#c9b8c8',.55,'#ffb27a',.9,.95],
 [7.6,'#2f86d0','#dcf0f8','#cfe9f3','#dff1ff',.95,'#fff1d6',2.4,1.05],[16.5,'#2f86d0','#dcf0f8','#cfe9f3','#dff1ff',.95,'#fff1d6',2.4,1.05],[17.6,'#3a7cc4','#ffe0b0','#f0d6b8','#f4e4d0',.85,'#ffd7a0',2,1.05],
 [18.3,'#2b3f78','#ff8c5a','#e08a6a','#d8a890',.6,'#ff8a50',.9,1],[19.1,'#0e1838','#3a3a6a','#1f2448','#4a5288',.42,'#9fb4ff',.3,.9],[24,'#050a1c','#141d3c','#0b1229','#3a4a78',.32,'#9fb4ff',.3,.85]];
const _ca=new THREE.Color(),_cb=new THREE.Color();
function mixC(a,b,k){return _ca.set(a).lerp(_cb.set(b),k)}
let ENV0=null,glow=null,halo=null,stars=null,moon=null,plight=null,nightK=0;
function envSetup(){if(ENV0)return;const L=B.LAMPS;
 ENV0={top:B.sky.material.uniforms.top.value.clone(),hor:B.sky.material.uniforms.hor.value.clone(),bg:B.scene.background.clone(),fog:B.scene.fog.color.clone(),hs:B.HEMI.color.clone(),hg:B.HEMI.groundColor.clone(),hi:B.HEMI.intensity,sc:B.sun.color.clone(),si:B.sun.intensity,sp:B.sun.position.clone(),ex:B.renderer.toneMappingExposure,we:B.WATER.emissiveIntensity,wte:B.WATER_T.emissiveIntensity,wc:B.WATER.emissive.clone(),wtc:B.WATER_T.emissive.clone(),sea:B.SEA_MAT.color.clone(),seaE:B.SEA_MAT.envMapIntensity};
 if(L){const m=new THREE.Matrix4();glow=new THREE.InstancedMesh(new THREE.SphereGeometry(.34,10,8).translate(0,4.4,0),new THREE.MeshBasicMaterial({color:'#ffd27a',toneMapped:false,transparent:true}),L.count);
  halo=new THREE.InstancedMesh(new THREE.SphereGeometry(2.4,12,8).translate(0,4.3,0),new THREE.MeshBasicMaterial({color:'#ffb45a',transparent:true,opacity:.14,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}),L.count);
  for(let i=0;i<L.count;i++){L.getMatrixAt(i,m);glow.setMatrixAt(i,m);halo.setMatrixAt(i,m)}glow.visible=halo.visible=false;B.scene.add(glow,halo)}
 const N=1400,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const u=Math.random(),v=Math.random()*.95+.05,th=u*Math.PI*2,ph=Math.acos(v);pos[i*3]=Math.sin(ph)*Math.cos(th)*9000;pos[i*3+1]=Math.cos(ph)*9000;pos[i*3+2]=Math.sin(ph)*Math.sin(th)*9000}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pos,3));stars=new THREE.Points(sg,new THREE.PointsMaterial({color:'#ffffff',size:1.6,sizeAttenuation:false,transparent:true,opacity:0,depthWrite:false,fog:false}));stars.renderOrder=-9;stars.frustumCulled=false;B.scene.add(stars);
 const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');const gr=g.createRadialGradient(64,64,20,64,64,64);gr.addColorStop(0,'rgba(255,250,230,1)');gr.addColorStop(.42,'rgba(255,250,230,1)');gr.addColorStop(.5,'rgba(200,210,255,.25)');gr.addColorStop(1,'rgba(200,210,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
 moon=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,fog:false,opacity:0}));moon.scale.set(700,700,1);moon.renderOrder=-8;B.scene.add(moon);
 plight=new THREE.PointLight('#ffe2b8',0,38,1.4);B.scene.add(plight)}
function envRestore(){if(!ENV0)return;const u=B.sky.material.uniforms;u.top.value.copy(ENV0.top);u.hor.value.copy(ENV0.hor);B.scene.background.copy(ENV0.bg);B.scene.fog.color.copy(ENV0.fog);B.HEMI.color.copy(ENV0.hs);B.HEMI.groundColor.copy(ENV0.hg);B.HEMI.intensity=ENV0.hi;
 B.sun.color.copy(ENV0.sc);B.sun.intensity=ENV0.si;B.sun.position.copy(ENV0.sp);B.renderer.toneMappingExposure=ENV0.ex;B.WATER.emissiveIntensity=ENV0.we;B.WATER_T.emissiveIntensity=ENV0.wte;B.WATER.emissive.copy(ENV0.wc);B.SEA_MAT.color.copy(ENV0.sea);B.SEA_MAT.envMapIntensity=ENV0.seaE;if(B.foamMesh)B.foamMesh.visible=true;B.WATER_T.emissive.copy(ENV0.wtc);
 B.clouds.children.forEach(c=>c.material.color.set('#ffffff'));[glow,halo,stars,moon,plight].forEach(o=>{if(o){if(o.parent)o.parent.remove(o);if(o.geometry)o.geometry.dispose()}});glow=halo=stars=moon=plight=null;ENV0=null}
function applyEnv(){if(!ENV0)return;const h=nowMin()/60%24;let i=0;while(i<KEYS.length-2&&h>=KEYS[i+1][0])i++;const a=KEYS[i],b=KEYS[i+1],k=THREE.MathUtils.clamp((h-a[0])/(b[0]-a[0]),0,1);
 const u=B.sky.material.uniforms;u.top.value.copy(mixC(a[1],b[1],k));u.hor.value.copy(mixC(a[2],b[2],k));B.scene.fog.color.copy(mixC(a[3],b[3],k));B.scene.background.copy(B.scene.fog.color);
 B.HEMI.color.copy(mixC(a[4],b[4],k));B.HEMI.intensity=a[5]+(b[5]-a[5])*k;B.sun.color.copy(mixC(a[6],b[6],k));B.sun.intensity=a[7]+(b[7]-a[7])*k;B.renderer.toneMappingExposure=a[8]+(b[8]-a[8])*k;
 if(rainK>.01){const g='#7d8792';u.top.value.lerp(_cb.set('#5b6672'),rainK*.85);u.hor.value.lerp(_cb.set(g),rainK*.8);B.scene.fog.color.lerp(_cb.set(g),rainK*.8);B.sun.intensity*=1-.75*rainK;B.HEMI.intensity*=1-.3*rainK}
 /* Le soleil se lève sur la mer (est) et se couche derrière le complexe ; la nuit, la même lumière devient la lune */
 const rise=6.3,set=18.2,day=h>=rise&&h<=set;const f=day?(h-rise)/(set-rise):((h<rise?h+24:h)-set)/(24-set+rise);const elev=Math.max(.12,Math.sin(f*Math.PI))*(day?1.15:.9),az=f*Math.PI;
 const T=B.sun.target.position;const dir=new THREE.Vector3(-Math.sin(az)*.55,Math.sin(elev),Math.cos(az)).normalize();B.sun.position.copy(T).addScaledVector(dir,3200);
 nightK=THREE.MathUtils.clamp(h>=12?(h-18.1)/1.1:(6.4-h)/1.1,0,1);
 const cc=mixC('#ffffff',h<12?'#ffc9a8':'#ffae8a',THREE.MathUtils.clamp(1-Math.abs(h-(h<12?6.4:18.3))/1.2,0,1)).clone().lerp(_cb.set('#3a4266'),nightK);B.clouds.children.forEach(c=>c.material.color.copy(cc));
 B.HEMI.groundColor.copy(mixC('#8c7f58','#1a1e2e',nightK));
 const dusk=THREE.MathUtils.clamp(1-Math.abs(h-(h<12?6.3:18.3))/1.1,0,1);B.SEA_MAT.color.copy(mixC('#ffffff','#1c2a48',nightK)).lerp(_cb.set('#ffc0a0'),dusk*.35*(1-nightK));B.SEA_MAT.envMapIntensity=ENV0.seaE*(1-nightK*.92);
 if(glow){glow.visible=halo.visible=nightK>.02;glow.material.opacity=nightK;halo.material.opacity=.16*nightK}
 B.WATER.emissive.set(nightK>.02?'#0aa6c9':'#0a2a66');B.WATER.emissiveIntensity=ENV0.we+nightK*.9;B.WATER_T.emissive.set(nightK>.02?'#22d4e6':'#0b5566');B.WATER_T.emissiveIntensity=ENV0.wte+nightK*.9;
 const cam=B.persp.position;stars.position.copy(cam);stars.material.opacity=Math.max(0,nightK-.15)*.9;
 const md=new THREE.Vector3(-Math.sin(az)*.55,Math.sin(elev),Math.cos(az)).normalize();moon.position.copy(cam).addScaledVector(md,8000);moon.material.opacity=day?0:nightK;
 plight.intensity=nightK*14;plight.position.set(B.walk.pos.x,7,B.walk.pos.z);
 const IN=B.INSIDE;if(IN&&IN.scene.background)IN.scene.background.copy(B.scene.fog.color)}
function setClock(mode,toMin){const c=CLK();if(mode)c.mode=mode;if(toMin!=null){if(c.mode==='reel')c.mode='fige';const cur=c.min%1440;let add=toMin-cur;if(add<0)add+=1440;c.min+=add}putSave();applyEnv();bar()}
function clockPanel(){const c=CLK(),q=(m,l)=>`<button class="b" data-cm="${m}" aria-pressed="${c.mode===m}">${l}</button>`,go=(m,l)=>`<button class="b" data-go="${m}">${l}</button>`;
 talk('Horloge du séjour','Il est '+hhmm(nowMin())+', jour '+jourNo()+'. Choisis comment le temps passe, ou saute à un moment de la journée.',[
  {t:(c.mode==='acc'?'✓ ':'')+'Journée accélérée (1 jour = 24 min)',f:()=>setClock('acc')},{t:(c.mode==='reel'?'✓ ':'')+'Heure réelle de Punta Cana',f:()=>setClock('reel')},{t:(c.mode==='fige'?'✓ ':'')+'Arrêter le temps',f:()=>setClock('fige')},
  {t:'Aller à : lever du soleil, midi, coucher, nuit…',f:()=>talk('Horloge du séjour','À quel moment veux-tu aller ?',[{t:'🌅 Lever du soleil (6 h 15)',f:()=>setClock(null,375)},{t:'☀️ Midi',f:()=>setClock(null,720)},{t:'🌇 Coucher du soleil (18 h)',f:()=>setClock(null,1080)},{t:'🌙 Nuit (21 h)',f:()=>setClock(null,1260)}])}])}

/* ---------- Ambiance sonore générée (aucun fichier à télécharger) ---------- */
const SND={ctx:null,on:true,nodes:null,next:{bird:0,crk:0,frog:0},wave:0,gust:0,gustT:0};
function sndInit(){if(SND.ctx||!SND.on)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;let c;try{c=new AC()}catch(e){return}SND.ctx=c;
 const len=c.sampleRate*3,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);let b0=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;b0=.985*b0+.015*w;d[i]=w*.55+b0*3}SND.noise=buf;
 const master=c.createGain();master.gain.value=.0;master.connect(c.destination);
 const src=(rate=1)=>{const s=c.createBufferSource();s.buffer=buf;s.loop=true;s.playbackRate.value=rate;s.start(0,Math.random()*2);return s};
 const wv=src(.9),wf=c.createBiquadFilter();wf.type='lowpass';wf.frequency.value=600;const wg=c.createGain();wg.gain.value=0;wv.connect(wf).connect(wg).connect(master);
 const wv2=src(1.1),wf2=c.createBiquadFilter();wf2.type='highpass';wf2.frequency.value=2500;const wg2=c.createGain();wg2.gain.value=0;wv2.connect(wf2).connect(wg2).connect(master);
 const wd=src(.7),df=c.createBiquadFilter();df.type='bandpass';df.frequency.value=900;df.Q.value=.6;const dg=c.createGain();dg.gain.value=0;wd.connect(df).connect(dg).connect(master);
 SND.nodes={master,wf,wg,wg2,df,dg};master.gain.setTargetAtTime(.9,c.currentTime,1.5)}
function sndSet(on){SND.on=on;if(on){sndInit();if(SND.ctx&&SND.ctx.state!=='running')SND.ctx.resume().catch(()=>{})}else if(SND.ctx)SND.ctx.suspend().catch(()=>{});if(save){save.son=on;putSave()}}
function blip(type,o={}){const c=SND.ctx;if(!c||c.state!=='running')return;const t=c.currentTime+(o.at||0),g=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;
 g.connect(p||SND.nodes.master);if(p){p.pan.value=o.pan||0;p.connect(SND.nodes.master)}
 if(type==='bird'){const os=c.createOscillator();os.type='sine';const f0=o.f||3000;os.frequency.setValueAtTime(f0,t);os.frequency.exponentialRampToValueAtTime(f0*(o.up?1.6:.7),t+.09);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.v||.05,t+.015);g.gain.exponentialRampToValueAtTime(.0005,t+.12);os.connect(g);os.start(t);os.stop(t+.14)}
 else if(type==='crk'){const os=c.createOscillator();os.type='triangle';os.frequency.value=o.f||4400;for(let i=0;i<3;i++){const s=t+i*.045;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(o.v||.025,s+.006);g.gain.linearRampToValueAtTime(0,s+.03)}os.connect(g);os.start(t);os.stop(t+.16)}
 else if(type==='frog'){const os=c.createOscillator();os.type='sine';os.frequency.setValueAtTime(1050,t);os.frequency.setValueAtTime(1050,t+.1);os.frequency.linearRampToValueAtTime(2050,t+.16);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.v||.03,t+.02);g.gain.linearRampToValueAtTime(o.v*.6||.02,t+.1);g.gain.linearRampToValueAtTime(o.v||.03,t+.15);g.gain.exponentialRampToValueAtTime(.0005,t+.32);os.connect(g);os.start(t);os.stop(t+.34)}
 else if(type==='step'||type==='splash'){const s=c.createBufferSource();s.buffer=SND.noise;const f=c.createBiquadFilter();const sp=type==='splash';f.type=o.hard?'highpass':'lowpass';f.frequency.value=sp?1400:o.hard?1800:700;if(sp){f.type='bandpass';f.Q.value=.8}
  const dur=sp?.35:o.hard?.05:.09;g.gain.setValueAtTime(o.v||.12,t);g.gain.exponentialRampToValueAtTime(.0005,t+dur);s.connect(f).connect(g);s.start(t,Math.random()*2);s.stop(t+dur+.02)}
 setTimeout(()=>{try{g.disconnect();if(p)p.disconnect()}catch(e){}},1200)}
function updSound(dt,ctx){const c=SND.ctx;if(!c||!SND.on||c.state!=='running')return;const n=SND.nodes,t=c.currentTime,{shoreD,inside,night,depth}=ctx;
 /* vagues : houle lente, plus forte près du rivage, très atténuée à l'intérieur */
 const near=inside?.08:THREE.MathUtils.clamp(1-shoreD/260,0,1)**1.4;SND.wave+=dt*(.16+.05*Math.sin(t*.03));const sw=.5+.5*Math.sin(SND.wave*Math.PI*2),crash=Math.max(0,Math.sin(SND.wave*Math.PI*2-.6))**6;
 n.wg.gain.setTargetAtTime((.05+.55*near)*(.35+.65*sw),t,.25);n.wf.frequency.setTargetAtTime(300+900*sw*near+150,t,.3);n.wg2.gain.setTargetAtTime(.12*near*crash,t,.12);
 /* vent dans les palmiers, en rafales */
 SND.gustT-=dt;if(SND.gustT<=0){SND.gust=.3+Math.random()*.7;SND.gustT=2+Math.random()*5}const wind=inside?0:(.04+.08*SND.gust)*(1-.4*near)*(night?.7:1);n.dg.gain.setTargetAtTime(wind,t,1.2);n.df.frequency.setTargetAtTime(700+400*SND.gust,t,1.5);
 /* oiseaux le jour, grillons et petites grenouilles la nuit */
 const now=performance.now()/1000,N=SND.next;
 if(!inside&&!night&&now>N.bird){N.bird=now+1.5+Math.random()*5;const f=2400+Math.random()*2600,k=2+((Math.random()*4)|0),pan=Math.random()*1.6-.8,up=Math.random()<.5;for(let i=0;i<k;i++)blip('bird',{at:i*(.13+Math.random()*.05),f:f*(1+(Math.random()-.5)*.15),up,pan,v:.035*(1-.6*near)})}
 if(!inside&&night&&now>N.crk){N.crk=now+.35+Math.random()*.6;blip('crk',{f:4000+Math.random()*1200,pan:Math.random()*1.6-.8,v:.018})}
 if(!inside&&night&&now>N.frog){N.frog=now+1.2+Math.random()*3;blip('frog',{pan:Math.random()*1.6-.8,v:.025*(1-.5*near)})}}
function stepSound(ctx){if(!SND.ctx)return;const{inside,depth,sand}=ctx;if(depth>.3){blip('splash',{v:.08});return}blip('step',{hard:inside,v:inside?.06:sand?.09:.05})}
document.addEventListener('visibilitychange',()=>{if(!SND.ctx)return;if(document.hidden)SND.ctx.suspend().catch(()=>{});else if(av&&SND.on)SND.ctx.resume().catch(()=>{})});
addEventListener('pagehide',()=>{if(av)doSave()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&av)doSave()});
return{open:()=>openCreator(false),start,stop,tick,bar,drag,wheel,interact,canEnter,npcs,get _q(){return Q()},get _sv(){return save},_rb:()=>rebuild(),_rain:()=>rainInfo(),_flag:()=>flagOf(),_sarg:()=>sargDay(),get _ride(){return ride},get _cor(){return cor},get _liz(){return liz},get _sport(){return sportN},get _pir(){return pirate},get _spa(){return spa},get _dine(){return dine},get _show(){return show},get _shells(){return shellObjs},get _c(){return CARN()},get _fr(){return frN},_mk:c=>makeAvatar(cleanCfg(c||randomCfg())),_jt:(a,t)=>joints(a,t),_ex:(a,e)=>setExpr(a,e,60),_fw:()=>fwStart(),get _fwo(){return fw&&{T:fw.T,i:fw.i,vis:fw.pts.visible,p:Array.from(fw.pts.geometry.attributes.position.array.slice(0,3)),c:Array.from(fw.pts.geometry.attributes.color.array.slice(0,3)),cam:B.persp.position.toArray()}},_day:()=>daySummary(),_map:()=>friendsMap(),_flash:()=>flash(),_toon:v=>setToon(v),get _av(){return av},get _tel(){return TEL()},_inv:e=>invEvent(e),_qe:e=>questEv(e),get _frT(){return frT},_upf:()=>{frT=5;updFriends(0)},_frDbg:()=>{const h=nowMin()/60%24;return{h,ins:!!B.INSIDE,spots:FRIENDS.filter(f=>f.spot).map(f=>[f.id,f.spot(h)])}},get busy(){return!!cr}}}
