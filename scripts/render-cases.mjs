import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const CASES = [
  {
    id: 'crm',
    num: '01',
    short: '친구톡 CRM',
    mob: '01 CRM',
    title: '회당 발송량은 73% 줄이고, ROAS는 1.9배로 높였습니다',
    desc: '더블유아일랜드 · 카카오 친구톡 · 2025.12 – 2026.12',
    kpiSummary: '선별 ROAS 164.2% → 312.2% (1.9배) · 회당 평균 -73% · 발송비 비중 60.9% → 32.0%',
    toolHref: '../ax-guide.html#ax-01',
    toolLabel: 'CRM 성과 도구 체험 →',
    toc: [
      ['summary', '일괄 발송 한계 · 전환'],
      ['compare', '발송 방식 성과 비교표'],
      ['funnel', '발송 대상 4단계 (-73%)'],
      ['layout', '친구톡 3단 레이아웃'],
      ['insight', '남긴 기준 (Insight)'],
      ['limit', '기준과 한계'],
    ],
    prev: { href: '../index.html#cases', label: '← 대표 사례 목록' },
    next: { href: 'promo.html', label: '다음 사례 · 02 자사몰 프로모션 →' },
    kpis: [
      { hi: true, label: '친구톡 가중 ROAS', val: '164.2% → 312.2%', sub: '대량 19건 대비 1.9배 · 조건 기록 12건 364.2%' },
      { hi: false, label: '회당 평균 발송량', val: '-73%', sub: '회당 2만 건 이상 → 1.5만 건 이하 선별' },
      { hi: false, label: '매출 대비 발송비 비중', val: '60.9% → 32.0%', sub: '발송비 회수 최소 공헌이익률 기준 (1÷ROAS)' },
    ],
    body: `
<div class="role-strip">
  <b>내 역할</b>
  <ul>
    <li>최근 구매 고객 제외 및 장바구니·반복 방문 기준 발송 대상 설계</li>
    <li>회원가입·장바구니 이탈·쿠폰 만료·배송완료 시점 상시 메시지 운영</li>
    <li>마감·할인·버튼 3단 기본 템플릿 제작 및 카페24 UTM 실주문 검증</li>
  </ul>
</div>

<section class="c-sec" id="summary">
  <h2>기존 일괄 발송의 한계</h2>
  <p class="story-p">입사 전 사용하던 발송 솔루션(2025.10–11)의 친구톡 평균 ROAS는 <strong>100.7%</strong>로 발송비를 겨우 메우는 수준이었습니다.</p>
  <p class="story-p">2026년 전체 대량 발송 19건 역시 ROAS <strong>164.2%</strong>에 머물렀고, 매출의 <strong>60.9%</strong>가 발송비로 빠져나가는 구조였습니다.</p>
  <ul class="story-pts">
    <li><b class="blk">기구매자 중복 발송</b>최근 같은 카테고리를 이미 구매한 고객에게도 똑같이 발송비가 나가고 있었습니다.</li>
    <li><b class="blk">관심 신호 없는 일괄 노출</b>구매 의향이 확인되지 않은 회원까지 전체 발송해 클릭률과 주문 밀도가 함께 떨어졌습니다.</li>
  </ul>

  <h3 class="story-sub">선별 발송과 3단 소재 전환</h3>
  <ul class="story-pts">
    <li><b class="blk">최근 구매자 제외 후 관심 고객 중심 선별</b>최근 구매한 고객을 빼고 관심을 보인 고객 중심으로 대상을 좁혀 회당 평균 발송량을 <em>73% 줄였습니다.</em><br>선별 발송 31건의 ROAS는 <em>312.2%</em>였습니다.<br>이 가운데 장바구니·반복 방문 조건이 기록된 12건은 <em>364.2%</em>였습니다.</li>
    <li><b class="blk">매출 대비 발송비 비중 60.9% → 32.0%로 축소</b>발송비 회수에 필요한 최소 공헌이익률 기준(1÷ROAS)을 60.9%에서 32.0%로 절반 가까이 낮췄습니다.</li>
    <li><b class="blk">상시 메시지 운영 범위 분리</b>회원가입, 장바구니 이탈, 쿠폰 만료, 배송완료 시점에는 상시 메시지를 운영했습니다.<br>집계 기준이 달라 아래 성과표에는 포함하지 않았습니다.</li>
  </ul>
</section>

<section class="c-sec" id="compare">
  <h2>친구톡 발송 방식별 성과 비교</h2>
  <div class="tbl-wrap">
    <table class="c-tbl tnum" aria-label="2026년 순수 친구톡 발송 방식별 성과 비교">
      <thead>
        <tr>
          <th scope="col">비교 지표</th>
          <th scope="col">전체 발송 (19건)</th>
          <th scope="col">선별 발송 (31건)</th>
          <th scope="col">행동 조건 기록 (12건)</th>
        </tr>
      </thead>
      <tbody>
        <tr><th scope="row">회당 평균 발송량</th><td>2만 건 이상</td><td><strong>1.5만 건 이하 (-73%)</strong></td><td>1.5만 건 이하</td></tr>
        <tr><th scope="row">클릭률 (CTR)</th><td>2.75%</td><td><strong>4.15%</strong></td><td><strong>4.77%</strong></td></tr>
        <tr><th scope="row">가중 ROAS</th><td>164.2%</td><td><strong>312.2% (1.9배)</strong></td><td><strong>364.2% (2.2배)</strong></td></tr>
        <tr><th scope="row">매출 대비 발송비 비중</th><td>60.9%</td><td><strong>32.0%</strong></td><td><strong>27.5%</strong></td></tr>
      </tbody>
    </table>
  </div>
  <p class="c-note">2026년 카페24 UTM(라스트클릭) 순수 친구톡 50건 비교(중간 구간 1.5만–2만 건 3건 · 알림톡 · 중복 행 제외).</p>

  <details class="deep-box">
    <summary>세부 검산과 개별 캠페인 상세 보기 (클릭→구매 · 대표 캠페인 844.2% · 입사 전 비교)</summary>
    <div class="deep-body">
      <ul class="deep-ul">
        <li><b>가중 ROAS 및 1/15 행운 쿠폰 점검</b>카페24 전환 매출 합계를 발송비 합계로 나눈 값입니다. 1월 15일 행운 쿠폰을 제외하면 전체 발송 18건 ROAS는 137.1%(발송비 비중 72.9%)입니다.</li>
        <li><b>클릭 → 구매 전환율 (기재 행 기준)</b>주문 건수가 함께 기록된 행만 따로 보면 대량 9건 1.32% 대비 선별 29건 2.27%입니다. 표본 크기가 달라 상단 핵심 KPI에서는 제외했습니다.</li>
        <li><b>대표 캠페인 (4월 듀얼샤인)</b>장바구니·반복 방문 조건이 기록된 캠페인 중 클릭률 4.87%, 주문 18건, ROAS 844.2%를 기록했습니다.</li>
        <li><b>입사 전 대비 비교</b>입사 전 사용하던 발송 솔루션(2025.10–11, 11건) 평균 ROAS는 100.7%였습니다.</li>
      </ul>
    </div>
  </details>
</section>

<section class="c-sec" id="funnel">
  <div class="funnel-box">
    <h3>발송 대상 4단계 설계 (회당 평균 -73%)</h3>
    <p class="f-sub">구체적 발송 기간·횟수 숫자는 NDA 기준에 따라 N으로 표기했습니다.</p>
    <div class="f-steps">
      <div class="f-step"><b>1. 전체 회원</b><span>기존: 조건 구분 없이 전체 모수에 일괄 발송</span></div>
      <div class="f-step s2"><b>2. 관심 고객 선별</b><span>장바구니 미구매 · 최근 N일 N회 이상 방문 등 관심 구간 선별</span></div>
      <div class="f-step s3"><b>3. 최근 기구매자 제외</b><span>최근 N일 내 동일 카테고리 구매 고객 제외</span></div>
      <div class="f-step s4"><b>4. 발송 대상 확정 (-73%)</b><span>발송비 비중 60.9% → 32.0% · 가중 ROAS 312.2%</span></div>
    </div>
  </div>
</section>

<section class="c-sec" id="layout">
  <h2>친구톡 3단 소재 레이아웃 개선</h2>
  <p class="c-lead">기존에는 상품과 판매가만 보이던 구성을 <strong>마감 시각 → 할인율 → 쿠폰 받기 버튼</strong> 순으로 재구성했습니다.<br>Figma로 정리한 이 레이아웃은 사내 친구톡 자동 생성 도구의 기본 템플릿으로 적용됐습니다.</p>
  <div class="gal-2">
    <figure class="gal-card">
      <figcaption>기존 <span>상품과 판매가 중심</span></figcaption>
      <div class="gal-imgs">
        <img src="../assets/crm/old-weekend.jpg" width="334" height="256" alt="주말한정 라벨과 취소선 가격을 얹은 기존 친구톡 소재(가격 마스킹)" loading="lazy" data-zoom>
        <img src="../assets/crm/old-december.jpg" width="337" height="256" alt="후기 문구와 취소선 가격을 얹은 기존 친구톡 소재(가격 마스킹)" loading="lazy" data-zoom>
      </div>
    </figure>
    <figure class="gal-card hi">
      <figcaption>변경 · 기본 템플릿 <span>마감 시각 · 할인율 · 행동 버튼</span></figcaption>
      <div class="gal-imgs">
        <img src="../assets/crm/holiday-week.jpg" width="866" height="900" alt="오늘 자정 마감, 쿠폰 적용 시 48% OFF와 마감 전 쿠폰 받기 버튼이 배치된 변경 친구톡 소재" loading="lazy" data-zoom>
        <img src="../assets/crm/black-friday.jpg" width="176" height="180" alt="블랙프라이데이 쿠폰 적용 시 49% 문구와 귀걸이 착용컷 친구톡 소재" loading="lazy" data-zoom>
      </div>
    </figure>
  </div>
  <p class="c-note">실제 발송 소재이며 기존 판매가는 가렸습니다. 위 ROAS 비교는 발송 방식별 결과이며 레이아웃 변경 단독 효과는 분리 측정하지 않았습니다.</p>
  <a class="tool-cta" href="../ax-guide.html#ax-01">CRM 성과 대시보드 체험하기 →</a>
</section>

<section class="insight-sec" id="insight">
  <p class="insight-k">INSIGHT · 이 사례에서 남긴 기준</p>
  <ul class="insight-ul">
    <li><i>01</i><b>발송 효율은 ROAS 숫자보다 발송비 회수 구조로 봐야 합니다.</b>회당 평균 발송량을 73% 줄여 매출 대비 발송비 비중을 60.9%에서 32.0%로 낮추며 손익 여력을 확보했습니다.</li>
    <li><i>02</i><b>반복 발송 소재는 정보 위계를 고정해야 운영 일관성이 생깁니다.</b>가격만 보이던 구성을 마감 시각→할인율→버튼 순으로 정리해 사내 자동 생성 기본 템플릿으로 적용했습니다.</li>
  </ul>
</section>

<div class="limit-box" id="limit">
  <b>기준과 한계</b>
  <ul>
    <li><strong>비교 모수 및 제외 건</strong> 2026년 순수 친구톡 50건(전체 19건 vs 선별 31건) 비교이며, 중간 발송량 3건(1.5만–2만 건)과 알림톡·상시 자동화·중복 행은 제외했습니다.</li>
    <li><strong>타깃 기록 범위</strong> 선별 발송 31건 중 장바구니·반복 방문 조건이 시트에 명시된 12건(4–6월)은 ROAS 364.2%, 타깃 열 미기입 19건(7–11월)은 270.6%로 시기와 상품 차이를 함께 고려해야 합니다.</li>
    <li><strong>비공개 범위</strong> 구체적 발송 기간·횟수(N)와 원 단위 발송비·매출은 NDA로 비공개했습니다.</li>
  </ul>
</div>`,
  },
  {
    id: 'promo',
    num: '02',
    short: '자사몰 프로모션',
    mob: '02 프로모션',
    title: '쿠폰을 늘리는 대신 적용 상품과 받는 위치를 바꿨습니다',
    desc: '더블유아일랜드 · 주얼리(wbL)·마사지기(비브아) · 격주 회당 매출 1억 원대 · 2026.01–08',
    kpiSummary: '쿠폰 사용률 5.7% → 13.8% (2.4배) · 3일 만에 전월 다운로드 80% · 상위 10위 할인 제외',
    toolHref: '../ax-guide.html#ax-02',
    toolLabel: '프로모션 도구 체험 →',
    toc: [
      ['summary', '왜·어떻게 바꿨나'],
      ['compare', '쿠폰 사용률 비교'],
      ['route', '발급 위치 변경 도식'],
      ['collab', '유관 팀 협업 · 기준'],
      ['insight', '남긴 기준 (Insight)'],
      ['limit', '기준과 한계'],
    ],
    prev: { href: 'crm.html', label: '← 이전 사례 · 01 친구톡 CRM' },
    next: { href: 'meta.html', label: '다음 사례 · 03 Meta 숏폼 광고 →' },
    kpis: [
      { hi: true, label: '쿠폰 사용률 (개편 전→후)', val: '5.7% → 13.8%', sub: '2.4배 (+8.1%p · 각 3건 단순 평균)' },
      { hi: false, label: '카테고리 ‘쿠폰 모두받기’', val: '3일 만에 80%', sub: '오픈 3일 만에 전월 총 다운로드의 80%' },
      { hi: false, label: '대표 행사 · 수익성 기준', val: '15.0% · 상위 10위 제외', sub: '썸머 블프 사용률 · 잘 팔리는 상품 마진 보호' },
    ],
    body: `
<div class="role-strip">
  <b>내 역할</b>
  <ul>
    <li>카페24 판매 데이터·물류 원가 대조 기반 적용 상품 선별 및 월매출 상위 10위 할인 제외</li>
    <li>상세페이지 하단·카테고리 상단 ‘쿠폰 모두받기’ 배치 및 만료일 알림톡 동선 연결</li>
    <li>대표·물류·MD·CX 유관 팀과 원가율 상한·재고·공동구매 제외·리워드 조건 조율</li>
  </ul>
</div>

<section class="c-sec" id="summary">
  <h2>왜 바꿨나</h2>
  <p class="story-p">격주로 열리는 회당 매출 1억 원대 정기 프로모션에서 쿠폰 종류를 늘렸지만, 개편 전 3개 행사의 평균 사용률은 <strong>5.7%</strong>에 머물렀습니다.</p>
  <p class="story-p">원인을 나눠 보니 <strong>쿠폰 개수가 아니라 상품과 받는 위치의 문제</strong>였습니다.</p>
  <ul class="story-pts">
    <li><b class="inline">첫째,</b> 반응이 낮은 상품과 할인할 필요가 없는 인기 상품이 섞여 쿠폰 적용 대상의 기준이 흐려져 있었습니다.</li>
    <li><b class="inline">둘째,</b> 쿠폰이 메인페이지 기획전에만 걸려 있어 검색이나 상세페이지로 바로 들어온 고객은 혜택 자체를 놓치고 있었습니다.</li>
  </ul>

  <h3 class="story-sub">어떻게 바꿨나</h3>
  <ul class="story-pts">
    <li><b class="blk">수익성 기준과 상품 선별 기준 분리</b>원가율은 할인 폭을 정하는 가드레일로, 클릭 대비 주문금액은 적용 상품을 고르는 기준으로 나눠 확인했습니다.<br>특히 14주년 감사제에서는 <em>월매출 상위 10위 상품을 20%·30% 고할인 대상에서 제외</em>해 제값에 팔리는 상품의 마진을 지켰습니다.</li>
    <li><b class="blk">검색·상세 유입 길목에 ‘쿠폰 모두받기’ 배치</b>메인페이지를 거치지 않는 고객도 바로 혜택을 받도록 상세페이지 하단과 카테고리 상단에 ‘쿠폰 모두받기’ 배너를 걸었습니다.<br>확보된 발급 모수가 만료일 알림톡으로 이어지도록 동선을 연결했습니다.</li>
  </ul>
</section>

<section class="c-sec" id="compare">
  <h2>기획전 6건의 쿠폰 사용률 비교</h2>
  <div class="bar-card tnum">
    <div class="bar-row"><span>개편 전 3건 평균</span><div class="bar-tr"><i style="width:41.3%"></i></div><b>5.7%</b></div>
    <div class="bar-row hi"><span>개편 후 3건 평균</span><div class="bar-tr"><i style="width:100%"></i></div><b>13.8%</b></div>
  </div>
  <p class="c-note">카페24 기획전 쿠폰 사용 건수 ÷ 발급 건수 기준(각 3개 행사 평균). 대표 행사 썸머 블랙 프라이데이(07.30–08.12)는 15.0%를 기록했습니다.</p>
</section>

<section class="c-sec" id="route">
  <h2>발급 동선 변경 도식 (메인 고정 → 길목 배치)</h2>
  <p class="c-lead">검색과 상세페이지 유입 고객이 기획전을 다시 찾지 않고 바로 쿠폰을 받도록 동선을 줄였습니다.</p>
  <div class="route-grid">
    <div class="route-col">
      <span class="route-k">개편 전</span>
      <h3>메인페이지 기획전에만 쿠폰 노출</h3>
      <ol class="route-steps">
        <li><i>01</i>검색·광고로 상세페이지 바로 진입</li>
        <li><i>02</i>상세·카테고리에 쿠폰 안내 없음</li>
        <li><i>03</i>메인 기획전을 찾지 못해 혜택 미발급 이탈</li>
      </ol>
      <p class="route-res">개편 전 3건 평균 쿠폰 사용률 5.7%</p>
    </div>
    <div class="route-col hi">
      <span class="route-k">개편 후</span>
      <h3>카테고리 상단 · 상세 하단 바로 발급</h3>
      <ol class="route-steps">
        <li><i>01</i>검색·광고로 상세·카테고리 바로 진입</li>
        <li><i>02</i><strong>‘쿠폰 모두받기’</strong> 한 번 클릭으로 즉시 발급</li>
        <li><i>03</i>미사용 발급 모수에 <strong>만료일 알림톡</strong> 연결</li>
      </ol>
      <p class="route-res">오픈 3일 만에 전월 총 다운로드 80% · 평균 사용률 13.8%</p>
    </div>
  </div>
</section>

<section class="c-sec" id="collab">
  <h2>유관 팀 협업 · 수익성 가드레일</h2>
  <p class="c-lead">정기 프로모션은 할인 설계만큼 가격 충돌과 재고 혼선을 사전에 막는 조율이 중요합니다.<br>공동구매가 진행 중인 상품은 기간 중 쿠폰 대상에서 제외하고 종료 뒤 원복하는 규칙으로 운영했습니다.</p>
  <ol class="dept-list">
    <li class="hd"><span>협업 대상</span><span>확인한 제약</span><span>내가 정리하고 실행한 일</span></li>
    <li><b>대표</b><em>할인 방향 · 원가율 상한</em><span>기획안 작성 · 월매출 상위 10위 제외 · 최종 컨펌</span></li>
    <li><b>물류팀</b><em>상품 원가 · 사은품 재고</em><span>원가 교차 확인 · 사은품 잔여 수량 기준 혜택 확정</span></li>
    <li><b>MD</b><em>공동구매 상품 · 가격</em><span>중복 2개 상품 쿠폰 제외 · 공구 종료 후 원복</span></li>
    <li><b>CX팀</b><em>리워드 지급 · 취소 반영</em><span>취소·반품 제외한 실결제 기준 대상자 추출·공유</span></li>
  </ol>

  <details class="deep-box">
    <summary>세부 운영 사례 보기 (14주년 감사제 · 비브아 허들 설계)</summary>
    <div class="deep-body">
      <ul class="deep-ul">
        <li><b>WBL 14주년 감사제 (2026.06–07)</b>20%·30% 특가 쿠폰 대상에서 월매출 상위 10위 상품을 제외해 마진을 지켰고, 쿠폰별 ‘적용 상품 보러가기’ 링크로 탐색 단계를 줄였습니다.</li>
        <li><b>비브아 한가위 선물잔치 (2026.09)</b>장바구니 쿠폰 2구간(12만 원)과 사은품 증정 기준(12만 원)을 같은 금액으로 맞추고, 수신자 맥락별 선물 세트 4종으로 재분류해 기획했습니다.</li>
        <li><b>사전 쿠폰 점검 자동화</b>반복되던 링크·쿠폰 오기입 점검은 프로모션 운영 대시보드(도구 02)로 분리해 자동화했습니다.</li>
      </ul>
    </div>
  </details>
  <a class="tool-cta" href="../ax-guide.html#ax-02">프로모션 운영 대시보드 체험하기 →</a>
</section>

<section class="insight-sec" id="insight">
  <p class="insight-k">INSIGHT · 이 사례에서 남긴 기준</p>
  <ul class="insight-ul">
    <li><i>01</i><b>원가율은 마진을 지키는 기준, 상품과 위치는 사용률을 바꾸는 기준입니다.</b>원가율 상한과 상위 10위 제외로 마진을 지키고, 적용 상품과 발급 동선을 바꿔 쿠폰 사용률을 2.4배로 끌어올렸습니다.</li>
    <li><i>02</i><b>혜택은 메인페이지가 아니라 고객이 들어오는 길목에 있어야 합니다.</b>상세페이지와 카테고리에서 바로 쿠폰을 받게 하자 3일 만에 전월 다운로드의 80%가 모였습니다.</li>
  </ul>
</section>

<div class="limit-box" id="limit">
  <b>기준과 한계</b>
  <ul>
    <li><strong>사용률 비교 범위</strong> 쿠폰 사용률을 비교한 결과이며, 매출 증가를 뜻하지 않습니다.</li>
    <li><strong>복합 변경 및 시즌 변수</strong> 상품 선별, 발급 위치, 만료일 알림톡을 함께 바꿨고 행사별 시즌·트래픽 차이도 함께 반영될 수 있어 각 요인의 단독 효과는 분리하지 않았습니다.</li>
    <li><strong>비공개 범위</strong> 회당 실매출, 객단가, 상품 원가 실금액은 NDA 기준으로 비공개했습니다.</li>
  </ul>
</div>`,
  },
  {
    id: 'meta',
    num: '03',
    short: 'Meta 숏폼 광고',
    mob: '03 Meta',
    title: '클릭률 1위 대신 ROAS가 높은 소재를 유지했습니다',
    desc: '더블유아일랜드 · wbL 주얼리 단독 운영 · 2026.08.23 – 11.20',
    kpiSummary: '6종 합산 Meta ROAS 327.8% · 라스트클릭 165.8% · 소재 1 ROAS 488.2%',
    toolHref: '../index.html#cases',
    toolLabel: '대표 사례 목록 보기 →',
    toc: [
      ['summary', '데이터에서 확인한 반전'],
      ['creative', '소재 3종 CTR vs ROAS'],
      ['decision', '운영 판단'],
      ['attribution', '라스트클릭 분리 · 실행'],
      ['insight', '남긴 기준 (Insight)'],
      ['limit', '기준과 한계'],
    ],
    prev: { href: 'promo.html', label: '← 이전 사례 · 02 자사몰 프로모션' },
    next: { href: 'partner.html', label: '다음 사례 · 04 비용 협상 · 시딩 →' },
    kpis: [
      { hi: true, label: '6종 합산 Meta ROAS', val: '327.8%', sub: '상품 선별·편집·집행 단독 운영' },
      { hi: false, label: '카페24 라스트클릭', val: '165.8%', sub: '매체 전환과 분리해 교차 검증' },
      { hi: false, label: '유지 주력 소재 (소재 1)', val: '488.2%', sub: 'CTR 3.8% · 클릭률 1위 소재(232.1%) 대비 2.1배' },
    ],
    body: `
<div class="role-strip">
  <b>내 역할</b>
  <ul>
    <li>카페24 SERA 클릭당 주문금액·이지어드민 최소 재고 기준 광고 SKU 선별</li>
    <li>첫 장면·후킹 카피 기획 및 CapCut 9:16 숏폼 소재 6종 직접 편집</li>
    <li>소재별 Meta 광고세트 단독 집행 및 Meta 전환·카페24 라스트클릭 분리 검증</li>
  </ul>
</div>

<section class="c-sec" id="summary">
  <h2>데이터에서 확인한 반전</h2>
  <p class="story-p">광고에 올릴 상품 기준과 소재별 전환 비교가 없던 상태에서, 최소 재고를 확인한 SKU로 숏폼 6종을 편집해 소규모 테스트 예산으로 광고세트를 나눠 집행했습니다.</p>
  <p class="story-p">클릭률은 소재 3(5.1%)이 가장 높았지만, ROAS는 클릭률 3.8%였던 <em>소재 1(488.2%)</em>이 가장 높았습니다.</p>
</section>

<section class="c-sec" id="creative">
  <h2>대표 소재 3종의 클릭률과 ROAS 비교</h2>
  <div class="tbl-wrap">
    <table class="c-tbl ad-tbl tnum" aria-label="숏폼 광고 3종의 클릭률과 ROAS">
      <thead>
        <tr>
          <th scope="col">대표 소재</th>
          <th scope="col"><img class="ad-thumb" src="../assets/ax/creative-1.jpg" width="182" height="182" alt="귀걸이 착용 클로즈업 숏폼 소재 첫 장면" loading="lazy" data-zoom>소재 1 · 착용 클로즈업</th>
          <th scope="col"><img class="ad-thumb" src="../assets/ax/creative-2.jpg" width="182" height="182" alt="귀걸이 제품 단독 컷 숏폼 소재 첫 장면" loading="lazy" data-zoom>소재 2 · 제품 단독 컷</th>
          <th scope="col"><img class="ad-thumb" src="../assets/ax/creative-3.jpg" width="182" height="182" alt="귀걸이 모델 착용 컷 숏폼 소재 첫 장면" loading="lazy" data-zoom>소재 3 · 모델 착용 컷</th>
        </tr>
      </thead>
      <tbody>
        <tr><th scope="row">클릭률 (CTR)</th><td>3.8%</td><td>3.3%</td><td><strong>5.1% (최고)</strong></td></tr>
        <tr><th scope="row">Meta ROAS</th><td><strong>488.2% (최고)</strong></td><td>287.4%</td><td>232.1%</td></tr>
        <tr><th scope="row">운영 판단</th><td><span class="badge-hi">주력 유지</span></td><td><span class="badge-mut">보조 운영</span></td><td><span class="badge-mut">주력 배분 제외</span></td></tr>
      </tbody>
    </table>
  </div>
  <p class="c-note">6종 중 대표 소재 3종의 첫 장면과 Meta 집계 결과입니다. (썸네일 클릭 시 확대)</p>
</section>

<section class="c-sec" id="decision">
  <h2>운영 판단</h2>
  <ul class="story-pts">
    <li><b class="blk">집행 전 판매 효율과 최소 재고 검증</b>카페24 SERA 클릭당 주문금액 상위 상품 중 이지어드민 최소 재고 기준을 넘는 SKU만 선별해 집행 중 품절을 막았습니다.</li>
    <li><b class="blk">소재 유지·제외 기준 분리</b>클릭률이 가장 높은 소재 3(5.1%)이라도 ROAS(232.1%)가 절반 이하로 떨어지면 주력 배분에서 제외하고, Meta 전환(488.2%)과 카페24 라스트클릭(215.3%)이 함께 확인된 소재 1을 주력으로 유지했습니다.</li>
    <li><b class="blk">매체 전환과 카페24 라스트클릭 분리 관리</b>Meta 전환(327.8%)과 자사몰 라스트클릭(165.8%)을 합산하지 않고 따로 확인해 과대계상 여부를 점검했습니다.</li>
  </ul>
</section>

<section class="c-sec" id="attribution">
  <h2>6종 합산 ROAS 분리 검증 · 실행 과정</h2>
  <p class="c-lead">Meta 전환과 카페24 라스트클릭은 같은 주문이 겹칠 수 있어 아래처럼 분리 표기했습니다.</p>
  <div class="tbl-wrap">
    <table class="c-tbl tnum" aria-label="6종 합산 ROAS 집계 기준 비교">
      <thead><tr><th scope="col">집계 대상</th><th scope="col">Meta 전환 기준</th><th scope="col">카페24 라스트클릭 기준</th></tr></thead>
      <tbody>
        <tr><th scope="row">숏폼 6종 합산 ROAS</th><td><strong>327.8%</strong></td><td><strong>165.8%</strong></td></tr>
      </tbody>
    </table>
  </div>

  <h3>사전 선별 → 제작 → 집행 4단계</h3>
  <ol class="flow-4">
    <li><b>01 발굴</b><em>카페24 SERA</em><span>판매 빈도는 낮고 클릭당 주문금액이 높은 상품 선별</span></li>
    <li><b>02 재고 검증</b><em>이지어드민</em><span>최소 재고 기준 초과 SKU만 선택해 광고 중 품절 차단</span></li>
    <li><b>03 제작</b><em>CapCut</em><span>첫 장면·후킹 카피 기획 후 9:16 숏폼 6종 직접 편집</span></li>
    <li><b>04 집행</b><em>Meta 광고 관리자</em><span>소재별 광고세트 분리 집행 및 전환 매출·광고비 비교</span></li>
  </ol>

  <div class="gal-2" style="margin-top:18px">
    <figure class="proof-fig" style="margin-top:0">
      <img src="../assets/ax/ads-total.jpg" width="418" height="104" alt="2026-08-23부터 11-20까지 소재 6종 합계 ROAS 327.8%, 라스트클릭 165.8% 관리자 화면(금액 가림)" loading="lazy" data-zoom>
      <figcaption><b>6종 합산 검증 화면</b> Meta ROAS 327.8% · 라스트클릭 165.8% (금액 비공개)</figcaption>
    </figure>
    <figure class="proof-fig" style="margin-top:0">
      <img src="../assets/ax/ads-best.jpg" width="418" height="114" alt="주력 소재 1의 Meta ROAS 488.2%, 라스트클릭 215.3%, CTR 3.8% 관리자 화면(금액 가림)" loading="lazy" data-zoom>
      <figcaption><b>주력 유지 소재 1 화면</b> Meta ROAS 488.2% · 라스트클릭 215.3% · CTR 3.8%</figcaption>
    </figure>
  </div>
</section>

<section class="insight-sec" id="insight">
  <p class="insight-k">INSIGHT · 이 사례에서 남긴 기준</p>
  <ul class="insight-ul">
    <li><i>01</i><b>클릭률이 높은 소재와 주문 효율이 높은 소재는 다릅니다.</b>반응 지표(CTR)와 구매 효율(ROAS)이 엇갈릴 때는 라스트클릭까지 확인한 주문 효율 기준으로 예산을 배분합니다.</li>
    <li><i>02</i><b>집행 전 최소 재고 검증이 먼저입니다.</b>효율이 나온 소재가 품절로 끊기지 않도록 집행 전 재고 기준을 먼저 확인했습니다.</li>
  </ul>
</section>

<div class="limit-box" id="limit">
  <b>기준과 한계</b>
  <ul>
    <li><strong>소규모 테스트 예산 · 표본 한계</strong> 2026.08.23–11.20 기간 소규모 테스트 예산으로 6종을 집행한 결과이며, 절대 순위 확정보다 소재 유지·제외 판단에 활용했습니다.</li>
    <li><strong>매체 과대계상 점검</strong> Meta 전환은 조회 후 전환까지 포함돼 카페24 라스트클릭과 주문이 겹칠 수 있어 두 기준을 분리 표기했습니다.</li>
    <li><strong>비공개 범위</strong> 원 단위 광고비·매출 실금액은 NDA로 비공개했습니다.</li>
  </ul>
</div>`,
  },
  {
    id: 'partner',
    num: '04',
    short: '비용 협상 · 시딩',
    mob: '04 협상·시딩',
    title: '월 고정비를 0원으로 낮추고, 유튜브 13채널 협찬을 진행했습니다',
    desc: '더블유아일랜드 · 닥터스텍 · 보조 사례',
    kpiSummary: '외부 솔루션사 월 고정비 전액 면제(0원) · 릴스 18/19건(94.7%) · 유튜브 13채널 무상',
    toolHref: '../ax-guide.html#ax-03',
    toolLabel: 'PPL 관리 도구 체험 →',
    toc: [
      ['negotiation', '파트 1 · 월 고정비 면제'],
      ['seeding', '파트 2 · 무상 협업·시딩'],
      ['comm', '커뮤니케이션 증빙'],
      ['insight', '남긴 기준 (Insight)'],
      ['limit', '기준과 한계'],
    ],
    prev: { href: 'meta.html', label: '← 이전 사례 · 03 Meta 숏폼 광고' },
    next: { href: '../ax-guide.html', label: 'AI 운영 도구 3종 체험하기 →' },
    kpis: [
      { hi: true, label: '외부 솔루션사 월 고정비', val: '50% 인하 → 0원', sub: '2단계 재계약 협의 · 실 발송비 별도' },
      { hi: false, label: '인스타 무상 협업 릴스', val: '18 / 19건 (94.7%)', sub: '누적 조회 18.2만 회 · 대표 릴스 13.8만' },
      { hi: false, label: '스포츠 유튜브 무상 협찬', val: '13채널 전원 무상', sub: '표기 6편 누적 조회 4.9만 회' },
    ],
    body: `
<div class="role-strip">
  <b>내 역할</b>
  <ul>
    <li>외부 솔루션사 2단계 재계약 조건 협의(월 고정비 50% 인하 → 전액 면제)</li>
    <li>뷰티 인플루언서 60명 1:1 DM 제안·응답 연동 시트 추적(19명 확정 → 릴스 18건)</li>
    <li>스포츠 유튜브 13채널 발굴·무상 협찬 및 PPL 53건 통합 관리</li>
  </ul>
</div>

<section class="c-sec" id="negotiation">
  <span class="part-badge">PART 1 · 더블유아일랜드</span>
  <h2>외부 솔루션사 월 고정비 2단계 협상 · 전액 면제</h2>
  <p class="story-p">운영 예산이 축소된 상황에서, 사용량과 무관하게 매월 고정으로 나가는 솔루션 월 고정비가 가장 큰 부담이었습니다.</p>
  <ul class="story-pts">
    <li><b class="blk">1단계 · 실무 신뢰 축적 후 월 고정비 50% 인하</b>꾸준한 실무 협업과 빠른 피드백으로 파트너사와 신뢰를 먼저 쌓은 뒤 1차 인하 조건에 합의했습니다.</li>
    <li><b class="blk">2단계 · 예산 축소 근거 공유 후 전액 면제(0원) 합의</b>재계약 직전 예산 축소 근거를 정리해 다시 협의했고, 파트너사의 장기 협력 결정으로 월 고정비 <em>전액 면제(0원 · 실 발송비 별도)</em> 조건을 확정했습니다.</li>
  </ul>

  <h3>협상 단계별 계약 조건</h3>
  <div class="tbl-wrap">
    <table class="c-tbl tnum" aria-label="협상 단계별 계약 조건">
      <thead><tr><th scope="col">구분</th><th scope="col">기존 계약</th><th scope="col">1차 협의</th><th scope="col">2차 재계약</th></tr></thead>
      <tbody>
        <tr><th scope="row">월 고정비</th><td>정가 과금</td><td><strong>50% 인하</strong></td><td><strong>전액 면제 (0원)</strong></td></tr>
      </tbody>
    </table>
  </div>
  <blockquote class="c-quote">
    “바쁘신 와중에 운영을 늘 신경 써주신 점을 잘 알고 있어, <b>장기 협력을 위해 월 고정비 무상 지원을 이어가기로</b> 결정했습니다.”
    <cite>외부 솔루션사 파트너 회신 (업체명·협상 시점·실금액 NDA 비공개)</cite>
  </blockquote>
</section>

<section class="c-sec part-sep" id="seeding">
  <span class="part-badge">PART 2 · 닥터스텍 (2025.04 – 07)</span>
  <h2>뷰티 인플루언서 무상 협업 &amp; 스포츠 유튜브 13채널 협찬</h2>
  <p class="story-p">무상 시딩은 제품 수령에 동의한 인원만 세면 실제 게시 누락을 놓치기 쉽고, 반대로 게시 의무를 강하게 요구하면 응답률 자체가 떨어집니다.</p>
  <ul class="story-pts">
    <li><b class="blk">부담을 낮춘 1:1 소통과 주간 리마인드</b>"올려야 하나요?" 질문에 부담 없이 써보시라고 답하며 문턱을 낮추고, 응답 자동 연동 시트와 주간 리마인드로 미게시 인원만 챙겨 확정 19명 중 <em>18건 릴스 게시(94.7%)</em>를 확보했습니다.</li>
    <li><b class="blk">스포츠 유튜브 13채널 무상 협찬</b>러닝·축구·바이크 60여 채널을 발굴해 1:1 메일로 제안했고, <em>13채널 전원 무상 협찬</em>을 진행했습니다.</li>
  </ul>

  <div class="partner-2">
    <figure>
      <img src="../assets/deck/influencer-reel-top.jpg?v=masked" width="230" height="355" alt="조회수 13.8만 회를 기록한 뷰티 디바이스 사용 릴스" loading="lazy" data-zoom>
      <figcaption>인스타그램 릴스 18건 · 누적 18.2만 회 (대표 13.8만)</figcaption>
    </figure>
    <figure>
      <img src="../assets/deck/portfolio-14.jpg" width="622" height="700" alt="스포츠 채널 유튜브 협찬 영상" loading="lazy" data-zoom>
      <figcaption>스포츠 유튜브 13채널 무상 협찬 · 표기 6편 누적 4.9만 회</figcaption>
    </figure>
  </div>
</section>

<section class="c-sec" id="comm">
  <h2>커뮤니케이션 증빙</h2>
  <div class="gal-2">
    <figure class="proof-fig" style="margin-top:0">
      <img src="../assets/deck/influencer-dm.jpg" width="1370" height="628" alt="업로드 의무를 묻는 인플루언서에게 부담 없이 사용해달라고 답한 뒤 자발적 게시 약속을 받은 DM" loading="lazy" data-zoom>
      <figcaption><b>부담을 낮춘 제안 → 자발적 게시 약속</b> “올려야 하나요?” 질문에 부담을 덜어주는 답장 후 당일 “게시물 업로드도 진행하겠습니다” 회신 확보.</figcaption>
    </figure>
    <figure class="proof-fig" style="margin-top:0">
      <img src="../assets/deck/influencer-feedback.png" width="574" height="102" alt="협업해본 담당자 중 제일 친절했다며 재협업을 요청한 인플루언서 메시지" loading="lazy" data-zoom>
      <figcaption><b>재협업 요청 피드백</b> “협업해본 담당자 중 제일 친절” 피드백 및 다음 캠페인 제안 요청 확보.</figcaption>
    </figure>
  </div>

  <details class="deep-box">
    <summary>더블유아일랜드(wbL · 비브아) 협업 확장 운영 내역 보기</summary>
    <div class="deep-body">
      <ul class="deep-ul">
        <li><b>사전 검수</b>13인 업로드 전 사전검수를 진행해 필수 장면이 빠진 5건 보완 요청</li>
        <li><b>2차 확산</b>섭외한 협업 영상을 회사 Meta 2차 광고 소재로 집행하고 공식 계정 리포스트 제안</li>
        <li><b>통합 추적</b>PPL 53건의 승인·계약·지급·정산 일정을 PPL 관리 대시보드로 한 화면 관리</li>
      </ul>
    </div>
  </details>
  <a class="tool-cta" href="../ax-guide.html#ax-03">PPL 관리 대시보드 체험하기 →</a>
</section>

<section class="insight-sec" id="insight">
  <p class="insight-k">INSIGHT · 이 사례에서 남긴 기준</p>
  <ul class="insight-ul">
    <li><i>01</i><b>파트너 비용 협상은 평소 신뢰와 구체적 예산 근거가 조건 합의를 만듭니다.</b>실무 협업 신뢰를 바탕으로 50% 인하에 이어 월 고정비 0원 합의를 끌어냈습니다.</li>
    <li><i>02</i><b>무상 협업은 의무 강요보다 부담을 낮춘 소통과 추적 루틴이 실제 게시로 이어집니다.</b>응답 연동 시트와 주간 리마인드로 94.7% 게시와 재협업 요청을 함께 확보했습니다.</li>
  </ul>
</section>

<div class="limit-box" id="limit">
  <b>기준과 한계</b>
  <ul>
    <li><strong>고정비·발송비 구분</strong> 월 고정비 전액 면제 조건이며 실제 메시지 발송비는 별도 과금됩니다(업체명·협상 시점·실금액 NDA 비공개).</li>
    <li><strong>조회수 해석 기준</strong> 확인된 값 기준(릴스 18건 18.2만 · 유튜브 표기 6편 4.9만)이며 직접 매출 성과로 확대 해석하지 않았습니다.</li>
  </ul>
</div>`,
  },
];

function renderTopbar(depth, activeCases = true) {
  return `<header class="topbar" aria-label="상단 탐색">
  <div class="topbar-in">
    <a class="brand" href="${depth}index.html">남귀현 <span>자사몰 · CRM · 자동화</span></a>
    <nav class="nav" aria-label="주요 메뉴">
      <a href="${depth}detail.html"${activeCases ? ' aria-current="page"' : ''}>사례</a>
      <a href="${depth}ax-guide.html" class="hide-m">자동화</a>
      <a href="${depth}index.html#career">경력</a>
      <a href="${depth}deck.html" class="hide-m">10장 덱</a>
      <a href="${depth}index.html#contact" class="hide-m">연락처</a>
      <a href="${depth}assets/nam-gwihyeon-portfolio.pdf" class="nav-pdf" download>PDF ↓</a>
    </nav>
  </div>
</header>`;
}

function renderCasePage(c, cssVer) {
  const sideCases = CASES.map(
    (x) => `<li><a href="${x.id}.html"${x.id === c.id ? ' class="on" aria-current="page"' : ''}><i>${x.num}</i>${x.short}</a></li>`
  ).join('');
  const mobCases = CASES.map(
    (x) => `<a href="${x.id}.html"${x.id === c.id ? ' class="on" aria-current="page"' : ''}>${x.mob}</a>`
  ).join('');
  const tocItems = c.toc
    .map(([id, label], i) => `<li><a href="#${id}"${i === 0 ? ' class="on"' : ''}>${label}</a></li>`)
    .join('');
  const kpiCards = c.kpis
    .map(
      (k) => `<div class="kpi-c${k.hi ? ' hi' : ''}"><small>${k.label}</small><strong>${k.val}</strong><span>${k.sub}</span></div>`
    )
    .join('');

  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${c.num} ${c.short} · 남귀현 포트폴리오</title>
<meta name="description" content="${c.title} · ${c.kpiSummary}">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="../assets/cases.css?v=${cssVer}">
</head>
<body>
<a class="skip" href="#main">본문으로 건너뛰기</a>
${renderTopbar('../', true)}
<div class="mob-bar" aria-label="사례 이동">
  <div class="mob-bar-in">
    <a class="back-m" href="../index.html#cases">← 메인</a>
    ${mobCases}
  </div>
</div>

<div class="case-shell">
  <aside class="case-side" aria-label="사례 탐색">
    <a class="side-back" href="../index.html#cases">← 메인 요약으로</a>
    <p class="side-lbl">대표 사례 (4)</p>
    <ul class="side-cases">${sideCases}</ul>
    <p class="side-lbl">이 사례 목차</p>
    <ul class="side-toc">${tocItems}</ul>
    <div class="side-tool"><a href="${c.toolHref}"><span>${c.toolLabel.replace(' →', '')}</span><span>→</span></a></div>
  </aside>

  <main id="main" class="case-main">
    <p class="case-crumb">대표 사례 ${c.num} / 04 · ${c.short}</p>
    <h1 class="case-h1">${c.title}</h1>
    <p class="case-sub">${c.desc}</p>

    <div class="kpi-3 tnum">${kpiCards}</div>

    ${c.body}

    <nav class="case-pager" aria-label="이전·다음 사례">
      <a class="prev" href="${c.prev.href}">${c.prev.label}</a>
      <a class="next" href="${c.next.href}">${c.next.label}</a>
    </nav>
  </main>
</div>

<dialog class="lb" id="img-lb" aria-label="증빙 이미지 크게 보기">
  <div class="lb-in">
    <div class="lb-bar"><span id="lb-cap">증빙 화면</span><button type="button" id="lb-close">닫기 (ESC)</button></div>
    <img class="lb-img" id="lb-img" alt="">
  </div>
</dialog>

<script>
(function(){
  var links=[].slice.call(document.querySelectorAll('.side-toc a'));
  if(links.length&&'IntersectionObserver' in window){
    var map={};
    links.forEach(function(a){var id=a.getAttribute('href').slice(1);var el=document.getElementById(id);if(el)map[id]={a:a,el:el};});
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting&&map[e.target.id]){links.forEach(function(x){x.classList.remove('on');});map[e.target.id].a.classList.add('on');}});
    },{rootMargin:'-16% 0px -68% 0px',threshold:0});
    Object.keys(map).forEach(function(k){io.observe(map[k].el);});
  }
  var dlg=document.getElementById('img-lb'),imgEl=document.getElementById('lb-img'),capEl=document.getElementById('lb-cap'),btn=document.getElementById('lb-close');
  if(!dlg||!dlg.showModal)return;
  document.querySelectorAll('[data-zoom]').forEach(function(im){
    im.addEventListener('click',function(){
      imgEl.src=im.currentSrc||im.src;
      imgEl.alt=im.alt||'';
      capEl.textContent=im.alt||'증빙 화면';
      dlg.showModal();
    });
  });
  btn.addEventListener('click',function(){dlg.close();});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
})();
</script>
</body>
</html>`;
}

function renderDetailHub(cssVer) {
  const cards = CASES.map(
    (c) => `<a class="hub-card" href="cases/${c.id}.html">
      <small>CASE ${c.num} · ${c.short}</small>
      <strong>${c.title}</strong>
      <p>${c.kpiSummary}</p>
      <span>사례 ${c.num} 상세·증빙 보기 →</span>
    </a>`
  ).join('\n    ');

  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>대표 사례 4건 · 남귀현 포트폴리오</title>
<meta name="description" content="친구톡 CRM, 자사몰 프로모션, Meta 숏폼 광고, 파트너 협상·시딩까지 사례별 상세 실행 과정과 실제 증빙을 확인할 수 있습니다.">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="assets/cases.css?v=${cssVer}">
<script>
(function(){
  var routes={
    '#case-crm':'cases/crm.html',
    '#case-01':'cases/crm.html',
    '#case-02':'cases/crm.html',
    '#case-promo':'cases/promo.html',
    '#case-03':'cases/promo.html',
    '#case-perf':'cases/meta.html',
    '#case-05':'cases/meta.html',
    '#case-ugc':'cases/partner.html#negotiation',
    '#case-04':'cases/partner.html#negotiation',
    '#case-seeding':'cases/partner.html#seeding',
    '#ax':'ax-guide.html',
    '#ax-01':'ax-guide.html#ax-01',
    '#ax-02':'ax-guide.html#ax-02',
    '#ax-03':'ax-guide.html#ax-03',
    '#job-1':'index.html#career',
    '#profile':'index.html#career',
    '#about':'index.html#career',
    '#tools':'index.html#cases',
    '#docs':'index.html#contact',
    '#contact':'index.html#contact'
  };
  function route(){
    var h=(location.hash||'').toLowerCase();
    if(h&&routes[h])location.replace(routes[h]);
  }
  route();
  window.addEventListener('hashchange',route);
})();
</script>
</head>
<body>
<a class="skip" href="#main">본문으로 건너뛰기</a>
${renderTopbar('', true)}
<main id="main" class="hub-wrap">
  <span id="projects" aria-hidden="true"></span>
  <span id="case-crm" aria-hidden="true"></span>
  <span id="case-promo" aria-hidden="true"></span>
  <span id="case-perf" aria-hidden="true"></span>
  <span id="case-ugc" aria-hidden="true"></span>
  <span id="case-seeding" aria-hidden="true"></span>
  <span id="ax" aria-hidden="true"></span>
  <span id="job-1" aria-hidden="true"></span>
  <span id="profile" aria-hidden="true"></span>
  <span id="about" aria-hidden="true"></span>
  <span id="tools" aria-hidden="true"></span>
  <span id="docs" aria-hidden="true"></span>
  <header class="hub-hd">
    <p class="k">CASE STUDIES · 01 – 04</p>
    <h1>대표 사례 4건 · 심층 증빙</h1>
    <p class="s">각 사례를 독립 페이지로 정리했습니다. 성과 비교표, 발급 동선 도식, 소재 비교표, 실제 캡처와 기준·한계를 한 건씩 집중해서 보실 수 있습니다.</p>
  </header>
  <div class="hub-grid">
    ${cards}
  </div>
  <div class="hub-foot">
    <span>경력·역량 요약은 메인에서, AI 운영 도구 3종은 체험 페이지에서 바로 확인하실 수 있습니다.</span>
    <div><a href="index.html">← 메인 요약</a> &nbsp;·&nbsp; <a href="ax-guide.html">AI 도구 3종 체험 →</a> &nbsp;·&nbsp; <a href="assets/nam-gwihyeon-portfolio.pdf" download>10장 PDF ↓</a></div>
  </div>
</main>
</body>
</html>`;
}

export async function buildCases() {
  await mkdir('site/cases', { recursive: true });
  const cssVer = createHash('md5').update(await readFile('site/assets/cases.css')).digest('hex').slice(0, 8);
  await Promise.all([
    ...CASES.map((c) => writeFile(`site/cases/${c.id}.html`, renderCasePage(c, cssVer))),
    writeFile('site/detail.html', renderDetailHub(cssVer)),
  ]);
}
