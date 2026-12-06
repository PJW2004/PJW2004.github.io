document.getElementById('skillNav').addEventListener('click', e => {
  if (!e.target.classList.contains('category-btn')) return;
  const id = e.target.dataset.target;

  // 1. switch the highlighted tab
  document.querySelectorAll('#skillNav .category-btn')
          .forEach(btn => btn.classList.toggle('active', btn === e.target));

  const lists = document.querySelectorAll('#skills .stack-list');

  // 2. toggle list visibility
  if (id === 'all') {
    // show everything
    lists.forEach(list => list.classList.remove('hidden'));
  } else {
    // show only the chosen category
    lists.forEach(list => list.classList.toggle('hidden', list.id !== id));
  }

  // 3. hide skill detail when category changes
  document.getElementById('skills-detail').classList.add('hidden');
  document.querySelectorAll('.stack-item').forEach(item => item.classList.remove('active'));
});

// 스킬 상세 데이터 (2단계 구조: 카테고리 > 항목)
const skillDetails = {
  'Go': null,
  'Python': null,
  'FastAPI': null,
  'Airflow': {
    'Task Execution': ['Celery Executor', 'Concurrency/Worker'],
    'Operators': ['VirtualEnvOperator']
  },
  'Kibana': {
    'Visualization': ['Dashboard']
  },
  'Prometheus': {
    'Query': ['PromQL'],
    'Alerting': ['Alertmanager']
  },
  'Grafana': {
    'Visualization': ['Dashboard Template'],
    'Alerting': ['Alert Rules']
  },
  'Kafka': {
    'Integration': ['Kafka Connect']
  },
  'MariaDB': null,
  'Postgres': null,
  'Redis': null,
  'ElasticSearch': null,
  'GitLab': {
    'CI/CD': ['GitLab CI', 'GitLab Runner']
  },
  'Docker': {
    'Configuration': ['Dockerfile', 'Docker Compose']
  },
  'Kubernetes': {
    'CLI': ['kubectl'],
    'Resources': ['api-resource']
  },
  'Helm': {
    'Templating': ['Helm Template', 'Helm Hooks']
  },
  'Notion': null,
  'Oracle Cloud Infrastructure': {
    'Compute': ['Instances'],
    'Storage': ['Block Storage(Block Volume, Boot Volume)', 'File Storage'],
    'Networking': ['Virtual cloud networks', 'Load balancers', 'DNS management(Public zones)', 'IP management(Reserved public IPs)', 'Network Command Center(Network Path Analyzer)'],
    'Developer Services': ['Containers & Artifacts'],
    'Observability & Management': ['Logging']
  },
  'Claude': {
    'Core Features': ['Agent Skills', 'Slash Command', 'Hooks'],
    'Advanced': ['Sub Agent', 'Model Context Protocol'],
    'Extensions': ['Plugins', 'Checkpoint']
  }
};

// 2단계 구조 렌더링 함수
function renderSkillDetails(details) {
  if (!details || typeof details !== 'object') return '';

  let html = '';
  for (const [category, items] of Object.entries(details)) {
    html += `
      <li class="skill-category" data-expanded="false">
        <span class="category-toggle">▸</span>
        <span class="category-name">${category}</span>
        <ul class="skill-items hidden">
          ${items.map(item => `<li class="skill-item">${item}</li>`).join('')}
        </ul>
      </li>
    `;
  }
  return html;
}

// 카테고리 토글 이벤트 핸들러
function setupCategoryToggle() {
  document.querySelectorAll('.skill-category').forEach(cat => {
    cat.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = cat.dataset.expanded === 'true';
      const toggle = cat.querySelector('.category-toggle');
      const items = cat.querySelector('.skill-items');

      if (isExpanded) {
        cat.dataset.expanded = 'false';
        toggle.textContent = '▸';
        items.classList.add('hidden');
      } else {
        cat.dataset.expanded = 'true';
        toggle.textContent = '▾';
        items.classList.remove('hidden');
      }
    });
  });
}

// 스킬 아이템 클릭 이벤트
document.querySelectorAll('#skills .stack-list .stack-item').forEach(item => {
  // 상세 정보 키는 아이콘 alt (표시 이름과 다를 수 있음, 예: OCI)
  const skillName = item.querySelector('img').alt;
  if (!skillDetails[skillName]) item.classList.add('no-detail');

  item.addEventListener('click', () => {
    const details = skillDetails[skillName];

    if (!details) return;

    // active 상태 토글
    const wasActive = item.classList.contains('active');
    document.querySelectorAll('.stack-item').forEach(i => i.classList.remove('active'));

    const detailSection = document.getElementById('skills-detail');
    if (wasActive) {
      detailSection.classList.add('hidden');
      return;
    }

    item.classList.add('active');

    // 터미널에 내용 표시
    document.getElementById('terminal-title').textContent = `${skillName} - details`;

    const outputEl = document.getElementById('skill-details');
    outputEl.innerHTML = renderSkillDetails(details);

    // 토글 이벤트 설정
    setupCategoryToggle();

    detailSection.classList.remove('hidden');
  });
});

// 영어 번역 테이블 (한국어는 HTML 원본을 그대로 사용)
const translations = {
  en: {
    'intro.title': 'About Me',
    'intro.summary': `
      Software Engineer at Wemeetmobility, working in 4PL logistics, where we plan and coordinate freight across many shippers and carriers. I design systems that decide which shipment goes on which vehicle and by which route.
    `,

    'common.detail': 'Details',

    'skills.title': 'Skills',
    'skills.cat.ai': 'AI',
    'skills.cat.lang': 'Language',
    'skills.cat.backend': 'Backend',
    'skills.cat.data': 'Data',
    'skills.cat.monitoring': 'Monitoring',
    'skills.cat.db': 'Database',
    'skills.cat.devops': 'DevOps',
    'skills.cat.cloud': 'Cloud',
    'skills.cat.collab': 'Collaboration',

    'military.title': 'Military Service',
    'military.personnel': 'Industrial Technical Personnel (Active Duty)',
    'military.type': 'Military service : Active Duty',
    'military.industry': 'Industry : Information Processing',

    'education.title': 'Education',
    'education.knou.name': 'Korea National Open University',
    'education.knou.category': 'Type : National University',
    'education.knou.status': 'On Leave',
    'education.knou.year': 'Year : Senior',
    'education.knou.major': 'Major : Computer Science',
    'education.hanbom.name': 'Hanbom High School',
    'education.hanbom.category': 'Type : Specialized Vocational High School',
    'education.hanbom.status': 'Status : Graduated',
    'education.hanbom.major': 'Major : Big Data & Information',

    'experience.title': 'Experience',
    'experience.roleLabel': 'Role :',
    'experience.wemeet.name': 'Wemeet Mobility',
    'experience.wemeet.employment': 'Employment : Probation',
    'experience.wemeet.department': 'Department : R&D Division - Roouty Team',
    'experience.wemeet.role': 'Role : Software Engineer, Infra',
    'experience.wemeet.domain': 'Domain : TMS',
    'experience.lubentis.name': 'Lubentis',
    'experience.lubentis.domain': 'Domain : WMS',
    'experience.lubentis.employment': 'Employment : Full-time',
    'experience.lubentis.department': 'Department : Logistics Division - AI Team',
    'experience.lubentis.role': 'Role : Software Engineer, Infra',
    'experience.lubentis.p1.summary': 'In-house External Integration Platform (ETL) Design & Development',
    'experience.lubentis.p1.desc': 'Designed and developed an in-house ETL platform to standardize external system integrations that were being repeatedly implemented per project. Built a common pipeline structure and template engine, completing integrations with 10 external systems and reducing initial project setup time by approximately 50%. Structural limitations identified during operation directly led to the subsequent migration project.',
    'experience.lubentis.p2.summary': 'In-house ETL Platform Migration & Enhancement',
    'experience.lubentis.p2.desc': "Led the migration to a workflow orchestration tool to resolve the existing ETL's sequential processing limitations, manual incident response, and security issues. Managed the entire process from tool comparison analysis, benchmark-based performance tuning, distributed processing architecture design, to security hardening. Improved processing from sequential to 10+ parallel executions, configured 186 workflows across 3 clients, and deployed 53 into production.",
    'experience.lubentis.p3.summary': 'Multi-Region Infrastructure Migration & Operations',
    'experience.lubentis.p3.desc': 'Led the migration to a new cloud platform to resolve region limitations and operational constraints. Designed and built multi-region infrastructure spanning 2 regions (Seoul & Singapore) with 27 servers and 11 subnets, enabling overseas client support. Diagnosed and resolved 14 operational issues over 7 months to maintain service stability, ultimately serving 5 clients reliably.',
    'experience.lubentis.p4.summary': 'Internal Developer Platform (IDP) Development',
    'experience.lubentis.p4.desc': 'Participated in developing an in-house IDP to resolve structural bottlenecks and licensing costs of the existing commercial deployment platform. Developed cluster resource monitoring within the IDP and web UI-based file storage management features. The platform achieved 83% deployment automation, handling 900 deployments per month across 4 clients for over a year.',
    'experience.lubentis.p5.summary': 'Internal GPU Server Management',
    'experience.lubentis.p5.desc': 'Established systematic diagnostic and response procedures to resolve persistent server access and GPU availability failures in the AI model training environment, caused by recurring driver conflicts and kernel compatibility issues. Diagnosed NVIDIA driver version conflicts at the kernel module level and performed reinstallations to restore Docker GPU usage, and rebuilt the Realtek NIC driver source to match the kernel version, recovering network connectivity that had broken after a kernel update. Standardized per-issue response procedures through Netplan configuration, GRUB parameter tuning, and kernel package dependency cleanup, and authored 5 troubleshooting manuals so that the same procedures could be followed by the team even in the absence of the responsible engineer.',
    'experience.lubentis.p6.summary': 'In-house MLOps Platform Development',
    'experience.lubentis.p6.desc': 'Took ownership of two core components of the in-house MLOps platform (AiFlow). Newly designed and implemented an engine that receives user-selected settings from the demand forecasting UI as JSON and automatically generates executable Python code, eliminating the manual authoring burden that developers had to shoulder every time a model was changed. Also redesigned the internal Git hosting server, handed over from the previous engineer, on a RESTful basis, strengthening the foundation for managing model sources in an internal Git repository and deploying them to containers without relying on external GitHub. Secured extensibility through a snippet template-based structure, enabling new preprocessing steps and models to be added without modifying the engine code.',
    'experience.takeSolution.name': 'Take Solution',
    'experience.takeSolution.employment': 'Employment : Intern',
    'experience.takeSolution.department': 'Department : Logistics Division - Big Data Team',

    'cert.title': 'Certifications',
    'cert.aws.issuer': 'Issuer : AWS',
    'cert.infoProcessing.name': 'Industrial Engineer Information Processing',
    'cert.infoProcessing.issuer': 'Issuer : HRD Korea (Human Resources Development Service of Korea)',
    'cert.programming.name': 'Craftsman Programmer [formerly Craftsman Information Processing]',
    'cert.programming.issuer': 'Issuer : HRD Korea (Human Resources Development Service of Korea)',
    'cert.diat.name': 'DIAT (Digital Information Ability Test) - IT Common Sense',
    'cert.diat.level': 'Level : Intermediate',
    'cert.diat.issuer': 'Issuer : KAIT (Korea Association for ICT Promotion)',
    'cert.computing.name': 'Computational Thinking Ability',
    'cert.computing.level': 'Level : 3',
    'cert.computing.issuer': 'Issuer : KCCI (Korea Chamber of Commerce & Industry)',

    'competition.title': 'Competitions',
    'competition.regional.name': 'Regional Skills Competition - Cloud Computing',
    'competition.regional.award': 'Award : Silver',
    'competition.regional.desc': 'Solved given challenges using AWS services (Network, Compute, Storage, Database, ...).<br>Meeting skilled competitors at the national competition was inspiring and motivated me to work harder.',

    'external.title': 'External Projects / Activities',
    'external.nvidia.name': 'NVIDIA DLI Cohort 2',
    'external.nvidia.host': 'Host : FastCampus',
    'external.nvidia.desc': 'Gained hands-on experience in RAG pipeline design and optimization, and in building LLM applications using prompt engineering.',
    'external.sleepTech.name': "<a href='https://medigatenews.com/news/3192488916'>SleepTech Health Idea Contest</a>",
    'external.sleepTech.host': 'Host : Medi C&C',
    'external.sleepTech.team': 'Team : Nabijam',
    'external.sleepTech.desc': 'After passing the document screening, presented our idea at a booth in COEX. Gained significant growth by observing various companies and teams.',
    'external.cyber.name': 'Cyber Guardians Hacking Camp',
    'external.cyber.host': 'Host : KITRI (Korea Information Technology Research Institute)',
    'external.cyber.desc': 'Gained foundational knowledge in hacking and cybersecurity.',

    'personal.title': 'Personal Projects',
    'personal.mooncraft.name': "<a href='https://hamlet-dev.com'>MoonCraft</a>",
    'personal.mooncraft.desc': 'A Minecraft-style 3D sandbox game featuring an AI NPC (Miku).<br>Built with Django Channels + WebSocket for real-time multiplayer, Three.js + @pixiv/three-vrm for 3D rendering, Gemini 2.0 Flash Function Calling with pgvector RAG for context-aware dialogue, and GPT-SoVITS/RVC TTS served on RunPod GPU.<br>Provisioned AWS, RunPod, and DigitalOcean infrastructure as code with Terraform/Ansible, configured CI/CD via GitHub Actions self-hosted runner, and developed with TDD (24 Phases / 178 tests).',
    'personal.military.name': "<a href='https://github.com/PJW2004/military-career'>Claude Code Plugin for Military Service Exception Company Job Listings</a>",
    'personal.military.desc': 'A Claude Plugin that integrates the Military Manpower Administration API with JobKorea/Saramin, allowing users to search for military service exception companies and view their actual job postings in one place.'
  }
};

// 날짜 컴포넌트
//  - 기간형  : <time data-start data-end>  -> "시작 - 종료" (진행 중이면 data-end="" -> 자리표시자
//              일 단위 0000.00.00 / 월 단위 0000.00)
//  - 단일일자: <time data-start>           -> "시작" (종료일 개념 없음, data-end 속성 자체를 생략)
function renderDates() {
  document.querySelectorAll('time[data-start]').forEach(t => {
    const start = t.dataset.start;
    if (!('end' in t.dataset)) { t.textContent = start; return; }
    const isDay = start.split('.').length === 3;
    t.textContent = `${start} - ${t.dataset.end || (isDay ? '0000.00.00' : '0000.00')}`;
  });
}
renderDates();

// 언어 토글 (KR / EN)
(function() {
  const toggle = document.getElementById('lang-toggle');
  const nameKr = document.getElementById('name-kr');
  const nameEn = document.getElementById('name-en');
  const options = toggle.querySelectorAll('.lang-option');
  let currentLang = 'kr';

  // 원본(KR) innerHTML 캐시 (복원용)
  const i18nElements = document.querySelectorAll('[data-i18n]');
  const originals = new Map();
  i18nElements.forEach(el => originals.set(el, el.innerHTML));

  function applyLang(lang) {
    i18nElements.forEach(el => {
      if (lang === 'kr') {
        el.innerHTML = originals.get(el);
        return;
      }
      const key = el.getAttribute('data-i18n');
      const text = translations.en[key];
      if (text === undefined) return;

      // 내부의 .role 요소는 보존
      const role = el.querySelector('.role');
      el.innerHTML = text + (role ? ' ' + role.outerHTML : '');
    });
  }

  function setLang(lang) {
    currentLang = lang;
    nameKr.classList.toggle('hidden', lang === 'en');
    nameEn.classList.toggle('hidden', lang === 'kr');
    options[0].classList.toggle('active', lang === 'kr');
    options[1].classList.toggle('active', lang === 'en');
    applyLang(lang);
    document.documentElement.lang = lang === 'kr' ? 'ko' : 'en';
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  toggle.addEventListener('click', () => setLang(currentLang === 'kr' ? 'en' : 'kr'));

  // 저장된 언어 복원
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  if (saved === 'en') setLang('en');
})();
