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
      content:
        "23분내로 배포하고 잘 수 있을까요? 로컬에선 100% 돌아가는데 빌드만 올리면 터집니다",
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
          content:
            "히노모리 시호 개존잘. 그건 그렇고 환경변수(.env) 빼먹고 올린 거 아니야? 대충 넘어가지 말고 에러 로그 첫 줄부터 똑바로 읽어.",
          createdAt: now - 1 * HOUR,
        },
        {
          id: "a-2",
          authorName: "하츠네 미쿠",
          authorInitial: "미",
          authorColor: "#33CCBB",
          content:
            "포트 번호 3939로 제대로 열려 있는지 확인해 봐! 누군가의 마음에서 태어난 세카이...가 아니라 방화벽이 막고 있을지도 몰라.",
          createdAt: now - 39 * MIN,
        },
      ],
    },
    {
      id: "q-2",
      title: "계정서버가 안켜지는것 같아요",
      content:
        "제발 살려주세요 내일 시연인데 새벽 1시에 DB 커넥션이 죽었습니다",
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
            "새벽 1시... 딱 작업 시작할 시간이네. 나도 컵라면 먹으면서 작업하다가 프로젝트 날린 적 있어. 일단 백업 로그부터 확인해 봐...",
          createdAt: now - 4 * HOUR,
        },
        {
          id: "a-4",
          authorName: "아키야마 미즈키",
          authorInitial: "미",
          authorColor: "#DDAACC",
          content:
            "어라라~ 나이트코드도 가끔 먹통 되던데ㅋㅋ 혹시 인증 토큰 만료된 거 아냐? 아니면 서버실 멀티탭 누가 발로 찼다거나~",
          createdAt: now - 3 * HOUR,
        },
        {
          id: "a-5",
          authorName: "시노노메 에나",
          authorInitial: "에",
          authorColor: "#CCAA88",
          content:
            "야 밤새다가 진짜 쓰러진다;; 그래도 복구됐다니 다행이네. 배포 끝나면 인증샷 올려, 좋아요 눌러줄 테니까.",
          createdAt: now - 2.5 * HOUR,
        },
      ],
    },
    {
      id: "q-3",
      title: "제 등급이 이상해요",
      content:
        "제가 이렇게 멍청할리 없어요 분명 다 맞은 것 같은데 왜 5등급이죠?",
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
            "OMR 마킹이 한 칸씩 밀린 게 아닐까? ...뭐, 등급이 어떻든 사실 잘 모르겠지만. 일단 기출 오답부터 다시 정리해 봐.",
          createdAt: now - 45 * MIN,
        },
        {
          id: "a-7",
          authorName: "텐마 츠카사",
          authorInitial: "츠",
          authorColor: "#FFBB00",
          content:
            "하하하! 좌절하기엔 이르다! 미래의 스타에게 시련은 당연한 법! 이 몸과 함께 오늘 밤새워 특훈이다!",
          createdAt: now - 30 * MIN,
        },
        {
          id: "a-8",
          authorName: "쿠사나기 네네",
          authorInitial: "네",
          authorColor: "#33DD99",
          content:
            "시끄러워... 그냥 공부를 덜 한 거잖아. 현실 부정하지 말고 교과서나 펴.",
          createdAt: now - 15 * MIN,
        },
      ],
    },
    {
      id: "q-4",
      title: "물리1 역학적 에너지 보존이랑 로켓 추진력 계산 질문",
      content:
        "학교 축제 무대 연출용으로 사람 크기 로봇을 15m 높이로 쏘아 올리려는데 안전 착지용 용수철 상수를 얼마로 잡아야 할까요? 아, 피망 비유는 빼고 설명해주세요.",
      authorName: "카미시로 루이",
      authorClass: "카미야마 2-B",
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
            "15m 높이라니... 생각만 해도 현기증이 나는군. 공식은 mgh = 1/2 kx^2 를 쓰면 되지만, 안전을 위해 에어매트부터 까는 편이 좋겠다.",
          createdAt: now - 40 * MIN,
        },
        {
          id: "a-10",
          authorName: "쿠사나기 네네",
          authorInitial: "네",
          authorColor: "#33DD99",
          content:
            "잠깐, 네네로보 또 개조하려는 거지? 제발 폭발 기믹 좀 빼라고 몇 번을 말했잖아...",
          createdAt: now - 25 * MIN,
        },
      ],
    },
    {
      id: "q-5",
      title: "정보 수행평가 파일이 자꾸 사라져요",
      content:
        "열심히 작성해서 바탕화면에 저장했는데 재부팅하니까 폴더가 안 보여요... 제가 노트북만 만지면 자꾸 고장 나는 것 같아요.",
      authorName: "히노모리 시즈쿠",
      authorClass: "미야마스자카 2-D",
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
            "시즈쿠!! 또 휴지통에 드래그해서 넣은 거 아니야?! 아무 키도 누르지 말고 그대로 있어, 내가 지금 원격으로 찾아줄게!",
          createdAt: now - 2 * HOUR,
        },
        {
          id: "a-12",
          authorName: "히노모리 시호",
          authorInitial: "히",
          authorColor: "#BBDD22",
          content:
            "언니, 어제 파일 이름에 특수문자 잔뜩 넣어서 경로 꼬인 거 내가 옮겨놨어. 문서 폴더 안쪽 확인해 봐.",
          createdAt: now - 1.5 * HOUR,
        },
      ],
    },
    {
      id: "q-6",
      title: "확률과 통계 독립시행 질문 (0.4% 확률 200회 시행)",
      content:
        "성공 확률이 0.4%인 특정 카드를 뽑으려고 독립시행을 200번 돌렸는데 한 번도 안 나왔습니다. 이게 수학적으로 말이 되나요? 진지하게 확률 계산 부탁드립니다.",
      authorName: "시노노메 아키토",
      authorClass: "카미야마 1-C",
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
            "0.996의 200제곱이면 약 44.86%라서 생각보다 엄청 자주 일어나요! 저도 매번 천장 치는데... 힘내요, 아키토 군!",
          createdAt: now - 50 * MIN,
        },
        {
          id: "a-14",
          authorName: "아오야기 토우야",
          authorInitial: "토",
          authorColor: "#0077DD",
          content:
            "아키토, 너무 상심하지 마라. 확률이 0이 아닌 이상 다음 10연차에는 나올 수도 있다. 팬케이크라도 먹고 기분 풀어.",
          createdAt: now - 39 * MIN,
        },
      ],
    },
    {
      id: "q-7",
      title: "음악 수행평가 작곡 BPM 질문 (240 이상)",
      content:
        "리듬게임 보스곡 느낌으로 BPM 240에 32비트 폭타 들어가는 곡을 짜봤는데 음악 선생님이 사람 손으로 칠 수 있냐고 반려하셨습니다. 어떡하죠?",
      authorName: "호시노 이치카",
      authorClass: "미야마스자카 1-C",
      authorInitial: "이",
      authorTheme: "emerald-mint",
      isMine: false,
      status: "incomplete",
      createdAt: now - 6 * HOUR,
      answers: [],
    },
  ];
}
