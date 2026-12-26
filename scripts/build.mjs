import {mkdir,rm,writeFile,readFile} from 'node:fs/promises';
import {buildCases} from './render-cases.mjs';
function shell(title,body,depth=''){return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="자사몰 CRM, 정기 프로모션, Meta 숏폼 광고와 업무 자동화를 정리한 남귀현의 포트폴리오."><meta name="theme-color" content="#3182f6"><title>${title} | 남귀현 포트폴리오</title><link rel="stylesheet" href="${depth}assets/cases.css"></head><body><a class="skip" href="#main">본문으로 건너뛰기</a><main id="main" class="hub-wrap">${body}</main></body></html>`;}
const landing=await readFile('content/landing.html','utf8');
const slides=await readFile('content/slides.html','utf8');
function buildGrowthDeck(masterHtml){
  const re=/<section class="slide[^"]*" data-sid="([^"]+)"[^>]*>[\s\S]*?<\/section>/g;
  const map={};let firstIdx=-1,lastIdx=-1,m;
  while((m=re.exec(masterHtml))){if(firstIdx<0)firstIdx=m.index;lastIdx=m.index+m[0].length;map[m[1]]=m[0];}
  const order=['cover','intro','perf','ax','crm','crm-sys','promo','collab','influencer','end'];
  for(const k of order){if(!map[k])throw Error('슬라이드 누락: '+k);}
  const head=masterHtml.slice(0,firstIdx)
    .replace('<title>남귀현 포트폴리오</title>','<title>남귀현 포트폴리오 · 그로스·퍼포먼스</title>')
    .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="소재 실험과 라스트클릭 검증으로 매출을 만들고, 반복 업무는 도구로 줄이는 D2C 그로스 마케터 남귀현의 포트폴리오. 10장 요약.">');
  const tail=masterHtml.slice(lastIdx)
    .replaceAll('assets/nam-gwihyeon-portfolio.pdf','assets/nam-gwihyeon-portfolio-growth.pdf');
  map.cover=map.cover
    .replaceAll('assets/nam-gwihyeon-portfolio.pdf','assets/nam-gwihyeon-portfolio-growth.pdf')
    .replace('<a href="index.html">웹 홈</a>','<a class="on" href="#s-cover" data-jump="0">표지</a>')
    .replace('이커머스 · 자사몰 CRM 마케터','D2C 그로스 · 퍼포먼스 마케터')
    .replace(/<p class="clede">[\s\S]*?<\/p>/,'<p class="clede">주얼리(wbL)·마사지기(비브아) 자사몰에서 Meta 숏폼 실험과 선별 친구톡 CRM, 정기 프로모션을 운영했습니다.<br>반복되던 성과 집계·쿠폰 점검·협찬 시트 관리도 AI 사내 운영 도구 3종으로 자동화했습니다.</p>')
    .replace(/<dl class="ckpi">[\s\S]*?<\/dl>/,`<dl class="ckpi">
        <div><dt>Meta 숏폼 ROAS</dt><dd class="n"><em>327.8%</em></dd><dd class="s">라스트클릭 165.8% · 소재 1 488.2%</dd></div>
        <div><dt>사내 운영 도구</dt><dd class="n"><em>3종</em> 사내 사용</dd><dd class="s">4개 매체 캠페인 371개 통합</dd></div>
        <div><dt>선별 친구톡 ROAS</dt><dd class="n">164% → <em>312%</em></dd><dd class="s">회당 평균 -73% · 1.9배 개선</dd></div>
        <div><dt>기획전 쿠폰 사용률</dt><dd class="n">5.7% → <em>13.8%</em></dd><dd class="s">개편 전·후 각 3건 · 2.4배</dd></div>
      </dl>`)
    .replace(/<ol class="cidx">[\s\S]*?<\/ol>/,`<ol class="cidx">
        <li><a href="#s-perf" data-jump="2"><i>01</i><b>Meta 숏폼 소재 6종 기획·운영</b><small>Meta · CapCut · 카페24 UTM</small><span>합산 ROAS 327.8%</span></a></li>
        <li><a href="#s-ax" data-jump="3"><i class="b">도구</i><b>AI 활용 사내 운영 도구 3종</b><small>Claude Code · 카페24 API</small><span>캠페인 371개 · 툴 해지</span></a></li>
        <li><a href="#s-crm" data-jump="4"><i>02</i><b>선별 친구톡 CRM · 3단 기본 템플릿</b><small>카카오 친구톡 · 카페24 UTM</small><span>ROAS 1.9배 · 발송비 32.0%</span></a></li>
        <li><a href="#s-promo" data-jump="6"><i>03</i><b>자사몰 정기 프로모션 · 발급 동선 개편</b><small>카페24 · 이지어드민 · Figma</small><span>쿠폰 사용률 2.4배</span></a></li>
        <li><a href="#s-influencer" data-jump="8"><i>04</i><b>비용 협상 · 인플루언서 무상 협업</b><small>외부 솔루션사 · 인플루언서</small><span>고정비 0원 · 13채널 무상</span></a></li>
      </ol>`)
    .replaceAll('namgh98-star.github.io/nam-gwihyeon-portfolio','namgh98-star.github.io/nam-gwihyeon-portfolio/growth.html');
  map.perf=map.perf.replace('<b>CASE 03</b> 퍼포먼스 · Meta 광고','<b>CASE 01</b> 퍼포먼스 · Meta 광고');
  map.crm=map.crm.replace('<b>CASE 01</b> CRM 마케팅','<b>CASE 02</b> CRM 마케팅');
  map['crm-sys']=map['crm-sys'].replace('<b>CASE 01</b> 친구톡 레이아웃 개선','<b>CASE 02</b> 친구톡 레이아웃 개선');
  map.promo=map.promo.replace('<b>CASE 02</b> 자사몰 프로모션','<b>CASE 03</b> 자사몰 프로모션');
  map.end=map.end
    .replace('이커머스 · 자사몰 CRM 마케터','D2C 그로스 · 퍼포먼스 마케터')
    .replaceAll('assets/nam-gwihyeon-portfolio.pdf','assets/nam-gwihyeon-portfolio-growth.pdf');
  const body=order.map((k,i)=>{
    let s=map[k];
    if(i>=1&&i<=8)s=s.replace(/(<div class="foot"><span>[^<]*<\/span><span>)\d+(<\/span><\/div>)/,`$1${i+1}$2`);
    return s;
  }).join('\n\n');
  return head+body+tail;
}
const growthSlides=buildGrowthDeck(slides);
const axGuide=await readFile('content/ax-guide.html','utf8');
const portfolioMd=await readFile('site/portfolio.md','utf8');
function escHtml(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');}
function inlineMd(s){
  return escHtml(s)
    .replace(/`([^`]+)`/g,'<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g,'<em>$1</em>')
    .replace(/(https?:\/\/[^\s<)]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>');
}
function renderMd(md){
  const lines=md.replace(/\r\n/g,'\n').split('\n');
  let out=[],i=0;
  while(i<lines.length){
    const line=lines[i];
    if(!line.trim()){i++;continue;}
    if(/^---+$/.test(line.trim())){out.push('<hr>');i++;continue;}
    const hm=line.match(/^(#{1,3})\s+(.*)$/);
    if(hm){const lv=hm[1].length;out.push(`<h${lv}>${inlineMd(hm[2])}</h${lv}>`);i++;continue;}
    if(line.trim().startsWith('|')&&i+1<lines.length&&/^\|[\s:|-]+\|$/.test(lines[i+1].trim())){
      const parseRow=r=>r.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(c=>c.trim());
      const head=parseRow(line);i+=2;
      const rows=[];while(i<lines.length&&lines[i].trim().startsWith('|')){rows.push(parseRow(lines[i]));i++;}
      out.push('<div class="tbl-wrap"><table><thead><tr>'+head.map(c=>`<th>${inlineMd(c)}</th>`).join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>`<td>${inlineMd(c)}</td>`).join('')+'</tr>').join('')+'</tbody></table></div>');
      continue;
    }
    if(/^\d+\.\s+/.test(line)){
      let items=[];while(i<lines.length&&/^\d+\.\s+/.test(lines[i])){items.push(`<li>${inlineMd(lines[i].replace(/^\d+\.\s+/,''))}</li>`);i++;}
      out.push('<ol>'+items.join('')+'</ol>');continue;
    }
    if(/^-\s+/.test(line)){
      let items=[];
      while(i<lines.length&&/^(\s*)-\s+/.test(lines[i])){
        const m=lines[i].match(/^(\s*)-\s+(.*)$/);
        if(m[1].length>=2&&items.length){
          const prev=items.pop();
          items.push(prev.includes('<ul class="sub">')?prev.replace(/<\/ul><\/li>$/,`<li>${inlineMd(m[2])}</li></ul></li>`):prev.replace(/<\/li>$/,`<ul class="sub"><li>${inlineMd(m[2])}</li></ul></li>`));
        }else{items.push(`<li>${inlineMd(m[2])}</li>`);}
        i++;
      }
      out.push('<ul>'+items.join('')+'</ul>');continue;
    }
    out.push(`<p>${inlineMd(line)}</p>`);i++;
  }
  return out.join('\n');
}
function buildAiPage(md){
  const rendered=renderMd(md);
  const rawEsc=escHtml(md);
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>남귀현 포트폴리오 · 텍스트 요약본</title><meta name="description" content="빠른 검토와 복사를 위한 남귀현 포트폴리오 텍스트 요약본(Markdown). 원클릭 복사 및 .md 다운로드 지원."><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"><style>
:root{--ink:#14171c;--sub:#4b5563;--muted:#6b7280;--line:#e5e7eb;--soft:#f4f6f9;--acc:#1a56db;--acc-soft:#eef4ff}
*{box-sizing:border-box}
body{margin:0;background:var(--soft);color:var(--ink);font-family:Pretendard,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.7;-webkit-font-smoothing:antialiased}
.topbar{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.94);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.topbar-in{max-width:920px;margin:0 auto;padding:12px 20px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.back{color:var(--ink);text-decoration:none;font-size:14px;font-weight:700;padding:7px 12px;border-radius:10px;border:1px solid var(--line);background:#fff}
.back:hover{background:var(--soft)}
.spacer{flex:1}
.tabs{display:inline-flex;background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:3px}
.tabs button{border:0;background:transparent;color:var(--sub);font:inherit;font-size:13px;font-weight:700;padding:6px 12px;border-radius:7px;cursor:pointer}
.tabs button.on{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.08)}
.btn{border:0;background:var(--acc);color:#fff;font:inherit;font-size:13.5px;font-weight:700;padding:8px 14px;border-radius:10px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}
.btn:hover{filter:brightness(.94)}
.btn.g{background:#fff;color:var(--ink);border:1px solid var(--line)}
.btn.g:hover{background:var(--acc-soft);color:var(--acc);border-color:#c7d9ff}
.wrap{max-width:920px;margin:28px auto 64px;padding:0 20px}
.notice{background:var(--acc-soft);border:1px solid #d5e3ff;color:#1e3a8a;border-radius:14px;padding:14px 18px;font-size:14px;margin-bottom:18px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.notice b{color:#123796}
.card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:36px 40px;box-shadow:0 8px 30px rgba(15,23,42,.04)}
.doc h1{font-size:26px;line-height:1.3;margin:0 0 18px;letter-spacing:-.02em}
.doc h2{font-size:19px;line-height:1.35;margin:32px 0 12px;padding-bottom:8px;border-bottom:1px solid var(--line);letter-spacing:-.01em}
.doc h3{font-size:15.5px;line-height:1.45;margin:22px 0 8px;color:var(--acc)}
.doc p{margin:8px 0}
.doc ul,.doc ol{margin:8px 0 14px;padding-left:22px}
.doc li{margin:5px 0}
.doc ul.sub{margin:6px 0 6px;padding-left:20px;color:var(--sub)}
.doc hr{border:0;border-top:1px solid var(--line);margin:26px 0}
.doc code{background:#f1f5f9;padding:2px 6px;border-radius:5px;font-size:.9em;font-family:ui-monospace,SFMono-Regular,Consolas,monospace}
.doc a{color:var(--acc);text-decoration:none;word-break:break-all}
.doc a:hover{text-decoration:underline}
.tbl-wrap{overflow-x:auto;margin:14px 0}
.doc table{width:100%;border-collapse:collapse;font-size:14px}
.doc th,.doc td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}
.doc th{background:var(--soft);font-weight:700;white-space:nowrap}
.raw{display:none;margin:0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:13.5px;line-height:1.7;color:#1f2937}
body.mode-raw .doc{display:none}
body.mode-raw .raw{display:block}
@media(max-width:640px){.card{padding:22px 18px}.topbar-in{padding:10px 14px}.spacer{display:none}}
</style></head><body>
<header class="topbar">
  <div class="topbar-in">
    <a class="back" id="back-link" href="index.html">← 돌아가기</a>
    <div class="spacer"></div>
    <div class="tabs" role="tablist" aria-label="보기 방식">
      <button type="button" id="tab-doc" class="on" role="tab" aria-selected="true">읽기 모드</button>
      <button type="button" id="tab-raw" role="tab" aria-selected="false">원본 Markdown</button>
    </div>
    <button type="button" class="btn" id="copy-btn">전체 복사 (Markdown)</button>
    <a class="btn g" href="portfolio.md" download="nam-gwihyeon-portfolio.md">.md 다운로드 ↓</a>
  </div>
</header>
<main class="wrap">
  <div class="notice">
    <span><b>빠른 검토 · 복사용 텍스트 요약본</b> · 우측 <b>전체 복사</b>를 눌러 바로 복사하거나 .md 파일로 내려받을 수 있습니다.</span>
  </div>
  <article class="card">
    <div class="doc">${rendered}</div>
    <pre class="raw" id="raw-text">${rawEsc}</pre>
  </article>
</main>
<script>
(function(){
  var ref=document.referrer||'';
  var back=document.getElementById('back-link');
  if(ref.indexOf('growth.html')>-1){back.href='growth.html';back.textContent='← 슬라이드로';}
  else if(ref.indexOf('deck.html')>-1){back.href='deck.html';back.textContent='← 슬라이드로';}
  else if(ref.indexOf('detail.html')>-1){back.href='detail.html';back.textContent='← 상세 페이지로';}
  else{back.href='index.html';back.textContent='← 웹 홈으로';}
  var tDoc=document.getElementById('tab-doc'),tRaw=document.getElementById('tab-raw');
  function setMode(raw){document.body.classList.toggle('mode-raw',raw);tDoc.classList.toggle('on',!raw);tRaw.classList.toggle('on',raw);tDoc.setAttribute('aria-selected',String(!raw));tRaw.setAttribute('aria-selected',String(raw));}
  tDoc.onclick=function(){setMode(false);};tRaw.onclick=function(){setMode(true);};
  var copyBtn=document.getElementById('copy-btn'),rawText=document.getElementById('raw-text').textContent;
  copyBtn.onclick=function(){
    var done=function(){copyBtn.textContent='복사 완료 ✓';setTimeout(function(){copyBtn.textContent='전체 복사 (Markdown)';},2000);};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(rawText).then(done);}
    else{var ta=document.createElement('textarea');ta.value=rawText;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();done();}
  };
})();
</script>
</body></html>`;
}
const aiPage=buildAiPage(portfolioMd);
await rm('site/projects',{recursive:true,force:true});
await Promise.all([
  writeFile('site/index.html', landing),
  writeFile('site/deck.html', slides),
  writeFile('site/growth.html', growthSlides),
  writeFile('site/ax-guide.html', axGuide),
  writeFile('site/ai.html', aiPage),
  buildCases()
]);
await writeFile('site/.nojekyll','');
await writeFile('site/404.html',shell('페이지를 찾을 수 없습니다','<header class="hub-hd"><p class="k">404</p><h1>페이지를 찾을 수 없습니다.</h1><p class="s">주소를 확인하거나 포트폴리오 홈으로 돌아가 주세요.</p></header><div class="hub-foot"><a href="./index.html">← 포트폴리오 홈으로</a><a href="./detail.html">대표 사례 4건 보기 →</a></div>'));
await writeFile('site/404.html',(await readFile('site/404.html','utf8')).replace('<head>','<head><base href="https://namgh98-star.github.io/nam-gwihyeon-portfolio/">'));
console.log('포트폴리오 덱과 사례별 상세 페이지 생성 완료');
