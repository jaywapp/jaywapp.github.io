import type { Locale } from './content';

// Home page content. The resume facts stay in content.ts; this file holds what only the home page shows.

export interface WorkField {
  name: string;
  blurb: string;
  // Short names of the current employer's work in this field. Full titles and detail are on the resume.
  items: string[];
}

export interface MadeItem {
  name: string;
  line: string;
  // Link rule (owner's, 2026-11-14): a deployed project links to the finished thing,
  // a public project also links to GitHub, a private one gets a description only.
  live?: { label: string; href: string };
  repo?: string;
}

export interface MadeGroup {
  title: string;
  items: MadeItem[];
}

export interface HomeContent {
  name: string;
  role: string;
  slogan: string;
  intro: string[];
  workLead: string;
  fields: WorkField[];
  approachLead: string;
  approach: { name: string; line: string }[];
  writing: MadeItem[];
  madeLead: string;
  madeGroups: MadeGroup[];
}

export const profile: Record<Locale, { name: string; role: string; summary: string }> = {
  ko: {
    name: '박준영',
    role: 'Developer Productivity & Tooling Engineer',
    summary:
      '개발 조직과 실무 사용자의 생산성을 높이는 도구와 시스템을 설계하고 구현합니다. 업무 흐름 안의 비효율을 찾아 도구, 자동화, 플랫폼으로 바꾸는 일을 9년 넘게 해 왔습니다.',
  },
  en: {
    name: 'Junyoung Park',
    role: 'Developer Productivity & Tooling Engineer',
    summary:
      "I design and build tools and systems that improve the productivity of engineering teams and end users. For 9+ years, I've been identifying inefficiencies in workflows and turning them into tools, automation, and platforms.",
  },
};

const site = (ko: boolean) => (ko ? '사이트' : 'Site');

function madeGroups(locale: Locale): MadeGroup[] {
  const ko = locale === 'ko';
  return [
    {
      title: ko ? 'AI와 에이전트' : 'AI and agents',
      items: [
        {
          name: 'p4-harness',
          repo: 'https://github.com/jaywapp/p4-harness',
          line: ko
            ? 'Claude Code와 Codex가 Perforce 작업을 이어받고, 검증 뒤 파일이 바뀌면 다시 검사를 요구하는 도구'
            : 'A Perforce workflow for Claude Code and Codex that requires a fresh check when a verified file changes',
        },
        {
          name: ko ? '경충FC MCP' : 'Gyungchung FC MCP',
          repo: 'https://github.com/jaywapp/gyungchung-mcp',
          line: ko
            ? '웹과 같은 권한을 적용하고 운영진이 변경 내용을 미리 보고 승인하면 저장하는 축구팀 운영용 MCP 서버'
            : 'An MCP server for club administration that respects web permissions and requires admins to review and approve changes before saving',
        },
        {
          name: 'TimeTree MCP',
          repo: 'https://github.com/jaywapp/TimeTree-MCP',
          line: ko
            ? '비공식 개인용 TimeTree MCP 서버를 포크해 읽기 전용 모드를 추가하고 동시 요청 시 중복 로그인을 줄였습니다.'
            : 'A personal fork of an unofficial TimeTree MCP server. I added a read-only mode and shared sign-in across concurrent requests.',
        },
        {
          name: 'AI Debate',
          repo: 'https://github.com/jaywapp/ai-debate',
          line: ko
            ? 'Claude와 Codex가 같은 문제를 여러 차례 토론하고 별도의 평가자가 판단하는 실험 기록'
            : 'An experiment in multi-round debate between Claude and Codex, with an independent evaluator',
        },
      ],
    },
    {
      title: ko ? 'AI 개발 도구' : 'AI developer tools',
      items: [
        {
          name: 'cc-jsonl-monitor',
          live: {
            label: ko ? 'Chrome 웹 스토어' : 'Chrome Web Store',
            href: 'https://chromewebstore.google.com/detail/cc-jsonl-monitor/kmmfkpamdjpeadbbbgdefmdhahlefjin',
          },
          repo: 'https://github.com/jaywapp/cc-jsonl-monitor',
          line: ko
            ? 'Claude Code의 도구 호출과 실행 결과를 로컬 로그에서 읽기 전용으로 살펴보는 Chrome 확장'
            : 'A Chrome extension for inspecting Claude Code tool calls and results in local logs without editing them',
        },
        {
          name: 'AI Usage Dashboard',
          live: { label: ko ? '다운로드' : 'Download', href: 'https://github.com/jaywapp/AiUsageWidget/releases' },
          repo: 'https://github.com/jaywapp/AiUsageWidget',
          line: ko
            ? 'Claude Code와 Codex CLI의 로컬 기록을 읽어 기간별, 모델별 토큰 사용량을 비교하는 대시보드'
            : 'A local dashboard for comparing Claude Code and Codex CLI token usage by date and model',
        },
        {
          name: 'Task Token Meter',
          repo: 'https://github.com/jaywapp/task-token-meter',
          line: ko
            ? 'Claude Code와 Codex CLI에서 작업 하나가 쓴 토큰을 알려 주는 Windows CLI'
            : 'A Windows CLI that reports the tokens a single task used in Claude Code and Codex CLI',
        },
        {
          name: 'key-man',
          live: { label: ko ? '다운로드' : 'Download', href: 'https://github.com/jaywapp/key-man/releases' },
          repo: 'https://github.com/jaywapp/key-man',
          line: ko
            ? 'GUI, CLI, MCP 연동을 갖춘 Windows용 로컬 API 키 관리 도구'
            : 'A local API key manager for Windows with a GUI, a CLI, and MCP integration',
        },
      ],
    },
    {
      title: ko ? '서비스와 엔지니어링' : 'Products and engineering',
      items: [
        {
          name: ko ? '팀프레드' : 'Teampread',
          live: { label: site(ko), href: 'https://teampread.com/' },
          line: ko
            ? '모임 회비, 장부, 출석을 Google 스프레드시트 위에서 관리하는 웹 앱'
            : 'A web app that manages club dues, ledgers, and attendance on top of Google Sheets',
        },
        {
          name: ko ? '경충FC' : 'Gyungchung FC',
          live: { label: site(ko), href: 'https://gyungchung.vercel.app/' },
          line: ko
            ? '축구 클럽 경충FC의 운영을 위한 웹과 모바일 앱'
            : 'Web and mobile apps for running the football club Gyungchung FC',
        },
        {
          name: ko ? 'K리그 이적현황 데이터 보드' : 'K League Transfer Tracker',
          live: { label: site(ko), href: 'https://k-league-transfers.kr/' },
          repo: 'https://github.com/jaywapp/kleague-transfers',
          line: ko
            ? 'K리그1·2 구단별 선수 이적과 코칭스태프 변동을 공식 발표, 언론 보도, 미확인 소문으로 구분해 보여 주는 웹앱'
            : 'Track K League 1 and 2 transfers and coaching changes by club, with filters for official announcements, press reports, and rumors',
        },
        {
          name: 'UnrealEditorBridge',
          repo: 'https://github.com/jaywapp/UnrealEditorBridge',
          line: ko
            ? 'UE5 에디터의 에셋 정보와 변경 이벤트를 공유 메모리로 외부 .NET·WPF 도구에 전달하는 IPC 브리지'
            : 'An IPC bridge that streams asset data and change events from Unreal Editor 5 to .NET and WPF tools through shared memory',
        },
        {
          name: ko ? '동네화폐 지도' : 'Local Currency Map',
          live: { label: site(ko), href: 'https://gift-certificate-map.vercel.app/' },
          line: ko
            ? '성남사랑상품권을 쓸 수 있는 가게를 지역과 업종별로 찾아보는 지도'
            : 'A map of shops that accept Seongnam local currency, with filters for district and business type',
        },
        {
          name: ko ? '아이엠 헤드코치' : 'I am Headcoach',
          live: { label: ko ? '소개 페이지' : 'About page', href: 'https://jaywapp.com/iam-headcoach/' },
          repo: 'https://github.com/jaywapp/squad-maker',
          line: ko
            ? '축구와 풋살의 선수 배치, 움직임 패턴, 전술 저장과 공유를 돕는 전술 도구'
            : 'A tactics tool for football and futsal: player placement, movement patterns, saving and sharing tactics',
        },
        {
          name: ko ? '이지스쿼드' : 'Easy Squad',
          live: { label: site(ko), href: 'https://easy-squad.vercel.app/' },
          line: ko
            ? 'FC Online에서 컨셉과 예산·급여 조건을 넣으면 AI가 선발 11명을 구성하는 웹 앱'
            : 'A web app where AI builds a starting eleven for FC Online from a concept, budget, and salary cap',
        },
        {
          name: ko ? '스뽀쓰-맨' : 'Sports-Man',
          live: { label: site(ko), href: 'https://sports-man-khaki.vercel.app/' },
          line: ko
            ? 'V리그와 K리그의 경기 일정, 사전 예측, 결과와 예측 성적을 보여 주는 웹앱'
            : 'A web app showing V-League and K League schedules, pre-match predictions, results, and prediction records',
        },
        {
          name: 'Marvelog',
          live: { label: site(ko), href: 'https://marvelog.kr/' },
          line: ko
            ? '마블 영상물의 감상 상태를 가입 없이 기록하고 정주행 진행률을 확인하는 웹 앱'
            : 'A web app for tracking which Marvel titles you have watched, with no sign-up',
        },
        {
          name: ko ? '축의함' : 'Blessbox',
          live: { label: site(ko), href: 'https://blessbox.vercel.app/' },
          line: ko
            ? '관계와 식대, 참석 인원에 따라 축의금을 추천하고 예비부부의 예식 비용을 계산하는 웹앱'
            : 'A calculator that suggests a wedding gift based on your relationship, meal cost, and party size, and helps couples estimate wedding expenses',
        },
        {
          name: ko ? '내새끼달력' : 'Baby Calendar',
          live: { label: site(ko), href: 'https://baby-calendar-ashy.vercel.app/' },
          line: ko
            ? '임신 준비부터 육아까지 아기의 일정을 한눈에 관리하는 웹 서비스'
            : 'A web service for keeping a baby’s schedule in one place, from planning a pregnancy through parenting',
        },
        {
          name: 'CardRadar',
          repo: 'https://github.com/jaywapp/card-radar',
          line: ko
            ? '결제 순간 가장 유리한 카드를 찾도록 혜택을 비교하는 모바일 앱'
            : 'A mobile app that compares card benefits to find the best card at checkout',
        },
      ],
    },
  ];
}

// The first entry is the wiki itself. Individual reading links stay on the home page.
function writing(locale: Locale): MadeItem[] {
  const ko = locale === 'ko';
  const read = (href: string) => ({ label: ko ? '글 읽기' : 'Read in Korean', href });
  return [
    {
      name: ko ? '기술 위키' : 'Engineering Wiki',
      live: { label: ko ? '위키 읽기' : 'Read wiki', href: 'https://jaywapp-wiki.vercel.app/' },
      repo: 'https://github.com/jaywapp/wiki',
      line: ko
        ? '개발 도구를 만들며 해결한 문제와 AI 활용법, 프로젝트 설계 결정을 기록한 개인 위키'
        : 'Notes in Korean on developer tools, troubleshooting, AI workflows, and project design decisions',
    },
    {
      name: ko ? 'AX 도입과 검증 책임' : 'Who verifies AI-generated changes?',
      live: read('https://github.com/jaywapp/wiki/blob/develop/ai/research/ajd-ax-builder-organization-cases.md'),
      line: ko
        ? '아정당 사례에서 AI가 만든 변경 사항을 누가 검토하고 승인하는지 살펴봅니다.'
        : 'A case study of how Ajd assigns responsibility for reviewing and approving AI-generated changes.',
    },
    {
      name: ko ? 'MCP와 CLI, 언제 무엇을 쓸까' : 'Choosing between MCP and a CLI',
      live: read('https://github.com/jaywapp/wiki/blob/develop/ai/research/why-mcp-was-always-a-bad-idea.md'),
      line: ko
        ? '도구 설명에 드는 토큰과 접근 권한을 기준으로 에이전트 연동 방식을 비교합니다.'
        : 'How tool descriptions and access control affect the cost and design of agent integrations.',
    },
    {
      name: ko ? 'Codex 토큰 사용량 줄이기' : 'Reducing token use in Codex',
      live: read('https://github.com/jaywapp/wiki/blob/develop/ai/tips/codex-token-efficiency-playbook.md'),
      line: ko
        ? '세션에서 토큰이 많이 쓰이는 지점을 찾고 지침과 도구 출력을 줄이는 순서를 정리했습니다.'
        : 'How to identify what consumes tokens in a session and trim instructions and tool output.',
    },
  ];
}

const focus = 'AI & Developer Productivity Engineer';

export const homeContent: Record<Locale, HomeContent> = {
  ko: {
    name: profile.ko.name,
    role: focus,
    slogan: 'AI로 일하는 방식을 바꿉니다.',
    intro: [
      '9년 넘게 개발자를 위한 도구와 시스템을 만들어 왔습니다.',
      '지금은 AI 에이전트를 팀이 쓰는 도구에 연결합니다. 크래시 원인을 분석하고 코드를 검토하는 과정에서 개발자가 직접 확인하고 판단할 수 있게 설계합니다.',
    ],
    workLead: 'AI를 적용할 업무를 찾고, 팀이 직접 도구를 선택해 쓸 수 있는 환경까지 만듭니다.',
    fields: [
      {
        name: 'AI 엔지니어링',
        blurb: 'Claude API로 크래시 분석 기록 550건을 생성했습니다.',
        items: ['로컬 분석 에이전트 구축', '여러 모델을 전환하는 코드 리뷰 실험'],
      },
      {
        name: 'AI 플랫폼과 AX',
        blurb: '70명 규모의 조직이 필요한 AI 도구를 직접 찾아 쓸 수 있게 했습니다.',
        items: ['사내 AI 도구 마켓플레이스', '도입 현황과 사용량 대시보드'],
      },
      {
        name: '에이전트 연동',
        blurb: 'AI가 작업 내역과 코드 변경을 함께 확인할 수 있도록 MCP로 연결했습니다.',
        items: ['Perforce 소스 관리 연동', 'Hansoft 작업 데이터 조회 및 처리'],
      },
      {
        name: '개발 생산성',
        blurb: 'Slack 채널 초대로 신규 입사자 안내와 개발 환경 설정이 시작됩니다.',
        items: ['Perforce 계정 생성 자동화', 'TeamCity 빌드 체인 재구성', '사내 웹 도구를 한 도메인으로 통합'],
      },
    ],
    approachLead: '사람이 매번 반복하는 일과 직접 판단해야 할 일을 먼저 구분합니다.',
    approach: [
      { name: '연결', line: '에이전트에는 사용자가 원래 갖고 있던 권한을 적용합니다. 경충FC MCP도 웹의 권한을 그대로 따릅니다.' },
      { name: '자동화', line: '여러 단계로 흩어진 절차를 하나의 동작으로 묶습니다. 온보딩에서는 담당자의 Slack 초대가 시작점입니다.' },
      { name: '검증', line: '경충FC에서는 저장 전에 운영진이 변경 내용을 확인합니다. p4-harness에서는 파일이 바뀌면 다시 검사합니다.' },
      { name: '개선', line: '에이전트의 도구 호출과 결과를 로그에서 확인하고, 작업별 토큰 사용량을 비교해 개선할 지점을 찾습니다.' },
    ],
    madeLead: '직접 운영하는 축구팀부터 매일 쓰는 개발 환경까지, 필요한 도구를 만들어 씁니다.',
    madeGroups: madeGroups('ko'),
    writing: writing('ko'),
  },
  en: {
    name: profile.en.name,
    role: focus,
    slogan: 'I use AI to change how teams work.',
    intro: [
      'I’ve spent more than nine years building tools and systems for developers.',
      'Today I connect AI agents to the tools teams already use, so developers can check the evidence and make the final call on crash analysis and code reviews.',
    ],
    workLead: 'I identify where AI can help and build the infrastructure teams need to adopt it.',
    fields: [
      {
        name: 'AI engineering',
        blurb: 'I used the Claude API to generate 550 crash analysis records.',
        items: ['Local analysis agent', 'Multi-model code review prototype'],
      },
      {
        name: 'AI platform & adoption',
        blurb: 'I gave a 70-person organization self-service access to AI tools.',
        items: ['Internal AI tool marketplace', 'Adoption and usage dashboard'],
      },
      {
        name: 'Agent integration',
        blurb: 'I connected agents to task records and code changes through MCP.',
        items: ['Perforce source control', 'Hansoft task lookup and updates'],
      },
      {
        name: 'Developer productivity',
        blurb: 'A Slack invitation starts onboarding and development environment setup.',
        items: ['Perforce account provisioning', 'TeamCity build chains', 'Internal web tools under one domain'],
      },
    ],
    approachLead: 'I start by separating repetitive steps from decisions that need human judgment.',
    approach: [
      { name: 'Connect', line: 'I keep existing permissions in place. The Gyungchung FC MCP server follows the same rules as the web app.' },
      { name: 'Automate', line: 'I give a multi-step process a single starting point. For onboarding, that’s a Slack invitation.' },
      { name: 'Verify', line: 'Club admins review changes before saving them. In p4-harness, editing a verified file triggers a requirement to check it again.' },
      { name: 'Improve', line: 'I inspect tool calls and results in session logs and compare token use across tasks to find where to improve.' },
    ],
    madeLead: 'I build tools for the football club I help run and the development environment I use every day.',
    madeGroups: madeGroups('en'),
    writing: writing('en'),
  },
};
