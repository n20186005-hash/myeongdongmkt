import { newPlaces, existingPlaces } from './attraction-content';
import type { Topic } from './topics';

export interface Place {
  slug: string;
  name: string;
  address: string;
  transport: string;
  operator: string;
  official: string;
  hours: string;
  admission: string;
  guide?: { about: string };
  photo?: {
    alt: string;
    source: string;
    credit: string;
    width: number;
    height: number;
    license?: string;
    licenseUrl?: string;
  };
}

export const attractions = newPlaces;
const placesBySlug = new Map<string, Place>(
  [...attractions, ...existingPlaces].map((place) => [`nearby/${place.slug}`, place]),
);

export function getPlace(slug: string) {
  return placesBySlug.get(slug);
}

export function placeMap(place: Place) {
  const query = encodeURIComponent(`${place.name} 서울 ${place.address}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export const attractionTopics: Topic[] = attractions.map((place) => ({
  slug: `nearby/${place.slug}`,
  group: 'nearby',
  kicker: place.area,
  h1: place.name,
  metaTitle: `${place.name} 방문 가이드`,
  metaDescription: `${place.name}의 볼거리와 대중교통, 관람 시간과 입장료, 사진 포인트를 정리했습니다.`,
  lead: place.experience,
  updated: '2026.12.11',
  sections: [
    { heading: '추천 관람 포인트', paragraphs: [place.guide?.architecture ?? place.route[1]] },
    ...(place.guide ? [
      { heading: '역사와 배경', paragraphs: [place.guide.background] },
      { heading: '명동에서 걷는 길', paragraphs: [place.guide.walking] },
    ] : []),
    { heading: '관람 순서', ordered: place.route },
    { heading: '방문 전 알아둘 점', paragraphs: [place.tip] },
    { heading: '사진 포인트', paragraphs: [place.viewpoint] },
    {
      heading: '저녁 일정과 숙소',
      paragraphs: ['관람 뒤 명동에서 저녁을 먹고 숙소로 돌아갈 계획이라면 명동역이나 을지로입구역 도보권에서 숙소를 고르세요.'],
    },
  ],
  faqs: [
    { q: `${place.name}의 주소는 어디인가요?`, a: `서울 ${place.address}입니다. 접근 경로는 ${place.transport}입니다.` },
    { q: '입장이나 관람에 비용이 드나요?', a: place.admission },
    { q: '운영 시간은 어떻게 확인하나요?', a: place.hours },
    { q: '어디에서 사진을 찍기 좋은가요?', a: place.viewpoint },
    { q: '출발 전에 무엇을 확인하면 좋나요?', a: place.tip },
    ...(place.guide?.extraFaq.map(([q, a]) => ({ q, a })) ?? []),
  ],
  related: attractions
    .filter((other) => other.area === place.area && other.slug !== place.slug)
    .slice(0, 3)
    .map((other) => `nearby/${other.slug}`),
}));

// Routes for the original standalone guides, whose narrative lives in topics.ts.
export const originalPlaceVisits: Record<string, { route: string[]; viewpoint: string }> = {
  'nearby/myeongdong-cathedral': {
    route: ['명동역 8번 출구에서 명동길 언덕으로 올라갑니다.', '성당 앞에서 정면과 첨탑을 보고 경내의 개방 구역을 둘러봅니다.', '명동길로 내려와 식사나 야시장 일정을 이어갑니다.'],
    viewpoint: '성당 앞 열린 공간에서 첨탑까지 프레임에 넣어 보세요. 출입구 앞은 통행을 위해 비워 두세요.',
  },
  'nearby/namdaemun-market': {
    route: ['회현역에서 시장 입구로 들어갑니다.', '안내판에서 찾으려는 품목의 골목을 고릅니다.', '시장을 나와 세종대로 쪽 숭례문으로 이어 걷습니다.'],
    viewpoint: '시장 입구에서 간판과 이어지는 골목을 함께 담으세요. 점포나 사람을 가까이 찍을 때는 먼저 양해를 구하세요.',
  },
  'nearby/sungnyemun': {
    route: ['회현역에서 세종대로 쪽으로 걸어갑니다.', '공개 관람 구역에서 석축과 누각을 차례로 살펴봅니다.', '횡단보도를 이용해 남대문시장 쪽으로 이동합니다.'],
    viewpoint: '출입 동선을 피해 정면에서 홍예문과 누각 지붕을 한 프레임에 담으세요.',
  },
  'nearby/namsan-cable-car': {
    route: ['명동역에서 소파로 하부 승강장까지 걸어갑니다.', '운행 안내를 확인한 뒤 표를 사고 탑승합니다.', '상부 승강장에서 내린 뒤 정상 방향 표지판을 따릅니다.'],
    viewpoint: '탑승 뒤 유리창 반사를 줄여 도심과 남산 비탈을 함께 담으세요.',
  },
  'nearby/n-seoul-tower': {
    route: ['순환버스나 케이블카에서 내려 정상 안내 표지를 따릅니다.', '전망대에 들어가기 전 외부 광장에서 타워 하부를 둘러봅니다.', '전망 관람 뒤 선택한 하산 교통편으로 돌아갑니다.'],
    viewpoint: '타워 아래 광장의 통행로 가장자리에서 탑을 올려다보며 촬영하세요.',
  },
  'nearby/namsangol-hanok': {
    route: ['충무로역에서 한옥마을 정문으로 이동합니다.', '공개된 마당을 따라 한옥의 배치와 처마를 살펴봅니다.', '관람을 마치면 정문으로 돌아와 충무로역 쪽으로 걷습니다.'],
    viewpoint: '관람이 허용된 마당에서 처마와 마당 경계를 대각선으로 담아 보세요.',
  },
  'nearby/money-museum': {
    route: ['회현역에서 남대문로의 한국은행 화폐박물관으로 걸어갑니다.', '전시를 보며 같은 액면의 화폐에서 재료와 도안이 달라진 부분을 비교합니다.', '관람을 마치면 소공로를 따라 우표박물관 쪽으로 이동합니다.'],
    viewpoint: '건물 앞 보도에서 석조 정면을 담으세요. 전시장 내부는 촬영 안내를 따르세요.',
  },
  'nearby/nanta': {
    route: ['을지로입구역에서 명동길 유네스코회관으로 걸어갑니다.', '표에 적힌 공연장 이름과 회차를 확인하고 안내된 입구로 들어갑니다.', '공연을 마치면 명동길에서 식사 장소로 이동합니다.'],
    viewpoint: '입장 전 건물 밖에서 간판이나 공연 포스터를 담으세요. 공연 중에는 극장 촬영 규정을 따르세요.',
  },
  'nearby/cheonggyecheon': {
    route: ['광화문역에서 청계광장으로 걸어갑니다.', '개방된 진입로를 따라 물가 산책로로 내려갑니다.', '돌아갈 방향에 가까운 출입 계단을 골라 도로 위로 올라갑니다.'],
    viewpoint: '청계광장 쪽에서 물길을 따라 시선을 두고 다리와 수면을 한 프레임에 담으세요.',
  },
};
