import Phaser from 'phaser'

// Pieds ancrés sur la grille. Les bras et les jambes alternent en opposition.
export function actor(scene: Phaser.Scene,x:number,y:number,shirt:number,style=0){
  const ink=0x211729, skin=0xa95832, light=0xd88448
  const body=scene.add.container(x,y).setScale(2.7)
  function box(x:number,y:number,w:number,h:number,color:number){
    const part=scene.add.rectangle(x,y,w,h,color).setOrigin(0)
    body.add(part)
    return part
  }
  const arms: Phaser.GameObjects.Rectangle[]=[],feet: Phaser.GameObjects.Rectangle[]=[]
  for(const side of [-1,1]){
    const left=side<0
    arms.push(box(left?-6:4,-9,2,5,ink))
    feet.push(box(left?-4:1,-4,3,4,ink))
  }
  box(-5,-10,10,7,ink)
  box(-4,-10,8,6,shirt)
  box(-1,-9,1,5,0xffefba)
  box(-5,-17,10,8,ink)
  box(-6,-16,12,5,ink)
  box(-4,-18,8,3,ink)
  box(-4,-15,8,5,skin)
  box(-4,-15,8,1,light)
  box(-5,-17,10,2,style?shirt:ink)
  box(-3,-18,6,1,style?shirt:0x382539)
  if(style===1) box(-4,-20,5,3,shirt)
  if(style===2) box(-5,-16,10,1,0xfff4d6)
  const eyes=[box(-3,-14,1,2,ink),box(2,-14,1,2,ink)]
  const back=box(-4,-15,8,5,ink).setVisible(false)
  const pack=box(-3,-9,6,5,0x265491).setVisible(false)
  const shadow=scene.add.ellipse(x,y,32,9,ink,.28)
  function pose(x:number,y:number,dx:number,dy:number,time:number){
    const beat=Math.sin(time/85)
    const stride=dx||dy?Math.round(beat*2):0
    body.setPosition(x,y-Math.abs(stride)).setDepth(y)
    shadow.setPosition(x,y).setDepth(y-1)
    arms.forEach((a,i)=>{
      const offset=i?stride:-stride
      a.y=-9+offset
      feet[i].y=-4-Math.max(0,offset)
      eyes[i].x=(i?2:-3)+Math.sign(dx)
    })
    back.setVisible(dy<0)
    pack.setVisible(dy<0)
  }
  pose(x,y,0,0,0)
  return {pose,body}
}
