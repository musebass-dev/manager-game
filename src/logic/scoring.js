// 純函式：正式版可替換為研究部核准的績效與風險模型。
export function calculateScore(capsule, allocations) {
 const total=Object.values(allocations).reduce((s,v)=>s+v,0);
 const weights=capsule.assets.reduce((o,x)=>(o[x.id]=x,o),{});
 const ret=Object.entries(allocations).reduce((s,[id,v])=>s+(v/20)*weights[id].ret,0);
 const mdd=Object.entries(allocations).reduce((s,[id,v])=>s+(v/20)*Math.abs(weights[id].mdd),0);
 const returnScore=Math.max(0,Math.min(40,20+ret*0.42));
 const resilienceScore=Math.max(0,Math.min(35,35-mdd*0.55));
 const used=Object.entries(allocations).filter(([,v])=>v>0);
 const hasBond=used.some(([id])=>['B','C','F'].includes(id));
 const hasGrowth=used.some(([id])=>['A','D','E'].includes(id));
 const disciplineScore=Math.min(25,(used.length>=3?15:0)+(hasBond?5:0)+(hasGrowth&&hasBond?5:0));
 const totalScore=Math.round(returnScore+resilienceScore+disciplineScore);
 const volatility=Object.entries(allocations).reduce((s,[id,v])=>s+(v/20)*({A:1,D:1,E:.95,B:.25,C:.55,F:.05}[id]),0);
 const defensive=Object.entries(allocations).reduce((s,[id,v])=>s+(v/20)*({A:0,D:0,E:.05,B:1,C:.85,F:1}[id]),0);
 const equity=Object.entries(allocations).reduce((s,[id,v])=>s+(['A','D','E'].includes(id)?v:0),0)/20;
 return {totalScore,returnScore:Math.round(returnScore),resilienceScore:Math.round(resilienceScore),disciplineScore:Math.round(disciplineScore),portfolioReturn:+ret.toFixed(1),portfolioMdd:-+mdd.toFixed(1),volatility:+volatility.toFixed(2),defensive:+defensive.toFixed(2),equity:+equity.toFixed(2),total};
}
export function getTitle(s){if(s.defensive>.65)return '穩健守門員';if(s.returnScore>33&&s.resilienceScore<20)return '逆勢獵手';if(s.returnScore>32)return '趨勢領航者';if(s.disciplineScore>=23)return '平衡大師';return '現金為王派';}
