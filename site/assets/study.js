const evidenceFirst = location.search.includes('view=screen');
const groups = [
  [['대량 발송','행동 기반 발송'],[[164.2,312.2],[2.75,4.15],[1.32,2.27]],'%'],
  [['수정 필요','정상'],[[11,6]],'건'],
  [['기존 시트','통합 화면'],[[8,1]],'개']
];
const studies = [...document.querySelectorAll('.study')];
function showStudy(){
  const current = studies.find(s=>s.id===location.hash.slice(1)) || studies[0];
  studies.forEach(s=>s.hidden=s!==current);
  if(studies.some(s=>'#'+s.id===location.hash))current.scrollIntoView({behavior:'instant'});
}
studies.forEach((study,i)=>{
  const [labels,metrics,unit]=groups[i], keys=[...study.querySelectorAll('.options button')];
  const chart=study.querySelector('.plots');
  function draw(j){
    keys.forEach((key,k)=>key.setAttribute('aria-pressed',j===k));
    const vals=metrics[j];
    chart.innerHTML=vals.map((v,k)=>`<div class="plot"><span>${labels[k]}</span><b>${v}${unit}</b><i style="width:${100*v/Math.max(...vals)}%"></i></div>`).join('');
    if(!i)study.querySelector('.source').textContent=j===2?'클릭 후 구매 기준 · 대량 9건, 행동 기반 29건':'2026년 카페24 UTM 기준 · 대량 19건, 행동 기반 31건';
  }
  draw(0);
  keys.forEach((key,j)=>key.onclick=()=>draw(j));
  if(evidenceFirst){
    study.classList.add('screen');
    study.querySelector('details').open=true;
    study.querySelector('summary').innerText='실제 업무 화면 · 민감 정보 가림';
  }
});
showStudy();
window.addEventListener('hashchange',showStudy);
window.addEventListener('load',showStudy,{once:true});
