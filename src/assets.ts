import city from './art/city.webp'
import market from './art/market.webp'
import library from './art/library.webp'
import mosque from './art/mosque.webp'

const urls=[market,library,mosque,city]
export const CITY=3
// Garder la place et le dernier intérieur, même si le cache HTTP est désactivé.
const images=new Map<number,Promise<HTMLImageElement>>()
export function background(index:number){
  const existing=images.get(index)
  if(existing)return existing
  if(index!==CITY)for(const key of images.keys())if(key!==CITY)images.delete(key)
  const img=new Image()
  img.src=urls[index]
  const request=img.decode().then(()=>img).catch(err=>{
    if(images.get(index)===request)images.delete(index)
    throw err
  })
  images.set(index,request)
  return request
}
export const economical=!!(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData
export function warmRoom(i:number){
  if(!economical&&i>=0&&i<CITY)void background(i).catch(()=>{})
}
