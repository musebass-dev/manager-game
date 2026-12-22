// 三維度 DNA：成長曝險、波動偏好、防禦意識。此處僅為示範配對方向，非實際基金推薦。
const FUNDS=[
 {name:'科技成長型基金',direction:'全球科技與創新產業',dna:[.85,.85,.2],why:'你的配置偏重成長動能，與科技產業長期趨勢的風格較接近。'},
 {name:'多元資產平衡型基金',direction:'股債多元配置',dna:[.5,.4,.65],why:'你同時配置成長與防禦資產，呈現攻守兼備的組合特徵。'},
 {name:'全球債券收益型基金',direction:'全球債券與收益策略',dna:[.15,.2,.9],why:'你的防禦底倉比重較高，重視波動管理與資產穩定性。'},
 {name:'全球股票型基金',direction:'全球大型企業',dna:[.7,.65,.35],why:'你的組合以股票成長曝險為主，重視跨市場企業成長機會。'},
 {name:'實質資產／資源型基金',direction:'原物料與實質資產',dna:[.55,.9,.25],why:'你的配置較能承受週期波動，並納入通膨與實質資產因子。'}
];
const dist=(a,b)=>Math.sqrt(a.reduce((s,x,i)=>s+(x-b[i])**2,0));
export function matchFunds(score){const dna=[score.equity,score.volatility,score.defensive];const ranked=FUNDS.map(f=>({...f,distance:dist(dna,f.dna)})).sort((a,b)=>a.distance-b.distance);const fit=Math.max(55,Math.round(100-ranked[0].distance/1.5*100));return {primary:{...ranked[0],fit},secondary:ranked[1]};}
