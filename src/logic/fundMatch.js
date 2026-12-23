// 三維度風格比對：成長型資產比重、可承受波動程度、防守型資產比重。
// 基金名稱與詳情網址採官方公開頁面；正式上線前仍應由產品部確認級別與銷售狀態。
const FUNDS=[
 {name:'全球成長基金',shareLabel:'全球成長派',direction:'全球股票・掌握企業成長機會',url:'https://www.ftft.com.tw/WebMobile/FundList/FundProfile?fundId=6827',dna:[.85,.8,.2],why:'你的配置偏重股票成長型資產，與布局全球企業成長機會的風格較接近。'},
 {name:'多重資產收益基金',shareLabel:'股債平衡派',direction:'全球股票、債券與 REITs 多元配置',url:'https://www.ftft.com.tw/WebMobile/FundList/FundProfile?fundId=68167',dna:[.5,.4,.65],why:'你的組合同時納入成長與防守資產，和跨類別配置的風格較接近。'},
 {name:'全球投資級債券基金',shareLabel:'穩健債券派',direction:'以全球投資等級債券為主',url:'https://www.ftft.com.tw/WebMobile/FundList/FundProfile?fundId=6818',dna:[.15,.2,.9],why:'你的配置較重視穩定與防守，與以投資等級債券為主的風格較接近。'},
 {name:'全球成長基金',shareLabel:'全球股票派',direction:'全球大型企業・分散布局',url:'https://www.ftft.com.tw/WebMobile/FundList/FundProfile?fundId=6827',dna:[.7,.65,.35],why:'你的組合以股票型資產為主，重視跨市場企業成長機會。'},
 {name:'新興趨勢天然資源組合基金',shareLabel:'資源趨勢派',direction:'農業、能源、礦業與黃金相關題材',url:'https://www.ftft.com.tw/WebMobile/FundList/FundProfile?fundId=6807',dna:[.55,.9,.25],why:'你的配置較能承受市場起伏，並納入景氣循環與原物料相關資產。'}
];
const dist=(a,b)=>Math.sqrt(a.reduce((s,x,i)=>s+(x-b[i])**2,0));
export function matchFunds(score){const dna=[score.equity,score.volatility,score.defensive];const ranked=FUNDS.map(f=>({...f,distance:dist(dna,f.dna)})).sort((a,b)=>a.distance-b.distance);const fit=Math.max(55,Math.round(100-ranked[0].distance/1.5*100));return {primary:{...ranked[0],fit},secondary:ranked[1]};}
