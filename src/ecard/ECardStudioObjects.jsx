import { useRef,useState } from 'react'

function ECardDecorationArt({preset,primary='#c69a32',accent='#d9a6b3'}) {
  const bloom=(x,y,scale=1)=> <g transform={'translate('+x+' '+y+') scale('+scale+')'}><g fill={accent} stroke={primary} strokeWidth="2"><ellipse cx="0" cy="-24" rx="10" ry="20"/><ellipse cx="0" cy="-24" rx="10" ry="20" transform="rotate(45)"/><ellipse cx="0" cy="-24" rx="10" ry="20" transform="rotate(90)"/><ellipse cx="0" cy="-24" rx="10" ry="20" transform="rotate(135)"/><ellipse cx="0" cy="-24" rx="10" ry="20" transform="rotate(180)"/><ellipse cx="0" cy="-24" rx="10" ry="20" transform="rotate(225)"/><ellipse cx="0" cy="-24" rx="10" ry="20" transform="rotate(270)"/><ellipse cx="0" cy="-24" rx="10" ry="20" transform="rotate(315)"/></g><circle r="11" fill="#d5a53b" stroke="#9d6d34" strokeWidth="2"/><circle r="4" fill="#fff1b8"/></g>;
  const leaf=(x,y,angle=0)=> <ellipse cx={x} cy={y} rx="12" ry="27" transform={'rotate('+angle+' '+x+' '+y+')'} fill="#82966b" stroke="#63784e" strokeWidth="2"/>;
  return <svg viewBox="0 0 1000 1400" preserveAspectRatio="none" role="img" aria-label="Pambo la maua au fremu">
    {preset==='gold-frame'&&<g fill="none" stroke={primary}><rect x="36" y="36" width="928" height="1328" rx="28" strokeWidth="13"/><rect x="62" y="62" width="876" height="1276" rx="20" strokeWidth="3"/><path d="M36 180 Q36 36 180 36 M820 36 Q964 36 964 180 M36 1220 Q36 1364 180 1364 M820 1364 Q964 1364 964 1220" strokeWidth="8"/><path d="M90 90 l50 0 M90 90 l0 50 M910 90 l-50 0 M910 90 l0 50 M90 1310 l50 0 M90 1310 l0 -50 M910 1310 l-50 0 M910 1310 l0 -50" strokeWidth="5"/></g>}
    {preset==='floral-frame'&&<><g fill="none" stroke={primary} strokeWidth="7"><rect x="48" y="48" width="904" height="1304" rx="34"/><rect x="70" y="70" width="860" height="1260" rx="26" strokeWidth="2"/><path d="M70 250 Q150 130 260 70 M740 70 Q860 130 930 250 M70 1150 Q150 1270 260 1330 M740 1330 Q860 1270 930 1150" strokeWidth="5"/></g>{bloom(105,110,.95)}{bloom(895,110,.95)}{bloom(105,1290,.95)}{bloom(895,1290,.95)}{leaf(170,190,-42)}{leaf(205,145,38)}{leaf(830,190,42)}{leaf(795,145,-38)}{leaf(170,1210,42)}{leaf(205,1255,-38)}{leaf(830,1210,-42)}{leaf(795,1255,38)}</>}
    {preset==='corner-blooms'&&<>{bloom(105,115,1.25)}{bloom(895,115,1.25)}{bloom(105,1285,1.25)}{bloom(895,1285,1.25)}{leaf(185,205,-42)}{leaf(220,155,38)}{leaf(815,205,42)}{leaf(780,155,-38)}{leaf(185,1195,42)}{leaf(220,1245,-38)}{leaf(815,1195,-42)}{leaf(780,1245,38)}</>}
    {preset==='flower-garland'&&<g><path d="M30 95 Q250 5 500 95 T970 95" fill="none" stroke="#71875c" strokeWidth="9"/>{[100,210,320,430,540,650,760,870].map((x,i)=><g key={x}>{bloom(x,90+(i%2?16:-8),.48)}{leaf(x+24,55+(i%2?0:20),35)}{leaf(x-24,120,-35)}</g>)}</g>}
    {preset==='rose-bouquet'&&<>{bloom(300,420,1.05)}{bloom(520,310,.9)}{bloom(710,450,1.05)}{bloom(500,570,.82)}{leaf(250,560,-40)}{leaf(380,640,40)}{leaf(620,600,-35)}{leaf(770,560,40)}<path d="M500 620 Q450 800 360 1050 M500 620 Q560 810 660 1040" fill="none" stroke="#71875c" strokeWidth="12"/></>}
    {preset==='leafy-corners'&&<><g fill="none" stroke="#71875c" strokeWidth="10"><path d="M45 380 Q80 100 390 45 M955 380 Q920 100 610 45 M45 1020 Q80 1300 390 1355 M955 1020 Q920 1300 610 1355"/></g>{[0,1,2,3,4,5].map(i=><g key={i}>{leaf(90+i*48,320-i*45,-45+i*4)}{leaf(910-i*48,320-i*45,45-i*4)}{leaf(90+i*48,1080+i*45,45-i*4)}{leaf(910-i*48,1080+i*45,-45+i*4)}</g>)}{bloom(90,90,.72)}{bloom(910,90,.72)}{bloom(90,1310,.72)}{bloom(910,1310,.72)}</>}
  </svg>
}

export default function ECardStudioObjects({objects=[],layoutEditor=false,selectedObjectId=null,onSelect,onChange,onBeginChange}) {
  const dragRef=useRef(null)
  const [editingId,setEditingId]=useState(null)
  const update=(id,patch)=>onChange?.(items=>items.map(item=>item.id===id?{...item,...patch}:item))
  const finishText=(id,value)=>{update(id,{text:value});setEditingId(null)}
  const move=event=>{
    const d=dragRef.current;if(!d||!layoutEditor)return
    const rect=event.currentTarget.getBoundingClientRect()
    const dx=(event.clientX-d.clientX)/rect.width*100,dy=(event.clientY-d.clientY)/rect.height*100
    if(d.mode==='resize')update(d.id,{width:Math.max(3,Math.min(100-d.x,d.width+dx)),height:Math.max(2,Math.min(100-d.y,d.height+dy))})
    else update(d.id,{x:Math.max(0,Math.min(100-d.width,d.x+dx)),y:Math.max(0,Math.min(100-d.height,d.y+dy))})
  }
  const stop=()=>{dragRef.current=null}
  return <div className='ecard-free-objects' onPointerMove={move} onPointerUp={stop} onPointerCancel={stop}>
    {(objects||[]).filter(item=>item&&item.visible!==false).map(item=>{
      const selected=layoutEditor&&selectedObjectId===item.id
      const locked=item.locked===true
      const width=item.width??40,height=item.height??12,x=item.x??30,y=item.y??30
      const style={left:x+'%',top:y+'%',width:width+'%',height:height+'%',zIndex:item.zIndex??20,opacity:item.opacity??1,transform:'rotate('+(item.rotation||0)+'deg)',color:item.color||'#252018',fontFamily:item.fontFamily||'Georgia, serif',fontSize:(item.fontSize||3.5)+'cqw',fontWeight:item.fontWeight||400,textAlign:item.textAlign||'left',lineHeight:1.2,background:item.type==='shape'?(item.fill||'transparent'):'transparent',border:item.type==='shape'?(item.borderWidth||0)+'px solid '+(item.borderColor||'#c69a32'):'none',borderRadius:(item.radius||0)+'px'}
      return <div key={item.id} className={'ecard-free-object ecard-free-object-'+item.type+(selected?' is-selected':'')+(locked?' is-locked':'')} style={style} onPointerDown={event=>{if(!layoutEditor||editingId===item.id)return;event.preventDefault();event.stopPropagation();onSelect?.(item.id);if(locked)return;onBeginChange?.();event.currentTarget.setPointerCapture?.(event.pointerId);dragRef.current={id:item.id,mode:'move',clientX:event.clientX,clientY:event.clientY,x,y,width,height}}}>
        {item.type==='image'?<img src={item.src} alt={item.name||'Picha ya mapambo'} draggable='false'/>:item.type==='shape'?null:item.type==='flower'?<svg viewBox='0 0 100 100' aria-label='Ua la mapambo' style={{width:'100%',height:'100%',display:'block'}}><g fill={item.color||'#d9a6b3'} stroke={item.borderColor||'#9d6d34'} strokeWidth='1.5'>{Array.from({length:8},(_,i)=><ellipse key={i} cx='50' cy='24' rx='12' ry='23' transform={'rotate('+(i*45)+' 50 50)'}/>)}</g><circle cx='50' cy='50' r='13' fill={item.centerColor||'#d5a53b'}/><circle cx='50' cy='50' r='5' fill='#fff1b8'/></svg>:item.type==='decoration'?<ECardDecorationArt preset={item.preset} primary={item.color} accent={item.accentColor}/>:<div className='ecard-free-object-text' contentEditable={layoutEditor&&editingId===item.id} style={{userSelect:editingId===item.id?'text':'none',cursor:editingId===item.id?'text':'inherit'}} suppressContentEditableWarning onDoubleClick={event=>{if(layoutEditor&&!locked){event.stopPropagation();onBeginChange?.();setEditingId(item.id);event.currentTarget.focus()}}} onBlur={event=>{if(editingId===item.id)finishText(item.id,event.currentTarget.innerText)}} onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();event.currentTarget.blur()} if(event.key==='Enter'&&(event.ctrlKey||event.metaKey)){event.preventDefault();event.currentTarget.blur()}}}>{item.text||''}</div>}
        {selected&&!locked&&<span className='ecard-free-object-resize' title='Badilisha ukubwa' onPointerDown={event=>{event.preventDefault();event.stopPropagation();onBeginChange?.();event.currentTarget.setPointerCapture?.(event.pointerId);dragRef.current={id:item.id,mode:'resize',clientX:event.clientX,clientY:event.clientY,x,y,width,height}}}/>}
      </div>
    })}
  </div>
}