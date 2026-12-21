import {animateWorld} from './world/scene.js';
import zones from './world/zones.json';
import {createApp,h,ref,nextTick} from 'vue';
import {createPinia} from 'pinia';
import Phaser from 'phaser';
type Cell={x:number,y:number};
const N=40, M=30, T=32, W=N*T,H=M*T;
const walk=(x:number,y:number)=>x>=0&&x<N&&y>=0&&y<M&&(x%10===0||x%10===1||y%10===0||y%10===1);
const key=(p:Cell)=>p.y*N+p.x;
function route(start:Cell,end:Cell):Cell[]{
 const open=[start], cost=new Map([[key(start),0]]), prev=new Map<number,Cell>();
 const heuristic=(p:Cell)=>Math.abs(p.x-end.x)+Math.abs(p.y-end.y);
 while(open.length){open.sort((a,b)=>cost.get(key(a))!+heuristic(a)-cost.get(key(b))!-heuristic(b));const p=open.shift()!;
 if(key(p)===key(end)){const result:Cell[]=[];let q=p;while(key(q)!==key(start)){result.unshift(q);q=prev.get(key(q))!;}return result;}
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const q={x:p.x+dx,y:p.y+dy};if(!walk(q.x,q.y))continue;const g=cost.get(key(p))!+1;if(g<(cost.get(key(q))??Infinity)){cost.set(key(q),g);prev.set(key(q),p);if(!open.some(v=>key(v)===key(q)))open.push(q);}}
 }return [];
}
const center=(p:Cell)=>({x:(p.x+.5)*T,y:(p.y+.5)*T});
const app=createApp({setup(){
 const hour=ref('Midi'),destination=ref('ville'), paused=ref(false);
 let fx:ReturnType<typeof animateWorld>|undefined;
 const bindMap=(node:unknown)=>{
   fx?.stop();fx=undefined;
   if(node instanceof HTMLCanvasElement) fx=animateWorld(node,import.meta.env.BASE_URL+'assets/world/');
 };
 function world(){
   return [h('div',{style:'height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center'},[
     h('div',{style:'position:relative;width:min(100%,calc(200dvh - 136px));aspect-ratio:2'},[
       h('canvas',{ref:bindMap,width:1774,height:887,style:'display:block;width:100%'}),
       ...zones.map(([id,name,x,y],i)=>h('button',{title:String(name),'aria-label':String(name),'aria-pressed':destination.value===id,
         onClick:()=>destination.value=String(id),
         style:'position:absolute;transform:translate(-50%,-50%);left:'+Number(x)/17.74+'%;top:'+Number(y)/8.87+'%;width:clamp(20px,4vw,36px);aspect-ratio:1;border-radius:50%;padding:0;border:2px solid white;color:white;cursor:pointer;background:'+(destination.value===id?'#b74913':'#133c49')},String(i+1)))
     ]),
     h('div',{style:'display:flex;gap:4px;align-items:stretch;max-width:100%;margin:6px 0'},[
       h('select',{'aria-label':'Destination',style:'min-width:0',value:destination.value,onChange:(e:Event)=>destination.value=(e.target as HTMLSelectElement).value},zones.map(([id,name],i)=>h('option',{value:id},(i+1)+' · '+name))),
       h('select',{'aria-label':'Heure',value:hour.value,onChange:(e:Event)=>{hour.value=(e.target as HTMLSelectElement).value;fx?.phase(hour.value)}},['Matin','Midi','Soir','Nuit'].map(p=>h('option',{value:p},p))),
       button(paused.value?'Reprendre':'Pause',()=>{paused.value=!paused.value;fx?.pause()}),button('Retour',home)
     ])
   ])];
 }
 const screen=ref('home'),hero=ref('Ahmed'),host=ref<HTMLElement>(),status=ref('');
 let game:Phaser.Game|undefined;let recenter=()=>{};
 const button=(label:string,fn:()=>void)=>h('button',{onClick:fn,style:'padding:12px 18px;border:0;border-radius:10px;background:#e5c56e;color:#153c30;font-weight:bold;font-size:16px;cursor:pointer'},label);
 async function start(){screen.value='game';await nextTick();if(!host.value)return;
 let cell:Cell={x:1,y:11}, target:Cell|null=null, pending:Cell[]=[];
 let keys:Record<string,Phaser.Input.Keyboard.Key>={};let cam:Phaser.Cameras.Scene2D.Camera;let drag:{id:number,x:number,y:number,sx:number,sy:number,moved:boolean}|null=null;let player:Phaser.GameObjects.Arc;let marker:Phaser.GameObjects.Arc;
 game=new Phaser.Game({type:Phaser.AUTO,parent:host.value,width:host.value.clientWidth,height:host.value.clientHeight,backgroundColor:'#85b98a',scale:{mode:Phaser.Scale.RESIZE},scene:{
 create(){const s=this as Phaser.Scene;const g=s.add.graphics();
 g.fillStyle(0x85b98a);g.fillRect(0,0,W,H);
 g.fillStyle(0xe5d4a8);for(let y=0;y<M;y++)for(let x=0;x<N;x++)if(walk(x,y))g.fillRect(x*T,y*T,T,T);
 for(let y=2;y<M;y+=10)for(let x=2;x<N;x+=10){const bw=Math.min(8,N-x)*T,bh=Math.min(8,M-y)*T;g.fillStyle(0x285c49);g.fillRoundedRect(x*T+8,y*T+8,bw-16,bh-16,12);g.lineStyle(3,0xd6b66a);g.strokeRoundedRect(x*T+8,y*T+8,bw-16,bh-16,12);g.fillStyle(0xe5c56e);g.fillRect((x+3)*T+8,y*T+8,16,20);s.add.text(x*T+bw/2,y*T+bh/2,'Bâtiment',{color:'#ffffff',fontSize:'18px'}).setOrigin(.5);}
 const p=center(cell);player=s.add.circle(p.x,p.y,11,0x164e35).setStrokeStyle(2,0xffffff).setDepth(3);marker=s.add.circle(0,0,10,0x2474e5,.4).setStrokeStyle(2,0x2474e5).setVisible(false);
 cam=s.cameras.main;keys=s.input.keyboard?.addKeys('UP,DOWN,LEFT,RIGHT,Z,Q,S,D,W,A') as Record<string,Phaser.Input.Keyboard.Key> ?? {};recenter=()=>cam.startFollow(player,true,.12,.12);cam.setBounds(0,0,W,H);
 const resize=()=>{const w=s.scale.width,h=s.scale.height;cam.setZoom(Math.max(w/W,h/H,w<700?1:0.65));};resize();s.scale.on('resize',resize);cam.startFollow(player,true,.12,.12);
 s.input.on('pointerdown',(p:Phaser.Input.Pointer)=>{if(drag)return;drag={id:p.id,x:p.x,y:p.y,sx:p.x,sy:p.y,moved:false};});
 s.input.on('pointermove',(p:Phaser.Input.Pointer)=>{if(!drag||drag.id!==p.id||!p.isDown)return;if(Math.hypot(p.x-drag.sx,p.y-drag.sy)>8)drag.moved=true;if(drag.moved){cam.stopFollow();cam.scrollX-=(p.x-drag.x)/cam.zoom;cam.scrollY-=(p.y-drag.y)/cam.zoom;}drag.x=p.x;drag.y=p.y;});
 s.input.on('pointerupoutside',()=>{drag=null;});
 s.input.on('pointerup',(pointer:Phaser.Input.Pointer)=>{if(!drag||drag.id!==pointer.id)return;const moved=drag.moved;drag=null;if(moved)return;const p=cam.getWorldPoint(pointer.x,pointer.y);let end={x:Math.floor(p.x/T),y:Math.floor(p.y/T)};if(end.x<0||end.x>=N||end.y<0||end.y>=M)return;let building=false;if(!walk(end.x,end.y)){end={x:Math.floor(end.x/10)*10+5,y:Math.floor(end.y/10)*10+1};building=true;}const from=target??cell;const next=route(from,end);if(!next.length&&key(from)!==key(end)){status.value='Aucun passage';return;}pending=next;const dest=center(end);marker.setPosition(dest.x,dest.y).setVisible(true);status.value=building?'Vers l’entrée':'';recenter();});
 },
 update(_time:number,delta:number){if(!player)return;const pad=Array.from(navigator.getGamepads?.()??[]).find(p=>p?.connected);const pressed=(...names:string[])=>names.some(n=>keys[n]?.isDown);const axis=(i:number)=>{const v=pad?.axes[i]??0;return Math.abs(v)>.25?v:0;};const btn=(i:number)=>pad?.buttons[i]?.pressed??false;const dx=Number(pressed('RIGHT','D')||btn(15))-Number(pressed('LEFT','Q','A')||btn(14))+axis(0),dy=Number(pressed('DOWN','S')||btn(13))-Number(pressed('UP','Z','W')||btn(12))+axis(1);const cx=axis(2),cy=axis(3);if(cx||cy){cam.stopFollow();cam.scrollX+=cx*350*delta/1000/cam.zoom;cam.scrollY+=cy*350*delta/1000/cam.zoom;}if(Math.abs(dx)>.25||Math.abs(dy)>.25){pending=[];marker.setVisible(false);if(!target){const q={x:cell.x+(Math.abs(dx)>=Math.abs(dy)?Math.sign(dx):0),y:cell.y+(Math.abs(dy)>Math.abs(dx)?Math.sign(dy):0)};if(walk(q.x,q.y))target=q;}}let budget=150*Math.min(delta,100)/1000;while(budget>0){if(!target)target=pending.shift()??null;if(!target){marker.setVisible(false);break;}const p=center(target),dx=p.x-player.x,dy=p.y-player.y,d=Math.hypot(dx,dy);if(d<=budget){player.setPosition(p.x,p.y);budget-=d;cell=target;target=null;}else{player.setPosition(player.x+dx/d*budget,player.y+dy/d*budget);budget=0;}}}
 }});}
 function home(){game?.destroy(true);game=undefined;screen.value='home';status.value='';}
 async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else status.value='Plein écran navigateur indisponible';}catch{status.value='Plein écran navigateur indisponible';}}
 return ()=>h('main',{style:'position:fixed;inset:0;overflow:hidden;background:#163b32;color:white;font-family:system-ui;touch-action:none'},screen.value==='world'?world():screen.value==='game'?[h('div',{ref:host,style:'position:absolute;inset:0;touch-action:none'}),h('div',{style:'position:absolute;top:max(12px,env(safe-area-inset-top));left:max(12px,env(safe-area-inset-left));right:max(12px,env(safe-area-inset-right));display:flex;gap:8px;align-items:center;pointer-events:none'},[h('span',{style:'background:#163b32;padding:10px;border-radius:8px'},hero.value),h('span',{style:'flex:1'}),h('div',{style:'pointer-events:auto;display:flex;gap:6px'},[button('◎',()=>recenter()),button('Plein écran',fullscreen),button('Accueil',home)])]),h('div',{style:'position:absolute;bottom:max(16px,env(safe-area-inset-bottom));left:0;right:0;text-align:center;pointer-events:none'},h('span',{style:'background:#163b32;padding:8px;border-radius:8px'},status.value||'Touchez pour avancer · Glissez pour explorer'))]:[h('section',{style:'height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:16px;box-sizing:border-box;background:#163b32'},screen.value==='home'?[h('img',{src:'/homepage.png',alt:'Iman Leveling',style:'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none'}),h('nav',{style:'position:absolute;bottom:max(12px,env(safe-area-inset-bottom));left:0;right:0;display:flex;flex-wrap:wrap;justify-content:center;gap:8px'},[button('Commencer',()=>screen.value='select'),button('Carte du monde',()=>{hour.value='Midi';paused.value=false;screen.value='world'}),button('Paramètres',()=>screen.value='settings'),button('Quitter',()=>{screen.value='exit';})])]:screen.value==='settings'?[h('h2','Paramètres'),button('Plein écran',fullscreen),button('Retour',home)]:screen.value==='exit'?[h('h2','À bientôt !'),h('p','Tu peux fermer cet onglet.'),button('Retour',home)]:[h('h2','Choisis ton personnage'),...['Ahmed','Aïcha','Youssef','Fatima'].map(n=>button(n,()=>{hero.value=n;start()})),button('Retour',home)])]);
}});app.use(createPinia());app.mount('#app');
