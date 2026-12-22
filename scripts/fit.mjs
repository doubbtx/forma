import FitParser from 'fit-file-parser'
window.readFit = async bytes => {
 const data = await new FitParser({ force:false, mode:'list' }).parseAsync(bytes)
 const brand = data.file_ids?.[0]?.manufacturer
 const source = typeof brand==='string' ? brand.replaceAll('_',' ').slice(0,40)+' · FIT' : 'FIT'
 return (data.sessions||[]).map(s=>{
  const kind=s.sub_sport==='strength_training'?'strength':s.sport
  const sport=['strength','running','cycling','walking','swimming'].indexOf(kind)
  return {start:new Date(s.start_time).getTime(), min:Math.round((s.total_timer_time||s.total_elapsed_time)/60),
   sport:sport<0?5:sport, km:Math.round(Number(s.total_distance||0)/10)/100,
   hr:Number(s.avg_heart_rate)||0,total:Number(s.total_calories)||0,source,file:true}
 })
}
