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
    ...(place.guide ? [
      { heading: '역사와 배경', paragraphs: [place.guide.background] },
      { heading: '공간과 관람 포인트', paragraphs: [place.guide.architecture] },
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
