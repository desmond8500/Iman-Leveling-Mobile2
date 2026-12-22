function animateWorld(canvas,mapUrl,atlasUrl,ready,fail){
 const c=canvas.getContext('2d'),bg=new Image(),a=new Image()
 canvas.width=1774;canvas.height=887
 bg.onerror=fail
 bg.onload=()=>{c.drawImage(bg,0,0);ready()}
 bg.src=mapUrl
 a.src=atlasUrl
 const lamps=[[1648,49],[641,288],[772,259],[943,258],[1069,257],[1418,303],[569,394],[626,466],[1036,409],[1118,361],[1412,389],[1107,525],[1260,582],[833,716],[493,681],[302,497],[414,399],[1280,381],[1469,636],[886,425]]
 let id,last=-100,phase='Midi',moving=true,t=0
 function draw(ms){
 id=requestAnimationFrame(draw)
 if(ms-last<40||!bg.naturalWidth)return
 if(moving)t+=Math.min(80,ms-last)/1000
 last=ms
 c.drawImage(bg,0,0)
 function sprite(i,x,y,w,flip=false){
 if(!a.naturalWidth)return
 c.save();c.translate(x,y);c.scale(flip?-1:1,1)
 c.drawImage(a,i%2*126,i<2?0:127,126,i<2?126:125,-w/2,-w/2,w,w);c.restore()
 }
 const u=(t/6)%2
 sprite(0,758+145*(1-Math.abs(u-1)),482+Math.sin(t*12),34,u>1)
 sprite(1,1010,449,38,true)
 sprite(1,869,245,34)
 sprite(0,244,707,29)
 sprite(3,1490+42*Math.sin(t*.27),190+2*Math.sin(t*2),64)
 sprite(3,1690,309+Math.sin(t*2),53,true)
 const k=(t/7)%2
 sprite(2,847+245*(1-Math.abs(1-k)),769,57,k>1)
 for(let j=0;j<32;j++){
 const f=(t+j*.137)%1
 c.fillStyle=j%2?'#c1ffff':'#ffffff'
 c.fillRect(885+(j%2?1:-1)*f*(7+j%10),424-4*f*(1-f)*(15+j%20),2,3)
 }
 c.fillStyle={Matin:'#ffb96338',Midi:'#00000000',Soir:'#ac365751',Nuit:'#02123ec2'}[phase]
 c.fillRect(0,0,1774,887)
 if(phase==='Nuit'||phase==='Soir'){
 for(const [x,y] of lamps){
 const r=24+Math.sin(t*2+x),g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'#fffbc9');g.addColorStop(.2,'#ffc756b0');g.addColorStop(1,'#ffab3100')
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
 }}
 }
 id=requestAnimationFrame(draw)
 return {phase(p){phase=p},pause(){moving=!moving},stop(){cancelAnimationFrame(id)}}
}
export {animateWorld}

