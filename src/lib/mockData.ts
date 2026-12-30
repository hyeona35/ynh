import type { Question } from "@/types/qna";

const HOUR = 60 * 60 * 1000;
export const BASE_SEED_TIME = 1798372800000;

export function createInitialQuestions(now: number = BASE_SEED_TIME): Question[] {
  return [
    {
      id: "q-1",
      title: "미적분 치환적분 구간 바꿀 때 부호 실수하는 이유",
      content:
        "정적분에서 치환적분을 적용할 때 위끝과 아래끝을 새로운 변수로 바꿨는데 부호가 반대로 나옵니다. 어느 단계에서 확인해야 할까요?",
      authorName: "김기흥",
      authorClass: "2학년 3반",
      authorInitial: "A",
      authorTheme: "blue-purple",
      isMine: true,
      status: "incomplete",
      createdAt: now - 2 * HOUR,
      answers: [
        {
          id: "a-1",
          authorName: "이서준",
          authorInitial: "이",
          authorColor: "#EF4444",
          content:
            "t = g(x)로 치환했을 때 x가 아래끝에서 위끝으로 변할 때 t의 값을 그대로 아래끝·위끝에 대입하면 됩니다. 크기가 뒤집혀도 dx = g'(x)dt의 부호가 같이 바뀌므로 억지로 순서를 바꾸지 마세요!",
          createdAt: now - 1 * HOUR,
        },
        {
          id: "a-2",
          authorName: "박지민",
          authorInitial: "박",
          authorColor: "#22C55E",
          content:
            "만약 아래끝이 위끝보다 커져서 바꾸고 싶다면 적분 기호 앞에 마이너스(-)를 하나 붙여주면 정확합니다.",
          createdAt: now - 45 * 60 * 1000,
        },
      ],
    },
    {
      id: "q-2",
      title: "영어 관계대명사 what과 접속사 that 구별법",
      content:
        "문법 문제에서 빈칸 뒤에 완전한 문장이 오는지 불완전한 문장이 오는지 헷갈립니다. 실전에서 빠르게 구분하는 팁이 있을까요?",
      authorName: "김기흥",
      authorClass: "2학년 3반",
      authorInitial: "A",
      authorTheme: "blue-purple",
      isMine: true,
      status: "complete",
      createdAt: now - 5 * HOUR,
      answers: [
        {
          id: "a-3",
          authorName: "최유진",
          authorInitial: "최",
          authorColor: "#EAB308",
          content:
            "먼저 빈칸 앞 선행사 유무를 보고, 선행사가 없다면 뒷문장에서 주어·목적어·보어가 빠졌는지 체크하세요. 하나라도 비어 있으면 what, 다 있으면 접속사 that입니다!",
          createdAt: now - 4 * HOUR,
        },
        {
          id: "a-4",
          authorName: "정민수",
          authorInitial: "정",
          authorColor: "#22C55E",
          content:
            "해석으로 '~하는 것'이 자연스럽고 뒤에 목적어가 없으면 거의 what이에요. 동사가 타동사인지 자동사인지 먼저 표시해 두면 실수가 줄어듭니다.",
          createdAt: now - 3 * HOUR,
        },
        {
          id: "a-5",
          authorName: "한소희",
          authorInitial: "한",
          authorColor: "#EF4444",
          content:
            "be동사 뒤 보어 자리에서도 똑같이 적용됩니다! 기출 5문제만 구조 분석해보면 바로 감이 와요.",
          createdAt: now - 2.5 * HOUR,
        },
      ],
    },
    {
      id: "q-3",
      title: "물리학1 역학적 에너지 보존 법칙 마찰력 포함 문제",
      content:
        "빗면에서 마찰력이 작용할 때 운동 에너지 변화량과 위치 에너지 변화량의 합이 마찰력이 한 일과 같다는 식을 어떻게 세우나요?",
      authorName: "윤도현",
      authorClass: "2학년 1반",
      authorInitial: "윤",
      authorTheme: "blue-purple",
      isMine: false,
      status: "incomplete",
      createdAt: now - 1 * HOUR,
      answers: [
        {
          id: "a-6",
          authorName: "강하늘",
          authorInitial: "강",
          authorColor: "#EF4444",
          content:
            "ΔEk + ΔEp = W_비보존력 공식을 쓰면 됩니다. 마찰력은 운동 방향과 반대이므로 W_마찰 = -f·s로 음수가 들어가요.",
          createdAt: now - 30 * 60 * 1000,
        },
        {
          id: "a-7",
          authorName: "송지아",
          authorInitial: "송",
          authorColor: "#22C55E",
          content:
            "처음 역학적 에너지에서 마찰로 손실된 에너지(f·s)를 빼면 나중 역학적 에너지가 된다고 기억하면 훨씬 직관적이에요.",
          createdAt: now - 20 * 60 * 1000,
        },
        {
          id: "a-8",
          authorName: "임재원",
          authorInitial: "임",
          authorColor: "#EAB308",
          content: "그림에 처음 높이와 나중 속력을 먼저 적어두면 부호 실수를 막을 수 있습니다.",
          createdAt: now - 10 * 60 * 1000,
        },
      ],
    },
    {
      id: "q-4",
      title: "화학1 산화수 결정 규칙에서 예외가 되는 화합물 정리",
      content:
        "과산화수소(H2O2)나 금속 수소화물(NaH)에서 산소랑 수소의 산화수가 평소랑 다르게 적용되는데 시험에 자주 나오는 예외만 정리해주실 분 계신가요?",
      authorName: "박서연",
      authorClass: "2학년 5반",
      authorInitial: "박",
      authorTheme: "ocean-cyan",
      isMine: false,
      status: "incomplete",
      createdAt: now - 1 * HOUR,
      answers: [
        {
          id: "a-9",
          authorName: "오태양",
          authorInitial: "오",
          authorColor: "#3B82F6",
          content:
            "1) OF2에서 O는 +2 (F가 무조건 -1), 2) H2O2에서 O는 -1, 3) NaH/CaH2 같은 금속 수소화물에서 H는 -1! 이 세 가지가 내신 단골입니다.",
          createdAt: now - 40 * 60 * 1000,
        },
      ],
    },
    {
      id: "q-5",
      title: "한국사 갑신정변과 갑오개혁 개혁안 비교 포인트",
      content:
        "갑신정변 14개조 정강이랑 1차 갑오개혁 내용이 자꾸 섞입니다. 기출 선지에서 확실히 갈리는 핵심 키워드가 무엇인가요?",
      authorName: "조민지",
      authorClass: "1학년 4반",
      authorInitial: "조",
      authorTheme: "rose-pink",
      isMine: false,
      status: "incomplete",
      createdAt: now - 3 * HOUR,
      answers: [
        {
          id: "a-10",
          authorName: "신우진",
          authorInitial: "신",
          authorColor: "#22C55E",
          content:
            "갑신정변은 '문벌 폐지, 혜상공국 혁파, 지조법 개혁' 키워드! 1차 갑오개혁은 '군국기무처, 과거제 폐지, 신분제 법적 폐지, 은본위제'로 구분하면 안 헷갈려요.",
          createdAt: now - 2 * HOUR,
        },
        {
          id: "a-11",
          authorName: "배수빈",
          authorInitial: "배",
          authorColor: "#EAB308",
          content: "갑신정변은 3일 천하로 끝났고, 실제 신분제 폐지가 법적으로 이루어진 건 1차 갑오개혁입니다!",
          createdAt: now - 1.5 * HOUR,
        },
      ],
    },
    {
      id: "q-6",
      title: "수학1 등비수열의 합 공식 r=1일 때 주의사항",
      content:
        "공비 r이 미지수로 주어졌을 때 등비수열 합 공식을 바로 썼다가 감점됐습니다. r=1인 경우를 항상 나눠서 풀어야 하나요?",
      authorName: "정우성",
      authorClass: "2학년 2반",
      authorInitial: "정",
      authorTheme: "emerald-mint",
      isMine: false,
      status: "incomplete",
      createdAt: now - 6 * HOUR,
      answers: [],
    },
  ];
}
