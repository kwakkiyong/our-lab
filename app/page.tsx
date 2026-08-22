"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Archetype = "spark" | "anchor" | "brain" | "wild";
type Screen = "home" | "quiz" | "result" | "chemistry" | "catalog";

type ChemistryFriend = {
  memberId: string;
  name: string;
  type: Archetype;
  characterIndex: number;
  match: number;
  x: number;
  y: number;
  delay: number;
  isMe: boolean;
};

type Profile = { memberId: string; nickname: string };
type SavedResult = { resultType: Archetype; resultIndex: number };
type ChemistryParticipant = {
  memberId: string;
  nickname: string;
  themeId: string;
  resultType: Archetype;
  resultIndex: number;
  updatedAt: string;
};
type InviteContext = { roomId: string };

type CharacterResult = {
  name: string;
  icon: string;
  image: string;
  credit: string;
  sourceUrl: string;
  story: string;
  summary: string;
  traits: string[];
  strengths: string[];
  weaknesses: string[];
  why: string[];
  match: {
    name: string;
    icon: string;
    reasons: string[];
  };
};

type TestTheme = {
  id: string;
  universe: string;
  title: string;
  description: string;
  icon: string;
  badge?: string;
  recommended?: boolean;
  results: Record<Archetype, CharacterResult[]>;
};

type CatalogEntry = {
  theme: TestTheme;
  character: CharacterResult;
};

type QuizQuestion = {
  question: string;
  context: string;
  options: Array<{ text: string; type: Archetype }>;
};

type CharacterAsset = { image: string; sourceUrl: string };

const characterAssets: Record<string, CharacterAsset> = {
  "피카츄": { image: "/characters/pokemon-pikachu.png", sourceUrl: "https://github.com/PokeAPI/sprites" },
  "꼬부기": { image: "/characters/pokemon-squirtle.png", sourceUrl: "https://github.com/PokeAPI/sprites" },
  "뮤츠": { image: "/characters/pokemon-mewtwo.png", sourceUrl: "https://github.com/PokeAPI/sprites" },
  "리자몽": { image: "/characters/pokemon-charizard.png", sourceUrl: "https://github.com/PokeAPI/sprites" },
  "이브이": { image: "/characters/pokemon-eevee.png", sourceUrl: "https://github.com/PokeAPI/sprites" },
  "이상해씨": { image: "/characters/pokemon-bulbasaur.png", sourceUrl: "https://github.com/PokeAPI/sprites" },
  "후딘": { image: "/characters/pokemon-alakazam.png", sourceUrl: "https://github.com/PokeAPI/sprites" },
  "루카리오": { image: "/characters/pokemon-lucario.png", sourceUrl: "https://github.com/PokeAPI/sprites" },
  "스파이더맨": { image: "/characters/marvel-spiderman.png", sourceUrl: "https://marvelcinematicuniverse.fandom.com/wiki/Spider-Man" },
  "스타로드": { image: "/characters/marvel-star-lord.png", sourceUrl: "https://marvelcinematicuniverse.fandom.com/wiki/Star-Lord" },
  "캡틴 아메리카": { image: "/characters/marvel-captain-america.png", sourceUrl: "https://marvelcinematicuniverse.fandom.com/wiki/Captain_America" },
  "블랙 팬서": { image: "/characters/marvel-black-panther.png", sourceUrl: "https://marvelcinematicuniverse.fandom.com/wiki/Black_Panther" },
  "아이언맨": { image: "/characters/marvel-ironman.png", sourceUrl: "https://marvelcinematicuniverse.fandom.com/wiki/Iron_Man" },
  "닥터 스트레인지": { image: "/characters/marvel-doctor-strange.png", sourceUrl: "https://marvelcinematicuniverse.fandom.com/wiki/Doctor_Strange" },
  "블랙 위도우": { image: "/characters/marvel-black-widow.png", sourceUrl: "https://marvelcinematicuniverse.fandom.com/wiki/Natasha_Romanoff" },
  "토르": { image: "/characters/marvel-thor.png", sourceUrl: "https://marvelcinematicuniverse.fandom.com/wiki/Thor" },
  "카마도 탄지로": { image: "/characters/demon-slayer-tanjiro.png", sourceUrl: "https://kimetsu-no-yaiba.fandom.com/wiki/Tanjiro_Kamado" },
  "아가츠마 젠이츠": { image: "/characters/demon-slayer-zenitsu.png", sourceUrl: "https://kimetsu-no-yaiba.fandom.com/wiki/Zenitsu_Agatsuma" },
  "토미오카 기유": { image: "/characters/demon-slayer-giyu.png", sourceUrl: "https://kimetsu-no-yaiba.fandom.com/wiki/Giyu_Tomioka" },
  "히메지마 교메이": { image: "/characters/demon-slayer-gyomei.png", sourceUrl: "https://kimetsu-no-yaiba.fandom.com/wiki/Gyomei_Himejima" },
  "코쵸 시노부": { image: "/characters/demon-slayer-shinobu.png", sourceUrl: "https://kimetsu-no-yaiba.fandom.com/wiki/Shinobu_Kocho" },
  "토키토 무이치로": { image: "/characters/demon-slayer-muichiro.png", sourceUrl: "https://kimetsu-no-yaiba.fandom.com/wiki/Muichiro_Tokito" },
  "하시비라 이노스케": { image: "/characters/demon-slayer-inosuke.png", sourceUrl: "https://kimetsu-no-yaiba.fandom.com/wiki/Inosuke_Hashibira" },
  "렌고쿠 쿄쥬로": { image: "/characters/demon-slayer-rengoku.png", sourceUrl: "https://kimetsu-no-yaiba.fandom.com/wiki/Kyojuro_Rengoku" },
  "키키": { image: "/characters/ghibli-kiki.png", sourceUrl: "https://ghibli.fandom.com/wiki/Kiki" },
  "포뇨": { image: "/characters/ghibli-ponyo.png", sourceUrl: "https://ghibli.fandom.com/wiki/Ponyo" },
  "토토로": { image: "/characters/ghibli-totoro.png", sourceUrl: "https://ghibli.fandom.com/wiki/Totoro" },
  "소피": { image: "/characters/ghibli-sophie.png", sourceUrl: "https://ghibli.fandom.com/wiki/Sophie_Hatter" },
  "하울": { image: "/characters/ghibli-howl.png", sourceUrl: "https://ghibli.fandom.com/wiki/Howl_Jenkins_Pendragon" },
  "하쿠": { image: "/characters/ghibli-haku.png", sourceUrl: "https://ghibli.fandom.com/wiki/Haku" },
  "산": { image: "/characters/ghibli-san.png", sourceUrl: "https://ghibli.fandom.com/wiki/San" },
  "나우시카": { image: "/characters/ghibli-nausicaa.png", sourceUrl: "https://ghibli.fandom.com/wiki/Nausica%C3%A4" },
  "헬로키티": { image: "/characters/sanrio-hello-kitty.png", sourceUrl: "https://hellokitty.fandom.com/wiki/Hello_Kitty" },
  "포차코": { image: "/characters/sanrio-pochacco.png", sourceUrl: "https://hellokitty.fandom.com/wiki/Pochacco" },
  "폼폼푸린": { image: "/characters/sanrio-pompompurin.png", sourceUrl: "https://hellokitty.fandom.com/wiki/Pompompurin" },
  "마이멜로디": { image: "/characters/sanrio-my-melody.png", sourceUrl: "https://hellokitty.fandom.com/wiki/My_Melody" },
  "시나모롤": { image: "/characters/sanrio-cinnamoroll.png", sourceUrl: "https://hellokitty.fandom.com/wiki/Cinnamoroll" },
  "턱시도샘": { image: "/characters/sanrio-tuxedosam.png", sourceUrl: "https://hellokitty.fandom.com/wiki/Tuxedo_Sam" },
  "쿠로미": { image: "/characters/sanrio-kuromi.png", sourceUrl: "https://hellokitty.fandom.com/wiki/Kuromi" },
  "배드바츠마루": { image: "/characters/sanrio-badtz-maru.png", sourceUrl: "https://hellokitty.fandom.com/wiki/Bad_Badtz-Maru" },
  "론 위즐리": { image: "/characters/harry-potter-ron.png", sourceUrl: "https://harrypotter.fandom.com/wiki/Ronald_Weasley" },
  "프레드 위즐리": { image: "/characters/harry-potter-fred.png", sourceUrl: "https://harrypotter.fandom.com/wiki/Fred_Weasley" },
  "해리 포터": { image: "/characters/harry-potter-harry.png", sourceUrl: "https://harrypotter.fandom.com/wiki/Harry_Potter" },
  "네빌 롱바텀": { image: "/characters/harry-potter-neville.png", sourceUrl: "https://harrypotter.fandom.com/wiki/Neville_Longbottom" },
  "헤르미온느 그레인저": { image: "/characters/harry-potter-hermione.png", sourceUrl: "https://harrypotter.fandom.com/wiki/Hermione_Granger" },
  "알버스 덤블도어": { image: "/characters/harry-potter-dumbledore.png", sourceUrl: "https://harrypotter.fandom.com/wiki/Albus_Dumbledore" },
  "루나 러브굿": { image: "/characters/harry-potter-luna.png", sourceUrl: "https://harrypotter.fandom.com/wiki/Luna_Lovegood" },
  "시리우스 블랙": { image: "/characters/harry-potter-sirius.png", sourceUrl: "https://harrypotter.fandom.com/wiki/Sirius_Black" },
};

function imageCredit(image: string): string {
  if (image.includes("/pokemon-")) return "© Nintendo / Creatures Inc. / GAME FREAK inc. · Image via PokéAPI";
  if (image.includes("/marvel-")) return "© MARVEL · Image via Marvel Cinematic Universe Wiki";
  if (image.includes("/demon-slayer-")) return "© Koyoharu Gotouge / SHUEISHA, Aniplex, ufotable · Image via Kimetsu no Yaiba Wiki";
  if (image.includes("/ghibli-")) return "© Studio Ghibli · Image via Studio Ghibli Wiki";
  if (image.includes("/sanrio-")) return "© SANRIO CO., LTD. · Image via Hello Kitty Wiki";
  return "© Warner Bros. Entertainment / J.K. Rowling · Image via Harry Potter Wiki";
}

function character(
  name: string,
  icon: string,
  story: string,
  summary: string,
  traits: [string, string, string],
  strengths: [string, string],
  weaknesses: [string, string],
  matchName: string,
  matchIcon: string,
  matchReasons: [string, string],
): CharacterResult {
  const asset = characterAssets[name];
  return {
    name,
    icon,
    image: asset.image,
    credit: imageCredit(asset.image),
    sourceUrl: asset.sourceUrl,
    story,
    summary,
    traits,
    strengths: [
      ...strengths,
      `${traits[0]}을 바탕으로 자신의 역할을 꾸준히 해내요.`,
      `${traits[1]}과 ${traits[2]}이 어우러져 주변에 좋은 영향을 줘요.`,
    ],
    weaknesses: [
      ...weaknesses,
      `${traits[0]}에 집중하다 보면 다른 선택지를 놓칠 수 있어요.`,
      `${traits[1]}을 지키려다 자신의 필요를 뒤로 미룰 수 있어요.`,
    ],
    why: [
      `${traits[0]}이 드러나는 선택을 가장 자주 골랐어요.`,
      `관계에 대한 답에서 ${traits[1]}을 중요하게 생각했어요.`,
      `문제를 마주할 때 ${traits[2]}을 활용하는 경향이 보여요.`,
      `이 세 가지 특징의 조합이 ${name}의 핵심 성향과 가장 가까워요.`,
    ],
    match: { name: matchName, icon: matchIcon, reasons: matchReasons },
  };
}

const themes: TestTheme[] = [
  {
    id: "pokemon",
    universe: "포켓몬",
    title: "나와 비슷한 포켓몬",
    description: "성격으로 찾는 나의 파트너",
    icon: "⚡",
    badge: "가장 인기",
    results: {
      spark: [
        character("피카츄", "⚡", "지우와 수많은 지방을 여행하며 위기마다 동료를 지켜온 대표 파트너 포켓몬이에요.", "사람을 끌어당기는 밝은 에너지와 순간적인 추진력을 가졌어요.", ["친화력", "재치", "행동력"], ["금세 가까워져요", "위기 대응이 빨라요"], ["감정이 표정에 잘 드러나요", "가끔 성급하게 움직여요"], "꼬부기", "💧", ["꼬부기의 침착함이 빠른 템포를 안정시켜줘요.", "서로의 장난기와 의리가 관계를 즐겁게 만들어요."]),
        character("이브이", "🦊", "다양한 환경과 유대에 따라 여러 모습으로 진화할 가능성을 품은 포켓몬이에요.", "사람과 환경에 자연스럽게 어울리며 새로운 가능성을 빠르게 발견해요.", ["적응력", "호기심", "친화력"], ["변화에 유연해요", "가능성을 잘 발견해요"], ["선택지가 많으면 망설여요", "주변 분위기에 흔들릴 수 있어요"], "이상해씨", "🌱", ["이상해씨의 꾸준함이 선택에 확신을 더해줘요.", "서두르지 않고 함께 성장하는 리듬이 잘 맞아요."]),
      ],
      anchor: [
        character("꼬부기", "💧", "단단한 등껍질과 물 기술로 동료를 보호하며 어려운 상황을 차분히 풀어가는 포켓몬이에요.", "편안한 분위기를 만들고 소중한 사람의 곁을 꾸준히 지켜요.", ["안정감", "배려", "팀워크"], ["믿음을 오래 지켜요", "갈등을 부드럽게 풀어요"], ["낯선 변화에 시간이 필요해요", "싫은 말도 참는 편이에요"], "피카츄", "⚡", ["피카츄의 활기가 새로운 시작을 도와줘요.", "당신의 안정감이 피카츄에게 든든한 기반이 돼요."]),
        character("이상해씨", "🌱", "등의 씨앗과 함께 자라며 햇빛과 자연의 힘으로 동료를 돕는 풀타입 포켓몬이에요.", "작은 일도 꾸준히 돌보며 함께 성장할 수 있는 환경을 만들어요.", ["성실함", "인내심", "돌봄"], ["꾸준히 성장해요", "주변을 세심히 챙겨요"], ["변화를 천천히 받아들여요", "자기 욕구를 뒤로 미뤄요"], "이브이", "🦊", ["이브이의 유연함이 익숙한 범위를 넓혀줘요.", "당신의 꾸준함은 이브이의 가능성을 현실로 키워줘요."]),
      ],
      brain: [
        character("뮤츠", "🔮", "강력한 초능력과 자아에 대한 질문을 품고 자신의 존재 의미를 찾아가는 전설의 포켓몬이에요.", "혼자 깊게 생각하며 자신만의 답과 기준을 만들어가는 타입이에요.", ["통찰력", "집중력", "독창성"], ["본질을 빠르게 파악해요", "자기 기준이 분명해요"], ["혼자 해결하려는 경향이 있어요", "감정을 거리 두고 볼 때가 있어요"], "루카리오", "🔷", ["루카리오는 말하지 않은 감정까지 읽어줘요.", "서로의 강한 신념을 존중하며 깊은 신뢰를 만들어요."]),
        character("후딘", "🥄", "뛰어난 기억력과 지능, 강력한 초능력으로 복잡한 전투를 계산하는 포켓몬이에요.", "정보를 빠르게 정리하고 가장 효율적인 해답을 설계하는 전략가예요.", ["분석력", "기억력", "전략"], ["복잡한 문제를 구조화해요", "계획의 빈틈을 잘 찾아요"], ["생각이 행동보다 앞설 수 있어요", "완벽한 답을 오래 찾기도 해요"], "리자몽", "🔥", ["리자몽의 실행력이 생각을 현실로 옮겨줘요.", "당신의 전략이 리자몽의 강한 에너지에 방향을 잡아줘요."]),
      ],
      wild: [
        character("리자몽", "🔥", "하늘을 누비며 강한 상대에게 도전하고 뜨거운 불꽃으로 한계를 넘는 포켓몬이에요.", "목표가 생기면 거침없이 날아오르는 강한 승부사 기질이 있어요.", ["도전", "자신감", "독립심"], ["큰 목표에도 뛰어들어요", "결정적인 순간에 강해요"], ["승부욕이 앞설 수 있어요", "도움을 늦게 요청해요"], "후딘", "🥄", ["후딘의 전략이 에너지를 정확한 곳에 집중시켜줘요.", "당신의 추진력이 후딘의 계획을 빠르게 실현해요."]),
        character("루카리오", "🔷", "생명체의 파동인 파장을 감지해 마음과 움직임을 읽고 정의롭게 싸우는 포켓몬이에요.", "직감과 신념을 믿고 소중한 사람을 위해 과감하게 움직여요.", ["직감", "충성심", "결단력"], ["사람의 진심을 잘 읽어요", "믿는 가치를 끝까지 지켜요"], ["경계심이 강해질 때가 있어요", "혼자 책임을 떠안을 수 있어요"], "뮤츠", "🔮", ["뮤츠의 깊은 사고가 직감에 새로운 관점을 더해줘요.", "당신의 따뜻한 충성심이 뮤츠의 경계를 편하게 풀어줘요."]),
      ],
    },
  },
  {
    id: "marvel",
    universe: "마블",
    title: "나와 비슷한 마블 캐릭터",
    description: "내 안의 히어로 성향 찾기",
    icon: "🦸",
    results: {
      spark: [
        character("스파이더맨", "🕸️", "평범한 일상과 히어로의 책임 사이에서 고민하면서도 이웃을 위해 계속 일어서는 영웅이에요.", "유쾌하고 친근하지만 중요한 순간에는 책임감을 발휘해요.", ["유머", "공감", "순발력"], ["긴장을 웃음으로 풀어요", "위기에 빠르게 대응해요"], ["모든 책임을 혼자 지려 해요", "감정에 따라 무리할 때가 있어요"], "캡틴 아메리카", "🛡️", ["캡틴의 중심이 흔들리는 순간에 방향을 잡아줘요.", "당신의 유연함이 캡틴의 원칙에 인간적인 여유를 더해요."]),
        character("스타로드", "🎧", "우주를 떠돌던 모험가에서 가디언즈 오브 갤럭시를 이끄는 리더로 성장한 인물이에요.", "좋아하는 사람들과 유쾌하게 모험하며 예상 밖의 순간에 리더십을 보여줘요.", ["유쾌함", "낙천성", "임기응변"], ["어색한 분위기를 깨요", "위기에서 기발한 수를 찾아요"], ["감정적으로 결정할 때가 있어요", "진지함을 농담으로 감출 수 있어요"], "블랙 팬서", "🐾", ["블랙 팬서의 신중함이 즉흥적인 선택을 보완해줘요.", "당신의 유머가 무거운 책임 속에도 숨 쉴 틈을 만들어요."]),
      ],
      anchor: [
        character("캡틴 아메리카", "🛡️", "약자를 지키겠다는 신념과 방패를 들고 시대를 넘어 동료들의 중심이 된 어벤져예요.", "원칙과 사람을 지키며 팀이 흔들릴 때 중심을 잡아줘요.", ["신뢰", "책임", "리더십"], ["어려울수록 원칙을 지켜요", "사람에게 믿음을 줘요"], ["융통성이 부족해 보일 수 있어요", "책임을 과하게 떠안아요"], "스파이더맨", "🕸️", ["스파이더맨의 재치가 단단한 분위기를 부드럽게 해줘요.", "당신의 믿음은 스파이더맨이 끝까지 책임질 힘이 돼요."]),
        character("블랙 팬서", "🐾", "와칸다의 국왕이자 수호자로서 전통과 변화 사이에서 공동체의 미래를 선택하는 영웅이에요.", "차분한 품격과 책임감으로 사람들을 보호하고 더 나은 변화를 이끌어요.", ["품격", "책임감", "균형감"], ["멀리 보고 결정해요", "공동체를 우선해요"], ["속마음을 쉽게 보이지 않아요", "결정의 무게를 혼자 감당해요"], "스타로드", "🎧", ["스타로드의 자유로움이 새로운 선택지를 보여줘요.", "당신의 균형감이 스타로드의 모험에 안전한 중심을 만들어요."]),
      ],
      brain: [
        character("아이언맨", "🤖", "천재 공학자 토니 스타크가 직접 만든 슈트를 입고 자신의 실수를 책임지는 영웅으로 변해가요.", "문제를 새롭게 정의하고 영리한 방법으로 돌파하는 해결사예요.", ["창의성", "전략", "자신감"], ["없는 해답도 만들어내요", "큰 그림을 빠르게 설계해요"], ["확신이 고집으로 보일 수 있어요", "불안을 혼자 감추는 편이에요"], "블랙 위도우", "🕶️", ["블랙 위도우의 현실 감각이 아이디어의 빈틈을 채워줘요.", "당신의 기술과 계획은 그녀의 판단을 강력한 결과로 바꿔요."]),
        character("닥터 스트레인지", "🌀", "오만한 외과의사에서 시간을 비롯한 신비한 힘을 다루는 마법사로 성장한 인물이에요.", "수많은 가능성을 비교하고 가장 의미 있는 한 수를 선택하는 통찰형이에요.", ["통찰", "집중력", "판단력"], ["복잡한 가능성을 읽어요", "위기에도 집중을 유지해요"], ["자신의 판단을 과신할 수 있어요", "결과를 위해 감정을 미뤄요"], "토르", "🔨", ["토르의 솔직한 행동력이 긴 고민을 끝내줘요.", "당신의 통찰이 토르의 힘을 가장 필요한 방향으로 이끌어요."]),
      ],
      wild: [
        character("블랙 위도우", "🕶️", "과거를 딛고 어벤져스의 핵심 요원이 되어 정보와 판단력으로 팀을 지키는 인물이에요.", "상황을 빠르게 읽고 필요할 때 과감하게 움직이는 독립형이에요.", ["판단력", "담대함", "적응력"], ["어떤 환경에도 적응해요", "중요한 순간에 냉정해요"], ["사람을 쉽게 믿지 못해요", "약한 모습을 숨기는 편이에요"], "아이언맨", "🤖", ["아이언맨의 창의적인 자원이 당신의 선택지를 넓혀줘요.", "당신의 냉정한 판단은 그의 과감한 계획을 현실적으로 다듬어요."]),
        character("토르", "🔨", "아스가르드의 왕자에서 상실과 실패를 겪으며 진정한 영웅과 지도자로 성장해가는 인물이에요.", "큰 에너지와 솔직한 마음으로 정면 돌파하며 주변에 용기를 줘요.", ["용기", "추진력", "낙천성"], ["두려움 앞에서도 나아가요", "사람들에게 힘을 북돋워요"], ["먼저 행동하고 나중에 생각해요", "감정의 진폭이 큰 편이에요"], "닥터 스트레인지", "🌀", ["닥터 스트레인지의 분석이 힘을 정확히 사용할 때를 알려줘요.", "당신의 낙천성이 그의 냉정한 시선에 따뜻함을 더해요."]),
      ],
    },
  },
  {
    id: "demon-slayer",
    universe: "귀멸의 칼날",
    title: "나와 비슷한 귀멸의 칼날 캐릭터",
    description: "위기에서 드러나는 진짜 성향",
    icon: "⚔️",
    results: {
      spark: [
        character("카마도 탄지로", "🌊", "혈귀가 된 동생 네즈코를 인간으로 되돌리기 위해 귀살대원이 되어 길을 나선 검사예요.", "따뜻한 공감력과 포기하지 않는 끈기로 사람을 움직여요.", ["공감", "끈기", "성실"], ["상대의 아픔을 알아봐요", "어려워도 꾸준히 나아가요"], ["남의 고통까지 짊어져요", "자신에게 지나치게 엄격해요"], "토미오카 기유", "🌊", ["기유의 침착함이 뜨거운 마음을 지켜줘요.", "당신의 다정함이 기유가 마음을 열도록 도와줘요."]),
        character("아가츠마 젠이츠", "⚡", "두려움이 많지만 지켜야 할 사람이 생기면 번개의 호흡으로 놀라운 힘을 발휘하는 검사예요.", "감정이 풍부하고 솔직하며 결정적인 순간에는 누구보다 용감해져요.", ["솔직함", "감수성", "순간집중"], ["감정을 숨기지 않아요", "절박한 순간에 집중해요"], ["걱정이 쉽게 커져요", "자신의 능력을 낮게 봐요"], "히메지마 교메이", "📿", ["교메이의 안정감이 불안을 차분하게 받아줘요.", "당신의 섬세함은 교메이의 따뜻한 마음을 빠르게 알아봐요."]),
      ],
      anchor: [
        character("토미오카 기유", "🌊", "물의 호흡을 사용하는 수주로, 과묵하지만 중요한 순간마다 행동으로 사람을 구하는 검사예요.", "말보다 행동으로 믿음을 주며 흔들림 없이 자기 역할을 해요.", ["침착", "신뢰", "책임"], ["위기에도 흔들리지 않아요", "약속을 행동으로 지켜요"], ["표현이 적어 오해받기 쉬워요", "죄책감을 혼자 품어요"], "카마도 탄지로", "🌊", ["탄지로의 따뜻한 표현이 말하지 못한 마음을 이해해줘요.", "당신의 침착함은 탄지로가 지치지 않도록 받쳐줘요."]),
        character("히메지마 교메이", "📿", "귀살대의 주 가운데서도 강한 실력과 깊은 자비심을 지닌 암주예요.", "단단한 원칙과 포용력으로 주변을 보호하는 조용한 중심이에요.", ["포용력", "신념", "안정감"], ["어려운 사람을 감싸요", "흔들리지 않는 기준이 있어요"], ["책임을 너무 무겁게 받아들여요", "변화에 신중한 편이에요"], "아가츠마 젠이츠", "⚡", ["젠이츠의 생생한 감정이 일상에 활기를 더해줘요.", "당신의 안정감은 젠이츠가 자신의 힘을 믿게 해줘요."]),
      ],
      brain: [
        character("코쵸 시노부", "🦋", "힘의 한계를 독과 의학 지식으로 보완해 자신만의 방식으로 혈귀와 싸우는 충주예요.", "섬세하게 관찰하고 준비된 전략으로 상황을 풀어가요.", ["관찰", "전략", "절제"], ["작은 변화도 놓치지 않아요", "약점을 방법으로 바꿔요"], ["감정을 안으로 누르는 편이에요", "계획을 혼자 짊어져요"], "하시비라 이노스케", "🐗", ["이노스케의 솔직함이 억눌린 감정을 밖으로 꺼내줘요.", "당신의 전략은 그의 에너지를 더 강한 결과로 이어줘요."]),
        character("토키토 무이치로", "🌫️", "어린 나이에 주가 된 천재 검사로, 잃었던 기억과 소중한 마음을 되찾으며 성장해요.", "잡음을 걷어내고 중요한 한 가지에 깊게 몰입하는 천재형이에요.", ["몰입", "직관", "냉정함"], ["핵심에 빠르게 집중해요", "기술을 빠르게 익혀요"], ["주변 감정을 놓칠 수 있어요", "관심 없는 일에는 무심해 보여요"], "렌고쿠 쿄쥬로", "🔥", ["렌고쿠의 따뜻한 열정이 세상과 다시 연결해줘요.", "당신의 냉정한 집중은 렌고쿠의 기세에 정교함을 더해요."]),
      ],
      wild: [
        character("하시비라 이노스케", "🐗", "산에서 자라 독특한 감각과 짐승의 호흡으로 앞장서 싸우며 동료애를 배워가는 검사예요.", "본능적인 추진력과 승부욕으로 낯선 길을 먼저 열어요.", ["도전", "직진", "에너지"], ["겁 없이 시작해요", "몸으로 빠르게 배워요"], ["경쟁심이 앞설 수 있어요", "섬세한 표현이 서툴러요"], "코쵸 시노부", "🦋", ["시노부의 관찰력이 놓친 신호를 알려줘요.", "당신의 솔직한 힘이 시노부에게 예상 밖의 돌파구를 줘요."]),
        character("렌고쿠 쿄쥬로", "🔥", "불꽃의 호흡을 사용하는 염주로, 강한 책임감과 뜨거운 격려로 후배들을 지키는 검사예요.", "확신과 열정으로 먼저 나아가며 사람들의 용기를 깨우는 리더예요.", ["열정", "용기", "리더십"], ["주변의 사기를 높여요", "신념을 행동으로 보여줘요"], ["한계를 넘어서까지 버텨요", "타협 없이 자신을 몰아붙여요"], "토키토 무이치로", "🌫️", ["무이치로의 냉정한 판단이 열정을 오래 유지하게 해줘요.", "당신의 격려는 무이치로가 사람과 마음을 잇게 도와줘요."]),
      ],
    },
  },
  {
    id: "ghibli",
    universe: "지브리",
    title: "나와 비슷한 지브리 캐릭터",
    description: "내 일상을 닮은 이야기 주인공",
    icon: "🌿",
    recommended: true,
    results: {
      spark: [
        character("키키", "🧹", "수련을 위해 낯선 바닷가 마을에 정착해 빗자루로 배달 일을 시작하는 어린 마녀예요.", "새로운 세계에 먼저 발을 내딛고 사람들과 금세 연결돼요.", ["성장", "활기", "친화력"], ["낯선 곳에서도 시작해요", "진심으로 사람을 대해요"], ["잘해야 한다는 압박을 받아요", "자신감을 잃으면 쉽게 지쳐요"], "토토로", "🌳", ["토토로의 포근함이 지친 마음을 쉬게 해줘요.", "당신의 활기가 토토로의 평온한 세계에 생기를 더해요."]),
        character("포뇨", "🐠", "바다를 벗어나 인간 소스케와 만나며 사람의 모습과 새로운 세계를 꿈꾸는 물고기 소녀예요.", "좋아하는 것을 향해 솔직하게 달려가며 주변까지 밝게 물들여요.", ["호기심", "솔직함", "생명력"], ["기쁨을 크게 표현해요", "새로운 경험을 두려워하지 않아요"], ["마음이 앞서 사고를 칠 수 있어요", "기다림이 어려운 편이에요"], "소피", "🧶", ["소피의 차분한 돌봄이 넘치는 에너지를 편안하게 받아줘요.", "당신의 순수함은 소피가 삶의 즐거움을 다시 발견하게 해줘요."]),
      ],
      anchor: [
        character("토토로", "🌳", "숲에 사는 신비로운 존재로 사츠키와 메이에게 말없이 특별한 위로와 모험을 선물해요.", "말없이 곁을 지키며 주변에 포근한 안정감을 선물해요.", ["평온", "포용", "든든함"], ["함께 있으면 마음이 놓여요", "말없이도 상대를 받아줘요"], ["먼저 속마음을 꺼내지 않아요", "변화를 천천히 시작해요"], "키키", "🧹", ["키키의 활기가 평온한 일상에 새로운 바람을 불어줘요.", "당신의 안정감은 키키가 다시 날아오를 쉼터가 돼요."]),
        character("소피", "🧶", "마녀의 저주로 노인이 된 뒤 하울의 움직이는 성에서 스스로의 용기와 사랑을 발견하는 인물이에요.", "현실적인 돌봄과 단단한 마음으로 복잡한 사람들을 하나로 묶어요.", ["생활력", "배려", "인내심"], ["혼란을 차분히 정리해요", "사람의 좋은 면을 발견해요"], ["자신을 과소평가해요", "남을 돌보다 자신을 잊어요"], "포뇨", "🐠", ["포뇨의 순수한 에너지가 숨겨둔 욕구를 깨워줘요.", "당신의 안정적인 돌봄은 포뇨가 마음껏 탐험할 기반이 돼요."]),
      ],
      brain: [
        character("하울", "🏰", "움직이는 성에 살며 강력한 마법을 쓰지만 전쟁과 자기 마음 사이에서 흔들리는 마법사예요.", "감각과 상상력이 풍부하고 자신만의 세계를 섬세하게 가꿔요.", ["감각", "창의성", "몰입"], ["남다른 해결책을 만들어요", "아름다움과 가능성을 잘 봐요"], ["감정 기복이 커질 때가 있어요", "부담스러운 현실을 피하려 해요"], "산", "🐺", ["산의 단단한 소신이 흔들리는 마음에 기준을 세워줘요.", "당신의 상상력은 산에게 세상을 바꿀 다른 방법을 보여줘요."]),
        character("하쿠", "🐉", "유바바의 제자로 일하면서도 치히로를 돕고 잃어버린 자신의 이름과 기억을 되찾는 강의 신이에요.", "상황을 조용히 읽고 필요한 순간에 정확한 도움을 건네는 안내자예요.", ["통찰", "헌신", "침착함"], ["복잡한 상황의 길을 찾아요", "소중한 사람을 묵묵히 도와요"], ["자기 정체성을 잊고 역할에 갇힐 수 있어요", "감정을 숨기는 편이에요"], "나우시카", "🛩️", ["나우시카의 넓은 시야가 잃어버린 방향을 되찾게 해줘요.", "당신의 침착한 안내는 그녀의 큰 이상을 구체적인 길로 만들어요."]),
      ],
      wild: [
        character("산", "🐺", "늑대신에게 길러져 숲을 파괴하는 인간들과 맞서며 자신이 믿는 세계를 지키는 소녀예요.", "자신이 믿는 가치를 위해 타협하지 않고 단단하게 나아가요.", ["소신", "독립", "용기"], ["가치를 위해 행동해요", "위협 앞에서 물러서지 않아요"], ["경계심이 강해질 수 있어요", "다른 관점을 받아들이는 데 시간이 걸려요"], "하울", "🏰", ["하울의 상상력이 갈등을 푸는 새로운 길을 보여줘요.", "당신의 소신은 하울이 피하지 않고 선택하도록 이끌어요."]),
        character("나우시카", "🛩️", "바람계곡의 공주로서 부해와 생명들의 진실을 이해하고 인간과 자연의 공존을 위해 행동해요.", "두려움보다 이해를 선택하고 더 큰 미래를 위해 과감하게 움직여요.", ["탐구심", "용기", "공감력"], ["낯선 존재도 이해하려 해요", "위험 속에서 먼저 행동해요"], ["이상을 위해 자신을 희생해요", "모든 갈등을 책임지려 해요"], "하쿠", "🐉", ["하쿠의 침착한 판단이 큰 이상을 안전하게 지켜줘요.", "당신의 공감은 하쿠가 잊었던 자신과 연결되게 해줘요."]),
      ],
    },
  },
  {
    id: "sanrio",
    universe: "산리오",
    title: "나와 비슷한 산리오 캐릭터",
    description: "귀여움 속 숨은 성격 유형",
    icon: "🎀",
    recommended: true,
    results: {
      spark: [
        character("헬로키티", "🎀", "런던 교외에서 가족과 지내며 쿠키 만들기와 친구 사귀기를 좋아하는 밝은 캐릭터예요.", "어디서나 자연스럽게 친구를 만들고 밝은 분위기를 전해요.", ["사교성", "긍정", "다정함"], ["누구에게나 먼저 다가가요", "작은 기쁨을 잘 나눠요"], ["싫은 감정을 숨길 수 있어요", "관계를 위해 자신을 양보해요"], "폼폼푸린", "🍮", ["폼폼푸린의 여유가 바쁜 마음을 편하게 해줘요.", "당신의 밝음이 느긋한 일상에 즐거운 계기를 만들어요."]),
        character("포차코", "⚽", "산책과 바나나 아이스크림을 좋아하고 농구와 축구를 즐기는 호기심 많은 강아지 캐릭터예요.", "새로운 재미를 발견하면 먼저 뛰어나가 친구들과 에너지를 나눠요.", ["호기심", "활동성", "친화력"], ["새로운 활동을 즐겨요", "친구에게 활기를 전해요"], ["흥미가 자주 바뀔 수 있어요", "생각보다 행동이 먼저 나가요"], "마이멜로디", "🐰", ["마이멜로디의 차분한 다정함이 빠른 템포를 편안하게 잡아줘요.", "당신의 활력이 마이멜로디에게 새로운 추억을 선물해요."]),
      ],
      anchor: [
        character("폼폼푸린", "🍮", "갈색 베레모를 쓰고 친구들과 느긋한 시간을 보내는 골든리트리버 캐릭터예요.", "편안하고 느긋한 매력으로 모두가 쉬어갈 자리를 만들어요.", ["여유", "포근함", "친근함"], ["사람을 편안하게 해요", "작은 일에도 만족해요"], ["결정을 미룰 때가 있어요", "경쟁적인 상황을 피하려 해요"], "헬로키티", "🎀", ["헬로키티의 사교성이 새로운 만남을 열어줘요.", "당신의 포근함은 헬로키티가 언제든 돌아올 쉼터가 돼요."]),
        character("마이멜로디", "🐰", "마리랜드의 숲에서 태어나 엄마와 쿠키를 굽고 친구 플랫과 케이크 먹기를 좋아하는 캐릭터예요.", "부드럽고 성실한 마음으로 가까운 사람을 세심하게 챙겨요.", ["다정함", "성실함", "안정감"], ["작은 마음도 세심히 살펴요", "꾸준한 애정을 표현해요"], ["싫은 부탁을 거절하기 어려워요", "상처를 속으로 삼킬 수 있어요"], "포차코", "⚽", ["포차코의 호기심이 익숙한 일상에 즐거운 변화를 더해줘요.", "당신의 안정감은 포차코가 마음껏 도전할 든든한 기반이 돼요."]),
      ],
      brain: [
        character("시나모롤", "☁️", "긴 귀로 하늘을 날아 카페 시나몬에 찾아온 뒤 친구들과 함께 지내는 하얀 강아지 캐릭터예요.", "섬세한 감수성과 상상력으로 작은 기쁨을 잘 발견해요.", ["감수성", "상상력", "배려"], ["분위기 변화를 잘 느껴요", "부드러운 아이디어가 많아요"], ["낯가림이 생길 수 있어요", "상처를 오래 품을 때가 있어요"], "쿠로미", "🖤", ["쿠로미의 솔직함이 망설이는 마음을 밖으로 꺼내줘요.", "당신의 섬세함은 쿠로미의 숨은 다정함을 알아봐요."]),
        character("턱시도샘", "🎩", "남극의 턱시도 섬에서 태어나 영국 유학을 했고 365개의 나비넥타이를 모은 패션 감각 좋은 펭귄이에요.", "디테일과 분위기를 꼼꼼히 살피며 자신만의 감각으로 일상을 정돈해요.", ["감각", "정리력", "관찰력"], ["작은 차이도 잘 발견해요", "취향과 기준이 분명해요"], ["사소한 부분에 오래 고민해요", "계획이 흐트러지면 당황할 수 있어요"], "배드바츠마루", "🐧", ["배드바츠마루의 대담함이 완벽한 계획을 실행하게 해줘요.", "당신의 세심함은 그의 장난이 선을 넘지 않도록 균형을 잡아줘요."]),
      ],
      wild: [
        character("쿠로미", "🖤", "검은 두건과 장난기 많은 모습 뒤에 소녀다운 취향과 솔직한 감정을 지닌 캐릭터예요.", "솔직하고 개성 넘치며 남의 시선보다 나다운 선택을 중요하게 여겨요.", ["개성", "솔직함", "자유"], ["자기 취향이 분명해요", "생각을 행동으로 옮겨요"], ["감정적으로 반응할 수 있어요", "강한 표현이 오해를 부를 수 있어요"], "시나모롤", "☁️", ["시나모롤의 부드러움이 거친 표현 속 진심을 알아줘요.", "당신의 당당함은 시나모롤이 자신감을 내도록 도와줘요."]),
        character("배드바츠마루", "🐧", "고저스타운에서 반려 악어 포치와 지내며 언젠가 크게 성공하길 꿈꾸는 장난꾸러기 펭귄이에요.", "남들이 정한 답보다 자기 방식을 믿고 재치 있게 판을 뒤집어요.", ["독립심", "대담함", "재치"], ["눈치 보지 않고 도전해요", "예상 밖의 재미를 만들어요"], ["반항적으로 보일 수 있어요", "진지한 마음을 장난으로 감춰요"], "턱시도샘", "🎩", ["턱시도샘의 정리력이 거침없는 아이디어를 멋지게 완성해줘요.", "당신의 대담함은 턱시도샘이 새로운 스타일을 시도하도록 자극해요."]),
      ],
    },
  },
  {
    id: "harry-potter",
    universe: "해리포터",
    title: "나와 비슷한 해리포터 캐릭터",
    description: "마법학교에서 발견하는 나의 성향",
    icon: "🪄",
    recommended: true,
    results: {
      spark: [
        character("론 위즐리", "🧣", "해리와 헤르미온느의 가장 가까운 친구로 수많은 모험에서 유머와 의리를 보여주는 마법사예요.", "유쾌하고 인간적인 매력으로 긴장된 순간에도 친구들을 웃게 해요.", ["유머", "의리", "솔직함"], ["친구를 위해 용기를 내요", "분위기를 자연스럽게 풀어요"], ["비교에 예민할 수 있어요", "감정이 앞서 말할 때가 있어요"], "헤르미온느 그레인저", "📚", ["헤르미온느의 준비성이 즉흥적인 선택을 든든하게 받쳐줘요.", "당신의 유머는 그녀가 긴장을 내려놓게 해줘요."]),
        character("프레드 위즐리", "🎆", "쌍둥이 형제 조지와 장난감 가게를 열고 어두운 시기에도 웃음과 저항을 잃지 않는 마법사예요.", "틀을 깨는 유머와 대담한 아이디어로 사람들에게 활기를 줘요.", ["재치", "창의력", "대담함"], ["두려운 순간에도 웃음을 만들어요", "아이디어를 빠르게 실행해요"], ["장난이 선을 넘을 수 있어요", "위험을 가볍게 볼 때가 있어요"], "네빌 롱바텀", "🌿", ["네빌의 진중함이 대담한 시도에 안전한 기준을 더해줘요.", "당신의 격려는 네빌이 숨은 용기를 꺼내도록 도와줘요."]),
      ],
      anchor: [
        character("해리 포터", "⚡", "볼드모트의 위협에 맞서 친구들과 함께 싸우며 사랑과 선택의 힘을 증명하는 마법사예요.", "소중한 사람을 지키기 위해 끝까지 버티는 용기와 책임감을 가졌어요.", ["용기", "우정", "책임"], ["위험 앞에서도 사람을 지켜요", "끝까지 포기하지 않아요"], ["혼자 해결하려는 경향이 있어요", "위험을 감수하며 무리할 때가 있어요"], "루나 러브굿", "🌙", ["루나의 독특한 시선이 막힌 상황에 새로운 길을 보여줘요.", "당신의 든든한 우정은 루나가 편견 속에서도 자신을 지키게 해줘요."]),
        character("네빌 롱바텀", "🌿", "소심한 학생으로 시작하지만 친구와 학교를 지키기 위해 맞서는 용감한 그리핀도르로 성장해요.", "천천히 단단해지며 결정적인 순간에 자신의 용기를 증명하는 성장형이에요.", ["성실함", "용기", "인내"], ["실패해도 다시 배워요", "옳은 일을 위해 버텨요"], ["자신감을 얻는 데 시간이 걸려요", "실수를 오래 마음에 담아요"], "프레드 위즐리", "🎆", ["프레드의 장난기가 긴장을 풀고 시도할 용기를 줘요.", "당신의 진심과 꾸준함은 프레드의 아이디어에 깊이를 더해줘요."]),
      ],
      brain: [
        character("헤르미온느 그레인저", "📚", "끊임없이 공부하고 준비한 지식으로 친구들을 여러 위기에서 구해내는 뛰어난 마법사예요.", "준비와 지식을 무기로 복잡한 문제를 정확하게 해결해요.", ["지성", "준비성", "판단력"], ["필요한 정보를 미리 찾아요", "압박 속에서도 답을 만들어요"], ["완벽주의로 지칠 수 있어요", "규칙과 기준을 강하게 적용해요"], "론 위즐리", "🧣", ["론의 유머가 완벽해야 한다는 긴장을 풀어줘요.", "당신의 준비성은 론이 용기를 행동으로 옮기게 해줘요."]),
        character("알버스 덤블도어", "🧙", "호그와트의 교장으로 오랜 경험과 통찰을 바탕으로 볼드모트에 맞설 사람들을 이끄는 마법사예요.", "사람의 선택과 가능성을 오래 바라보며 큰 흐름을 설계하는 통찰형이에요.", ["통찰력", "전략", "포용력"], ["멀리 내다보고 준비해요", "사람의 가능성을 믿어요"], ["계획을 충분히 설명하지 않아요", "큰 목적을 위해 거리를 둘 때가 있어요"], "시리우스 블랙", "🐺", ["시리우스의 솔직한 열정이 계획 속 사람의 감정을 놓치지 않게 해줘요.", "당신의 통찰은 시리우스의 충동을 의미 있는 행동으로 이끌어요."]),
      ],
      wild: [
        character("루나 러브굿", "🌙", "남들이 믿지 않는 것을 자유롭게 말하면서도 편견에 흔들리지 않고 친구들을 돕는 마법사예요.", "남들과 다른 시선을 자연스럽게 받아들이고 자기만의 세계를 지켜요.", ["독창성", "자유", "통찰"], ["고정관념 밖을 바라봐요", "있는 그대로의 사람을 받아줘요"], ["현실과 동떨어져 보일 수 있어요", "외로움을 혼자 견디는 편이에요"], "해리 포터", "⚡", ["해리의 행동력이 자유로운 생각을 현실의 변화로 이어줘요.", "당신의 편견 없는 시선은 해리가 혼자가 아님을 느끼게 해줘요."]),
        character("시리우스 블랙", "🐺", "누명을 쓰고도 자유와 사랑하는 사람을 지키기 위해 위험을 감수하는 해리의 대부예요.", "강한 충성심과 자유로운 기질로 억압에 맞서고 사람을 뜨겁게 지켜요.", ["자유", "충성심", "결단력"], ["소중한 사람을 끝까지 지켜요", "부당함에 과감히 맞서요"], ["충동적으로 위험을 감수해요", "과거의 상처에 머물 때가 있어요"], "알버스 덤블도어", "🧙", ["덤블도어의 긴 시야가 감정적인 선택에 방향을 더해줘요.", "당신의 솔직한 충성심은 그의 전략이 사람을 향하게 해줘요."]),
      ],
    },
  },
].filter((theme) => theme.id !== "sanrio");

const chemistryThemeIds = ["pokemon", "marvel", "demon-slayer", "ghibli", "harry-potter"];
const profileStorageKey = "our-lab-profile";
const roomStorageKey = "our-lab-room";
const resultsStorageKey = "our-lab-results";
const archetypes: Archetype[] = ["spark", "anchor", "brain", "wild"];
const chemistryPositions = [
  { x: 17, y: 52 }, { x: 57, y: 66 }, { x: 72, y: 34 }, { x: 38, y: 42 },
  { x: 83, y: 61 }, { x: 28, y: 72 }, { x: 53, y: 30 }, { x: 12, y: 31 },
];

function isArchetype(value: unknown): value is Archetype {
  return typeof value === "string" && archetypes.includes(value as Archetype);
}

function compatibilityScore(left: Archetype, right: Archetype): number {
  if (left === right) return left === "spark" ? 92 : left === "anchor" ? 90 : left === "brain" ? 87 : 89;
  const key = [left, right].sort().join("-");
  return ({
    "anchor-spark": 95,
    "brain-spark": 88,
    "spark-wild": 94,
    "anchor-brain": 94,
    "anchor-wild": 91,
    "brain-wild": 93,
  } as Record<string, number>)[key] ?? 88;
}

function quizQuestion(
  question: string,
  context: string,
  spark: string,
  anchor: string,
  brain: string,
  wild: string,
): QuizQuestion {
  return {
    question,
    context,
    options: [
      { text: spark, type: "spark" },
      { text: anchor, type: "anchor" },
      { text: brain, type: "brain" },
      { text: wild, type: "wild" },
    ],
  };
}

const questionsByTheme: Record<string, QuizQuestion[]> = {
  pokemon: [
    quizQuestion("첫 파트너 포켓몬을 만났다!", "가장 먼저 하고 싶은 일은?", "반갑게 이름을 부르며 바로 놀아준다", "좋아하는 먹이와 쉴 곳부터 챙긴다", "특성과 기술을 꼼꼼히 관찰한다", "눈이 마주친 순간 함께 모험을 떠난다"),
    quizQuestion("긴 포켓몬 여행을 준비한다면?", "가방에 꼭 넣을 한 가지", "친구들과 나눠 먹을 간식", "상처를 치료할 회복 도구", "지역 정보가 담긴 포켓몬 도감", "어디서든 버틸 수 있는 튼튼한 신발"),
    quizQuestion("숲에서 다친 야생 포켓몬을 발견했다", "나는 어떻게 도울까?", "긴장을 풀도록 다정하게 말을 건다", "안전한 곳으로 옮겨 끝까지 돌본다", "상태와 주변 흔적부터 확인한다", "위험을 감수하고 바로 품에 안아 구한다"),
    quizQuestion("체육관 관장이 예상 밖의 기술을 썼다!", "다음 나의 선택은?", "파트너를 응원해 분위기를 바꾼다", "흔들리지 않고 익숙한 작전을 이어간다", "상성표를 떠올려 전술을 다시 짠다", "새로운 기술로 정면 승부한다"),
    quizQuestion("여행 팀에서 내가 맡을 역할은?", "가장 자연스러운 모습", "모두를 웃게 하는 분위기 담당", "식사와 휴식을 챙기는 든든한 보호자", "경로와 전략을 정하는 브레인", "미지의 길을 먼저 확인하는 탐험가"),
    quizQuestion("라이벌이 승부를 걸어왔다", "내 마음에 가까운 반응", "재미있는 승부가 되겠다며 웃는다", "파트너의 컨디션부터 확인한다", "지난 배틀 기록을 떠올려 약점을 찾는다", "망설이지 않고 바로 받아들인다"),
    quizQuestion("낯선 동굴에서 길을 잃었다", "탈출 방법을 고른다면?", "메아리로 친구들의 위치를 찾는다", "모두 함께 있도록 대열을 정돈한다", "표식과 바람의 방향을 분석한다", "감이 오는 통로로 앞장서 나아간다"),
    quizQuestion("새로운 마을에 도착한 첫날", "어디부터 가볼까?", "광장에서 주민들과 이야기한다", "포켓몬센터에서 안전하게 쉬어간다", "도서관에서 지역 전설을 조사한다", "지도에 없는 장소부터 찾아간다"),
    quizQuestion("아주 희귀한 진화 아이템을 얻었다", "어떻게 사용할까?", "친구들과 기쁨부터 나눈다", "파트너가 원할 때까지 소중히 보관한다", "진화 조건과 결과를 충분히 연구한다", "지금이 순간이라고 느끼면 바로 사용한다"),
    quizQuestion("파트너와 의견이 엇갈렸다", "관계를 푸는 나의 방식", "좋아하는 놀이로 기분을 풀어준다", "서두르지 않고 마음이 열릴 때까지 기다린다", "무엇이 불편했는지 원인을 되짚는다", "솔직한 마음을 바로 보여준다"),
    quizQuestion("포켓몬 리그에서 우승했다!", "가장 먼저 떠오르는 것은?", "응원해준 사람들과 파티하기", "함께 버틴 파트너를 꼭 안아주기", "배틀을 복기하며 다음 목표 세우기", "더 강한 상대를 찾아 새 여행 떠나기"),
    quizQuestion("어떤 트레이너로 기억되고 싶을까?", "가장 듣고 싶은 한마디", "함께 있으면 즐거운 트레이너", "어떤 순간에도 믿을 수 있는 트레이너", "전략이 놀랍고 배울 점 많은 트레이너", "자기만의 길을 개척한 트레이너"),
  ],
  marvel: [
    quizQuestion("도심 한복판에 갑자기 포털이 열렸다!", "히어로가 된 나의 첫 행동", "사람들을 안심시키며 대피시킨다", "가장 위험한 곳에서 시민을 지킨다", "포털의 에너지 패턴을 분석한다", "망설이지 않고 포털 안으로 뛰어든다"),
    quizQuestion("한 가지 초능력을 얻는다면?", "가장 끌리는 힘", "사람들의 마음을 밝히는 에너지", "누구도 다치지 않게 지키는 방어력", "미래의 가능성을 읽는 지능", "하늘과 우주를 자유롭게 누비는 힘"),
    quizQuestion("새 어벤져스 팀이 처음 모였다", "내가 자연스럽게 하는 일", "어색함을 깨고 팀을 웃게 한다", "각자의 이야기를 듣고 팀을 묶는다", "능력을 분석해 역할을 배분한다", "첫 임무를 제안하고 바로 움직인다"),
    quizQuestion("빌런이 협상을 제안했다", "나의 판단 방식", "대화로 빈틈을 만들며 시간을 번다", "인질과 동료의 안전을 최우선으로 둔다", "말 속 모순과 숨은 목적을 찾아낸다", "함정이어도 직접 마주해 결판낸다"),
    quizQuestion("나의 정체가 세상에 공개됐다", "가장 가까운 반응", "유머로 상황을 받아들이고 소통한다", "가족과 가까운 사람들의 안전을 챙긴다", "예상되는 위험과 대응책을 정리한다", "숨지 않고 내 선택을 당당히 선언한다"),
    quizQuestion("팀의 장비가 임무 직전 고장 났다", "나는 어떻게 해결할까?", "긴장을 풀며 모두의 아이디어를 모은다", "쓸 수 있는 장비를 차분히 나눠준다", "원인을 찾아 즉석에서 수리한다", "장비 없이도 가능한 작전으로 바꾼다"),
    quizQuestion("동료가 큰 실수를 했다", "내가 건넬 말", "다음엔 우리가 더 멋지게 해보자", "괜찮아, 끝까지 같이 책임질게", "왜 생겼는지 함께 차근차근 보자", "이미 지난 일이야, 지금 수습하러 가자"),
    quizQuestion("한 명이 희생해야 모두를 구할 수 있다면?", "가장 먼저 드는 생각", "또 다른 방법이 있을 거라며 희망을 준다", "누구도 혼자 희생하지 않게 곁에 선다", "모든 경우의 수를 끝까지 계산한다", "필요하다면 내가 먼저 나서겠다고 한다"),
    quizQuestion("뉴스에서 나를 계속 주목한다", "대중 앞에서의 모습", "친근하게 농담하며 사람들과 가까워진다", "말보다 꾸준한 행동으로 신뢰를 쌓는다", "필요한 사실만 정확하게 전달한다", "평가와 상관없이 내 방식대로 행동한다"),
    quizQuestion("임무 없는 날의 히어로 본부", "나는 무엇을 하고 있을까?", "동료들을 불러 게임과 파티를 연다", "공용 공간과 장비를 조용히 정돈한다", "새 기술이나 작전을 연구한다", "혼자 도시를 날며 새로운 곳을 탐색한다"),
    quizQuestion("팀이 둘로 나뉘어 충돌한다", "내가 맡을 역할", "양쪽의 긴장을 풀고 대화 자리를 만든다", "팀이 지켜야 할 약속과 신뢰를 상기시킨다", "쟁점을 정리해 현실적인 절충안을 낸다", "내가 옳다고 믿는 쪽에 분명히 선다"),
    quizQuestion("영웅으로서 남기고 싶은 것은?", "나의 히어로 레거시", "두려운 순간에도 사람들에게 준 웃음", "끝까지 사람을 지켜낸 믿음", "세상을 바꾼 발명과 새로운 해답", "누구도 가지 않은 길을 연 용기"),
  ],
  "demon-slayer": [
    quizQuestion("까마귀가 긴급 임무를 전해왔다", "출발 전 나의 모습", "동료의 긴장을 풀어주며 함께 나선다", "장비와 약을 챙기고 모두를 확인한다", "지역과 혈귀의 흔적을 먼저 조사한다", "한시라도 빨리 달려가 현장을 지킨다"),
    quizQuestion("밤길에서 혈귀의 기척이 느껴진다", "가장 먼저 하는 행동", "동료에게 신호를 보내 호흡을 맞춘다", "민간인이 없는지 주변부터 살핀다", "냄새와 발자국으로 위치를 좁힌다", "기척을 따라 가장 앞에서 검을 뽑는다"),
    quizQuestion("동료가 전투 중 다쳤다", "나는 어떻게 할까?", "정신을 잃지 않도록 계속 말을 건다", "안전한 곳으로 옮겨 상처를 돌본다", "적의 패턴을 읽어 접근을 차단한다", "동료 대신 공격을 받아내며 맞선다"),
    quizQuestion("혈귀에게도 슬픈 과거가 있음을 알았다", "내 마음과 가까운 선택", "마지막 순간만큼은 따뜻한 말을 건넨다", "피해자를 지키되 그 슬픔도 외면하지 않는다", "과거와 현재의 행동을 분리해 판단한다", "연민은 품되 해야 할 일을 끝낸다"),
    quizQuestion("고된 훈련이 계속된다", "버티는 나만의 방식", "동료와 경쟁하며 즐겁게 이어간다", "매일 정한 분량을 묵묵히 반복한다", "호흡과 움직임을 기록해 효율을 높인다", "한계를 넘길 때까지 강도를 끌어올린다"),
    quizQuestion("주 회의에서 의견이 갈렸다", "나의 발언 방식", "서로의 장점을 말하며 분위기를 누그러뜨린다", "귀살대의 원칙과 동료애를 강조한다", "정보와 위험도를 정리해 근거를 제시한다", "돌려 말하지 않고 신념을 분명히 밝힌다"),
    quizQuestion("압도적인 혈귀 앞에서 두려움이 몰려온다", "다시 검을 드는 이유", "곁의 동료와 나눈 약속을 떠올린다", "내가 지켜야 할 사람들을 생각한다", "지금까지 익힌 호흡과 약점을 되짚는다", "두려워도 한 걸음 먼저 내딛는다"),
    quizQuestion("마을 사람들을 대피시켜야 한다", "내가 맡을 역할", "아이들과 주민을 안심시키며 이끈다", "뒤처지는 사람 곁을 끝까지 지킨다", "안전한 길과 이동 순서를 설계한다", "위험한 길을 막아 시간을 번다"),
    quizQuestion("전투 중 일륜도가 부러졌다", "다음 행동은?", "동료와 호흡을 맞춰 빈틈을 만든다", "무리하지 않고 방어하며 기회를 기다린다", "주변 지형과 남은 도구를 활용한다", "맨손이라도 물러서지 않고 맞선다"),
    quizQuestion("동료와 임무 방식이 다르다", "갈등을 푸는 방법", "먼저 식사하며 마음을 편하게 만든다", "상대의 사정을 듣고 믿음을 확인한다", "각 방식의 장단점을 비교해 합의한다", "전투에서 행동으로 내 진심을 증명한다"),
    quizQuestion("임무가 끝난 뒤 얻은 짧은 휴식", "가장 하고 싶은 일", "동료들과 웃으며 맛있는 음식을 먹는다", "가족 같은 사람들 곁에서 조용히 쉰다", "검술과 호흡을 복기하며 기록한다", "자연 속에서 혼자 몸과 마음을 단련한다"),
    quizQuestion("귀살대원으로 기억되고 싶은 모습", "가장 마음에 닿는 말", "절망 속에서도 웃음을 준 사람", "끝까지 동료와 약자를 지킨 사람", "냉정한 판단으로 모두를 살린 사람", "신념을 위해 누구보다 용감했던 사람"),
  ],
  ghibli: [
    quizQuestion("골목 끝에서 처음 보는 문을 발견했다", "문 앞에 선 나의 선택", "친구를 불러 함께 열어본다", "주변이 안전한지 천천히 살핀다", "문양과 흔적에 담긴 의미를 추리한다", "가슴이 뛰는 대로 바로 문을 연다"),
    quizQuestion("낯선 세계에서 작은 생명체를 만났다", "가장 먼저 하는 행동", "웃으며 인사하고 이름을 붙여준다", "먹을 것과 편히 쉴 곳을 마련한다", "어디에서 왔는지 조용히 관찰한다", "그 생명체를 따라 새로운 길로 간다"),
    quizQuestion("갑자기 하늘을 날 수 있게 됐다!", "처음 향하고 싶은 곳", "친구들 머리 위를 돌며 손을 흔든다", "익숙한 마을을 천천히 내려다본다", "지도에서 궁금했던 장소를 확인한다", "구름 너머 보이지 않는 곳까지 날아간다"),
    quizQuestion("숲과 마을 사이에 큰 갈등이 생겼다", "내가 할 수 있는 일", "양쪽이 마음을 열도록 만남을 만든다", "다치는 존재가 없도록 경계를 지킨다", "갈등의 시작과 생태 변화를 조사한다", "숲 깊숙이 들어가 진짜 원인을 마주한다"),
    quizQuestion("마법이 깃든 음식을 받았다", "먹기 전 나의 반응", "향을 맡고 모두와 조금씩 나눠 먹는다", "준 사람의 마음을 믿고 감사히 받는다", "재료와 생김새를 꼼꼼히 살펴본다", "신기한 일이 생길 것 같아 한입 먹는다"),
    quizQuestion("움직이는 성에서 방 하나를 고른다면?", "내가 머물고 싶은 공간", "언제나 친구들이 모이는 밝은 주방", "따뜻한 불과 침대가 있는 포근한 방", "마법책과 도구가 가득한 서재", "문을 열 때마다 풍경이 바뀌는 다락방"),
    quizQuestion("비를 맞은 낯선 사람이 찾아왔다", "나는 어떻게 맞이할까?", "따뜻한 차를 건네며 이야기를 나눈다", "수건과 마른 옷부터 조용히 챙긴다", "왜 여기까지 왔는지 상황을 파악한다", "함께 비를 뚫고 목적지까지 데려다준다"),
    quizQuestion("소중한 사람이 저주에 걸렸다", "저주를 푸는 나의 방식", "좋았던 기억을 들려주며 마음을 깨운다", "곁을 떠나지 않고 매일 돌본다", "저주의 규칙과 조건을 찾아낸다", "저주를 건 존재에게 직접 찾아간다"),
    quizQuestion("긴 여행길에 하나만 가져갈 수 있다", "나의 선택", "함께 웃었던 사진과 편지", "오래 써서 손에 익은 물건", "여행지의 기록을 남길 노트", "어디서든 길을 만들 수 있는 작은 칼"),
    quizQuestion("누군가 특별한 마법을 선물하겠다고 한다", "내가 바라는 마법", "사람들의 마음을 이어주는 마법", "상처 입은 생명을 회복시키는 마법", "세상의 비밀을 보여주는 마법", "어디로든 자유롭게 이동하는 마법"),
    quizQuestion("하루 종일 비가 내리는 날", "지브리 속 나의 하루", "친구와 요리하며 창가에서 수다 떨기", "이불 속에서 음악을 들으며 쉬기", "빗소리를 들으며 편지나 일기 쓰기", "우산 없이 빗속을 마음껏 걸어보기"),
    quizQuestion("나의 이야기가 영화로 끝난다면?", "마지막 장면에 가까운 모습", "모두와 웃으며 다시 만날 약속을 한다", "소중한 일상으로 돌아와 평온을 누린다", "여행에서 배운 것을 기록하며 창을 연다", "새로운 바람을 따라 또 다른 길로 떠난다"),
  ],
  "harry-potter": [
    quizQuestion("기숙사 배정 모자가 오래 고민한다", "내가 속으로 바라는 곳", "재미있는 친구가 많은 곳", "서로 믿고 오래 함께하는 곳", "배움과 지혜를 가장 중요하게 여기는 곳", "야망과 개성을 마음껏 펼칠 수 있는 곳"),
    quizQuestion("첫 마법 수업에서 어려운 주문을 배운다", "나의 연습 방식", "친구와 서로 주문을 외치며 즐겁게 연습한다", "매일 조금씩 반복해 손에 익힌다", "발음과 지팡이 각도를 정확히 분석한다", "실패해도 더 강한 주문에 바로 도전한다"),
    quizQuestion("금지된 복도에서 이상한 소리가 난다", "나는 어떻게 할까?", "친구들을 모아 함께 확인한다", "교수님이나 반장에게 먼저 알린다", "도서관에서 복도의 역사를 조사한다", "혼자라도 소리가 나는 곳으로 다가간다"),
    quizQuestion("친구 때문에 기숙사 점수가 깎였다", "내가 보일 반응", "농담으로 어색함을 풀고 다시 힘낸다", "친구를 탓하지 않고 함께 만회한다", "같은 일이 없도록 규칙과 원인을 정리한다", "점수보다 친구를 지킨 선택이 중요하다고 말한다"),
    quizQuestion("마법 결투 신청을 받았다", "결투 전 준비", "상대와 가볍게 인사하며 긴장을 푼다", "방어 주문부터 단단히 연습한다", "상대가 자주 쓰는 주문을 분석한다", "내가 만든 예상 밖의 주문으로 승부한다"),
    quizQuestion("학교 안에 숨겨진 비밀을 발견했다", "누구에게 먼저 말할까?", "가장 친한 친구들에게 신나게 알린다", "믿을 수 있는 어른과 조심스럽게 상의한다", "확실한 증거를 더 모을 때까지 기록한다", "아무에게도 말하지 않고 직접 확인한다"),
    quizQuestion("밤중에 벌로 금지된 숲에 가게 됐다", "숲에서의 내 모습", "무서운 친구에게 계속 말을 건다", "일행이 흩어지지 않도록 뒤를 지킨다", "빛과 발자국으로 안전한 경로를 찾는다", "수상한 기척이 들리면 먼저 따라간다"),
    quizQuestion("기숙사 대항전 마지막 경기에 출전한다", "내가 맡고 싶은 역할", "팀의 사기를 올리는 공격수", "실점을 막는 든든한 수비수", "경기 흐름을 읽고 지시하는 전략가", "누구도 예상 못 한 플레이를 하는 승부사"),
    quizQuestion("패트로누스를 불러야 한다", "떠올리고 싶은 기억", "친구들과 배꼽 잡고 웃었던 순간", "가족과 함께한 따뜻하고 평온한 시간", "어려운 문제를 끝내 해결했던 순간", "두려움을 이기고 처음 도전했던 순간"),
    quizQuestion("마법 세계에 큰 위기가 닥쳤다", "내가 선택할 자리", "사람들에게 용기와 희망을 전하는 곳", "학교와 가족을 지키는 최전선", "정보를 모아 승리할 방법을 찾는 작전실", "가장 위험하지만 결정적인 임무의 중심"),
    quizQuestion("도서관에서 하루를 보낸다면?", "내가 찾을 책", "마법사들의 재미있는 일화 모음", "생활에 도움이 되는 실용 마법책", "고대 룬과 마법 이론서", "금지 구역에 숨겨진 미지의 마법책"),
    quizQuestion("호그와트를 졸업하는 날", "친구들이 기억할 나의 모습", "언제나 웃음과 추억을 만든 친구", "힘든 순간마다 곁을 지킨 친구", "필요할 때 답을 찾아준 친구", "누구보다 자기다운 길을 선택한 친구"),
  ],
};

function bestMatch(answers: Archetype[]): Archetype {
  const scores: Record<Archetype, number> = { spark: 0, anchor: 0, brain: 0, wild: 0 };
  answers.forEach((answer) => { scores[answer] += 1; });
  return (Object.entries(scores) as Array<[Archetype, number]>).sort((a, b) => b[1] - a[1])[0][0];
}

function resultVariant(answers: Archetype[], theme: TestTheme, type: Archetype): number {
  const weights: Record<Archetype, number> = { spark: 1, anchor: 2, brain: 3, wild: 4 };
  const signature = answers.reduce((sum, answer, index) => sum + weights[answer] * (index + 1), 0);
  return signature % theme.results[type].length;
}

function characterFor(theme: TestTheme, type: Archetype, index = 0): CharacterResult {
  const candidates = theme.results[type];
  return candidates[index % candidates.length];
}

export default function Home() {
  const [profileReady, setProfileReady] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [nicknameDraft, setNicknameDraft] = useState("");
  const [nicknameError, setNicknameError] = useState("");
  const [inviteContext, setInviteContext] = useState<InviteContext | null>(null);
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [completedResults, setCompletedResults] = useState<Record<string, SavedResult>>({});
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedTheme, setSelectedTheme] = useState<TestTheme>(themes[0]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Archetype[]>([]);
  const [resultType, setResultType] = useState<Archetype>("spark");
  const [resultIndex, setResultIndex] = useState(0);
  const [shareNotice, setShareNotice] = useState("");
  const [chemistryThemeId, setChemistryThemeId] = useState("pokemon");
  const [selectedFriend, setSelectedFriend] = useState<ChemistryFriend | null>(null);
  const [inviteNotice, setInviteNotice] = useState("");
  const [catalogThemeId, setCatalogThemeId] = useState("all");
  const [selectedCatalogCharacter, setSelectedCatalogCharacter] = useState<CatalogEntry | null>(null);
  const [chemistryParticipants, setChemistryParticipants] = useState<ChemistryParticipant[]>([]);
  const [chemistryLoading, setChemistryLoading] = useState(false);
  const [chemistryError, setChemistryError] = useState("");
  const activeQuestions = questionsByTheme[selectedTheme.id] ?? questionsByTheme.pokemon;

  useEffect(() => {
    let storedProfile: Profile | null = null;
    let storedRoomId: string | null = null;
    let storedResults: Record<string, SavedResult> = {};

    try {
      const profileValue = window.localStorage.getItem(profileStorageKey);
      storedRoomId = window.localStorage.getItem(roomStorageKey);
      const resultsValue = window.localStorage.getItem(resultsStorageKey);
      if (profileValue) storedProfile = JSON.parse(profileValue) as Profile;
      if (resultsValue) storedResults = JSON.parse(resultsValue) as Record<string, SavedResult>;
    } catch {
      window.localStorage.removeItem(profileStorageKey);
      window.localStorage.removeItem(roomStorageKey);
      window.localStorage.removeItem(resultsStorageKey);
    }

    const params = new URLSearchParams(window.location.search);
    const invitedRoomId = params.get("room");
    const nextRoomId = invitedRoomId ?? storedRoomId;

    // Initial client-only identity is restored after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProfile(storedProfile?.memberId && storedProfile.nickname ? storedProfile : null);
    setActiveRoomId(nextRoomId);
    setCompletedResults(storedResults);

    if (invitedRoomId) {
      setInviteContext({ roomId: invitedRoomId });
      window.localStorage.setItem(roomStorageKey, invitedRoomId);
      if (storedProfile?.memberId && storedProfile.nickname) setScreen("home");
    }

    setProfileReady(true);
  }, []);

  useEffect(() => {
    if (!profileReady || !profile || screen !== "chemistry") return;
    const roomId = activeRoomId;

    if (!roomId) {
      // Entering chemistry without a shared room clears any previous snapshot.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setChemistryParticipants([]);
      setChemistryError("");
      setChemistryLoading(false);
      return;
    }

    let cancelled = false;
    async function loadParticipants() {
      if (!cancelled) setChemistryLoading(true);
      try {
        const response = await fetch(`/api/rooms/${roomId}`, { cache: "no-store" });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error ?? "친구 결과를 불러오지 못했어요.");
        const participants = Array.isArray(data.results)
          ? data.results.filter((item: ChemistryParticipant) =>
              item && typeof item.memberId === "string" && typeof item.nickname === "string" &&
              themes.some((theme) => theme.id === item.themeId) &&
              isArchetype(item.resultType) && Number.isInteger(item.resultIndex),
            )
          : [];
        if (!cancelled) {
          setChemistryParticipants(participants);
          setChemistryError("");
        }
      } catch (error) {
        if (!cancelled) {
          setChemistryParticipants([]);
          setChemistryError(error instanceof Error ? error.message : "친구 결과를 불러오지 못했어요.");
        }
      } finally {
        if (!cancelled) setChemistryLoading(false);
      }
    }

    void loadParticipants();
    const refreshTimer = window.setInterval(loadParticipants, 10000);
    return () => {
      cancelled = true;
      window.clearInterval(refreshTimer);
    };
  }, [activeRoomId, profile, profileReady, screen]);

  function enterWithNickname(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nickname = nicknameDraft.trim().replace(/\s+/g, " ");
    if (!nickname || nickname.length > 12) {
      setNicknameError("닉네임을 1~12자로 입력해 주세요.");
      return;
    }

    const nextProfile = { memberId: crypto.randomUUID(), nickname };
    setProfile(nextProfile);
    setNicknameError("");
    window.localStorage.setItem(profileStorageKey, JSON.stringify(nextProfile));

    if (inviteContext) setScreen("home");
  }

  function startTest(theme: TestTheme) {
    setSelectedTheme(theme);
    setQuestionIndex(0);
    setAnswers([]);
    setResultIndex(0);
    setShareNotice("");
    setScreen("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function saveResultToRoom(roomId: string, themeId: string, savedResult: SavedResult) {
    if (!profile) return;
    const response = await fetch(`/api/rooms/${roomId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        memberId: profile.memberId,
        nickname: profile.nickname,
        themeId,
        resultType: savedResult.resultType,
        resultIndex: savedResult.resultIndex,
      }),
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.error ?? "결과를 저장하지 못했어요.");
    }
  }

  function chooseAnswer(type: Archetype) {
    const nextAnswers = [...answers, type];
    if (questionIndex === activeQuestions.length - 1) {
      const nextResultType = bestMatch(nextAnswers);
      const nextResultIndex = resultVariant(nextAnswers, selectedTheme, nextResultType);
      const savedResult = { resultType: nextResultType, resultIndex: nextResultIndex };
      const nextCompletedResults = { ...completedResults, [selectedTheme.id]: savedResult };
      setResultType(nextResultType);
      setResultIndex(nextResultIndex);
      setCompletedResults(nextCompletedResults);
      setAnswers(nextAnswers);
      setScreen("result");
      window.localStorage.setItem(resultsStorageKey, JSON.stringify(nextCompletedResults));
      if (activeRoomId) void saveResultToRoom(activeRoomId, selectedTheme.id, savedResult).catch(() => undefined);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setAnswers(nextAnswers);
    setQuestionIndex((current) => current + 1);
  }

  function goHome() {
    setScreen("home");
    setShareNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openChemistry() {
    if (completedResults[selectedTheme.id]) setChemistryThemeId(selectedTheme.id);
    setScreen("chemistry");
    setSelectedFriend(null);
    setInviteNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openCatalog() {
    setScreen("catalog");
    setSelectedCatalogCharacter(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function ensureRoom(): Promise<string> {
    if (!profile) throw new Error("닉네임을 먼저 입력해 주세요.");
    const savedResults = Object.entries(completedResults).map(([themeId, savedResult]) => ({ themeId, ...savedResult }));

    if (activeRoomId) {
      await Promise.all(savedResults.map((savedResult) => saveResultToRoom(activeRoomId, savedResult.themeId, savedResult)));
      return activeRoomId;
    }

    const response = await fetch("/api/rooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        memberId: profile.memberId,
        nickname: profile.nickname,
        results: savedResults,
      }),
    });
    const data = await response.json();
    if (!response.ok || typeof data.roomId !== "string") {
      throw new Error(data.error ?? "초대 링크를 만들지 못했어요.");
    }

    setActiveRoomId(data.roomId);
    window.localStorage.setItem(roomStorageKey, data.roomId);
    return data.roomId;
  }

  async function shareInvite(resultName?: string) {
    const roomId = await ensureRoom();
    const inviteUrl = new URL(window.location.origin);
    inviteUrl.searchParams.set("room", roomId);
    const shareData = {
      title: "우리 사이 캐릭터 테스트 같이 하자!",
      text: resultName
        ? `${profile?.nickname} 님은 ${resultName} 타입! 여러 캐릭터 테스트를 하고 친구 케미에서 만나보세요.`
        : `${profile?.nickname} 님이 초대했어요. 원하는 캐릭터 테스트를 하고 친구 케미에서 만나보세요.`,
      url: inviteUrl.toString(),
    };
    if (navigator.share) await navigator.share(shareData);
    else {
      await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
      return "초대 링크를 복사했어요!";
    }
    return "";
  }

  async function inviteFriends() {
    setInviteNotice("초대 링크를 준비하고 있어요.");
    try {
      const notice = await shareInvite();
      setInviteNotice(notice);
    } catch (error) {
      setInviteNotice(error instanceof Error ? error.message : "초대 링크를 만들지 못했어요.");
    }
  }

  async function shareResult() {
    const result = characterFor(selectedTheme, resultType, resultIndex);
    setShareNotice("초대 링크를 준비하고 있어요.");
    try {
      const notice = await shareInvite(result.name);
      setShareNotice(notice);
    } catch (error) {
      setShareNotice(error instanceof Error ? error.message : "결과 링크를 만들지 못했어요.");
    }
  }

  const requestedThemes = themes.filter((theme) => !theme.recommended);
  const recommendedThemes = themes.filter((theme) => theme.recommended);
  const result = characterFor(selectedTheme, resultType, resultIndex);
  const activeChemistryTheme = themes.find((theme) => theme.id === chemistryThemeId) ?? themes[0];
  const activeThemeParticipants = chemistryParticipants.filter((participant) => participant.themeId === chemistryThemeId);
  const myParticipant = activeThemeParticipants.find((participant) => participant.memberId === profile?.memberId);
  const visibleFriends: ChemistryFriend[] = [...activeThemeParticipants]
    .sort((left, right) => Number(right.memberId === profile?.memberId) - Number(left.memberId === profile?.memberId))
    .map((participant, index) => {
      const position = chemistryPositions[index % chemistryPositions.length];
      const isMe = participant.memberId === profile?.memberId;
      return {
        memberId: participant.memberId,
        name: participant.nickname,
        type: participant.resultType,
        characterIndex: participant.resultIndex,
        match: isMe ? 100 : myParticipant ? compatibilityScore(myParticipant.resultType, participant.resultType) : 88,
        x: position.x,
        y: position.y,
        delay: (index * 1.3) % 4,
        isMe,
      };
    });
  const selectedFriendResult = selectedFriend
    ? characterFor(activeChemistryTheme, selectedFriend.type, selectedFriend.characterIndex)
    : null;
  const pairScores = visibleFriends.flatMap((left, leftIndex) =>
    visibleFriends.slice(leftIndex + 1).map((right) => ({
      left,
      right,
      score: compatibilityScore(left.type, right.type),
    })),
  );
  const bestPair = pairScores.sort((left, right) => right.score - left.score)[0] ?? null;
  const groupChemistry = pairScores.length
    ? Math.round(pairScores.reduce((sum, pair) => sum + pair.score, 0) / pairScores.length)
    : null;
  const chemistryMetrics = groupChemistry
    ? {
        conversation: Math.min(98, groupChemistry + 3),
        trust: Math.max(72, groupChemistry - 1),
        adventure: Math.max(70, groupChemistry - 5),
      }
    : null;
  const catalogEntries: CatalogEntry[] = themes.flatMap((theme) =>
    (Object.values(theme.results) as CharacterResult[][])
      .flat()
      .map((character) => ({ theme, character })),
  );
  const filteredCatalogEntries = catalogThemeId === "all"
    ? catalogEntries
    : catalogEntries.filter(({ theme }) => theme.id === catalogThemeId);
  const isInvited = Boolean(inviteContext);

  if (!profileReady) {
    return (
      <main className="page-background">
        <div className="mobile-app profile-loading" aria-label="입장 정보를 불러오는 중">
          <span />
          <p>우리 사이 연구소를 준비하고 있어요.</p>
        </div>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="page-background">
        <div className="mobile-app nickname-entry">
          <div className="nickname-brand"><strong>우리 사이</strong><span>연구소</span></div>
          <section className="nickname-card" aria-labelledby="nickname-title">
            <span className="nickname-step">WELCOME</span>
            <h1 id="nickname-title">
              {isInvited ? "친구 케미에 초대됐어요" : "먼저 이름을 알려주세요"}
            </h1>
            <p>
              {isInvited
                ? "원하는 캐릭터 테스트를 마치면 테마별 공간에서 친구들과 서로의 결과를 만날 수 있어요."
                : "친구 케미에서 나를 나타낼 닉네임이에요. 친구들이 알아볼 수 있는 이름을 입력해 주세요."}
            </p>
            <form onSubmit={enterWithNickname}>
              <label htmlFor="nickname">내 닉네임</label>
              <input
                id="nickname"
                name="nickname"
                value={nicknameDraft}
                onChange={(event) => { setNicknameDraft(event.target.value); setNicknameError(""); }}
                maxLength={12}
                placeholder="닉네임을 입력해주세요"
                autoComplete="nickname"
              />
              <small>{nicknameDraft.trim().length}/12</small>
              {nicknameError && <p className="nickname-error" role="alert">{nicknameError}</p>}
              <button type="submit">{isInvited ? "닉네임 정하고 입장하기" : "연구소 입장하기"}</button>
            </form>
            <p className="nickname-note">닉네임과 테스트 결과만 친구 케미에 표시돼요.</p>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="page-background">
      <div className="mobile-app">
        {screen === "home" && (
          <>
            <header className="mobile-header">
              <a className="mobile-brand" href="#home" aria-label="우리 사이 연구소 홈">
                <span>우리 사이</span><small>연구소</small>
              </a>
              <span className="profile-chip">{profile.nickname}</span>
            </header>

            <section className="mobile-hero" id="home">
              <div className="hero-copy">
                <span className="hero-kicker">오늘의 나를 발견해요</span>
                <h1>나는 어떤<br /><strong>캐릭터를 닮았을까?</strong></h1>
                <p>짧은 질문에 답하면 성격이 닮은 캐릭터를 찾아드려요.</p>
              </div>
            </section>

            <button className="featured-test" type="button" onClick={() => startTest(themes[0])}>
              <span className="featured-glow" />
              <span className="featured-copy">
                <small>대표 테스트 · 12문항</small>
                <strong>나와 비슷한<br />포켓몬 찾기</strong>
                <em>성격으로 찾는 나의 파트너</em>
                <span className="featured-cta">지금 시작하기 →</span>
              </span>
              <span className="featured-number" aria-hidden="true">01</span>
            </button>

            <section className="test-section" aria-labelledby="world-title">
              <div className="section-title-row"><h2 id="world-title">캐릭터 세계관 테스트</h2><span /></div>
              <div className="test-grid">
                {requestedThemes.slice(1).map((theme, index) => (
                  <button className="world-card" type="button" key={theme.id} onClick={() => startTest(theme)}>
                    <span className="card-category">0{index + 2} · CHARACTER TEST</span>
                    <strong>{theme.universe}</strong>
                    <span>{theme.description}</span>
                    <small>12문항 · 약 3분</small>
                  </button>
                ))}
              </div>
            </section>

            <section className="test-section recommended-section" aria-labelledby="recommend-title">
              <div className="section-title-row"><h2 id="recommend-title">이런 테스트도 추천해요</h2><span /></div>
              <div className="recommend-list">
                {recommendedThemes.map((theme) => (
                  <button type="button" className="recommend-card" key={theme.id} onClick={() => startTest(theme)}>
                    <span className="recommend-copy"><strong>{theme.title}</strong><small>{theme.description}</small></span>
                    <b>시작</b>
                  </button>
                ))}
              </div>
            </section>

            <button className="friend-banner" type="button" onClick={openChemistry}>
              <div><small>친구와 함께하면 더 재밌어요</small><strong>결과를 비교하고<br />우리 사이 케미도 확인해요</strong></div>
              <span className="friend-banner-link">친구 케미 보기</span>
            </button>

            <footer className="mobile-footer">
              <strong>우리 사이 연구소</strong>
              <p>개인용·비상업 비공식 팬 테스트입니다. 캐릭터와 이미지의 권리는 각 원작자 및 권리자에게 있으며, 이미지 출처는 결과 화면에 표시됩니다.</p>
            </footer>
          </>
        )}

        {screen === "quiz" && (
          <section className="quiz-screen">
            <header className="flow-header">
              <button type="button" onClick={goHome} aria-label="홈으로 돌아가기">‹</button>
              <span>{selectedTheme.universe} 테스트</span>
              <small>{questionIndex + 1}/{activeQuestions.length}</small>
            </header>
            <div className="progress-track"><span style={{ width: `${((questionIndex + 1) / activeQuestions.length) * 100}%` }} /></div>
            <div className="quiz-content">
              <span className="quiz-theme-label">{selectedTheme.universe} CHARACTER TEST</span>
              <span className="question-number">QUESTION {String(questionIndex + 1).padStart(2, "0")}</span>
              <h1>{activeQuestions[questionIndex].question}</h1>
              <p>{activeQuestions[questionIndex].context}</p>
              <div className="answer-list">
                {activeQuestions[questionIndex].options.map((option, index) => (
                  <button type="button" key={option.text} onClick={() => chooseAnswer(option.type)}>
                    <span>{String.fromCharCode(65 + index)}</span>{option.text}
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {screen === "chemistry" && (
          <section className="chemistry-screen">
            <header className="chemistry-header">
              <div>
                <span>FRIEND CHEMISTRY</span>
                <h1>친구 케미</h1>
                <p>친구들의 결과 캐릭터를 눌러보세요.</p>
              </div>
              <button type="button" onClick={inviteFriends}>친구 초대</button>
            </header>

            <div className="theme-tabs" role="tablist" aria-label="테스트 테마">
              {chemistryThemeIds.map((themeId) => {
                const theme = themes.find((item) => item.id === themeId)!;
                return (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={chemistryThemeId === themeId}
                    className={chemistryThemeId === themeId ? "active" : ""}
                    key={themeId}
                    onClick={() => { setChemistryThemeId(themeId); setSelectedFriend(null); setInviteNotice(""); setChemistryError(""); }}
                  >
                    {theme.universe}
                  </button>
                );
              })}
            </div>

            <div className={`chemistry-scene theme-${chemistryThemeId}`}>
              {!chemistryLoading && visibleFriends.length === 0 && (
                <div className="chemistry-empty">
                  <strong>{activeRoomId ? "이 테마를 완료한 친구가 없어요" : "아직 친구방이 없어요"}</strong>
                  <p>{activeRoomId ? "친구가 이 테스트를 완료하면 해당 캐릭터가 이곳에 나타나요." : "친구 초대를 누르면 모든 테마에서 함께 쓰는 링크가 만들어져요."}</p>
                </div>
              )}
              {chemistryLoading && visibleFriends.length === 0 && <div className="chemistry-empty"><strong>친구들을 불러오는 중</strong></div>}
              {visibleFriends.map((friend, index) => {
                const friendResult = characterFor(activeChemistryTheme, friend.type, friend.characterIndex);
                return (
                  <button
                    type="button"
                    className={`friend-avatar roam-${index % 3} ${friend.isMe ? "is-me" : ""}`}
                    style={{ left: `${friend.x}%`, top: `${friend.y}%`, animationDelay: `${friend.delay}s` }}
                    key={friend.memberId}
                    onClick={() => setSelectedFriend(friend)}
                    aria-label={`${friend.name}, ${friendResult.name} 결과 보기`}
                  >
                    <span className="avatar-bubble"><Image src={friendResult.image} alt="" width={160} height={160} /></span>
                    <strong>{friend.name}</strong>
                  </button>
                );
              })}

              {selectedFriend && selectedFriendResult && (
                <div className="friend-popover" role="status">
                  <button type="button" onClick={() => setSelectedFriend(null)} aria-label="친구 정보 닫기">×</button>
                  <span className="popover-icon"><Image src={selectedFriendResult.image} alt="" width={160} height={160} /></span>
                  <span className="popover-copy">
                    <small>{selectedFriend.isMe ? "나의 캐릭터" : `${selectedFriend.name}의 캐릭터`}</small>
                    <strong>{selectedFriendResult.name}</strong>
                    <em>{selectedFriend.isMe ? "내 테스트 결과" : `나와의 케미 ${selectedFriend.match}%`}</em>
                  </span>
                </div>
              )}
            </div>

            <div className="chemistry-summary">
              <div className="summary-heading">
                <span>참여한 친구 {Math.max(0, visibleFriends.length - (myParticipant ? 1 : 0))}명</span>
                <strong>우리 그룹 케미 <b>{groupChemistry ? `${groupChemistry}%` : "--"}</b></strong>
              </div>
              {chemistryMetrics && (
                <div className="chemistry-bars" aria-label="친구 그룹 케미 지표">
                  <span><small>대화 텐션</small><i><b style={{ width: `${chemistryMetrics.conversation}%` }} /></i><em>{chemistryMetrics.conversation}</em></span>
                  <span><small>서로의 신뢰</small><i><b style={{ width: `${chemistryMetrics.trust}%` }} /></i><em>{chemistryMetrics.trust}</em></span>
                  <span><small>모험 궁합</small><i><b style={{ width: `${chemistryMetrics.adventure}%` }} /></i><em>{chemistryMetrics.adventure}</em></span>
                </div>
              )}
              {bestPair && (
                <div className="best-pair">
                  <span className="pair-mark">BEST</span>
                  <div><small>이번 테마 베스트 조합 · {bestPair.score}%</small><strong>{bestPair.left.name} × {bestPair.right.name}</strong><p>서로 다른 장점이 자연스럽게 맞물리는 조합이에요.</p></div>
                </div>
              )}
              <button type="button" className="invite-button" onClick={inviteFriends}>친구 초대해서 함께 보기</button>
              {inviteNotice && <p className="invite-notice" role="status">{inviteNotice}</p>}
              {chemistryError && <p className="chemistry-error" role="alert">{chemistryError}</p>}
            </div>
          </section>
        )}

        {screen === "catalog" && (
          <section className="catalog-screen">
            <header className="catalog-header">
              <span>CHARACTER ARCHIVE</span>
              <h1>캐릭터 도감</h1>
              <p>심리테스트 결과로 만날 수 있는 {catalogEntries.length}명의 캐릭터예요.</p>
            </header>

            <div className="catalog-filters" role="tablist" aria-label="도감 테마 필터">
              <button
                type="button"
                role="tab"
                aria-selected={catalogThemeId === "all"}
                className={catalogThemeId === "all" ? "active" : ""}
                onClick={() => setCatalogThemeId("all")}
              >
                전체 {catalogEntries.length}
              </button>
              {themes.map((theme) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={catalogThemeId === theme.id}
                  className={catalogThemeId === theme.id ? "active" : ""}
                  key={theme.id}
                  onClick={() => setCatalogThemeId(theme.id)}
                >
                  {theme.universe}
                </button>
              ))}
            </div>

            <div className="catalog-count">
              <strong>{catalogThemeId === "all" ? "전체 캐릭터" : themes.find((theme) => theme.id === catalogThemeId)?.universe}</strong>
              <span>{filteredCatalogEntries.length}명</span>
            </div>

            <div className="catalog-grid">
              {filteredCatalogEntries.map((entry) => (
                <button
                  type="button"
                  className="catalog-card"
                  key={`${entry.theme.id}-${entry.character.name}`}
                  onClick={() => setSelectedCatalogCharacter(entry)}
                  aria-label={`${entry.character.name} 상세 보기`}
                >
                  <span className="catalog-card-image">
                    <Image src={entry.character.image} alt="" width={320} height={320} />
                  </span>
                  <span className="catalog-card-copy">
                    <small>{entry.theme.universe}</small>
                    <strong>{entry.character.name}</strong>
                    <span>{entry.character.traits.slice(0, 2).map((trait) => `#${trait}`).join("  ")}</span>
                  </span>
                </button>
              ))}
            </div>

            {selectedCatalogCharacter && (
              <div className="catalog-modal" role="presentation">
                <section
                  className="catalog-sheet"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="catalog-character-title"
                >
                  <button className="catalog-close" type="button" onClick={() => setSelectedCatalogCharacter(null)}>닫기</button>
                  <div className="catalog-detail-image">
                    <Image src={selectedCatalogCharacter.character.image} alt={`${selectedCatalogCharacter.character.name} 캐릭터 이미지`} width={480} height={480} />
                  </div>
                  <span className="catalog-detail-universe">{selectedCatalogCharacter.theme.universe} CHARACTER</span>
                  <h2 id="catalog-character-title">{selectedCatalogCharacter.character.name}</h2>
                  <div className="catalog-detail-traits">
                    {selectedCatalogCharacter.character.traits.map((trait) => <span key={trait}>#{trait}</span>)}
                  </div>
                  <p>{selectedCatalogCharacter.character.story}</p>
                  <a href={selectedCatalogCharacter.character.sourceUrl} target="_blank" rel="noreferrer">
                    {selectedCatalogCharacter.character.credit} · 출처 보기 ↗
                  </a>
                  <button
                    className="catalog-start-button"
                    type="button"
                    onClick={() => startTest(selectedCatalogCharacter.theme)}
                  >
                    이 캐릭터의 테스트 해보기
                  </button>
                </section>
              </div>
            )}
          </section>
        )}

        {screen === "result" && (
          <section className="result-screen">
            <header className="flow-header result-header">
              <button type="button" onClick={goHome} aria-label="홈으로 돌아가기">‹</button>
              <span>분석 결과</span>
              <small>완료</small>
            </header>
            <div className="result-content">
              <span className="result-complete">성격 분석 완료</span>
              <p className="result-lead">당신과 가장 닮은<br />{selectedTheme.universe} 캐릭터는</p>
              <div className="result-art"><Image src={result.image} alt={`${result.name} 캐릭터 이미지`} width={640} height={640} priority /></div>
              <a className="image-credit" href={result.sourceUrl} target="_blank" rel="noreferrer">
                {result.credit} <span>출처 보기 ↗</span>
              </a>
              <span className="result-universe">{selectedTheme.universe} CHARACTER</span>
              <h1>{result.name}</h1>
              <p className="result-summary">{result.summary}</p>
              <div className="trait-row">
                {result.traits.map((trait) => <span key={trait}>#{trait}</span>)}
              </div>
              <section className="result-detail-card" aria-labelledby="story-title">
                <span className="detail-label">CHARACTER STORY</span>
                <h2 id="story-title">극중에서 {result.name}은?</h2>
                <p>{result.story}</p>
              </section>

              <section className="result-detail-card" aria-labelledby="tendency-title">
                <span className="detail-label">PERSONALITY</span>
                <h2 id="tendency-title">나의 성향</h2>
                <div className="strength-weakness-grid">
                  <div className="strength-box">
                    <strong>강점</strong>
                    <ul>{result.strengths.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                  <div className="weakness-box">
                    <strong>주의할 점</strong>
                    <ul>{result.weaknesses.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
              </section>

              <section className="result-detail-card why-card" aria-labelledby="why-title">
                <span className="detail-label">WHY THIS CHARACTER</span>
                <h2 id="why-title">왜 이 캐릭터일까?</h2>
                <ol>
                  {result.why.map((reason, index) => (
                    <li key={reason}><span>{index + 1}</span><p>{reason}</p></li>
                  ))}
                </ol>
              </section>

              <section className="result-detail-card match-card" aria-labelledby="match-title">
                <span className="detail-label">BEST MATCH</span>
                <h2 id="match-title">나랑 잘 맞는 캐릭터</h2>
                <div className="match-character">
                  <span><Image src={characterAssets[result.match.name].image} alt="" width={160} height={160} /></span>
                  <div><small>{selectedTheme.universe}</small><strong>{result.match.name}</strong></div>
                  <b>BEST</b>
                </div>
                <ul>{result.match.reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
              </section>
              <button type="button" className="share-button" onClick={shareResult}>결과 공유하기</button>
              <button type="button" className="again-button" onClick={() => startTest(selectedTheme)}>다시 테스트하기</button>
              {shareNotice && <p className="share-notice" role="status">{shareNotice}</p>}
              <button type="button" className="home-link" onClick={goHome}>다른 캐릭터 테스트 보기</button>
              <p className="fan-disclaimer">개인용·비상업 비공식 팬 테스트입니다. 캐릭터 및 이미지의 권리는 각 원작자와 권리자에게 있으며, 권리자 요청 시 이미지를 삭제합니다.</p>
            </div>
          </section>
        )}

        <nav className="bottom-nav" aria-label="하단 메뉴">
          <button className={screen === "home" ? "active" : ""} type="button" onClick={goHome}>홈</button>
          <button className={screen === "chemistry" ? "active" : ""} type="button" onClick={openChemistry}>친구 케미</button>
          <button className={screen === "catalog" ? "active" : ""} type="button" onClick={openCatalog}>캐릭터 도감</button>
        </nav>
      </div>
    </main>
  );
}
