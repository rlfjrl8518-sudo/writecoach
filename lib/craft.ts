/* ═══════════════════════════════════════════════════════════════
   작법 노트 — 글쓰기 기법 모음
   ───────────────────────────────────────────────────────────────
   인스타그램 @normalpoet_kch(시쓰는 충하)의 작법 게시물(2025–2026)을 읽고
   기법만 뽑아 내 말로 정리했다. 원문 문장·가사는 옮기지 않았고, 각 항목에 원 게시물 링크를 단다.
═══════════════════════════════════════════════════════════════ */

export interface Craft {
  id: string;
  theme: string;
  title: string;
  /** 원리 — 왜 이렇게 쓰는가 */
  idea: string;
  /** 해 보는 순서 */
  steps: string[];
  /** 오늘 써 볼 것 */
  practice: string;
  sources: { label: string; url: string }[];
}

export const CRAFT_CREDIT = { name: '시쓰는 충하', handle: '@normalpoet_kch', url: 'https://www.instagram.com/normalpoet_kch/' };

export const CRAFTS: Craft[] = [
  {
    id: "feel-change", theme: "감정을 장면으로", title: "감정 대신 달라진 것을 쓴다",
    idea: "마음의 크기는 꾸밈말을 늘려서는 전해지지 않는다. 그 마음 때문에 바뀐 시간·풍경·습관을 보여 주면 독자가 크기를 잰다.",
    steps: ["감정의 대상을 하나 정한다", "그 대상을 만나기 전과 후로 달라진 것을 세 가지 적는다", "감정 단어 없이 그 변화만으로 쓴다"],
    practice: "누군가 때문에 달라진 내 일상 하나를 써 보세요.",
    sources: [{ label: "성시경 「너의 모든 순간」", url: "https://www.instagram.com/p/Dgwups0GFKj/" }, { label: "성시경의 사랑 노래는", url: "https://www.instagram.com/p/DgMrhFTGKwk/" }, { label: "G-DRAGON 「Missing You」", url: "https://www.instagram.com/p/Deq1VL8GIp-/" }],
  },
  {
    id: "feel-evidence", theme: "감정을 장면으로", title: "감정 단어 자리에 물증 하나",
    idea: "'행복했다', '긴장됐다'는 감정을 요약한 말이다. 요약을 지우고 그 감정이 남긴 흔적 하나를 놓으면 독자가 직접 느낀다. 다만 글 전체를 장면으로 만들 필요는 없다. 심장이 되는 두세 곳이면 된다.",
    steps: ["감정 단어에 표시한다", "그 순간 눈·손·귀에 남은 흔적 하나를 떠올린다", "감정 단어를 지우고 그 흔적을 놓는다"],
    practice: "'너무 떨렸다'를 지우고, 떨림의 물증 하나로 바꿔 쓰세요.",
    sources: [{ label: "행복했다고 썼는데", url: "https://www.instagram.com/p/DbP9xLimHst/" }, { label: "슬프다고 썼는데", url: "https://www.instagram.com/p/DZmxs2UGI5g/" }],
  },
  {
    id: "feel-vessel", theme: "감정을 장면으로", title: "풍경을 먼저 놓고 감정은 나중에",
    idea: "감정은 형태가 없어서 담을 그릇이 없으면 흘러가 버린다. 풍경이 그 그릇이다. 감정을 먼저 말하면 독자는 장면 밖에 서고, 풍경을 먼저 놓으면 장면 안에 선다.",
    steps: ["감정이 가장 컸던 순간의 장소를 떠올린다", "그 장소의 풍경을 두세 문장으로 먼저 쓴다", "감정은 마지막에 짧게, 혹은 쓰지 않는다"],
    practice: "외로웠던 날을 '외로웠다' 없이, 창밖 풍경부터 써 보세요.",
    sources: [{ label: "그날 나는 몹시 외로웠다", url: "https://www.instagram.com/p/Db0A4yHGPMa/" }, { label: "존박", url: "https://www.instagram.com/p/DfZLqQGgR4V/" }, { label: "G-DRAGON 「1년 정거장」", url: "https://www.instagram.com/p/DfWmxdnmJ3N/" }],
  },
  {
    id: "feel-action", theme: "감정을 장면으로", title: "감정을 행동으로, 말과 행동은 어긋나게",
    idea: "사람의 말과 행동은 자주 일치하지 않는다. '괜찮다'고 말하며 손을 떨게 하면 감정이 입체가 된다. 상처를 설명하지 말고 상처 입은 사람이 하는 일을 쓴다.",
    steps: ["인물이 숨기고 싶은 감정을 정한다", "그 감정과 반대되는 말을 한 줄 준다", "말과 어긋나는 행동 하나를 붙인다"],
    practice: "괜찮다고 말하는 사람의 손을 써 보세요.",
    sources: [{ label: "G-DRAGON 「삐딱하게」", url: "https://www.instagram.com/p/DeoQfBfGP8T/" }, { label: "로이킴", url: "https://www.instagram.com/p/DfElNx9k3zp/" }, { label: "유진 초이 대사", url: "https://www.instagram.com/p/DdD1d0hGFRs/" }, { label: "AKMU 작법 시리즈를 마무리하며", url: "https://www.instagram.com/p/DghR5NJmK2h/" }],
  },
  {
    id: "feel-object", theme: "감정을 장면으로", title: "사물에 마음을 맡긴다",
    idea: "'빈 컵을 보니 외로웠다'에서 외로운 건 나다. 그 감정을 컵에게 넘기면 시가 된다. 내가 물러난 만큼 사물이 앞으로 나온다.",
    steps: ["마음이 닿았던 사물 하나를 고른다", "그 사물이 지나온 시간을 상상한다", "나는 빼고 사물이 무엇을 하는지만 쓴다"],
    practice: "식탁 위 물건 하나에게 오늘의 기분을 맡겨 보세요.",
    sources: [{ label: "중경삼림 경찰 663 대사", url: "https://www.instagram.com/p/DgetDc5GKNJ/" }, { label: "사물을 소재로 시 쓰기", url: "https://www.instagram.com/p/DcdNjiVmJo0/" }, { label: "김애란", url: "https://www.instagram.com/p/Dc0Ys-xGCfh/" }],
  },
  {
    id: "feel-place", theme: "감정을 장면으로", title: "감정을 장소에, 시간을 공간에 남긴다",
    idea: "그리움이나 기다림처럼 보이지 않는 마음도 머무는 장소를 주면 선명해진다. 기억을 방으로, 기다림을 정거장으로 바꾸는 식이다.",
    steps: ["감정 하나를 정한다", "그 감정이 사는 장소를 하나 지어 준다", "그 장소의 생김새와 날씨를 쓴다"],
    practice: "기다림이 사는 방을 하나 묘사해 보세요.",
    sources: [{ label: "태양", url: "https://www.instagram.com/p/Ded9XG_GPI3/" }, { label: "G-DRAGON 「1년 정거장」", url: "https://www.instagram.com/p/DfWmxdnmJ3N/" }, { label: "정승환", url: "https://www.instagram.com/p/DeRFa97mJn5/" }, { label: "한로로 「시간을 달리네」", url: "https://www.instagram.com/p/DdV3IMHmD01/" }, { label: "김종완", url: "https://www.instagram.com/p/DeJXBDZGKi6/" }],
  },
  {
    id: "meta-chain", theme: "비유", title: "좋은 비유는 한 문장에서 끝내지 않는다",
    idea: "마음에 드는 비유를 찾았다면 그 이미지 안에서 조금 더 걸어간다. 비유 대상이 가진 성질과 다음 장면까지 따라가면 이야기가 생긴다.",
    steps: ["비유 하나를 쓴다", "그 대상의 성질(온도·무게·수명)을 세 가지 적는다", "그 성질로 다음 두 문장을 이어 쓴다"],
    practice: "'마음은 얼음이다'에서 시작해 녹는 과정까지 따라가 보세요.",
    sources: [{ label: "AKMU 「시간과 낙엽」", url: "https://www.instagram.com/p/DgKGrvtGJR0/" }, { label: "AKMU 「어떻게 이별까지 사랑하겠어, 널 사랑하는 거", url: "https://www.instagram.com/p/DfmDkO6GMOU/" }, { label: "G-DRAGON 「Black」", url: "https://www.instagram.com/p/DfRdOJWmLVc/" }, { label: "마크툽", url: "https://www.instagram.com/p/DgrlCRRmAJt/" }, { label: "한로로", url: "https://www.instagram.com/p/Dc0YzWGGNMs/" }],
  },
  {
    id: "meta-own", theme: "비유", title: "닳은 비유 대신 내 일상에서 만든 비유",
    idea: "'강물 같은 눈물', '화살 같은 시간'은 너무 많이 쓰여서 독자가 읽기 전에 안다. 내가 자주 보는 것, 직접 겪은 것에서 비유를 끌어오면 아무도 쓰지 않은 비유가 된다.",
    steps: ["글에서 익숙한 비유를 찾는다", "내 일·동네·습관에서 같은 성질을 가진 것을 찾는다", "작동하는 원리가 닮은 쪽으로 바꾼다"],
    practice: "외로움을 내 출근길에서 본 사물로 비유해 보세요.",
    sources: [{ label: "눈물이 강물처럼 흘렀다", url: "https://www.instagram.com/p/Dahtam6mHVd/" }],
  },
  {
    id: "meta-scale", theme: "비유", title: "이미지의 크기를 넓혀 간다",
    idea: "가까운 몸의 이미지에서 시작해 주변 풍경, 먼 우주까지 넓히면 독자가 느끼는 마음의 크기도 함께 커진다.",
    steps: ["가장 가까운 이미지(숨결·손)로 시작한다", "주변 풍경으로 넓힌다", "가장 먼 이미지 하나로 끝낸다"],
    practice: "한 사람의 웃음에서 시작해 하늘까지 넓혀 써 보세요.",
    sources: [{ label: "성시경 「너의 모든 순간」", url: "https://www.instagram.com/p/Dgwups0GFKj/" }],
  },
  {
    id: "meta-body", theme: "비유", title: "추상을 몸으로 만든다",
    idea: "시간·기억·불안처럼 보이지 않는 것에 몸을 주면 걸어 다니고 숨을 쉰다. 감정이 남긴 흔적을 몸에 새기는 것도 같은 방법이다.",
    steps: ["추상명사 하나를 고른다", "그것에 손발이나 표정을 준다", "그것이 하는 행동 하나를 쓴다"],
    practice: "불안이 내 방에서 하는 일을 써 보세요.",
    sources: [{ label: "AKMU 「시간과 낙엽」", url: "https://www.instagram.com/p/DgKGrvtGJR0/" }, { label: "G-DRAGON 「This Love」", url: "https://www.instagram.com/p/DfHKEwSk2qc/" }],
  },
  {
    id: "meta-return", theme: "비유", title: "처음의 비유를 끝에서 다시 부른다",
    idea: "첫머리에 놓은 이미지를 마지막에 다시 불러오면 글이 닫히면서도 의미가 한 겹 더 쌓인다.",
    steps: ["첫 문단에 이미지 하나를 심는다", "가운데서는 잠시 잊는다", "마지막 문장에서 달라진 모습으로 다시 꺼낸다"],
    practice: "첫 문장의 사물을 마지막 문장에 다른 상태로 다시 등장시켜 보세요.",
    sources: [{ label: "중경삼림 경찰 663 대사", url: "https://www.instagram.com/p/DgetDc5GKNJ/" }],
  },
  {
    id: "meta-hide", theme: "비유", title: "비유하고 있다는 사실을 숨긴다 (제유·환유)",
    idea: "'입이 하나 늘었다'(일부로 전체), '청와대가 발표했다'(곁에 있는 것으로 대신)처럼 바꿔 부르면 비유가 자연스럽게 숨는다. 의인법은 한 단락에 하나면 충분하다.",
    steps: ["대상의 일부나 곁에 있는 것을 찾는다", "그것으로 대상을 불러 본다", "의인화는 한 단락에 한 번만 쓴다"],
    practice: "'커피잔이 있었다'를 사물이 하는 행동으로 바꿔 보세요.",
    sources: [{ label: "우리 집에 입이 하나 늘었다", url: "https://www.instagram.com/p/DbfagfdmEhj/" }, { label: "비가 내렸다와", url: "https://www.instagram.com/p/DaufYRWmPGI/" }],
  },
  {
    id: "rep-key", theme: "반복과 변주", title: "반복하되 핵심어 하나만 바꾼다",
    idea: "같은 문장 구조를 다시 쓰면서 단어 하나만 바꾸면, 반복 덕분에 작은 변화가 크게 보인다. 감정의 이동을 보여 주기 좋다.",
    steps: ["핵심 문장 하나를 정한다", "글 뒷부분에서 같은 구조로 다시 쓴다", "단어 하나만 바꿔 마음이 옮겨 간 것을 보여 준다"],
    practice: "'빈틈없이 ○○했다'를 두 번 쓰되, 두 번째는 다른 감정으로 바꿔 보세요.",
    sources: [{ label: "성시경 「너의 모든 순간」", url: "https://www.instagram.com/p/Dgwups0GFKj/" }, { label: "AKMU 「시간과 낙엽」", url: "https://www.instagram.com/p/DgKGrvtGJR0/" }, { label: "Day6 영케이", url: "https://www.instagram.com/p/DfwWxNcmLTD/" }, { label: "G-DRAGON 「무제」", url: "https://www.instagram.com/p/DeTqI1OGFPV/" }],
  },
  {
    id: "rep-flip", theme: "반복과 변주", title: "같은 진술을 조금씩 뒤집는다",
    idea: "같은 말을 반복할 때마다 조금씩 어긋나게 하면 독자는 화자가 숨기던 것을 알아챈다. 마지막 고백 하나로 앞의 말을 전부 뒤집을 수도 있다.",
    steps: ["화자의 첫 주장을 한 문장으로 쓴다", "반복할 때마다 한 부분씩 바꾼다", "마지막에 앞의 말을 뒤집는 고백을 둔다"],
    practice: "'괜찮아'를 세 번 쓰고, 세 번째에 진심이 새어 나오게 해 보세요.",
    sources: [{ label: "한로로 「용의자」", url: "https://www.instagram.com/p/DdbAsuomC2c/" }, { label: "G-DRAGON 「소년이여」", url: "https://www.instagram.com/p/De1IeMomLe8/" }, { label: "먼데이 키즈", url: "https://www.instagram.com/p/DhCwPt_mM_2/" }],
  },
  {
    id: "rep-again", theme: "반복과 변주", title: "같은 대상을 다른 시선으로 다시 세운다",
    idea: "한 번 쓴 대상을 반대 시선이나 다른 시간에서 다시 바라보면, 대상은 그대로인데 의미가 달라진다.",
    steps: ["대상 하나를 한 시선으로 쓴다", "시간이나 입장을 바꾼다", "같은 대상을 다시 쓴다"],
    practice: "어릴 때 무서웠던 것을 지금의 눈으로 다시 써 보세요.",
    sources: [{ label: "AKMU 작법 시리즈를 마무리하며", url: "https://www.instagram.com/p/DghR5NJmK2h/" }, { label: "전소연", url: "https://www.instagram.com/p/DfRdRAiE4-1/" }, { label: "AKMU 「DINOSAUR」", url: "https://www.instagram.com/p/Df1gZtUGPZ6/" }],
  },
  {
    id: "para-both", theme: "모순과 역설", title: "반대되는 감정을 나란히 둔다",
    idea: "좋은 마음만 골라 쓴다고 진짜가 되지는 않는다. 잡고 싶은 것과 놓고 싶은 것, 기쁨과 슬픔을 정리하지 말고 함께 두면 사람답다.",
    steps: ["지금 마음에서 서로 반대되는 두 감정을 찾는다", "둘 중 하나를 고르지 않는다", "한 문장 안에 둘을 함께 놓는다"],
    practice: "떠나고 싶으면서 머물고 싶었던 순간을 써 보세요.",
    sources: [{ label: "AKMU 「기쁨, 슬픔, 아름다운 마음」", url: "https://www.instagram.com/p/DfrNNcUGA8D/" }, { label: "G-DRAGON 「니가 뭔데」", url: "https://www.instagram.com/p/De6SEJPmCeI/" }, { label: "G-DRAGON", url: "https://www.instagram.com/p/Dd3VXCHGGLk/" }, { label: "도깨비 김신 대사", url: "https://www.instagram.com/p/DdivBdtGDGy/" }],
  },
  {
    id: "para-words", theme: "모순과 역설", title: "반대 단어를 붙여 정확해진다 (역설·반어)",
    idea: "한 단어로 담기지 않는 감정에는 반대말을 붙인다. '따뜻한 슬픔'처럼. 문장 자체가 모순이면 역설, 문장은 멀쩡한데 뜻이 반대면 반어다. 둘 다 한 편에 하나면 충분하다.",
    steps: ["한 단어로 안 담기는 감정을 찾는다", "반대 성질의 수식어를 붙인다", "한 편에 하나만 남긴다"],
    practice: "'시끄러운 고요' 같은 짝을 하나 만들어 장면에 넣어 보세요.",
    sources: [{ label: "슬프다고 하기엔 뭔가 부족하고", url: "https://www.instagram.com/p/DapV3TsGPlg/" }, { label: "역설과 반어, 헷갈리시나요?", url: "https://www.instagram.com/p/Dbc1sk1mA17/" }],
  },
  {
    id: "para-lie", theme: "모순과 역설", title: "거짓말로 진심을 드러낸다",
    idea: "붙잡고 싶은 마음을 반대로 말하거나, 큰 감정을 오히려 부정하면 독자는 그 뒤의 진심을 더 크게 듣는다.",
    steps: ["진심 한 문장을 적는다", "그 반대를 말하는 대사로 바꾼다", "진심을 들킬 작은 단서 하나를 남긴다"],
    practice: "'보고 싶다'를 '이제 안 보고 싶다'로 써서 진심이 들리게 해 보세요.",
    sources: [{ label: "G-DRAGON 「거짓말」", url: "https://www.instagram.com/p/DfMTmA0mJYN/" }, { label: "허각의 이별 노래는", url: "https://www.instagram.com/p/Df_ziwUmAQX/" }, { label: "미스터 션샤인 구동매 대사", url: "https://www.instagram.com/p/DdyL0i6mOPN/" }],
  },
  {
    id: "para-space", theme: "모순과 역설", title: "한 공간에 어울리지 않는 것을 함께 담는다",
    idea: "어울리지 않는 것을 일부러 붙이면 정답에서 조금 벗어난 세계가 생기고, 독자는 그 낯섦에서 멈춘다.",
    steps: ["장소 하나를 정한다", "그곳에 어울리지 않는 사물이나 계절을 들인다", "그 어긋남이 만드는 감정을 쓴다"],
    practice: "겨울 바다에 여름 물건 하나를 놓아 보세요.",
    sources: [{ label: "성시경 「거리에서」", url: "https://www.instagram.com/p/DhFU_r1DOAC/" }, { label: "한로로 「0+0」", url: "https://www.instagram.com/p/DcsqYUmGMIl/" }, { label: "한로로 「하루살이」", url: "https://www.instagram.com/p/Dck77dkmNaT/" }, { label: "여름 코코아 겨울 수박도", url: "https://www.instagram.com/p/DaKpGNMmMFK/" }],
  },
  {
    id: "fresh-ask", theme: "낯설게 보기", title: "당연한 것에 질문을 붙인다",
    idea: "매일 보는 것은 자동으로 넘겨 버린다. 이름을 지우고 묘사만 남기거나, 익숙한 순서를 뒤집거나, 당연한 행동에 '왜'를 붙이면 독자가 멈춘다.",
    steps: ["매일 하는 행동 하나를 고른다", "그 행동에 '왜'를 붙인다", "답하지 말고 장면으로 남긴다"],
    practice: "버스가 떠난 뒤에도 손을 흔드는 이유를 물어보세요.",
    sources: [{ label: "AKMU 작법 시리즈를 마무리하며", url: "https://www.instagram.com/p/DghR5NJmK2h/" }, { label: "AKMU 「사람들이 움직이는 게」", url: "https://www.instagram.com/p/Df9OtG4mAtn/" }, { label: "매일 보는 것을", url: "https://www.instagram.com/p/DbkkJZGmANs/" }],
  },
  {
    id: "fresh-define", theme: "낯설게 보기", title: "익숙한 단어를 내 기준으로 다시 정의한다",
    idea: "'운명', '집', '어른'처럼 모두가 아는 말을 내 경험으로 다시 정의하면 그 문장은 나만 쓸 수 있다. 남이 붙인 뜻을 다시 쓰는 것도 같다.",
    steps: ["누구나 아는 큰 단어 하나를 고른다", "사전 뜻을 적고 의심한다", "내 경험의 장면으로 다시 정의한다"],
    practice: "'집'을 내 기억 속 장면 하나로 다시 정의해 보세요.",
    sources: [{ label: "캡틴 아메리카 스티브 로저스 대사", url: "https://www.instagram.com/p/DgzTfb6mGwp/" }, { label: "너의 췌장을 먹고 싶어 사쿠라 대사", url: "https://www.instagram.com/p/DfeVPVegSiE/" }, { label: "전소연", url: "https://www.instagram.com/p/DfRdRAiE4-1/" }, { label: "미스터 션샤인 고애신 대사", url: "https://www.instagram.com/p/Dd0wnsTmI8Y/" }, { label: "한로로 「ㅈㅣㅂ」", url: "https://www.instagram.com/p/Dcx0ACGGHNp/" }],
  },
  {
    id: "fresh-seat", theme: "낯설게 보기", title: "자리를 바꾸면 소재가 태어난다",
    idea: "'외투를 버렸다'를 외투의 자리에서 쓰면 이별이 된다. 대상의 자리, 다른 시간, 반대 가치. 이 세 가지만 바꿔도 같은 일이 새 이야기가 된다.",
    steps: ["오늘 한 일 하나를 고른다", "대상·시간·가치 중 하나의 자리로 옮긴다", "그 자리에서 다시 쓴다"],
    practice: "오늘 버린 물건의 입장에서 한 문단 써 보세요.",
    sources: [{ label: "오래된 외투를 버렸다", url: "https://www.instagram.com/p/DcA43d0GGnE/" }],
  },
  {
    id: "fresh-if", theme: "낯설게 보기", title: "엉뚱한 가정이나 '만약'을 던진다",
    idea: "현실에 없는 가정 하나를 던지면 평범한 하루가 이상하고 재미있어진다. 지나간 일에 '만약'을 붙인 뒤 다시 앞으로 걸어가는 방식도 있다.",
    steps: ["평범한 장면 하나를 고른다", "'만약 ○○라면'을 붙인다", "그 가정 속에서 한 장면을 쓴다"],
    practice: "만약 사람들이 거꾸로 걷는다면, 출근길을 써 보세요.",
    sources: [{ label: "AKMU 「사람들이 움직이는 게」", url: "https://www.instagram.com/p/Df9OtG4mAtn/" }, { label: "이창섭", url: "https://www.instagram.com/p/Dfjev9_GI0K/" }, { label: "G-DRAGON 「IF YOU」", url: "https://www.instagram.com/p/DfCAf8FGDu6/" }],
  },
  {
    id: "time-split", theme: "시간", title: "한 사람으로 시간을 나눈다",
    idea: "시간은 보통 날짜로 나누지만, 누군가를 만난 날이 기준이 될 수도 있다. '널 알기 전과 후'처럼 나누면 그 사람의 크기를 따로 설명할 필요가 없다.",
    steps: ["나를 바꾼 사람이나 사건을 정한다", "그 전과 후로 시간을 나눈다", "두 시기의 같은 장면을 비교해 쓴다"],
    practice: "어떤 사람을 알기 전과 후의 같은 장소를 써 보세요.",
    sources: [{ label: "성시경 「너의 모든 순간」", url: "https://www.instagram.com/p/Dgwups0GFKj/" }],
  },
  {
    id: "time-layer", theme: "시간", title: "과거·현재·미래를 겹쳐 쓴다",
    idea: "지나간 마음을 지우지 않고 데리고 걷는 방법이다. 같은 장소에 서로 다른 시간을 겹치거나, 과거의 나에게 말을 걸면 성장이 보인다.",
    steps: ["과거의 장면 하나를 고른다", "지금의 내가 그 장면을 다시 본다", "과거의 나에게 한마디 건넨다"],
    practice: "열 살의 나에게 지금의 내가 말을 거는 장면을 써 보세요.",
    sources: [{ label: "이창섭", url: "https://www.instagram.com/p/Dfjev9_GI0K/" }, { label: "G-DRAGON 「소년이여」", url: "https://www.instagram.com/p/De1IeMomLe8/" }, { label: "정승환", url: "https://www.instagram.com/p/DeRFa97mJn5/" }, { label: "한로로 「시간을 달리네」", url: "https://www.instagram.com/p/DdV3IMHmD01/" }, { label: "한로로 「놀이터」", url: "https://www.instagram.com/p/DdQtic4mOoQ/" }],
  },
  {
    id: "time-late", theme: "시간", title: "뜻을 늦게 알려 준다",
    idea: "처음에는 평범한 말이 끝에서 다른 뜻으로 아파질 때 오래 남는다. 아직 말할 수 없는 사실을 일상적인 말 속에 숨겨 둔다.",
    steps: ["마지막에 밝힐 사실을 정한다", "앞부분에 평범한 말 한 줄로 숨겨 둔다", "끝에서 그 말을 다시 떠올리게 한다"],
    practice: "'또 보자'가 마지막에 다르게 읽히는 짧은 글을 써 보세요.",
    sources: [{ label: "나는 내일, 어제의 너와 만난다", url: "https://www.instagram.com/p/Df4FIsBAaTR/" }, { label: "영화 파이란, 파이란의 편지 속", url: "https://www.instagram.com/p/DfJuzh1mF4y/" }],
  },
  {
    id: "time-end", theme: "시간", title: "끝을 시작으로 바꾼다",
    idea: "이별이나 끝난 일을 마침표로 두지 않고 다음 이야기의 출발점으로 바꾸면, 떠난 자리에서도 이야기가 이어진다.",
    steps: ["끝난 일 하나를 정한다", "그 끝 다음 날을 쓴다", "끝 덕분에 시작된 것 하나를 찾는다"],
    practice: "무언가 끝난 다음 날 아침을 써 보세요.",
    sources: [{ label: "성시경 「희재」", url: "https://www.instagram.com/p/Dg9mocIGKxG/" }],
  },
  {
    id: "view-subject", theme: "시점과 문체", title: "주어를 바꾸면 보이는 것이 바뀐다",
    idea: "'그는 나를 떠났다'는 사건이 보이고 '나는 남겨졌다'는 감정이 보인다. 다만 대부분의 피동은 의도가 아니라 습관이니, 피동을 쓸 때마다 이유를 묻는다.",
    steps: ["같은 사건을 능동과 피동으로 써 본다", "어느 쪽이 내 마음에 맞는지 고른다", "습관으로 쓴 피동은 고친다"],
    practice: "떠난 사람과 남은 사람, 두 주어로 같은 장면을 써 보세요.",
    sources: [{ label: "성시경 「희재」", url: "https://www.instagram.com/p/Dg9mocIGKxG/" }, { label: "그는 나를 떠났다", url: "https://www.instagram.com/p/Db-UD0gmGvP/" }],
  },
  {
    id: "view-person", theme: "시점과 문체", title: "인칭과 문체로 독자가 설 자리를 정한다",
    idea: "1인칭은 함께 느끼게, 2인칭은 독자를 주인공으로, 3인칭은 한 발 물러서게 한다. 경어체는 독자에게 묻고 평어체는 스스로에게 묻는다. 과거형은 장면 밖에, 현재형은 장면 안에 독자를 세운다.",
    steps: ["써 둔 글의 인칭·문체·시제를 확인한다", "하나만 바꿔 다시 쓴다", "독자가 서는 자리가 어떻게 바뀌는지 비교한다"],
    practice: "써 둔 글 한 단락을 현재형으로 바꿔 보세요.",
    sources: [{ label: "같은 장면을 세 가지로 써봤습니다", url: "https://www.instagram.com/p/DaXXm3pGP_O/" }, { label: "익숙해진 걸까요, 아니면 포기한 걸까요", url: "https://www.instagram.com/p/DbptpcVmCIv/" }, { label: "과거형은 독자를 그 장면 밖에 세워두고", url: "https://www.instagram.com/p/Da2NwwymBVH/" }],
  },
  {
    id: "view-speaker", theme: "시점과 문체", title: "감정보다 화자를 먼저 만든다",
    idea: "같은 그리움도 누가 말하느냐에 따라 다르다. 화자의 나이·직업·습관을 먼저 정하면 사소한 디테일이 저절로 감정을 보여 준다.",
    steps: ["화자를 한 문장으로 소개한다", "그 사람만 알아챌 디테일을 두 개 정한다", "그 디테일로 감정을 보여 준다"],
    practice: "야간 편의점 직원이 화자인 그리움을 써 보세요.",
    sources: [{ label: "김이나", url: "https://www.instagram.com/p/DdOIqiJGIiQ/" }],
  },
  {
    id: "char-voice", theme: "대사와 인물", title: "인물에게 자기만의 언어를 준다",
    idea: "좋은 대사는 멋있는 말보다 '이 사람이라면 정말 이렇게 말하겠다' 싶은 말이다. 인물이 속한 세계의 단어, 말버릇, 엉뚱하게 받아치는 방식이 캐릭터를 세운다.",
    steps: ["인물의 직업·세계를 정한다", "그 세계에서만 쓰는 단어 세 개를 고른다", "평범한 상황을 그 단어로 말하게 한다"],
    practice: "요리사가 이별을 말하는 대사를 써 보세요.",
    sources: [{ label: "범죄도시 마석도 대사", url: "https://www.instagram.com/p/DfUCD_ZmIzP/" }, { label: "미스터 션샤인 쿠도 히나 대사", url: "https://www.instagram.com/p/Dd56PRwj51x/" }, { label: "도깨비 저승사자 대사", url: "https://www.instagram.com/p/DdqddBlGGQp/" }, { label: "카지노 차무식 대사", url: "https://www.instagram.com/p/DeRFUqyGO1w/" }],
  },
  {
    id: "char-cool", theme: "대사와 인물", title: "큰 감정일수록 말을 줄이고 온도를 낮춘다",
    idea: "절박할수록 말을 덜어 낸다. 위험한 일을 아무렇지 않게 말하거나, 가장 중요한 순간에 짧게 끝내면 감정이 더 크게 들린다.",
    steps: ["가장 감정이 큰 대사를 찾는다", "절반으로 줄인다", "형용사와 감탄을 빼고 평범한 말로 바꾼다"],
    practice: "가장 하고 싶은 말을 다섯 단어 안으로 줄여 보세요.",
    sources: [{ label: "도깨비 저승사자 대사", url: "https://www.instagram.com/p/DdqddBlGGQp/" }, { label: "G-DRAGON", url: "https://www.instagram.com/p/Dd3VXCHGGLk/" }, { label: "유진 초이 대사", url: "https://www.instagram.com/p/DdD1d0hGFRs/" }, { label: "오늘 밤, 세계에서 이 사랑이 사라진다 해도", url: "https://www.instagram.com/p/DgE9FYCmBd0/" }],
  },
  {
    id: "char-line", theme: "대사와 인물", title: "끝내 바꾸지 않는 한 문장",
    idea: "처지가 달라져도 같은 문장을 반복하는 인물은 오래 기억된다. 수많은 명대사보다 신념이 담긴 한 문장이 사람을 만든다.",
    steps: ["인물의 신념을 한 문장으로 쓴다", "처지가 다른 세 장면을 만든다", "세 장면 모두에서 같은 문장을 말하게 한다"],
    practice: "내가 끝까지 바꾸지 않을 문장 하나를 정하고 세 장면에 써 보세요.",
    sources: [{ label: "캡틴 아메리카 스티브 로저스 대사", url: "https://www.instagram.com/p/DgzTfb6mGwp/" }],
  },
  {
    id: "char-dialog", theme: "대사와 인물", title: "설명 대신 대화 한 줄",
    idea: "'고마웠다고, 미안하다고, 잘 살라고 했다'는 상황 전달이다. '잘 살아.' 한 줄은 독자를 그 순간에 세운다. 반대로 대화를 지우고 행동만 남기는 연습은 묘사력을 키운다.",
    steps: ["설명으로 쓴 대화를 찾는다", "그중 가장 아픈 한 줄만 남긴다", "나머지는 행동으로 바꾼다"],
    practice: "오늘 들은 말 중 하나를 골라, 말을 전부 지우고 행동만으로 장면을 써 보세요.",
    sources: [{ label: "설명으로 쓰면", url: "https://www.instagram.com/p/DamxD_1mJG6/" }, { label: "대화는 쉽게 쓰는데", url: "https://www.instagram.com/p/Db0A4q6GENS/" }],
  },
  {
    id: "line-exact", theme: "문장과 퇴고", title: "꾸밈보다 정확함",
    idea: "오래 남는 문장은 꾸며서가 아니라 정확해서 특별하다. 비슷한 말 중 하나만 남기고, 추상을 구체로 바꾸고, 정리하는 문장을 지운다. '말로 표현할 수 없을 만큼', '먹먹했다' 같은 표현도 다시 본다.",
    steps: ["비슷한 수식어가 겹친 곳을 찾는다", "하나만 남긴다", "정리·요약하는 문장을 지워 본다"],
    practice: "가장 긴 문장 하나를 골라 수식어를 절반으로 줄여 보세요.",
    sources: [{ label: "수식어를 늘릴수록 문장은 평범해집니다", url: "https://www.instagram.com/p/DciXMiSmBUf/" }, { label: "혹시 최근에 쓴 글에", url: "https://www.instagram.com/p/DaSEXy8mIbi/" }, { label: "그 순간이 기억됩니다", url: "https://www.instagram.com/p/DacdlfBmFFb/" }],
  },
  {
    id: "line-stale", theme: "문장과 퇴고", title: "식상함의 세 가지 원인",
    idea: "읽기 전에 결과가 보이면 식상하다. 붙어 다니는 단어(눈물-흐르다), 반복되는 같은 어미, 상황과 같은 방향으로만 가는 감정. 셋 중 하나를 깨면 독자가 멈춘다.",
    steps: ["붙어 다니는 단어 짝을 찾는다", "같은 어미가 세 번 넘게 이어지는지 본다", "상황과 반대 방향의 감정을 하나 넣어 본다"],
    practice: "'눈물이 흘렀다'를 다른 동사로 바꿔 보세요.",
    sources: [{ label: "내 문장은 왜 식상할까요?", url: "https://www.instagram.com/p/DcS6XHiGITB/" }],
  },
  {
    id: "line-structure", theme: "문장과 퇴고", title: "문장 구조 점검 세 가지",
    idea: "이유 없이 불편한 문장에는 셋 중 하나가 있다. 주어와 서술어가 멀다, 한 문장에 생각이 둘 이상이다, 수식어가 꾸밈받는 말보다 길다.",
    steps: ["가장 긴 문장을 찾는다", "세 가지를 차례로 점검한다", "걸리는 곳을 둘로 나누거나 줄인다"],
    practice: "써 둔 글에서 가장 긴 문장을 두 문장으로 나눠 보세요.",
    sources: [{ label: "글을 읽다가 이유 없이 불편한 느낌", url: "https://www.instagram.com/p/DakMSZhmEFl/" }],
  },
  {
    id: "line-rhythm", theme: "문장과 퇴고", title: "단문과 장문을 교차한다",
    idea: "단문만 있으면 숨이 차고 장문만 있으면 지친다. 상황은 길게 펼치고 감정의 정점은 짧게 멈추면 글이 숨을 쉰다.",
    steps: ["문장 길이를 세어 본다", "한쪽으로 쏠린 단락을 찾는다", "가장 중요한 문장을 짧게 세운다"],
    practice: "긴 문장 세 개 뒤에 짧은 문장 하나를 놓아 보세요.",
    sources: [{ label: "단문이 무조건 좋은 게 아닙니다", url: "https://www.instagram.com/p/DaxELU5GCKW/" }, { label: "당신은 어떤 문장을 쓰시나요?", url: "https://www.instagram.com/p/DZ63e4FGFri/" }],
  },
  {
    id: "line-revise", theme: "문장과 퇴고", title: "퇴고는 걷어내는 일",
    idea: "눈으로 읽으면 뇌가 보정하지만 소리 내어 읽으면 보정이 사라진다. 숨이 막히는 자리를 고치고, 지워도 뜻이 그대로인 문장은 지운다. 쓴 직후가 아니라 하루 뒤에 읽는다. 순서만 바꿔도 끊기던 글이 이어진다.",
    steps: ["하루 묵힌 뒤 소리 내어 읽는다", "숨이 막히는 자리에 표시한다", "지워도 되는 문장을 지우고, 문단 순서를 한 번 바꿔 본다"],
    practice: "어제 쓴 글을 소리 내어 읽고 한 문장만 지워 보세요.",
    sources: [{ label: "퇴고는 더하는 일이 아니라", url: "https://www.instagram.com/p/Db2ltXfGHWh/" }, { label: "다 썼는데 어디를 고쳐야 할지", url: "https://www.instagram.com/p/DZ4ZLPVGLgE/" }, { label: "문장을 아무리 다듬어도", url: "https://www.instagram.com/p/DZ10KAEGBGA/" }],
  },
  {
    id: "line-judge", theme: "문장과 퇴고", title: "실력은 양이 아니라 판단",
    idea: "초고는 누구나 형편없다. 차이는 어디가 문제인지 아는 데서 난다. 좋은 문장을 만나면 이유를 한 줄로 적고, 고친 흔적을 남겨 둔다. 필사도 베끼기에서 '왜 이렇게 썼을까'로 넘어갈 때 효과가 난다.",
    steps: ["좋은 문장 하나를 고른다", "좋은 이유를 한 줄로 적는다", "그 구조를 빌려 내 문장을 쓴다"],
    practice: "오늘 읽은 문장 하나의 좋은 이유를 한 줄로 적어 보세요.",
    sources: [{ label: "초고는 누구나 형편없습니다", url: "https://www.instagram.com/p/DcNwywpmIpV/" }, { label: "필사, 여러분은 해보셨나요?", url: "https://www.instagram.com/p/DaCm_UnmDmE/" }],
  },
  {
    id: "line-license", theme: "문장과 퇴고", title: "시적 허용인지 그냥 틀린 표기인지",
    idea: "사전에 없는 '하이얀'이 허용되는 건 리듬이나 느낌이 달라지기 때문이다. 늘이지 않으면 리듬이 무너지는가, 늘렸을 때 느낌이 달라지는가. 둘 다 답하지 못하면 그냥 틀린 표기다.",
    steps: ["일부러 바꾼 표기를 찾는다", "두 질문에 답해 본다", "답이 없으면 표준어로 돌린다"],
    practice: "내 글에서 습관적으로 쓰는 비표준 표기를 하나 점검해 보세요.",
    sources: [{ label: "하이얀은 사전에 없는 말입니다", url: "https://www.instagram.com/p/Dbu3QNoGPss/" }],
  },
  {
    id: "open-first", theme: "처음과 끝", title: "첫 문장은 독자를 안으로 데려온다",
    idea: "'오늘은 ~에 대해 이야기하려 한다'는 독자를 글 밖에 세운다. 장면·고백·감각 중 하나로 시작하거나, 인물을 소개하지 말고 무언가 하고 있는 중간에서 시작한다.",
    steps: ["지금 첫 문장을 지운다", "장면·고백·감각 중 하나를 고른다", "그 방식으로 첫 문장을 다시 쓴다"],
    practice: "써 둔 글의 첫 문장을 냄새 하나로 다시 시작해 보세요.",
    sources: [{ label: "에세이 첫 문장", url: "https://www.instagram.com/p/DbNY8fsmCTj/" }, { label: "글을 열심히 썼는데", url: "https://www.instagram.com/p/Dae8ozhGKea/" }, { label: "쓸 말은 분명히 있는데", url: "https://www.instagram.com/p/DZrffNvGOCW/" }, { label: "인물 소개부터 시작하면 독자는 떠납니다", url: "https://www.instagram.com/p/DdQtgR-mOJ5/" }],
  },
  {
    id: "open-last", theme: "처음과 끝", title: "마지막 문장의 교훈을 지운다",
    idea: "'결국 중요한 건 꾸준함이다' 같은 마지막 문장을 지웠을 때 여운이 더 남으면 원래 필요 없던 문장이다. 처음 장면으로 돌아오거나, 답 없는 질문 하나를 남긴다.",
    steps: ["마지막 두 문장을 지워 본다", "여운이 더 남는지 비교한다", "첫 장면으로 돌아오는 문장이나 질문으로 바꾼다"],
    practice: "다짐으로 끝난 일기의 마지막 줄을 질문으로 바꿔 보세요.",
    sources: [{ label: "에세이 마지막 문장에", url: "https://www.instagram.com/p/DbVHX4lGOsj/" }, { label: "글을 다 쓰고 나서", url: "https://www.instagram.com/p/DZzKpwdmFeL/" }],
  },
  {
    id: "open-gap", theme: "처음과 끝", title: "말하지 않은 자리를 남긴다",
    idea: "가장 강한 문장은 말한 자리가 아니라 말하지 않은 자리에서 나온다. 감정이 가장 클 때 멈추고, 정보 대신 시선을, 결론 대신 다음을 남긴다. 가득 찬 글에는 독자가 들어올 자리가 없다.",
    steps: ["감정이 가장 큰 문장을 찾는다", "그 문장 바로 다음을 지운다", "정리하지 않은 단락 하나를 그대로 둔다"],
    practice: "가장 하고 싶은 말을 쓰지 않고 그 직전에서 멈춰 보세요.",
    sources: [{ label: "다 설명했는데", url: "https://www.instagram.com/p/DaNUK4XmOFW/" }, { label: "매력적인 글의 비밀을 아시나요?", url: "https://www.instagram.com/p/DcVfNIOmIQJ/" }, { label: "어릴 적 살던 동네에 다녀왔다", url: "https://www.instagram.com/p/Db5KcUxmDUm/" }],
  },
  {
    id: "open-title", theme: "처음과 끝", title: "제목은 요약이 아니라 들어올 이유",
    idea: "'퇴사했습니다'보다 '5년 다닌 회사를 그만둔 날 홀가분하지 않았다'가 읽힌다. 독자의 고민을 질문으로, 예상을 뒤집는 긴장을, 감각적인 장면을 제목에 넣는다.",
    steps: ["지금 제목을 적는다", "질문·반전·장면 중 하나로 바꾼다", "두 제목 중 내가 누를 쪽을 고른다"],
    practice: "써 둔 글의 제목을 예상을 뒤집는 문장으로 바꿔 보세요.",
    sources: [{ label: "같은 글인데 제목만 바꿔봤습니다", url: "https://www.instagram.com/p/DbAg7pRmKsQ/" }, { label: "이 두 제목 중 어느 쪽을 클릭하시겠어요?", url: "https://www.instagram.com/p/DZ9jcJJGCxi/" }],
  },
  {
    id: "essay-diary", theme: "에세이", title: "일기와 에세이는 쓰기 전에 갈린다",
    idea: "읽어 줄 한 사람을 정하고, 하루가 아니라 질문 하나를 고르고, 답을 모른 채 시작한다. 일기는 답을 알고 쓰고 에세이는 쓰면서 답을 찾는다.",
    steps: ["읽을 사람 한 명을 정한다", "오늘에서 질문 하나를 뽑는다", "결론을 정하지 않고 쓰기 시작한다"],
    practice: "오늘 커피를 쏟은 일에 '나는 왜 늘 서두를까'를 붙여 써 보세요.",
    sources: [{ label: "일기와 에세이는", url: "https://www.instagram.com/p/DcLMDu-GEyS/" }, { label: "에세이를 쓴다고 생각했는데", url: "https://www.instagram.com/p/DbFqh4SGHF6/" }],
  },
  {
    id: "essay-flow", theme: "에세이", title: "기승전결 대신 감정의 흐름",
    idea: "에세이를 이야기 구조에 억지로 맞추면 작위적이다. 장면→사유→여운, 질문→탐색→미완의 답, 과거→현재→연결 같은 흐름을 쓴다. 그 전에 가장 하고 싶은 말 하나를 정하면 구조가 따라온다.",
    steps: ["가장 하고 싶은 말을 한 줄로 쓴다", "세 흐름 중 하나를 고른다", "그 순서대로 단락을 놓는다"],
    practice: "장면→사유→여운 순서로 세 단락짜리 글을 써 보세요.",
    sources: [{ label: "에세이를 기승전결로 짜다가", url: "https://www.instagram.com/p/DbSimBVmKMv/" }],
  },
  {
    id: "essay-depth", theme: "에세이", title: "표면이 아니라 이면을 본다",
    idea: "에세이를 만드는 건 경험이 아니라 시선이다. '혼자 밥 먹는 게 싫다'에서 멈추지 말고 '혼자일 때 왜 휴대폰을 꺼낼까'로 내려간다. 나의 이야기를 우리의 이야기로 넓히고 결론 대신 질문을 남긴다.",
    steps: ["써 둔 문장에서 겉으로 드러난 감정을 찾는다", "그 아래의 이유를 질문으로 바꾼다", "독자도 겪었을 장면으로 넓힌다"],
    practice: "싫어하는 일 하나를 골라 '왜'를 세 번 물어보세요.",
    sources: [{ label: "같은 경험을 두 가지 시선으로 써봤습니다", url: "https://www.instagram.com/p/DbIPVmtmL-7/" }, { label: "열심히 썼는데", url: "https://www.instagram.com/p/DazpBnbGM9t/" }, { label: "내 경험은 나만의 것입니다", url: "https://www.instagram.com/p/DcS6W89GECf/" }],
  },
  {
    id: "essay-fix", theme: "에세이", title: "일기를 에세이로 고치는 순서",
    idea: "에세이가 아니었던 글도 지우지 말고 고친다. 사건 뒤에 '왜'를 붙이고, 하루가 아니라 한 장면으로 좁히고, 마지막 두 줄을 지운다. 감상문이라면 줄거리를 지우고 나를 멈추게 한 장면 하나만 남긴다.",
    steps: ["사건마다 '왜'를 붙인다", "하루를 한 장면으로 좁힌다", "마지막 두 줄을 지운다"],
    practice: "최근 일기 한 편을 이 순서대로 고쳐 보세요.",
    sources: [{ label: "지난 게시글을 읽고", url: "https://www.instagram.com/p/Db2lr5nGOHQ/" }, { label: "감상문을 에세이로 어떻게 바꿀 수 있을까요?", url: "https://www.instagram.com/p/DcsqVzwmDR9/" }],
  },
  {
    id: "essay-others", theme: "에세이", title: "타인을 쓸 때는 이해하려는 글로",
    idea: "가족·친구·동료가 등장하면 그 사람이 읽는다고 가정하고 다시 읽는다. 특정할 수 있는 정보는 지운다. 이해하려는 글은 읽히고, 내가 옳았다고 증명하려는 글은 외면받는다.",
    steps: ["등장인물이 읽는다고 생각하고 읽는다", "알아볼 수 있는 정보를 지운다", "증명하려는 문장을 이해하려는 문장으로 바꾼다"],
    practice: "다툰 사람에 대한 글을 그 사람이 읽어도 되게 고쳐 보세요.",
    sources: [{ label: "내 글에 타인을 써야하나요?", url: "https://www.instagram.com/p/DcfyXh_mMQh/" }],
  },
  {
    id: "essay-naive", theme: "에세이", title: "유치함은 나를 예외로 둘 때 생긴다",
    idea: "오글거림은 감정이 과할 때, 유치함은 인식이 얕을 때 생긴다. 세상을 둘로 나누거나, 모든 일에서 교훈을 찾거나, 남을 판단할 때 글이 얕아진다. 확신에 찬 문장에 '그런데 나도 그럴 수 있다'를 붙여 본다.",
    steps: ["확신에 찬 문장을 찾는다", "'그런데 나도 그럴 수 있다'를 붙인다", "남는 문장으로 다시 쓴다"],
    practice: "남을 판단한 문장 하나에 나를 포함시켜 다시 써 보세요.",
    sources: [{ label: "감정 표현을 다 덜어냈는데도", url: "https://www.instagram.com/p/DcDdozHGOy6/" }, { label: "실력이 늘수록 글은 안전해집니다", url: "https://www.instagram.com/p/DcqFhwtGBKi/" }],
  },
  {
    id: "idea-memo", theme: "소재", title: "소재 메모는 세 줄",
    idea: "분명 있었던 소재가 저녁이면 사라지는 건 적어 두지 않아서다. 장면 한 줄, 감정 한 단어, 질문 하나면 충분하다. 메모가 글이 되려면 아직 마음에 걸리는 메모부터 고르고 그 순간의 감각을 되살린다.",
    steps: ["오늘 마음에 걸린 장면을 한 줄로 쓴다", "감정을 한 단어로 붙인다", "질문 하나를 단다"],
    practice: "오늘 하루에서 세 줄 메모 하나를 남겨 보세요.",
    sources: [{ label: "분명히 있었는데", url: "https://www.instagram.com/p/DbK0K-2GNRQ/" }, { label: "메모장에 글이 쌓이기만 하시나요?", url: "https://www.instagram.com/p/DcYD8uVGIQE/" }],
  },
  {
    id: "idea-dig", theme: "소재", title: "소재는 발견이 아니라 발굴",
    idea: "특별한 경험이 소재가 아니다. 아직 의미를 모르는 경험, 사소한데 자꾸 떠오르는 장면, 찜찜하게 남은 감정이 재료다. 같은 길을 다른 시간에 걷고, 늘 보던 공간의 안 보던 곳을 보고, 들은 말을 품어 본다.",
    steps: ["자꾸 떠오르는 사소한 장면을 적는다", "왜 남았는지 모른다는 사실을 인정한다", "그 모름에서 출발해 쓴다"],
    practice: "왜 기억나는지 모르는 장면 하나를 써 보세요.",
    sources: [{ label: "아직 의미를 모르는 경험", url: "https://www.instagram.com/p/DbK0NH3mIVE/" }, { label: "경험이 부족해서 못 쓰는 게 아닙니다", url: "https://www.instagram.com/p/DdivAa9mGkY/" }, { label: "소재가 떨어졌다고 느낄 때", url: "https://www.instagram.com/p/DcInRRNGO4h/" }, { label: "오늘 하루 특별한 일 없으셨나요?", url: "https://www.instagram.com/p/DZuaR02GCSJ/" }],
  },
  {
    id: "idea-detail", theme: "소재", title: "생활 디테일부터 떠올린다",
    idea: "어린 시절이나 지난 시간을 쓸 때 큰 사건부터 찾을 필요는 없다. 그때 방에 무엇이 있었는지, 무엇을 무서워했는지 같은 작은 것부터 기억이 이야기가 된다.",
    steps: ["그 시절의 방을 떠올린다", "물건 다섯 개를 적는다", "그중 하나에 얽힌 장면을 쓴다"],
    practice: "초등학생 때 내 책상 위에 있던 것들을 써 보세요.",
    sources: [{ label: "AKMU 「DINOSAUR」", url: "https://www.instagram.com/p/Df1gZtUGPZ6/" }, { label: "Day6 영케이", url: "https://www.instagram.com/p/DfwWxNcmLTD/" }],
  },
  {
    id: "poem-prose", theme: "시 쓰기", title: "산문을 시로 옮기는 법",
    idea: "산문은 설명을 향하고 시는 이미지 하나로 모인다. 시로 옮기는 건 자르는 일이 아니라 남길 것 하나를 고르는 일이다. 지웠을 때 무너지는 장면을 남기고, 이유와 정리를 지우고, 의미가 아니라 호흡으로 행을 나눈다. 행의 끝이 가장 강하다.",
    steps: ["산문에서 지우면 무너지는 장면을 찾는다", "이유·정리 문장을 모두 지운다", "숨이 끊기는 곳에서 행을 나눈다"],
    practice: "써 둔 에세이 한 단락을 다섯 행짜리 시로 옮겨 보세요.",
    sources: [{ label: "긴 글을 시로 바꾸는 법을 아시나요?", url: "https://www.instagram.com/p/DcaozXfmNXq/" }, { label: "시 쓰기는 어떻게 시작하나요?", url: "https://www.instagram.com/p/DbaQ5yXmJu0/" }],
  },
  {
    id: "poem-poets", theme: "시 쓰기", title: "근대 시인들에게 배우는 태도",
    idea: "김소월은 터뜨리지 않고 참았고, 백석은 아름다운 말 대신 부엌의 말과 방언을 썼고, 윤동주는 잘 쓰려는 마음을 버렸다. 한용운은 논리로 안 되는 감정을 역설로, 이육사는 절망 속에서 미래를, 정지용은 풍경을 조각하듯, 이상은 이해받기를 포기하고 썼다.",
    steps: ["시인 한 명의 태도를 고른다", "그 태도 하나만 지키며 쓴다", "다른 태도로 같은 소재를 다시 써 본다"],
    practice: "그리운 사람을 김소월처럼 참으면서 써 보세요.",
    sources: [{ label: "심훈처럼 쓰고 싶다면", url: "https://www.instagram.com/p/DZCaZsPmEXB/" }, { label: "노천명처럼 쓰고 싶다면", url: "https://www.instagram.com/p/DY_yRAVGHga/" }, { label: "정지용처럼 쓰고 싶다면", url: "https://www.instagram.com/p/DY8mZzTGH-w/" }, { label: "김춘수 처럼 쓰고 싶다면", url: "https://www.instagram.com/p/DY6s1yKGOZA/" }, { label: "이상화처럼 쓰고 싶다면", url: "https://www.instagram.com/p/DY4GzO6mMTD/" }, { label: "한용운처럼 쓰고 싶다면", url: "https://www.instagram.com/p/DY1fDcvmNTm/" }, { label: "이육사처럼 쓰고 싶다면", url: "https://www.instagram.com/p/DYy5cQIGMa4/" }, { label: "백석처럼 쓰고 싶다면", url: "https://www.instagram.com/p/DYvxB2DGEq2/" }, { label: "이상처럼 쓰고 싶다면", url: "https://www.instagram.com/p/DYtOj8HGIyA/" }, { label: "김소월처럼 쓰고 싶다면", url: "https://www.instagram.com/p/DYq6UOfGFRG/" }, { label: "윤동주처럼 쓰고 싶다면", url: "https://www.instagram.com/p/DYpA9SbGGIZ/" }],
  },
  {
    id: "habit-routine", theme: "쓰는 습관", title: "루틴은 만드는 게 아니라 찾는 것",
    idea: "앉으면 안 써지는 건 의지가 아니라 환경의 문제다. 같은 시간에 앉고, 분량 대신 10분을 정하고, 쓰기 전 작은 의식을 만든다. 맞는 시간과 장소는 사람마다 다르니 하나씩 시도해 찾는다.",
    steps: ["쓰는 시간을 하나 정한다", "분량 대신 10분만 쓴다", "일주일 뒤 맞는지 점검한다"],
    practice: "오늘은 분량 생각 없이 10분만 쓰세요.",
    sources: [{ label: "글을 쓰고 싶은데", url: "https://www.instagram.com/p/Da4yiajGH6G/" }],
  },
  {
    id: "habit-slump", theme: "쓰는 습관", title: "슬럼프는 지나가게 둔다",
    idea: "억지로 쓰면 더 싫어진다. 못난 한 줄을 허용하거나, 좋아하는 글을 읽거나, 처음 쓰기 시작한 이유를 떠올린다. 안 써지는 날은 쉬어도 된다.",
    steps: ["못난 한 줄을 일부러 쓴다", "좋아하는 글 한 편을 읽는다", "처음 쓰고 싶었던 이유를 한 줄로 적는다"],
    practice: "오늘은 처음 글을 쓰고 싶었던 이유만 한 줄 적어 보세요.",
    sources: [{ label: "슬럼프일 때 억지로 쓰면", url: "https://www.instagram.com/p/Da7XXu-mLEy/" }, { label: "아직 쓰이지도 않은 문장을 지워 보신 적 있나요?", url: "https://www.instagram.com/p/DgpAQ43DC7A/" }, { label: "아무도 읽어주지 않는 글을 계속 쓸 수 있을까요?", url: "https://www.instagram.com/p/Dg7B3OqGOWu/" }],
  },
];

export const CRAFT_THEMES = Array.from(new Set(CRAFTS.map(c => c.theme)));

/** 날짜로 고르는 오늘의 작법 (하루 동안 같은 것) */
export function craftOfDay(key: string, offset = 0): Craft {
  let h = 2166136261; for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
  return CRAFTS[((h >>> 0) + offset) % CRAFTS.length];
}

/** 평가에서 짚은 약점 문장으로 관련 작법을 고른다 (최대 n개) */
const HINTS: [RegExp, string][] = [
  [/감정\s*(단어|어|을\s*직접|설명)|설명적|요약/, 'feel-evidence'],
  [/장면|묘사|구체/, 'feel-vessel'],
  [/비유|상투|진부|식상|클리셰/, 'meta-own'],
  [/반복|같은 어미|단조/, 'line-stale'],
  [/수식|형용사|부사|군더더기|장황/, 'line-exact'],
  [/긴 문장|주어|호응|비문|문장 구조/, 'line-structure'],
  [/리듬|호흡|문장 길이/, 'line-rhythm'],
  [/첫\s*문장|도입|시작/, 'open-first'],
  [/마지막|결말|마무리|교훈|다짐/, 'open-last'],
  [/여운|여백|다 말|과잉/, 'open-gap'],
  [/제목/, 'open-title'],
  [/흐름|구성|구조|논리|전개/, 'essay-flow'],
  [/깊이|통찰|표면|성찰/, 'essay-depth'],
  [/대사|대화/, 'char-dialog'],
  [/시점|인칭|시제/, 'view-person'],
];
export function suggestCrafts(texts: string[], n = 2): Craft[] {
  const joined = texts.join(' ');
  const ids: string[] = [];
  for (const [re, id] of HINTS) if (re.test(joined) && !ids.includes(id)) ids.push(id);
  return ids.slice(0, n).map(id => CRAFTS.find(c => c.id === id)!).filter(Boolean);
}
