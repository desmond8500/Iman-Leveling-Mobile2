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
 const screen=ref('home'),hero=ref('Ahmed'),host=ref<HTMLElement>(),status=ref('');
 let game:Phaser.Game|undefined;
 const button=(label:string,fn:()=>void)=>h('button',{onClick:fn,style:'padding:12px 18px;border:0;border-radius:10px;background:#e5c56e;color:#153c30;font-weight:bold;font-size:16px;cursor:pointer'},label);
 async function start(){screen.value='game';await nextTick();if(!host.value)return;
 let cell:Cell={x:1,y:11}, target:Cell|null=null, pending:Cell[]=[];
 let player:Phaser.GameObjects.Arc;let marker:Phaser.GameObjects.Arc;
 game=new Phaser.Game({type:Phaser.AUTO,parent:host.value,width:host.value.clientWidth,height:host.value.clientHeight,backgroundColor:'#85b98a',scale:{mode:Phaser.Scale.RESIZE},scene:{
 create(){const s=this as Phaser.Scene;const g=s.add.graphics();
 g.fillStyle(0x85b98a);g.fillRect(0,0,W,H);
 g.fillStyle(0xe5d4a8);for(let y=0;y<M;y++)for(let x=0;x<N;x++)if(walk(x,y))g.fillRect(x*T,y*T,T,T);
 for(let y=2;y<M;y+=10)for(let x=2;x<N;x+=10){const bw=Math.min(8,N-x)*T,bh=Math.min(8,M-y)*T;g.fillStyle(0x285c49);g.fillRoundedRect(x*T+8,y*T+8,bw-16,bh-16,12);g.lineStyle(3,0xd6b66a);g.strokeRoundedRect(x*T+8,y*T+8,bw-16,bh-16,12);s.add.text(x*T+bw/2,y*T+bh/2,'Bâtiment',{color:'#ffffff',fontSize:'18px'}).setOrigin(.5);}
 const p=center(cell);player=s.add.circle(p.x,p.y,11,0x164e35).setStrokeStyle(2,0xffffff).setDepth(3);marker=s.add.circle(0,0,10,0x2474e5,.4).setStrokeStyle(2,0x2474e5).setVisible(false);
 const cam=s.cameras.main;cam.setBounds(0,0,W,H);
 const resize=()=>{const w=s.scale.width,h=s.scale.height;cam.setZoom(Math.max(w/W,h/H,w<700?1:0.65));};resize();s.scale.on('resize',resize);cam.startFollow(player,true,.12,.12);
 s.input.on('pointerdown',(pointer:Phaser.Input.Pointer)=>{const p=cam.getWorldPoint(pointer.x,pointer.y);const end={x:Math.floor(p.x/T),y:Math.floor(p.y/T)};if(!walk(end.x,end.y)){status.value='Zone inaccessible';return;}const from=target??cell;const next=route(from,end);if(!next.length&&key(from)!==key(end)){status.value='Aucun passage';return;}pending=next;const dest=center(end);marker.setPosition(dest.x,dest.y).setVisible(true);status.value='';});
 },
 update(_time:number,delta:number){if(!player)return;let budget=150*Math.min(delta,100)/1000;while(budget>0){if(!target)target=pending.shift()??null;if(!target){marker.setVisible(false);break;}const p=center(target),dx=p.x-player.x,dy=p.y-player.y,d=Math.hypot(dx,dy);if(d<=budget){player.setPosition(p.x,p.y);budget-=d;cell=target;target=null;}else{player.setPosition(player.x+dx/d*budget,player.y+dy/d*budget);budget=0;}}}
 }});}
 function home(){game?.destroy(true);game=undefined;screen.value='home';status.value='';}
 async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else status.value='Plein écran navigateur indisponible';}catch{status.value='Plein écran navigateur indisponible';}}
 return ()=>h('main',{style:'position:fixed;inset:0;overflow:hidden;background:#163b32;color:white;font-family:system-ui;touch-action:none'},screen.value==='game'?[h('div',{ref:host,style:'position:absolute;inset:0;touch-action:none'}),h('div',{style:'position:absolute;top:max(12px,env(safe-area-inset-top));left:max(12px,env(safe-area-inset-left));right:max(12px,env(safe-area-inset-right));display:flex;gap:8px;align-items:center;pointer-events:none'},[h('span',{style:'background:#163b32;padding:10px;border-radius:8px'},hero.value),h('span',{style:'flex:1'}),h('div',{style:'pointer-events:auto;display:flex;gap:6px'},[button('Plein écran',fullscreen),button('Accueil',home)])]),h('div',{style:'position:absolute;bottom:max(16px,env(safe-area-inset-bottom));left:0;right:0;text-align:center;pointer-events:none'},h('span',{style:'background:#163b32;padding:8px;border-radius:8px'},status.value||'Touchez un chemin pour avancer'))]:[h('section',{style:'height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:16px;box-sizing:border-box'},[h('h1','IMAN LEVELING'),h('p','V0.2 alpha — navigation tactile'),...(screen.value==='home'?[button('Commencer',()=>screen.value='select')]:['Ahmed','Aïcha','Youssef','Fatima'].map(n=>button(n,()=>{hero.value=n;start()})))])]);
}});app.use(createPinia());app.mount('#app');
