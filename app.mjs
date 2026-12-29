import {parse} from './reader.mjs'
const el = id => document.getElementById(id)
const canvas = el('plot'), ctx = canvas.getContext('2d')
let data = [], selected = 0
function render(){
  const w = canvas.width = canvas.clientWidth*2
  const h = canvas.height = canvas.clientHeight*2
  el('point').textContent = el('range').textContent = ''
  el('stats').textContent = data.length+' lecturas'
  if (!data.length) return
  const min = data.reduce((a,p)=>Math.min(a,p.v),Infinity)
  const max = data.reduce((a,p)=>Math.max(a,p.v),-Infinity)
  const first = data[0].t, duration = data.at(-1).t-first
  const x = p => 14+(w-28)*(p.t-first)/(duration||1)
  const y = p => max===min?h/2:14+(h-28)*(max-p.v)/(max-min)
  ctx.strokeStyle='#21434d'
  for(let i=0;i<=8;i++){
    ctx.strokeRect(0,i*h/8,w,1)
    ctx.strokeRect(i*w/8,0,1,h)
  }
  ctx.beginPath()
  data.forEach(p=>ctx.lineTo(x(p),y(p)))
  ctx.strokeStyle='#65f3be'
  ctx.lineWidth=4
  ctx.stroke()
  const p=data[selected]
  ctx.fillStyle='#ffba69'
  ctx.beginPath()
  ctx.arc(x(p),y(p),10,0,Math.PI*2)
  ctx.fill()
  el('point').textContent=p.t+' ms → '+p.v
  el('range').textContent='Mín '+min+' · Máx '+max
  el('stats').textContent+=' · '+duration+' ms'
}
canvas.onclick=e=>{
  if(!data.length)return
  const target=data[0].t+(e.offsetX*2-14)/(canvas.width-28)*(data.at(-1).t-data[0].t)
  selected=data.reduce((best,p,i)=>Math.abs(p.t-target)<Math.abs(data[best].t-target)?i:best,0)
  render()
}
function draw(){
  const result=parse(el('log').value)
  data=result.points
  selected=0
  el('status').textContent='Líneas omitidas: '+result.errors
  render()
}
el('draw').onclick=draw
el('demo').onclick=()=>{
  el('log').value=Array.from({length:120},(_,i)=>[i*50,Math.round(1600+300*Math.sin(i/6)+80*Math.cos(i*2)+(i===74?1300:0))].join(',')).join('\n')
  draw()
  el('status').textContent='Datos simulados'
}
window.onresize=render
el('demo').click()
