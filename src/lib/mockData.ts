import type { Question } from "@/types/qna";

const HOUR = 60 * 60 * 1000;
const MIN = 60 * 1000;
export const BASE_SEED_TIME = 1798372800000;

export function createInitialQuestions(
  now: number = BASE_SEED_TIME,
): Question[] {
  return [
    {
      id: "q-1",
      title: "제 개인 서버에서는 작동하는데 배포가 안되는것 같아요",
      content: "23분내로 배포하고 잘 수 있을까요?",
      authorName: "김정현",
      authorClass: "2학년 5반",
      authorInitial: "A",
      authorTheme: "blue-purple",
      isMine: true,
      status: "incomplete",
      createdAt: now - 2 * HOUR,
      answers: [
        {
          id: "a-1",
          authorName: "히노모리 시호",
          authorInitial: "히",
          authorColor: "#BBDD22",
          content: "히노모리 시호 개존잘",
          createdAt: now - 1 * HOUR,
        },
        {
          id: "a-2",
          authorName: "하츠네 미쿠",
          authorInitial: "미",
          authorColor: "#33CCBB",
          content:
            "로컬이랑 배포 환경의 Node 버전이나 환경변수(.env)가 다를 때 자주 발생합니다. 빌드 에러 로그랑 3939 같은 포트 바인딩 설정부터 확인해 보세요.",
          createdAt: now - 39 * MIN,
        },
      ],
    },
    {
      id: "q-2",
      title: "계정서버가 안켜지는것 같아요",
      content: "제발 살려주세요",
      authorName: "웹팀",
      authorClass: "코딩부",
      authorInitial: "코",
      authorTheme: "blue-purple",
      isMine: true,
      status: "complete",
      createdAt: now - 5 * HOUR,
      answers: [
        {
          id: "a-3",
          authorName: "요이사키 카나데",
          authorInitial: "카",
          authorColor: "#BB6688",
          content:
            "새벽 1시(25시) 기준으로 배치 작업이나 인증서 갱신이 겹치면서 프로세스가 종료됐을 수 있습니다. 서버 로그부터 확인해 보세요.",
          createdAt: now - 4 * HOUR,
        },
        {
          id: "a-4",
          authorName: "아키야마 미즈키",
          authorInitial: "미",
          authorColor: "#DDAACC",
          content:
            "DB 커넥션 풀이 꽉 찼거나 인증용 시크릿 키가 누락된 경우에도 부팅 단계에서 바로 꺼집니다.",
          createdAt: now - 3 * HOUR,
        },
        {
          id: "a-5",
          authorName: "시노노메 에나",
          authorInitial: "에",
          authorColor: "#CCAA88",
          content:
            "일단 직전 커밋으로 롤백해서 서버부터 살려두고, 로컬에서 원인 따로 재현해 보는 게 빠릅니다.",
          createdAt: now - 2.5 * HOUR,
        },
      ],
    },
    {
      id: "q-3",
      title: "제 등급이 이상해요",
      content: "제가 이렇게 멍청할리 없어요",
      authorName: "김기흉",
      authorClass: "3학년 13반",
      authorInitial: "김",
      authorTheme: "blue-purple",
      isMine: false,
      status: "incomplete",
      createdAt: now - 1 * HOUR,
      answers: [
        {
          id: "a-6",
          authorName: "아사히나 마후유",
          authorInitial: "마",
          authorColor: "#8888CC",
          content:
            "OMR 마킹이 한 칸 밀렸거나 서술형 부분 점수가 누락됐을 수 있습니다. 성적 이의신청 기간에 채점지 확인 요청해 보세요.",
          createdAt: now - 45 * MIN,
        },
        {
          id: "a-7",
          authorName: "텐마 츠카사",
          authorInitial: "츠",
          authorColor: "#FFBB00",
          content:
            "동점자가 많아서 중간 석차가 뒤로 밀렸을 가능성도 있습니다. 원점수랑 석차백분율을 같이 확인하는 게 정확합니다.",
          createdAt: now - 30 * MIN,
        },
        {
          id: "a-8",
          authorName: "쿠사나기 네네",
          authorInitial: "네",
          authorColor: "#33DD99",
          content:
            "시험 평균이 높게 나오면 1~2점 차이로 등급 컷이 크게 갈립니다. 수행평가랑 다음 지필 비중으로 만회하는 수밖에 없어요.",
          createdAt: now - 15 * MIN,
        },
      ],
    },
    {
      id: "q-4",
      title: "물리1 탄성 퍼텐셜 에너지랑 최고점 높이 계산 질문",
      content:
        "용수철로 물체를 수직 발사해서 15m 높이까지 올릴 때 필요한 용수철 상수 k를 구하는 문제에서 단위 변환을 자꾸 실수하는데 풀이 순서 정리해주실 분 계신가요?",
      authorName: "카미시로 루이",
      authorClass: "2학년 2반",
      authorInitial: "루",
      authorTheme: "ocean-cyan",
      isMine: false,
      status: "incomplete",
      createdAt: now - 1.5 * HOUR,
      answers: [
        {
          id: "a-9",
          authorName: "아오야기 토우야",
          authorInitial: "토",
          authorColor: "#0077DD",
          content:
            "역학적 에너지 보존 법칙으로 1/2 kx^2 = mgh 식을 세우면 됩니다. 질량은 kg, 용수철 변형 길이 x는 m 단위로 먼저 통일하고 대입하세요.",
          createdAt: now - 40 * MIN,
        },
        {
          id: "a-10",
          authorName: "텐마 사키",
          authorInitial: "사",
          authorColor: "#FFDD44",
          content:
            "공기 저항 무시 조건이 있으면 중간 운동 에너지를 거치지 않고 탄성 퍼텐셜 에너지와 중력 퍼텐셜 에너지를 바로 등치시키면 계산이 깔끔합니다.",
          createdAt: now - 25 * MIN,
        },
      ],
    },
    {
      id: "q-5",
      title: "정보 수행평가 프로젝트 파일이 자꾸 안 열려요",
      content:
        "바탕화면에 저장해뒀는데 경로 오류가 뜨면서 실행이 안 됩니다. 파일 이름이나 폴더 경로 때문인가요?",
      authorName: "히노모리 시즈쿠",
      authorClass: "2학년 4반",
      authorInitial: "시",
      authorTheme: "ocean-cyan",
      isMine: false,
      status: "complete",
      createdAt: now - 3 * HOUR,
      answers: [
        {
          id: "a-11",
          authorName: "모모이 아이리",
          authorInitial: "아",
          authorColor: "#FB8AAC",
          content:
            "폴더 경로에 한글이나 공백, 특수문자가 들어가면 빌드 도구가 못 읽는 경우가 많습니다. C 드라이브 바로 아래 영문 폴더로 옮겨서 실행해 보세요.",
          createdAt: now - 2 * HOUR,
        },
        {
          id: "a-12",
          authorName: "히노모리 시호",
          authorInitial: "히",
          authorColor: "#BBDD22",
          content:
            "OneDrive 동기화 경로(바탕화면 등)에 프로젝트가 있으면 파일 잠금 때문에 오류가 나기도 합니다. 일반 로컬 경로로 빼두는 게 안전합니다.",
          createdAt: now - 1.5 * HOUR,
        },
      ],
    },
    {
      id: "q-6",
      title: "확률과 통계 독립시행 질문 (0.4% 확률 200회 시행)",
      content:
        "성공 확률이 0.4%인 시행을 독립적으로 200번 반복했을 때 한 번도 성공하지 못할 확률이 실제로 얼마나 되나요? 체감상 너무 자주 나오는 것 같아서요.",
      authorName: "시노노메 아키토",
      authorClass: "1학년 3반",
      authorInitial: "아",
      authorTheme: "rose-pink",
      isMine: false,
      status: "incomplete",
      createdAt: now - 2 * HOUR,
      answers: [
        {
          id: "a-13",
          authorName: "하나사토 미노리",
          authorInitial: "미",
          authorColor: "#FFCCAA",
          content:
            "여사건으로 계산하면 (1 - 0.004)^200 = 0.996^200 ≈ 0.4486, 약 44.86%입니다. 거의 반반 수준이라 통계적으로 꽤 흔하게 발생합니다.",
          createdAt: now - 50 * MIN,
        },
        {
          id: "a-14",
          authorName: "시라이시 안",
          authorInitial: "안",
          authorColor: "#00BBDD",
          content:
            "기댓값(np)이 0.8회라 200회 기준으로는 0번 성공하는 경우가 꽤 높게 잡힙니다. 90% 이상 확률을 확보하려면 약 575회는 시행해야 합니다.",
          createdAt: now - 39 * MIN,
        },
      ],
    },
    {
      id: "q-7",
      title: "음악 수행평가 작곡 과제 BPM 제한 질문",
      content:
        "BPM 240에 32비트 음표 위주로 미디 시퀀싱을 짜봤는데 실연 가능 여부 때문에 감점될까요? 템포를 낮춰서 제출하는 게 맞을지 고민입니다.",
      authorName: "호시노 이치카",
      authorClass: "1학년 3반",
      authorInitial: "이",
      authorTheme: "emerald-mint",
      isMine: false,
      status: "incomplete",
      createdAt: now - 6 * HOUR,
      answers: [],
    },
  ];
}
