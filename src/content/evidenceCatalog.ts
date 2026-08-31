// 판정 함수가 반환하는 evidenceKeys의 어린이용 문구 목록.
// 컴포넌트는 정답을 읽지 않고 이 문구만 렌더링한다.

export const evidenceCatalog: Readonly<Record<string, string>> = {
  // 관계
  "evidence.relation.teacher": "말하는 상대가 선생님임을 확인했어요.",
  "evidence.relation.friend": "말하는 상대가 친한 친구임을 확인했어요.",
  "evidence.relation.neighbor-adult": "말하는 상대가 이웃 어른임을 확인했어요.",
  "evidence.relation.public-audience": "말을 듣는 사람이 여러 학생임을 확인했어요.",
  "evidence.relation.family-adult": "말하는 상대가 가족 어른임을 확인했어요.",
  "evidence.relation.peer-group": "말하는 상대가 같은 모둠 친구임을 확인했어요.",

  // 장소
  "evidence.setting.classroom": "말하는 자리가 교실임을 확인했어요.",
  "evidence.setting.playground": "말하는 자리가 운동장임을 확인했어요.",
  "evidence.setting.neighborhood": "말하는 자리가 동네 길임을 확인했어요.",
  "evidence.setting.school-broadcast": "말을 전하는 자리가 학교 방송임을 확인했어요.",
  "evidence.setting.home": "말하는 자리가 집임을 확인했어요.",
  "evidence.setting.group-work": "말하는 자리가 모둠 활동 시간임을 확인했어요.",

  // 말하기 목적
  "evidence.goal.request": "이 장면의 목적은 부탁하기예요.",
  "evidence.goal.suggest": "이 장면의 목적은 제안하기예요.",
  "evidence.goal.ask": "이 장면의 목적은 물어보기예요.",
  "evidence.goal.announce": "이 장면의 목적은 알리기예요.",
  "evidence.goal.retry": "말하기 목적을 다시 생각하고, 다른 답을 골라 보세요.",

  // 적합성
  "evidence.fit.appropriate":
    "관계와 장소, 말하기 목적에 어울리는 표현이에요.",
  "evidence.fit.awkward":
    "뜻은 통하지만 이 상황의 말투와는 어울리지 않아요. 사람의 예절을 평가하는 게 아니라, 이 상황에 이 말투가 어울리는지 살펴보는 거예요.",
  "evidence.fit.mismatch":
    "부탁이나 안내가 명령처럼 들리는 다른 뜻으로 바뀌었어요.",
  "evidence.hold.not-reviewed":
    "이 표현은 이 상황에서 아직 살펴보지 않았어요. 확인할 수 있는 표현만 살펴봐요.",
  "evidence.compare.retry": "두 문장을 다시 읽고, 다른 답을 골라 보세요.",
  "evidence.choice.retry": "상황 정보를 다시 확인하고, 다른 답을 골라 보세요.",

  // 수정
  "evidence.repair.done":
    "고른 부분을 바꿔 이 상황에 잘 맞는 자연스러운 표현을 만들었어요.",
  "evidence.repair.retry": "바꿀 부분을 다시 골라 볼까요?",

  // 낱말·문장 끝 featureTags
  "evidence.tag.ending-polite-request": "문장 끝『해 주세요』가 부탁을 공손하게 만들어요.",
  "evidence.tag.ending-polite-question":
    "문장 끝『~주실 수 있나요?』가 정중한 질문을 만들어요.",
  "evidence.tag.ending-flat-statement":
    "문장 끝『~해요』는 설명하는 말투라 부탁 느낌이 약해요.",
  "evidence.tag.ending-command": "문장 끝『~해』는 명령처럼 들려요.",
  "evidence.tag.ending-casual-suggest": "문장 끝『~자』는 친한 사이의 제안이에요.",
  "evidence.tag.ending-casual-invite": "문장 끝『~볼래?』는 친한 사이의 권하는 물음이에요.",
  "evidence.tag.ending-casual-question":
    "문장 끝『~예요?』는 친한 사이의 편한 물음이에요.",
  "evidence.tag.ending-formal-question":
    "문장 끝『~하시겠습니까?』는 아주 격식 있는 공식 질문이에요.",
  "evidence.tag.ending-public-request":
    "문장 끝『~해 주세요』가 여러 사람을 향한 공손한 안내를 만들어요.",
  "evidence.tag.ending-public-formal":
    "문장 끝『~바랍니다』가 공식 안내의 격식을 만들어요.",
  "evidence.tag.ending-friendly-invite":
    "문장 끝『갈까요?』는 함께 있는 친구에게 쓰는 말투예요.",
  "evidence.tag.ending-honorific-question":
    "문장 끝『~하셨어요?』는 어른께 쓰는 높임 물음이에요.",
  "evidence.tag.ending-polite-offer":
    "문장 끝『~줄래?』『~될까?』는 친한 사이의 다정한 부탁이에요.",
  "evidence.tag.ending-prohibition":
    "문장 끝『가지 마세요』는 하지 말라는 금지 말이에요.",
  "evidence.tag.vocab-honorific-meal":
    "낱말『식사하다·진지·드시다』는 어른께 쓰는 높임 낱말이에요.",
  "evidence.tag.vocab-plain-meal":
    "낱말『밥·먹다』는 아주 친한 사이에 쓰는 평 낱말이에요.",
  "evidence.tag.word-public-address":
    "낱말『학생 여러분』은 여러 사람을 함께 부를 때 써요.",
  "evidence.tag.word-softener": "낱말『죄송하지만』이 부탁을 부드럽게 시작해요.",
  "evidence.tag.word-humble-ask": "낱말『여쭤보다』가 물음을 더 공손하게 만들어요.",
  "evidence.tag.word-group-inclusive": "낱말『우리』는 친한 사이의 함께함을 나타내요.",
};
