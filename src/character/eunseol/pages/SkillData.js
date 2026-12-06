import eunseol01 from '../../../img/character/skill/eunseol/01할퀴기.png';
import eunseol02 from '../../../img/character/skill/eunseol/02강탈.png';
import eunseol03 from '../../../img/character/skill/eunseol/03확인사살.png';
import eunseol04 from '../../../img/character/skill/eunseol/04괴사.png';
import eunseol05 from '../../../img/character/skill/eunseol/05파열.png';
import eunseol06 from '../../../img/character/skill/eunseol/06급습.png';
import eunseol07 from '../../../img/character/skill/eunseol/07가다듬기.png';
import eunseol08 from '../../../img/character/skill/eunseol/08붕괴.png';
import eunseol09 from '../../../img/character/skill/eunseol/09신체변형.png';

/*
key1 : L (좌클릭)
key2 : R (우클릭)
key3 : LR (양클릭)
key4 : SL (Shift 좌클릭)
key5 : Q
key6 : F (잡기)
key7 : Space
key8 : 휠업
key9 : E (궁극기)
*/
export const skills = [
  {
    name: "할퀴기",
    description: "적을 강화된 여우 손톱으로 세 번 할큅니다. 2타가 적중했을 경우 적의 데이터가 수집됩니다.",
    class: "key1",
    key: "마우스 좌클릭",
    cooldown: '??',
    rangeNm: "사거리",
    range: '??',
    type: "근거리",
    knockdown: "??",
    img: eunseol01,
    detail: "최대 세 번 공격합니다. 세 번째 공격을 맞은 적은 다운됩니다.",
    tabs: {
      "슈퍼아머": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "무적": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "잡기": {
        "판정" : [
            { label: "레벨", value: "없음" },
            { label: "적용 시점", value: "없음" }
        ],
        "면역" : [
            { label: "레벨", value: "없음" },
            { label: "적용 시점", value: "없음" }
        ]
      },
      "대미지": {
        "계수" : [
            { label: "대인", value: "1.00" },
            { label: "공성", value: "1.00" },
            { label: "몬스터", value: "1.20" },
        ],
        "공식" : [
            { label: "1타", value: "0+0.35x 공격력(다운된 적 1.00)" },
            { label: "2타", value: "0+0.40x 공격력(다운된 적 1.00)" },
            { label: "3타", value: "0+0.45x 공격력(다운된 적 1.00)" },
        ]
      }
    }
  },
  {
    name: "강탈",
    description: "빠르게 전진한 후 전방을 찔러 데이터를 수집합니다. 수집된 데이터가 있는 경우, '세포 조작' 스킬이 활성화됩니다.",
    class: "key2",
    key: "마우스 우클릭",
    cooldown: '??',
    rangeNm: "사거리",
    range: '??',
    type: "근거리",
    knockdown: "??",
    img: eunseol02,
    detail: "벽은 3초 동안 지속됩니다. 입자 벽에 맞은 적은 안으로 끌려옵니다.",
    tabs: {
      "슈퍼아머": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "무적": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "잡기": {
        "판정" : [
            { label: "레벨", value: "없음" },
            { label: "적용 시점", value: "없음" }
        ],
        "면역" : [
            { label: "레벨", value: "없음" },
            { label: "적용 시점", value: "없음" }
        ]
      },
      "대미지": {
        "계수" : [
            { label: "대인", value: "1.00" },
            { label: "공성", value: "1.00" },
            { label: "몬스터", value: "1.10" },
        ],
        "공식" : [
            { label: "기본", value: "160+1.10x 공격력(다운된 적 1.00)" },
        ]
      }
    },
  },
  {
    name: "확인사살",
    description: "전방으로 점프하며 손톱을 내밀어 땅을 찍습니다. 타격시 데이터가 수집됩니다.",
    class: "key4",
    key: "Shift + 마우스 좌클릭",
    cooldown: '??',
    rangeNm: "사거리",
    range: '??',
    type: "근거리",
    knockdown: "??",
    img: eunseol03,
    detail: "바닥에 주는 충격을 타고 입자가 솟아오릅니다. 다운 상태의 적은 1.3초 동안 속박 상태가 됩니다.",
    tabs: {
      "슈퍼아머": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "무적": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "잡기": {
        "판정" : [
            { label: "레벨", value: "없음" },
            { label: "적용 시점", value: "없음" }
        ],
        "면역" : [
            { label: "레벨", value: "없음" },
            { label: "적용 시점", value: "없음" }
        ]
      },
      "대미지": {
        "계수" : [
            { label: "대인", value: "1.00" },
            { label: "공성", value: "1.00" },
            { label: "몬스터", value: "1.10" },
        ],
        "공식" : [
            { label: "기본", value: "200+0.90x 공격력(다운된 적 0.90)" },
        ]
      }
    },
  },
  {
    name: "세포 조작 - 괴사",
    description: "수집된 데이터를 사용하여 상대의 세포를 조작합니다. 이동불가 및 방어력 약화 디버프. 사용 시 수집한 데이터는 초기화됩니다.",
    class: "key5",
    key: "Q",
    cooldown: '??',
    rangeNm: "사거리",
    range: '??',
    type: "근거리",
    knockdown: "??",
    img: eunseol04,
    detail: "바닥에 주는 충격을 타고 입자가 솟아오릅니다. 다운 상태의 적은 1.3초 동안 속박 상태가 됩니다.",
    tabs: {
      "슈퍼아머": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "무적": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "잡기": {
        "판정" : [
            { label: "레벨", value: "없음" },
            { label: "적용 시점", value: "없음" }
        ],
        "면역" : [
            { label: "레벨", value: "없음" },
            { label: "적용 시점", value: "없음" }
        ]
      },
      "대미지": {
        "계수" : [
            { label: "대인", value: "1.00" },
            { label: "공성", value: "1.00" },
            { label: "몬스터", value: "1.10" },
        ],
        "공식" : [
            { label: "기본", value: "200+0.90x 공격력(다운된 적 0.90)" },
        ]
      }
    },
  },
  {
    name: "파열",
    description: "적을 잡은 후 잔혹하게 찌릅니다. 타격시 데이터가 수집됩니다.",
    class: "key6",
    key: "F",
    cooldown: '??',
    rangeNm: "공격범위",
    range: '??',
    type: "근거리",
    knockdown: "??",
    img: eunseol05,
    detail: "적을 만화경 속에 가두어 혼란을 준 후 진짜 자신의 모습이 나타납니다.",
    tabs: {
      "슈퍼아머": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "무적": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "적을 잡은 이후 부터 스킬 종료 시까지" },
      ],
      "잡기": {
        "판정" : [
            { label: "레벨", value: "1레벨" },
            { label: "적용 시점", value: "스킬을 사용한 시점 부터" }
        ],
        "면역" : [
            { label: "레벨", value: "없음" },
            { label: "적용 시점", value: "없음" }
        ]
      },
      "대미지": {
        "계수" : [
            { label: "대인", value: "1.00" },
            { label: "공성", value: "1.00" },
            { label: "몬스터", value: "1.00" },
        ],
        "공식" : [
            { label: "기본", value: "220+1.00x 공격력(다운된 적 1.00)" },
        ]
      }
    },
  },
  {
    name: "급습",
    description: "빠르게 직선거리를 돌진합니다. 다운 상태에서 사용 시 재빠르게 일어나며 주변에 피해를 줍니다.",
    class: "key7",
    key: "Space",
    cooldown: '??',
    rangeNm: "이동거리",
    range: '??',
    type: "근거리",
    knockdown: "OFF",
    img: eunseol06,
    detail: "자신의 주변으로 입자 벽을 만들어내 적을 밀어냅니다. 후방으로만 이동할 수 있으며, A, D키를 눌러 대각선으로 이동할 방향을 선택할 수 있습니다. 테트라에게 밀쳐지며 적군이 서로 부딪힌다면 테트라의 공격을 맞지 않은 적까지 함께 다운 상태가 됩니다.",
    tabs: {
      "슈퍼아머": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "무적": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "적을 잡은 이후 부터 스킬 종료 시까지" },
      ],
      "잡기": {
        "판정" : [
            { label: "레벨", value: "1레벨" },
            { label: "적용 시점", value: "없음" }
        ],
        "면역" : [
            { label: "레벨", value: "1레벨" },
            { label: "적용 시점", value: "없음" }
        ]
      },
      "대미지": {
        "계수" : [
            { label: "대인", value: "1.00" },
            { label: "공성", value: "1.00" },
            { label: "몬스터", value: "1.00" },
        ],
        "공식" : [
            { label: "기본", value: "160+0.80x 공격력(다운된 적 1.00)" },
        ]
      }
    },
  },
  {
    name: "가다듬기",
    description: "손톱을 꺼내며 상태를 확인합니다. 회피와 치명이 증가합니다. ",
    class: "key8",
    key: "Wheel Up",
    cooldown: 0.00,
    rangeNm: "사거리",
    range: "자신",
    type: "없음",
    knockdown: "OFF",
    img: eunseol07,
    detail: "90초 동안 방어력이 +3% 증가합니다.",
    tabs: {
      "슈퍼아머": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "무적": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "잡기": {
        "판정" : [
            { label: "레벨", value: "없음" },
            { label: "적용 시점", value: "없음" }
        ],
        "면역" : [
            { label: "레벨", value: "없음" },
            { label: "적용 시점", value: "없음" }
        ]
      },
      "대미지": {
        "계수" : [
            { label: "대인", value: "없음" },
            { label: "공성", value: "없음" },
            { label: "몬스터", value: "없음" },
        ],
        "공식" : [
            { label: "없음", value: "없음" },
        ]
      }
    },
  },
  {
    name: "세포 조작 - 붕괴",
    description: "데이터가 수집된 모든 적에게 긴 시간의 상태이상을 겁니다. 이동불가 및 방어력 약화, 출혈 디버프. 사용 시 수집한 데이터는 초기화됩니다.",
    class: "key9",
    key: "E",
    cooldown: '??',
    rangeNm: "공격범위",
    range: '??',
    type: "근거리",
    knockdown: "??",
    img: eunseol08,
    detail: "테트라의 영역 안으로 진입되어 있는 적은 입자 공간의 중심으로 끌려옵니다. 방어력이 +50% 증가합니다.",
    tabs: {
      "슈퍼아머": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "무적": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "적을 잡은 이후 부터 스킬 종료 시까지" },
      ],
      "잡기": {
        "판정" : [
            { label: "레벨", value: "3레벨" },
            { label: "적용 시점", value: "스킬을 사용한 시점 부터" }
        ],
        "면역" : [
            { label: "레벨", value: "3레벨" },
            { label: "적용 시점", value: "스킬을 사용한 시점 부터" }
        ]
      },
      "대미지": {
        "계수" : [
            { label: "대인", value: "1.00" },
            { label: "공성", value: "1.00" },
            { label: "몬스터", value: "1.00" },
        ],
        "공식" : [
            { label: "1타~3타", value: "20+0.20x 공격력(다운된 적 0.90)" },
            { label: "4타", value: "80+0.40x 공격력(다운된 적 0.80)" },
            { label: "5타", value: "120+0.60x 공격력(다운된 적 0.80)" },
            { label: "마무리 타격", value: "140+0.40x 공격력(다운된 적 0.80)" },
        ]
      }
    },
  },
  {
    name: "세포 조작 - 신체 변형",
    description: "자신의 신체를 변형시켜 모든 스킬을 강화합니다. 공격력과 방어 관통력, 이동속도 및 회피 증가. 지속시간 동안은 '세포 조작' 스킬을 사용해도 데이터가 초기화되지 않습니다.",
    class: "key9",
    key: "E",
    cooldown: '??',
    rangeNm: "사거리",
    range: '??',
    type: "근거리",
    knockdown: "??",
    img: eunseol09,
    detail: "주변의 입자들을 모아 거대하고 견고한 조각들이 생성되어 회전합니다.",
    tabs: {
      "슈퍼아머": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" }
      ],
      "무적": [
        { label: "종류", value: "없음" },
        { label: "방향", value: "없음" },
        { label: "적용 시점", value: "없음" },
      ],
      "잡기": {
        "판정" : [
            { label: "레벨", value: "없음" },
            { label: "적용 시점", value: "없음" }
        ],
        "면역" : [
            { label: "레벨", value: "1레벨" },
            { label: "적용 시점", value: "스킬을 사용한 시점 부터" }
        ]
      },
      "대미지": {
        "계수" : [
            { label: "대인", value: "1.00" },
            { label: "공성", value: "1.00" },
            { label: "몬스터", value: "1.00" },
        ],
        "공식" : [
            { label: "기본", value: "23+0.12x 공격력(다운된 적 1.00)" },
            { label: "회전", value: "50+0.23x 공격력(다운된 적 1.00)" },
            { label: "마지막 타격", value: "145+0.60x 공격력(다운된 적 0.80)" },
        ]
      }
    },
  }
];