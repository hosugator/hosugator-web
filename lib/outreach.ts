// lib/outreach.ts — 이력서에 넣는 추적용 경로(/r/{slug})의 원장(原帳)
//
// WHY 이 파일이 따로 있나
//   경로 목록이 곧 "언제 어디에 이력서를 냈나"의 기록이 된다. 코드에 두면 git 이력이
//   그 타임라인을 대신 남긴다 — 별도 스프레드시트를 만들지 않아도 되는 이유다.
//
// WHY 목록을 손으로 관리하나
//   output: 'export' 는 빌드 시점에 생성할 경로를 전부 알아야 한다(서버가 없으므로
//   요청이 와도 그때 만들어줄 주체가 없다). 그래서 generateStaticParams 가 이 배열을
//   읽어 /r/{slug}/index.html 을 미리 찍어낸다. 여기 없는 slug 는 404 가 된다.

export type Outreach = {
  /** URL 에 들어갈 식별자. 소문자·하이픈만. 한 번 뿌리면 바꾸지 않는다 */
  slug: string;
  /** 회사명 — 페이지에 노출할지는 page.tsx 에서 정한다 */
  company: string;
  /** 지원일 YYYY-MM-DD. 로그의 요청 시각과 대조해 "며칠 만에 열렸나"를 본다 */
  appliedAt: string;
  /** 직무명 — 같은 회사에 여러 번 낼 때 구분용 */
  role?: string;
};

// 주의: 이 배열이 비면 빌드가 실패한다. Next 16 은 그때 "generateStaticParams() 가
// 없다"는 부정확한 메시지를 내므로 함수를 찾아 헤매게 된다 — 함수는 있고 목록이 빈
// 것이다(2026-08-19 실측). 그래서 최소 한 항목은 항상 유지한다.
export const outreaches: Outreach[] = [
  // 기본 이력서(회사 무관)에 넣는 링크. 특정 지원이 아니라 계속 재사용하므로
  // appliedAt 은 「이 링크를 뿌리기 시작한 날」로 읽는다.
  // slug 를 'resume' 로 두지 않는다 — 사이트에 이미 /resume 페이지가 있어서
  // /r/resume 와 /resume 가 대화·로그에서 계속 엉킨다(실제로 겪었다).
  { slug: 'base', company: '(기본 이력서)', appliedAt: '2026-08-19' },

  { slug: 'dalpha', company: '달파', appliedAt: '2026-08-19', role: 'AI Engineer' },

  // appliedAt 은 「낼 예정인 날」이 아니라 실제로 제출한 날로 고친다 — 로그의 요청
  // 시각과 대조해 「며칠 만에 열렸나」를 보는 것이 이 필드의 용도이므로, 제출 전에
  // 박아둔 날짜를 그대로 두면 그 계산이 어긋난다.
  { slug: 'lynens', company: '라이넨스', appliedAt: '2026-08-26', role: '[세탁공장] AX Engineer' },
  { slug: 'genon', company: '제논', appliedAt: '2026-09-01', role: 'AI Product Engineer' },
  // 레브잇 두 번째 건. 08-26 [쇼포트] AI Engineer(3년 이하)는 기본 이력서로 나가 09-02
  // 서류 불합격했고 추적 슬러그가 없었다 — 그래서 'levit' 이 비어 있지만 재사용하지 않는다.
  // 트랙이 다른 지원을 같은 슬러그에 태우면 로그에서 어느 건의 열람인지 못 가른다.
  { slug: 'levit-vision', company: '레브잇', appliedAt: '2026-09-02', role: '[쇼포트] AI Engineer (Vision)' },
  // 아직 제출 전이다 — 여기 박힌 날짜는 「이력서를 만든 날」이라 제출하면 실제 제출일로
  // 고쳐야 한다. 이 필드의 용도가 로그의 요청 시각과 대조해 「며칠 만에 열렸나」를 보는
  // 것이므로, 작성일을 그대로 두면 그 계산이 어긋난다 (라이넨스 건에서 겪었다).
  { slug: 'linqalpha', company: '링크알파', appliedAt: '2026-09-09', role: 'Applied AI Engineer (Search & Integration)' },
  { slug: 'aha', company: '아하앤컴퍼니', appliedAt: '2026-09-09', role: 'AI engineer' },  // 위와 같이 미제출 — 제출 시 날짜 갱신
  // 미제출 — 날짜는 작성일이다. 제출하면 실제 제출일로 고친다(위와 같은 이유).
  // 이 항목만 main 에 먼저 올라가야 한다: 이력서 PDF 가 /r/deepauto/ 를 가리키는데, 초안
  // 페이지(app/resume/deepauto)는 draft/deepauto 브랜치에만 두고 배포하지 않기 때문이다.
  { slug: 'deepauto', company: '딥오토', appliedAt: '2026-09-28', role: 'AI Engineer' },
  // 초안 페이지는 draft/pxd 에만 있다. 이 항목만 main 에 올린다.
  { slug: 'pxd', company: 'pxd', appliedAt: '2026-10-05', role: 'AI 플랫폼 & 백엔드 엔지니어 (AX)' },
  // 초안 페이지는 draft/agilesoda 에만 있다. 이 항목만 main 에 올린다.
  { slug: 'agilesoda', company: '애자일소다', appliedAt: '2026-10-05', role: 'AI Platform Engineer' },
  // 초안 페이지는 apply/ajung 에만 있다. 이 항목만 main 에 올린다.
  { slug: 'ajung', company: '아정네트웍스', appliedAt: '2026-10-25', role: 'AI Engineer (아정당)' },
  // 초안 페이지는 apply/polaris 에만 있다. 이 항목만 main 에 올린다.
  { slug: 'polaris', company: '폴라리스오피스', appliedAt: '2026-10-25', role: 'AI 응용 엔지니어' },
  // 초안 페이지는 apply/deloitte 에만 있다. 이 항목만 main 에 올린다.
  { slug: 'deloitte', company: '딜로이트 안진회계법인', appliedAt: '2026-10-25', role: '경영지원부문 IT AI 엔지니어' },
  // 초안 페이지는 apply/lomin 에만 있다. 이 항목만 main 에 올린다.
  { slug: 'lomin', company: '로민', appliedAt: '2026-11-18', role: 'ML 엔지니어' },
  // 초안 페이지는 로컬(apply/saltlux 작업 트리)에만 있다. 이 항목만 main 에 올린다.
  { slug: 'catchtable', company: '와드(캐치테이블)', appliedAt: '2026-11-22', role: 'AI Agent Engineer' },
  // 초안 페이지는 로컬(작업 트리의 app/resume/ineeji)에만 있다. 이 항목만 main 에 올린다. 영문 회사명은 INEEJI.
  { slug: 'ineeji', company: '인이지', appliedAt: '2026-12-03', role: 'AI연구소 AI엔지니어/데이터분석가' },

  // ── 채울 곳 1 ─────────────────────────────────────────────────────────
  // 지원할 때마다 한 줄씩 추가한다. 예:
  // { slug: 'makinarocks', company: '마키나락스', appliedAt: '2026-08-14', role: 'FDE - Vision' },
  //
  // slug 를 회사명 그대로 쓸지(makinarocks) 무의미한 문자열로 쓸지(a7f3)는 판단이 갈린다.
  //   - 회사명: 나중에 로그를 읽을 때 바로 알아본다. 대신 URL 을 본 사람이 용도를 눈치챈다
  //   - 무의미: 용도가 안 드러난다. 대신 이 파일 없이는 로그를 해석할 수 없다
  // 어느 쪽이든 이 파일이 대조표 역할을 하므로 기능상 차이는 없다.
];

export function outreachSlugs(): string[] {
  return outreaches.map((o) => o.slug);
}

export function findOutreach(slug: string): Outreach | undefined {
  return outreaches.find((o) => o.slug === slug);
}
