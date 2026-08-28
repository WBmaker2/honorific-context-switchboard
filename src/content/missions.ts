// 검수된 고정 미션 콘텐츠. 런타임 무작위 생성은 없으며, 문장·복수 정답은
// docs/content-review.md의 검수 대상과 동일한 문자열을 사용한다.
import type {
  HonorificMission,
  KoreanExpression,
  MissionId,
} from "../domain/types";

export const expressions: Readonly<Record<string, KoreanExpression>> = {
  // ── honorific-teacher-01 ─────────────────────────────────────────
  "teacher-valid-1": {
    id: "teacher-valid-1",
    text: "선생님, 한 번 더 설명해 주세요.",
    featureTags: ["ending-polite-request"],
    validContextIds: ["honorific-teacher-01"],
    fitOverrides: {},
  },
  "teacher-valid-2": {
    id: "teacher-valid-2",
    text: "선생님, 다시 설명해 주실 수 있나요?",
    featureTags: ["ending-polite-question"],
    validContextIds: ["honorific-teacher-01"],
    fitOverrides: {},
  },
  "teacher-awkward": {
    id: "teacher-awkward",
    text: "선생님, 다시 설명해요.",
    featureTags: ["ending-flat-statement"],
    validContextIds: [],
    fitOverrides: { "honorific-teacher-01": "possible-but-awkward" },
  },
  "teacher-mismatch": {
    id: "teacher-mismatch",
    text: "다시 설명해.",
    featureTags: ["ending-command"],
    validContextIds: [],
    fitOverrides: { "honorific-teacher-01": "role-mismatch" },
  },

  // ── honorific-friend-02 ──────────────────────────────────────────
  "friend-valid-1": {
    id: "friend-valid-1",
    text: "우리 이 책 같이 읽자.",
    featureTags: ["word-group-inclusive", "ending-casual-suggest"],
    validContextIds: ["honorific-friend-02"],
    fitOverrides: {},
  },
  "friend-valid-2": {
    id: "friend-valid-2",
    text: "같이 읽어 볼래?",
    featureTags: ["ending-casual-invite"],
    validContextIds: ["honorific-friend-02"],
    fitOverrides: {},
  },
  "friend-awkward": {
    id: "friend-awkward",
    text: "함께 독서하시겠습니까?",
    featureTags: ["ending-formal-question"],
    validContextIds: [],
    fitOverrides: { "honorific-friend-02": "possible-but-awkward" },
  },
  "friend-mismatch": {
    id: "friend-mismatch",
    text: "너는 이 책을 읽어.",
    featureTags: ["ending-command"],
    validContextIds: [],
    fitOverrides: { "honorific-friend-02": "role-mismatch" },
  },

  // ── honorific-neighbor-03 ────────────────────────────────────────
  "neighbor-valid-1": {
    id: "neighbor-valid-1",
    text: "죄송하지만, 도서관이 어디인지 알려 주세요.",
    featureTags: ["word-softener", "ending-polite-request"],
    validContextIds: ["honorific-neighbor-03"],
    fitOverrides: {},
  },
  "neighbor-valid-2": {
    id: "neighbor-valid-2",
    text: "도서관에 가는 길을 여쭤봐도 될까요?",
    featureTags: ["word-humble-ask"],
    validContextIds: ["honorific-neighbor-03"],
    fitOverrides: {},
  },
  "neighbor-awkward": {
    id: "neighbor-awkward",
    text: "도서관 어디예요?",
    featureTags: ["ending-casual-question"],
    validContextIds: [],
    fitOverrides: { "honorific-neighbor-03": "possible-but-awkward" },
  },
  "neighbor-mismatch": {
    id: "neighbor-mismatch",
    text: "길을 알려.",
    featureTags: ["ending-command"],
    validContextIds: [],
    fitOverrides: { "honorific-neighbor-03": "role-mismatch" },
  },

  // ── honorific-announcement-04 ────────────────────────────────────
  "announcement-valid-1": {
    id: "announcement-valid-1",
    text: "학생 여러분은 복도로 천천히 이동해 주세요.",
    featureTags: ["word-public-address", "ending-public-request"],
    validContextIds: ["honorific-announcement-04"],
    fitOverrides: {},
  },
  "announcement-valid-2": {
    id: "announcement-valid-2",
    text: "학생 여러분은 복도로 천천히 이동해 주시기 바랍니다.",
    featureTags: ["word-public-address", "ending-public-formal"],
    validContextIds: ["honorific-announcement-04"],
    fitOverrides: {},
  },
  "announcement-awkward": {
    id: "announcement-awkward",
    text: "우리 이제 복도로 갈까요?",
    featureTags: ["word-group-inclusive", "ending-friendly-invite"],
    validContextIds: [],
    fitOverrides: { "honorific-announcement-04": "possible-but-awkward" },
  },
  "announcement-mismatch": {
    id: "announcement-mismatch",
    text: "복도로 가지 마세요.",
    featureTags: ["ending-prohibition"],
    validContextIds: [],
    fitOverrides: { "honorific-announcement-04": "role-mismatch" },
  },

  // ── honorific-grandparent-05 ─────────────────────────────────────
  "grandparent-valid-1": {
    id: "grandparent-valid-1",
    text: "할머니, 식사하셨어요?",
    featureTags: ["vocab-honorific-meal", "ending-honorific-question"],
    validContextIds: ["honorific-grandparent-05"],
    fitOverrides: {},
  },
  "grandparent-valid-2": {
    id: "grandparent-valid-2",
    text: "할아버지, 진지 드셨어요?",
    featureTags: ["vocab-honorific-meal", "ending-honorific-question"],
    validContextIds: ["honorific-grandparent-05"],
    fitOverrides: {},
  },
  "grandparent-awkward": {
    id: "grandparent-awkward",
    text: "밥 먹었어요?",
    featureTags: ["vocab-plain-meal"],
    validContextIds: [],
    fitOverrides: { "honorific-grandparent-05": "possible-but-awkward" },
  },
  "grandparent-mismatch": {
    id: "grandparent-mismatch",
    text: "식사하자.",
    featureTags: ["ending-casual-suggest"],
    validContextIds: [],
    fitOverrides: { "honorific-grandparent-05": "role-mismatch" },
  },

  // ── honorific-team-06 ────────────────────────────────────────────
  "team-valid-1": {
    id: "team-valid-1",
    text: "자료 정리를 맡아 줄래?",
    featureTags: ["ending-polite-offer"],
    validContextIds: ["honorific-team-06"],
    fitOverrides: {},
  },
  "team-valid-2": {
    id: "team-valid-2",
    text: "자료 정리를 부탁해도 될까?",
    featureTags: ["ending-polite-offer"],
    validContextIds: ["honorific-team-06"],
    fitOverrides: {},
  },
  "team-awkward": {
    id: "team-awkward",
    text: "자료 정리를 해 주시겠습니까?",
    featureTags: ["ending-formal-question"],
    validContextIds: [],
    fitOverrides: { "honorific-team-06": "possible-but-awkward" },
  },
  "team-mismatch": {
    id: "team-mismatch",
    text: "자료 정리해.",
    featureTags: ["ending-command"],
    validContextIds: [],
    fitOverrides: { "honorific-team-06": "role-mismatch" },
  },
};

export const missions: readonly HonorificMission[] = [
  {
    id: "honorific-teacher-01",
    relation: "teacher",
    setting: "classroom",
    speechGoal: "request",
    contextText:
      "수업 시간에 방금 배운 설명을 잘 이해하지 못했어요. 교실에서 선생님께 다시 설명해 달라고 말하려고 해요.",
    expressionIds: [
      "teacher-valid-1",
      "teacher-valid-2",
      "teacher-awkward",
      "teacher-mismatch",
    ],
    validExpressionIds: ["teacher-valid-1", "teacher-valid-2"],
    sourceNote:
      "국어 교과 의사소통 활동을 참고해 자체 제작한 고정 장면. 교사 검수 대기(pending).",
    reviewStatus: "pending",
    misconceptionGuard:
      "공손한 말은 무섭거나 낮은 뜻이 아니에요. 교실에서 선생님께 부탁할 때 쓰는 상황의 말투예요.",
    relationChoices: ["teacher", "friend", "neighbor-adult"],
    settingChoices: ["classroom", "playground", "school-broadcast"],
    compareQuestion: {
      prompt: "두 문장은 모두 설명해 달라고 부탁하는 뜻이에요. 어떤 점이 달라요?",
      choices: [
        { id: "teacher-compare-listener", text: "말을 듣는 상대가 달라요.", correct: false },
        {
          id: "teacher-compare-feeling",
          text: "문장 끝이 주는 느낌이 달라요.",
          correct: true,
        },
        { id: "teacher-compare-meaning", text: "뜻이 완전히 달라요.", correct: false },
      ],
    },
    repairOptions: [
      {
        id: "teacher-repair-1",
        fromExpressionId: "teacher-awkward",
        chosenBlock: "설명해 주실 수 있나요?",
        resultExpressionId: "teacher-valid-2",
        blockKind: "ending",
        evidenceKey: "evidence.tag.ending-polite-question",
      },
      {
        id: "teacher-repair-2",
        fromExpressionId: "teacher-awkward",
        chosenBlock: "한 번 더 설명해 주세요.",
        resultExpressionId: "teacher-valid-1",
        blockKind: "ending",
        evidenceKey: "evidence.tag.ending-polite-request",
      },
    ],
  },
  {
    id: "honorific-friend-02",
    relation: "friend",
    setting: "playground",
    speechGoal: "suggest",
    contextText:
      "쉬는 시간에 운동장에서 친한 친구에게 책을 같이 읽자고 제안하려고 해요.",
    expressionIds: [
      "friend-valid-1",
      "friend-valid-2",
      "friend-awkward",
      "friend-mismatch",
    ],
    validExpressionIds: ["friend-valid-1", "friend-valid-2"],
    sourceNote:
      "친한 사이 대화 장면을 자체 제작한 고정 장면. 교사 검수 대기(pending).",
    reviewStatus: "pending",
    misconceptionGuard:
      "친구에게 공식적인 말을 쓰면 거리가 생겨 보여요. 친구와 어른을 값으로 나누는 게 아니라 상황의 격식을 고르는 일이에요.",
    relationChoices: ["friend", "teacher", "peer-group"],
    settingChoices: ["playground", "classroom", "home"],
    compareQuestion: {
      prompt: "두 문장은 모두 책을 같이 읽자는 제안이에요. 어떤 점이 달라요?",
      choices: [
        {
          id: "friend-compare-warmth",
          text: "끝맺음이 만드는 친근함이 달라요.",
          correct: true,
        },
        { id: "friend-compare-reader", text: "책을 읽는 사람이 달라요.", correct: false },
        { id: "friend-compare-book", text: "읽으려는 책이 달라요.", correct: false },
      ],
    },
    repairOptions: [
      {
        id: "friend-repair-1",
        fromExpressionId: "friend-awkward",
        chosenBlock: "읽어 볼래?",
        resultExpressionId: "friend-valid-2",
        blockKind: "ending",
        evidenceKey: "evidence.tag.ending-casual-invite",
      },
      {
        id: "friend-repair-2",
        fromExpressionId: "friend-awkward",
        chosenBlock: "같이 읽자.",
        resultExpressionId: "friend-valid-1",
        blockKind: "ending",
        evidenceKey: "evidence.tag.ending-casual-suggest",
      },
    ],
  },
  {
    id: "honorific-neighbor-03",
    relation: "neighbor-adult",
    setting: "neighborhood",
    speechGoal: "ask",
    contextText:
      "동네에서 도서관으로 가는 길을 잘 모르겠어요. 지나가던 이웃 어른께 길을 물어보려고 해요.",
    expressionIds: [
      "neighbor-valid-1",
      "neighbor-valid-2",
      "neighbor-awkward",
      "neighbor-mismatch",
    ],
    validExpressionIds: ["neighbor-valid-1", "neighbor-valid-2"],
    sourceNote:
      "동네 인사·질문 장면을 자체 제작한 고정 장면. 교사 검수 대기(pending).",
    reviewStatus: "pending",
    misconceptionGuard:
      "처음 만나거나 부탁하는 어른께는 조심스러운 끝맺음이 어울려요. 어른이라는 이유가 아니라 상황에 어울리는 표현을 고르는 거예요.",
    relationChoices: ["neighbor-adult", "friend", "family-adult"],
    settingChoices: ["neighborhood", "playground", "school-broadcast"],
    compareQuestion: {
      prompt: "두 문장은 모두 길을 묻는 질문이에요. 어떤 점이 달라요?",
      choices: [
        { id: "neighbor-compare-politeness", text: "공손한 느낌이 달라요.", correct: true },
        { id: "neighbor-compare-place", text: "묻는 장소가 달라요.", correct: false },
        { id: "neighbor-compare-goal", text: "가려고 하는 곳이 달라요.", correct: false },
      ],
    },
    repairOptions: [
      {
        id: "neighbor-repair-1",
        fromExpressionId: "neighbor-awkward",
        chosenBlock: "알려 주세요.",
        resultExpressionId: "neighbor-valid-1",
        blockKind: "ending",
        evidenceKey: "evidence.tag.ending-polite-request",
      },
      {
        id: "neighbor-repair-2",
        fromExpressionId: "neighbor-awkward",
        chosenBlock: "여쭤봐도 될까요?",
        resultExpressionId: "neighbor-valid-2",
        blockKind: "ending",
        evidenceKey: "evidence.tag.word-humble-ask",
      },
    ],
  },
  {
    id: "honorific-announcement-04",
    relation: "public-audience",
    setting: "school-broadcast",
    speechGoal: "announce",
    contextText:
      "학교 방송에서 복도에서 뛰지 않고 천천히 걸어 달라고 전교 학생에게 안내하려고 해요.",
    expressionIds: [
      "announcement-valid-1",
      "announcement-valid-2",
      "announcement-awkward",
      "announcement-mismatch",
    ],
    validExpressionIds: ["announcement-valid-1", "announcement-valid-2"],
    sourceNote:
      "학교 방송 안내 장면을 자체 제작한 고정 장면. 교사 검수 대기(pending).",
    reviewStatus: "pending",
    misconceptionGuard:
      "방송은 보이지 않는 여러 사람을 위한 자리예요. 친구에게 하는 말투와는 격식이 달라요.",
    relationChoices: ["public-audience", "friend", "peer-group"],
    settingChoices: ["school-broadcast", "classroom", "playground"],
    compareQuestion: {
      prompt: "두 문장은 모두 복도 이동을 안내하는 말이에요. 어떤 점이 달라요?",
      choices: [
        { id: "announcement-compare-listener", text: "말을 듣는 대상이 달라요.", correct: false },
        {
          id: "announcement-compare-formality",
          text: "듣는 이에게 주는 격식의 느낌이 달라요.",
          correct: true,
        },
        { id: "announcement-compare-place", text: "안내하는 장소가 달라요.", correct: false },
      ],
    },
    repairOptions: [
      {
        id: "announcement-repair-1",
        fromExpressionId: "announcement-awkward",
        chosenBlock: "이동해 주세요.",
        resultExpressionId: "announcement-valid-1",
        blockKind: "ending",
        evidenceKey: "evidence.tag.ending-public-request",
      },
      {
        id: "announcement-repair-2",
        fromExpressionId: "announcement-awkward",
        chosenBlock: "이동해 주시기 바랍니다.",
        resultExpressionId: "announcement-valid-2",
        blockKind: "ending",
        evidenceKey: "evidence.tag.ending-public-formal",
      },
    ],
  },
  {
    id: "honorific-grandparent-05",
    relation: "family-adult",
    setting: "home",
    speechGoal: "ask",
    contextText:
      "집에서 저녁을 준비하기 전에 가족 어른께 식사를 하셨는지 물어보려고 해요.",
    expressionIds: [
      "grandparent-valid-1",
      "grandparent-valid-2",
      "grandparent-awkward",
      "grandparent-mismatch",
    ],
    validExpressionIds: ["grandparent-valid-1", "grandparent-valid-2"],
    sourceNote:
      "가족 대화 장면. 진지·드시다 등 가정·지역·세대별 차이가 있는 어휘를 포함하므로 docs/content-review.md 승인 필요. 교사 검수 대기(pending).",
    reviewStatus: "pending",
    misconceptionGuard:
      "식사하셨어요, 진지 드셨어요 같은 높임 말은 어른을 높이는 마음을 나타내요. 가정과 지역에 따라 쓰는 낱말이 달라도 괜찮아요.",
    relationChoices: ["family-adult", "teacher", "neighbor-adult"],
    settingChoices: ["home", "classroom", "neighborhood"],
    compareQuestion: {
      prompt: "두 문장은 모두 어른께 식사를 물어보는 말이에요. 어떤 점이 달라요?",
      choices: [
        { id: "grandparent-compare-vocab", text: "쓰는 높임 낱말이 달라요.", correct: true },
        { id: "grandparent-compare-time", text: "물어보는 시간이 달라요.", correct: false },
        { id: "grandparent-compare-home", text: "집이 달라요.", correct: false },
      ],
    },
    repairOptions: [
      {
        id: "grandparent-repair-1",
        fromExpressionId: "grandparent-awkward",
        chosenBlock: "식사하셨어요?",
        resultExpressionId: "grandparent-valid-1",
        blockKind: "word",
        evidenceKey: "evidence.tag.vocab-honorific-meal",
      },
      {
        id: "grandparent-repair-2",
        fromExpressionId: "grandparent-awkward",
        chosenBlock: "진지 드셨어요?",
        resultExpressionId: "grandparent-valid-2",
        blockKind: "word",
        evidenceKey: "evidence.tag.vocab-honorific-meal",
      },
    ],
  },
  {
    id: "honorific-team-06",
    relation: "peer-group",
    setting: "group-work",
    speechGoal: "request",
    contextText:
      "모둠 활동 시간에 모둠 친구들에게 자료 정리를 맡아 달라고 부탁하려고 해요.",
    expressionIds: [
      "team-valid-1",
      "team-valid-2",
      "team-awkward",
      "team-mismatch",
    ],
    validExpressionIds: ["team-valid-1", "team-valid-2"],
    sourceNote:
      "모둠 활동 협력 장면을 자체 제작한 고정 장면. 교사 검수 대기(pending).",
    reviewStatus: "pending",
    misconceptionGuard:
      "부탁은 상대가 해도 되는지 묻는 말이에요. 명령은 같은 뜻이라도 부탁이 아니게 만들어요.",
    relationChoices: ["peer-group", "public-audience", "family-adult"],
    settingChoices: ["group-work", "playground", "school-broadcast"],
    compareQuestion: {
      prompt: "두 문장은 모두 자료 정리를 부탁하는 말이에요. 어떤 점이 달라요?",
      choices: [
        {
          id: "team-compare-warmth",
          text: "부탁의 다정한 느낌이 달라요.",
          correct: true,
        },
        { id: "team-compare-material", text: "정리할 자료가 달라요.", correct: false },
        { id: "team-compare-group", text: "모둠이 달라요.", correct: false },
      ],
    },
    repairOptions: [
      {
        id: "team-repair-1",
        fromExpressionId: "team-awkward",
        chosenBlock: "맡아 줄래?",
        resultExpressionId: "team-valid-1",
        blockKind: "ending",
        evidenceKey: "evidence.tag.ending-polite-offer",
      },
      {
        id: "team-repair-2",
        fromExpressionId: "team-awkward",
        chosenBlock: "부탁해도 될까?",
        resultExpressionId: "team-valid-2",
        blockKind: "ending",
        evidenceKey: "evidence.tag.ending-polite-offer",
      },
    ],
  },
];

export const missionIndexById: Readonly<Record<MissionId, number>> =
  Object.fromEntries(missions.map((mission, index) => [mission.id, index]));
