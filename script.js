"use strict";

// 1. Mobile Navigation Toggle
const menuBtn = document.querySelector(".mobile-menu-btn");
const mainNav = document.getElementById("main-nav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. Scroll-Spy Highlight & Top Scroll Progress Bar
const navLinks = Array.from(document.querySelectorAll(".main-nav a[href^='#']"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (sections.length > 0 && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === activeId);
          });
        }
      });
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
  );
  sections.forEach((section) => observer.observe(section));
}

const progressBar = document.getElementById("scroll-progress");
if (progressBar) {
  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    },
    { passive: true }
  );
}

// 3. Bilingual Dictionary (Korean <-> English)
const I18N = {
  ko: {
    page_title: "조정화 | 자기소개",
    skip: "본문으로 건너뛰기",
    brand_aria: "조정화 소개 페이지 맨 위로",
    brand_name: "조정화",
    brand_label: "프로필",
    nav_aria: "주요 메뉴",
    nav_about: "소개",
    nav_character: "성격",
    nav_interests: "관심분야",
    nav_career: "진로",
    nav_experience: "경험",
    nav_projects: "프로젝트",
    nav_evidence: "학습 근거",
    theme_group_aria: "테마 모드 선택",
    mode_night: "밤",
    mode_day: "낮",
    mode_pdf: "PDF",
    lang_aria: "한국어와 영어 전환",
    menu_aria: "메뉴 열기",
    portrait_aria: "프로필 캐릭터 상태 메시지 보기",
    roadmap_aria: "단계별 학습 방향",
    eyebrow_01: "PROFILE <span class=\"slash-accent\">//</span> 01 · 조정화",
    eyebrow_02: "성격",
    eyebrow_03: "관심분야 · 일상",
    eyebrow_04: "진로 · 목표",
    eyebrow_05: "경험",
    eyebrow_06: "프로젝트",
    eyebrow_07: "학습 근거",
    hero_title: "작은 설정도 놓치지 않고<br><span>기록과 검증으로 성장하는 <span class=\"nowrap\">보안 인재</span></span>",
    hero_subtitle: "SKT ALEPH에서 네트워크와 정보보안을 배우고 있는 <strong>조정화</strong>입니다.<br>설정 전 한 번 더 확인하는 신중함과 매일의 복습으로 단단한 기본기를 만들어가고 있습니다.",
    meta_1: "중국학과 · 독어독문학과 복수전공",
    meta_2: "SKT ALEPH 정보보안 과정 학습 중",
    meta_3: "SQL 개발자(SQLD) 자격 보유",
    about_title: "나의 세 가지 핵심 성향",
    about_lead: "미리 살피는 신중함과 끝까지 파고드는 기록으로 안정감을 만듭니다.",
    lbl_exp: "경험",
    lbl_act: "행동",
    lbl_res: "결과",
    t1_sub: "한 번 더 생각하고, 확인하는 습관",
    t1_title: "01. 신중함",
    t1_head: "입력하기 전에 주소와 설정을 먼저 살펴봅니다",
    t1_story: "처음 보는 명령어와 주소가 헷갈려도 바로 입력하지 않고 장비별 IP와 서브넷 마스크를 먼저 확인했습니다. 설정 뒤 결과를 다시 살피며 오류가 생겼을 때 점검할 순서를 익혔습니다.",
    t1_s: "라우터·스위치 IP 설정과 Ping 실습",
    t1_a: "IP·서브넷 마스크와 명령어의 의미를 먼저 확인",
    t1_r: "문제 발생 시 어디부터 점검할지 순서 습득",
    t2_sub: "맡은 일은 끝까지, 포기하지 않기",
    t2_title: "02. 책임감",
    t2_head: "이해하지 못한 실습도 그냥 지나치지 않습니다",
    t2_story: "수업 시간에 마치지 못한 실습은 다시 살펴보고, 막혔던 부분과 해결한 오류·명령어를 노션에 정리해 두었습니다. 비슷한 문제를 다시 만났을 때 기록을 참고하며 끝까지 마무리합니다.",
    t2_s: "미완료 실습 복습과 오류·명령어 정리",
    t2_a: "막힌 부분을 다시 살피고 노션에 기록",
    t2_r: "기록을 참고해 놓친 부분을 다시 공부",
    t3_sub: "작은 노력도 지속하는 힘",
    t3_title: "03. 꾸준함",
    t3_head: "배운 내용을 기록하고 다시 실습하며 익힙니다",
    t3_story: "IT 비전공자로 네트워크와 리눅스를 처음 배울 때는 용어와 명령어가 낯설었습니다. 수업 뒤 배운 내용을 노션에 쉬운 표현으로 바꿔 적고 반복 실습하며 조금씩 익숙해지고 있습니다.",
    t3_s: "네트워크·리눅스 학습 노트와 복습",
    t3_a: "쉬운 표현으로 정리하고 반복해서 복습",
    t3_r: "낯설던 용어와 명령어가 조금씩 익숙해짐",
    interest_title: "배움이 만드는 더 나은 가능성",
    interest_lead: "연결을 이해하고, 시스템을 살피며, 균형 있는 일상 속에서 에너지를 채웁니다.",
    int1_pill: "01. 네트워크",
    int1_role: "연결의 구조",
    int1_title: "네트워크 통신과 접근 제어",
    int1_desc: "장비와 IP 주소가 연결되어 데이터를 주고받는 흐름을 배우고 있습니다. VLAN으로 네트워크를 구분하고 라우팅·ACL을 설정하며 접근 제어 원리를 실습했습니다.",
    int2_pill: "02. 리눅스",
    int2_role: "시스템의 이해",
    int2_title: "운영체제 원리와 환경 관리",
    int2_desc: "리눅스 명령어와 파일 시스템, 사용자·권한 관리 등 운영체제 기본 원리를 익히고 있습니다. 각 명령어의 역할을 이해하며 운영 환경 관리 기초를 쌓고 있습니다.",
    int3_pill: "03. 정보보안",
    int3_role: "안전한 환경",
    int3_title: "정보보안 기초와 정책 이해",
    int3_desc: "시스템과 네트워크를 안전하게 지키는 보안 원리를 공부하고 있습니다. 접근 통제 정책의 필요성과 작은 설정 차이가 보안 수준에 미치는 영향을 알아가고 있습니다.",
    int4_pill: "04. 소소한 일상",
    int4_role: "DAILY LIFE",
    int4_title: "카페 · 디저트 & OTT · 음악",
    int4_desc: "분위기 좋은 카페를 찾아다니며 커피와 케이크, 빵을 즐기는 시간을 좋아합니다. 평소에는 좋아하는 음악을 들으며 기분을 전환하고, 집에서는 넷플릭스나 티빙으로 애니메이션을 보며 편안하게 휴식을 취합니다. 소소한 취향을 즐기며 일상 속 여유를 채워갑니다.",
    career_title: "기초 역량을 바탕으로 안전한 환경을 구축하는 목표와 실행 계획",
    career_lead: "네트워크·Linux·정보보안 기초를 바탕으로 보안 엔지니어와 취약점 진단 분야를 준비하고 있습니다.",
    col_roles_head: "<span class=\"col-tag\">TARGET ROLES</span> 희망 직무 <span class=\"col-sub\">// 무엇을 할 것인가</span>",
    col_goals_head: "<span class=\"col-tag\">MILESTONES</span> 단·장기 실행 목표 <span class=\"col-sub\">// 어떻게 도달할 것인가</span>",
    car1_pill: "관심 직무 01",
    car1_title: "보안 엔지니어",
    car1_desc: "네트워크와 시스템이 안전하게 운영될 수 있도록 보안 환경을 구축하고 관리하는 일에 관심이 있습니다. 보안 설정을 점검하고 잠재적인 위험을 사전에 예방하는 역할을 해보고 싶습니다.",
    car2_pill: "관심 직무 02",
    car2_title: "취약점 진단 전문가",
    car2_desc: "시스템과 네트워크의 보안 상태를 점검하고, 발견한 취약점의 원인을 분석해 개선 방안을 제시하는 일에 관심이 있습니다. 문제를 찾아내는 것에서 나아가 실제 개선으로 이어지는 과정에 참여하고 싶습니다.",
    goal1_pill: "단기 목표",
    goal1_role: "SHORT-TERM · 기본기 & 자격",
    goal1_title: "인프라 기초 자격 취득 및 단독 실습 역량 확보",
    goal1_desc: "리눅스마스터 2급과 네트워크관리사 취득을 목표로 시스템 및 네트워크의 핵심 원리를 체계화합니다. 수업에서 다룬 설정과 보안 정책을 도움 없이 단독으로 구현하고 오류를 해결하는 실전 감각을 기릅니다.",
    goal2_pill: "장기 목표",
    goal2_role: "LONG-TERM · 정보보안기사 & 전문화",
    goal2_title: "정보보안기사 취득 및 보안 운영·취약점 진단 전문화",
    goal2_desc: "정보보안기사를 취득해 시스템·네트워크 보안과 접근 통제 구조를 깊이 이해합니다. 인프라와 서비스 전반의 보안 위협을 사전에 식별하고 안전한 아키텍처를 설계하는 보안·취약점 진단 전문가로 자리매김합니다.",
    rm_label: "학습 방향",
    rm_1: "<strong>STEP 01</strong> 네트워크 및 통신 구조 이해",
    rm_2: "<strong>STEP 02</strong> Linux 시스템과 보안 설정",
    rm_3: "<strong>STEP 03</strong> 취약점 유형과 진단 기초",
    act_title: "배운 것을 확인하고 기록하며 이어갑니다",
    tl1_yr: "2026 · 교육 과정",
    tl1_desc: "네트워크와 리눅스 등 정보보안 기초를 배우며 실습 경험을 쌓고 있습니다.",
    tl2_yr: "2026 · 자격 취득",
    tl2_title: "SQLD (SQL 개발자 자격)",
    tl2_desc: "SQLD 합격 후 SQL 개발자(SQLD) 자격을 보유하고 있습니다.",
    tl3_yr: "실습 · 신중함",
    tl3_title: "네트워크 실습 점검",
    tl3_desc: "라우터와 스위치의 IP·서브넷 마스크를 확인하고, 설정 뒤 Ping 결과를 살펴봅니다.",
    tl4_yr: "기록 · 책임감",
    tl4_title: "미완료 실습 복습과 노션 정리",
    tl4_desc: "시간 안에 끝내지 못한 실습을 다시 보고, 해결한 오류와 명령어를 노션에 정리합니다.",
    tl5_yr: "학습 · 꾸준함",
    tl5_title: "네트워크 · Linux 개념 정리",
    tl5_desc: "수업 뒤 배운 내용을 쉬운 말로 정리하고, 헷갈리는 부분은 다시 읽고 실습합니다.",
    proj_title: "학습과 경험을 프로젝트로",
    p1_pill: "01 · 교육 과정",
    p1_title: "SKT ALEPH 학습 및 실습 아카이브",
    p1_desc: "교육과정에서 실제로 진행한 학습 내용과 실습 작업을 확인 가능한 기록으로 정리합니다.",
    p2_pill: "02 · 자격증 취득",
    p2_title: "SQL 개발자(SQLD)",
    p2_desc: "SQLD 합격 · 데이터 모델링과 SQL 활용 역량을 검증하는 SQL 개발자 자격을 취득했습니다.",
    p3_pill: "03 · 실습 기록",
    p3_title: "네트워크 · 제로트러스트 및 리눅스 기초 학습",
    p3_desc: "네트워크 기본 구조와 통신 원리, 제로트러스트 기반 접근 통제·보안 자동화 개념을 학습하고 리눅스 명령어 및 시스템 기본 관리 실습을 수행했습니다.",
    ev_title: "확인 가능한 학습 근거 및 기록 (EVIDENCE & SAR)",
    ev_lead: "자격 취득, 교육 이수, 실습 점검, 노션 학습 기록을 통해 배운 과정을 남깁니다.",
    ar1_pill: "자격 취득",
    ar1_role: "취득 완료",
    ar1_title: "SQL 개발자 (SQLD) 자격증",
    ar1_desc: "SQLD 합격 후 국가공인 SQL 개발자 자격을 보유하고 있으며, 데이터 구조와 SQL 기초 역량을 검증받았습니다.",
    ar2_pill: "교육 과정",
    ar2_role: "수강 및 실습 중",
    ar2_title: "SKT ALEPH 정보보안 과정",
    ar2_desc: "네트워크·Linux·정보보안 기초 커리큘럼에 참여하며 단계별 실습 과제를 수행하고 있습니다.",
    ar3_pill: "실습 검증",
    ar3_role: "직접 수행",
    ar3_title: "네트워크 · Linux 구성 실습",
    ar3_desc: "라우터·스위치 IP 설정, VLAN·라우팅·ACL 구성과 Ping 통신 확인, 리눅스 권한 관리 실습을 직접 수행했습니다.",
    ar4_pill: "노션 기록",
    ar4_role: "지속 기록",
    ar4_title: "노션 학습 및 오류 해결 노트",
    ar4_desc: "수업 후 개념을 쉬운 말로 정리하고, 막혔던 실습의 오류 원인과 명령어를 노션에 기록해 복습 자료로 활용합니다.",
    sar_s_lbl: "S · SITUATION (상황)",
    sar_s_desc: "비전공자로서 네트워크(IP·서브넷·VLAN)와 리눅스 명령어를 처음 접했을 때 용어와 설정 방식이 낯설었습니다. 실습 중 통신 오류나 설정 누락이 발생하면 원인을 한눈에 파악하기 어려웠던 상황이었습니다.",
    sar_a_lbl: "A · ACTION (행동)",
    sar_a_desc: "명령어를 바로 입력하기 전 장비별 IP와 서브넷 마스크를 먼저 대조·확인하는 습관을 들였습니다. 또한 수업 중 막혔거나 미완료된 실습은 노션에 오류 원인과 해결 명령어를 정리한 뒤 반복해서 재실습했습니다.",
    sar_r_lbl: "R · RESULT (결과)",
    sar_r_desc: "문제 발생 시 물리 연결·IP 설정·접근 제어 순으로 점검하는 체계적인 순서를 익혔습니다. 낯설던 CLI 환경과 네트워크 구조가 익숙해지며, 배운 개념을 스스로 실습에 적용할 수 있게 되었습니다.",
    footer_left: "조정화 // 자기소개 프로필",
    footer_right: "SKT ALEPH 정보보안 과정"
  },
  en: {
    page_title: "Jeonghwa Cho | Profile",
    skip: "Skip to main content",
    brand_aria: "Back to top of Jeonghwa's profile",
    brand_name: "JEONGHWA",
    brand_label: "MY PROFILE",
    nav_aria: "Main navigation",
    nav_about: "ABOUT",
    nav_character: "CHARACTER",
    nav_interests: "INTERESTS",
    nav_career: "CAREER",
    nav_experience: "EXPERIENCE",
    nav_projects: "PROJECTS",
    nav_evidence: "EVIDENCE",
    theme_group_aria: "Select theme mode",
    mode_night: "Night",
    mode_day: "Day",
    mode_pdf: "PDF",
    lang_aria: "Switch between Korean and English",
    menu_aria: "Open menu",
    portrait_aria: "Cycle character status message",
    roadmap_aria: "Step-by-step learning roadmap",
    eyebrow_01: "PROFILE <span class=\"slash-accent\">//</span> 01 · JEONGHWA CHO",
    eyebrow_02: "CHARACTER",
    eyebrow_03: "INTERESTS & DAILY",
    eyebrow_04: "CAREER & GOALS",
    eyebrow_05: "EXPERIENCE",
    eyebrow_06: "PROJECTS",
    eyebrow_07: "EVIDENCE",
    hero_title: "Missing No Detail<br><span>Growing Through Verification &amp; <span class=\"nowrap\">Security Logs</span></span>",
    hero_subtitle: "I'm <strong>Jeonghwa Cho</strong>, studying networking and information security at SKT ALEPH.<br>Through careful verification before every configuration and daily review, I am building solid fundamentals.",
    meta_1: "Double Major: Chinese & German Studies",
    meta_2: "SKT ALEPH Information Security Track",
    meta_3: "Certified SQL Developer (SQLD)",
    about_title: "My Three Core Traits",
    about_lead: "Building reliability through careful checks and thorough problem-solving logs.",
    lbl_exp: "Case",
    lbl_act: "Action",
    lbl_res: "Result",
    t1_sub: "Think twice, verify first",
    t1_title: "01. Careful Verification",
    t1_head: "Always check addresses and configs before typing",
    t1_story: "Even when commands and addresses felt unfamiliar, I checked each device's IP and subnet mask before entering commands, then verified results afterward to learn a clear troubleshooting order.",
    t1_s: "Router & switch IP setup and Ping lab",
    t1_a: "Verified IP, subnet mask, and command purpose first",
    t1_r: "Learned a structured order for diagnosing network errors",
    t2_sub: "See every task through to the end",
    t2_title: "02. Responsibility",
    t2_head: "Never skip over unfinished labs or unclear errors",
    t2_story: "Whenever a lab wasn't finished during class, I revisited it afterward and logged the blockers, fixes, and commands in Notion so I can resolve similar issues reliably.",
    t2_s: "Reviewing unfinished labs & logging fixes",
    t2_a: "Re-examined blockers and documented them in Notion",
    t2_r: "Used personal notes to revisit and master missed labs",
    t3_sub: "Small daily efforts compound",
    t3_title: "03. Consistency",
    t3_head: "Rewrite concepts in plain words and practice repeatedly",
    t3_story: "Starting networking and Linux from a non-IT background felt unfamiliar at first. After class, I rewrite concepts in plain language in Notion and repeat labs until they become natural.",
    t3_s: "Networking & Linux study notes and review",
    t3_a: "Summarized in simple terms and repeated hands-on practice",
    t3_r: "Unfamiliar terms and CLI commands became increasingly natural",
    interest_title: "New Possibilities Built Through Learning",
    interest_lead: "Understanding connections, inspecting systems, and recharging through a balanced daily routine.",
    int1_pill: "01. NETWORK",
    int1_role: "Connection",
    int1_title: "Network Communication & Access Control",
    int1_desc: "Learning how network devices and IP addresses connect and exchange data. Practiced segmenting networks with VLANs and configuring routing and ACLs to control inter-network access.",
    int2_pill: "02. LINUX",
    int2_role: "System",
    int1_title_unused: "",
    int2_title: "OS Fundamentals & Environment Management",
    int2_desc: "Building fundamentals in Linux CLI, file systems, and user/permission management—understanding what each command does inside the system to configure and operate environments.",
    int3_pill: "03. SECURITY",
    int3_role: "Protection",
    int3_title: "Security Basics & Policy Understanding",
    int3_desc: "Studying core information security principles to keep systems and networks safe, understanding why access controls and policies matter and how small config changes affect security posture.",
    int4_pill: "04. DAILY LIFE",
    int4_role: "RECHARGE",
    int4_title: "Cafes · Desserts & OTT · Music",
    int4_desc: "I enjoy exploring cozy cafes, having coffee with cakes and pastries, and discovering new places. I also love listening to music to lift my mood and unwinding at home by watching anime on streaming platforms like Netflix and TVING. These little things bring a sense of relaxation and enjoyment to my everyday life.",
    career_title: "Target Security Roles & Step-by-Step Execution Goals",
    career_lead: "Preparing for Security Engineering and Vulnerability Assessment built on Network, Linux, and Security fundamentals.",
    col_roles_head: "<span class=\"col-tag\">TARGET ROLES</span> What I Aim to Do",
    col_goals_head: "<span class=\"col-tag\">MILESTONES</span> Short &amp; Long-Term Plan",
    car1_pill: "TARGET ROLE 01",
    car1_title: "Security Engineer",
    car1_desc: "I am interested in building and managing secure environments so that networks and systems operate safely. I want to take on a role where I inspect security configurations and proactively prevent potential risks.",
    car2_pill: "TARGET ROLE 02",
    car2_title: "Vulnerability Assessment Specialist",
    car2_desc: "I am interested in inspecting the security posture of systems and networks, analyzing the root causes of discovered vulnerabilities, and proposing remediation plans. Beyond just finding issues, I want to participate in the process that leads to real improvements.",
    goal1_pill: "SHORT-TERM GOAL",
    goal1_role: "FUNDAMENTALS & CERTS",
    goal1_title: "Core Infrastructure Certs & Independent Lab Mastery",
    goal1_desc: "Systematize core OS and networking principles by earning Linux Master Level 2 and Network Administrator certifications, building the ability to configure environments and troubleshoot errors independently.",
    goal2_pill: "LONG-TERM GOAL",
    goal2_role: "INFORMATION SECURITY ENGINEER",
    goal2_title: "Information Security Engineer License & Vulnerability Assessment",
    goal2_desc: "Deepen understanding of system, network, and access-control security through the Information Security Engineer license, advancing into a specialist who identifies threats and designs secure infrastructures.",
    rm_label: "ROADMAP",
    rm_1: "<strong>STEP 01</strong> Network & Communication Architecture",
    rm_2: "<strong>STEP 02</strong> Linux Systems & Security Configuration",
    rm_3: "<strong>STEP 03</strong> Vulnerability Types & Assessment Basics",
    act_title: "Verifying, Documenting, and Carrying Forward",
    tl1_yr: "2026 · TRAINING",
    tl1_desc: "Building hands-on foundations in networking, Linux, and information security.",
    tl2_yr: "2026 · CERTIFICATION",
    tl2_title: "SQLD (SQL Developer)",
    tl2_desc: "Passed SQLD and hold the national SQL Developer certification.",
    tl3_yr: "LAB · VERIFICATION",
    tl3_title: "Network Configuration Checks",
    tl3_desc: "Verified router/switch IPs and subnet masks, then confirmed connectivity via Ping.",
    tl4_yr: "LOG · RESPONSIBILITY",
    tl4_title: "Unfinished Lab Review & Notion Logs",
    tl4_desc: "Revisited unfinished class labs and logged resolved errors and commands in Notion.",
    tl5_yr: "STUDY · CONSISTENCY",
    tl5_title: "Network & Linux Concept Notes",
    tl5_desc: "Rewrote class concepts in plain words and re-practiced tricky configurations.",
    proj_title: "Turning Study & Labs into Projects",
    p1_pill: "01 · COURSEWORK",
    p1_title: "SKT ALEPH Study & Lab Archive",
    p1_desc: "Organizing actual coursework and hands-on lab tasks into verifiable records.",
    p2_pill: "02 · CERTIFICATION",
    p2_title: "SQL Developer (SQLD)",
    p2_desc: "Passed SQLD — verified core competency in data modeling and SQL usage.",
    p3_pill: "03 · LAB ARCHIVE",
    p3_title: "Network, Zero Trust & Linux Fundamentals",
    p3_desc: "Studied network architecture, communication flows, Zero Trust access control, and security automation concepts alongside hands-on Linux CLI and system administration labs.",
    ev_title: "Verifiable Learning Evidence & SAR",
    ev_lead: "Leaving clear proof through certification, training, hands-on labs, and Notion logs.",
    ar1_pill: "CERTIFICATION",
    ar1_role: "Completed",
    ar1_title: "SQL Developer (SQLD)",
    ar1_desc: "Hold the nationally recognized SQLD certification validating data structure and SQL fundamentals.",
    ar2_pill: "TRAINING",
    ar2_role: "In Progress",
    ar2_title: "SKT ALEPH Security Program",
    ar2_desc: "Participating in the Network, Linux, and Information Security curriculum with step-by-step labs.",
    ar3_pill: "HANDS-ON LAB",
    ar3_role: "Verified",
    ar3_title: "Network & Linux Config Labs",
    ar3_desc: "Hands-on IP setup, VLAN/Routing/ACL configuration, Ping verification, and Linux permission management.",
    ar4_pill: "NOTION LOG",
    ar4_role: "Ongoing",
    ar4_title: "Notion Study & Troubleshooting Notes",
    ar4_desc: "Post-class plain-language summaries and error/command logs used for continuous review.",
    sar_s_lbl: "S · SITUATION",
    sar_s_desc: "Starting networking (IP, subnetting, VLANs) and Linux CLI from a non-IT background, terminology and configurations felt unfamiliar, making it challenging to pinpoint communication errors at a glance.",
    sar_a_lbl: "A · ACTION",
    sar_a_desc: "Built a habit of verifying device IPs and subnet masks before entering commands, and documented blockers, root causes, and resolved commands in Notion to re-practice every unfinished lab.",
    sar_r_lbl: "R · RESULT",
    sar_r_desc: "Mastered a structured troubleshooting sequence—checking physical links, IP configs, and access controls—while growing comfortable enough with CLI and networks to apply concepts independently.",
    footer_left: "JEONGHWA // PERSONAL PROFILE",
    footer_right: "SKT ALEPH Information Security Track"
  }
};

const PORTRAIT_STATUS = {
  night: {
    ko: [
      "NIGHT // 시스템 설정 점검 중",
      "NIGHT // IP · 서브넷 먼저 확인!",
      "NIGHT // 오늘도 한 걸음 더!"
    ],
    en: [
      "NIGHT // Verifying System Configs",
      "NIGHT // IP & Subnet Checked First!",
      "NIGHT // Keep Going — Step by Step!"
    ]
  },
  day: {
    ko: [
      "DAY // 개념 정리 및 복습 중",
      "DAY // 노션 실습 로그 업데이트",
      "DAY // 오늘도 한 걸음 더!"
    ],
    en: [
      "DAY // Reviewing & Logging Notes",
      "DAY // Updating Notion Lab Archive",
      "DAY // Keep Going — Step by Step!"
    ]
  }
};

// 4. Theme Switcher (Night / Day)
const htmlEl = document.documentElement;
const metaTheme = document.getElementById("meta-theme-color");
const heroPanel = document.getElementById("top");
const portraitBtn = document.getElementById("portrait-btn");
const portraitChipText = document.getElementById("portrait-chip-text");
const cityStamp = document.getElementById("city-stamp");
const segButtons = Array.from(document.querySelectorAll(".seg-btn[data-theme-choice]"));

let themeMode = localStorage.getItem("jh_theme_mode") || "night";
let resolvedTheme = themeMode === "day" ? "day" : "night";
let statusIdx = 0;

function triggerHudWipe() {
  if (heroPanel) {
    heroPanel.classList.remove("is-wiping");
    void heroPanel.offsetWidth;
    heroPanel.classList.add("is-wiping");
  }
  if (portraitBtn) {
    portraitBtn.classList.remove("is-scanning");
    void portraitBtn.offsetWidth;
    portraitBtn.classList.add("is-scanning");
  }
}

function updatePortraitChip() {
  if (!portraitChipText) return;
  const list = PORTRAIT_STATUS[resolvedTheme][currentLang];
  portraitChipText.textContent = list[statusIdx % list.length];
}

function setThemeMode(mode, userTriggered = false) {
  themeMode = ["night", "day"].includes(mode) ? mode : "night";
  const nextResolved = themeMode;

  const themeChanged = nextResolved !== resolvedTheme;
  resolvedTheme = nextResolved;
  localStorage.setItem("jh_theme_mode", resolvedTheme);

  htmlEl.setAttribute("data-theme-mode", themeMode);
  htmlEl.setAttribute("data-theme", resolvedTheme);

  const isDay = resolvedTheme === "day";
  if (metaTheme) metaTheme.setAttribute("content", isDay ? "#dce4ee" : "#0c1322");

  segButtons.forEach((btn) => {
    const active = btn.getAttribute("data-theme-choice") === themeMode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  if (cityStamp) {
    cityStamp.innerHTML = isDay
      ? `DAY CITY<br>SEOUL // 2026`
      : `NIGHT CITY<br>SEOUL // 2026`;
  }

  updatePortraitChip();

  if (userTriggered && themeChanged) {
    triggerHudWipe();
  }
}

segButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const choice = btn.getAttribute("data-theme-choice");
    setThemeMode(choice, true);
  });
});

// 5. Bilingual Switcher (KR <-> EN) + URL Query Sync (?lang=en)
const langBtn = document.getElementById("lang-toggle");
const langCurrent = document.getElementById("lang-current");
const langNext = document.getElementById("lang-next");

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang");
  if (queryLang === "en" || queryLang === "ko") return queryLang;
  const saved = localStorage.getItem("jh_lang");
  return saved === "en" ? "en" : "ko";
}

let currentLang = detectInitialLang();

function syncLangUrl(lang) {
  try {
    const url = new URL(window.location.href);
    if (lang === "en") {
      url.searchParams.set("lang", "en");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState({}, "", url.toString());
  } catch (_) {
    // Ignore on restricted file:// origins
  }
}

function applyLanguage(lang, updateUrl = true) {
  currentLang = lang === "en" ? "en" : "ko";
  htmlEl.setAttribute("lang", currentLang);
  localStorage.setItem("jh_lang", currentLang);
  if (updateUrl) syncLangUrl(currentLang);

  const dict = I18N[currentLang];
  document.title = dict.page_title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });

  if (langBtn) langBtn.setAttribute("aria-pressed", String(currentLang === "en"));
  if (langCurrent && langNext) {
    if (currentLang === "ko") {
      langCurrent.textContent = "한";
      langNext.textContent = "EN";
    } else {
      langCurrent.textContent = "EN";
      langNext.textContent = "한";
    }
  }

  updatePortraitChip();
}

if (langBtn) {
  langBtn.addEventListener("click", () => {
    applyLanguage(currentLang === "ko" ? "en" : "ko", true);
  });
}

// Initialize language & theme cleanly
applyLanguage(currentLang, false);
setThemeMode(resolvedTheme, false);

// 6. Micro-Interactions (Portrait Tilt/Click, Card Spotlight, Scroll Reveal)
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (portraitBtn) {
  portraitBtn.addEventListener("click", () => {
    statusIdx += 1;
    updatePortraitChip();
    if (!prefersReduced) {
      portraitBtn.classList.remove("is-scanning");
      void portraitBtn.offsetWidth;
      portraitBtn.classList.add("is-scanning");
    }
  });

  if (!prefersReduced) {
    portraitBtn.addEventListener("pointermove", (e) => {
      const rect = portraitBtn.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      portraitBtn.style.transform = `perspective(700px) rotateY(${(nx * 5).toFixed(2)}deg) rotateX(${(-ny * 5).toFixed(2)}deg)`;
    });

    portraitBtn.addEventListener("pointerleave", () => {
      portraitBtn.style.transform = "";
    });
  }
}

if (!prefersReduced) {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const revObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => {
      el.classList.add("reveal-ready");
      revObserver.observe(el);
    });
  }
}

// 7. Print / Save as PDF
const pdfBtn = document.getElementById("pdf-btn");
if (pdfBtn) {
  pdfBtn.addEventListener("click", () => {
    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.add("is-visible");
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    window.print();
  });
}