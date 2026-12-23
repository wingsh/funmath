  (() => {
    const ILLUSTRATIONS = JSON.parse(document.getElementById('illustrationData').textContent);

    // Use local helpers for APIs missing in older browsers.
    const times = (length, build) => {
      const list = [];
      for (let i = 0; i < length; i++) list.push(build(i));
      return list;
    };
    const pad2 = value => value < 10 ? '0' + value : String(value);
    const findIndex = (list, test) => {
      for (let i = 0; i < list.length; i++) if (test(list[i])) return i;
      return -1;
    };
    const findMission = id => ALL_MISSIONS[findIndex(ALL_MISSIONS, mission => mission.id === id)];
    const valuesOf = collection => {
      const values = [];
      collection.forEach(value => values.push(value));
      return values;
    };
    const mapEntries = map => {
      const pairs = [];
      map.forEach((value, key) => pairs.push([key, value]));
      return pairs;
    };
    /* ── 1. Web Audio Synthesized Starlight Sound Engine ── */
    let audioCtx = null;
    let soundEnabled = true;

    function playTone(freqs, dur = 0.14, type = 'triangle', vol = 0.08) {
      if (!soundEnabled) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;
        freqs.forEach((f, idx) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(f, now + idx * 0.055);
          gain.gain.setValueAtTime(0.001, now + idx * 0.055);
          gain.gain.exponentialRampToValueAtTime(vol, now + idx * 0.055 + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.055 + dur);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + idx * 0.055);
          osc.stop(now + idx * 0.055 + dur + 0.02);
        });
      } catch (_) {}
    }

    const SFX = {
      tap: () => playTone([587.3, 880], 0.11, 'sine', 0.055),
      fox: () => playTone([659.2, 784, 1046.5], 0.16, 'triangle', 0.065),
      tick: () => playTone([740], 0.06, 'sine', 0.05),
      bundle: () => playTone([523.2, 659.2, 1046.5], 0.2, 'triangle', 0.075),
      hop10: () => playTone([440, 659.2], 0.14, 'triangle', 0.07),
      hop1: () => playTone([587.3], 0.1, 'sine', 0.06),
      oops: () => playTone([311, 261.6], 0.16, 'sine', 0.06),
      win: () => playTone([523.2, 659.2, 784, 1046.5], 0.28, 'triangle', 0.085),
      levelUp: () => playTone([523.2, 659.2, 784, 1046.5, 1318.5], 0.34, 'triangle', 0.09),
      sheet: () => playTone([523.2, 659.2], 0.12, 'sine', 0.05),
    };

    /* ── 2. Time-of-Day Auto-Cycling Worlds ── */
        const COMPANIONS = {
      fox: {
        id: 'fox', name: '루나', role: '별빛 여우',
        img: null, // uses time-of-day heroImg
        thumb: ILLUSTRATIONS[0],
        avatarPos: '47% 28%',
        speech: ['상쾌한 탐험 시작! 오늘 미션 출발할까?', '실력이 늘면 난이도도 쑥 올라가!'],
      },
      bunny: {
        id: 'bunny', name: '코코', role: '하늘 토끼',
        img: ILLUSTRATIONS[1],
        thumb: ILLUSTRATIONS[1],
        avatarPos: '33% 36%',
        speech: ['깡총깡총! 코코랑 같이 수학 보물 찾자!', '천천히 생각하면 어떤 문제도 풀 수 있어!'],
      },
      panda: {
        id: 'panda', name: '모모', role: '탐험 판다',
        img: ILLUSTRATIONS[2],
        thumb: ILLUSTRATIONS[2],
        avatarPos: '50% 35%',
        speech: ['모모의 돋보기로 수학 비밀을 찾아볼까?', '하나씩 차근차근 풀면 금방 마스터야!'],
      },
    };
    const getCompanion = () => COMPANIONS[state.companion] || COMPANIONS.fox;

const WORLDS = {
      day: {
        slot: 'day', slotLabel: '낮 · 06~16시', code: '하늘 비행선',
        engSub: '아빠·엄마가 만든 초2 수학 · 낮 탐험', title: '하늘 비행선 수학',
        heroImg: ILLUSTRATIONS[0],
        avatarPos: '47% 28%', bubblePos: 'right-2.5 top-[54px] max-w-[144px]', atmoMode: 'wind',
        noteText: '선장실에 응원 편지가 왔어요',
        glowPos: 'right-[12%] bottom-[16%]', glowColor: 'rgba(253, 186, 116, 0.48)',
        theme: {
          bg: '#EEF7FF', fade: 'linear-gradient(180deg, rgba(15,35,60,0.22) 0%, rgba(15,35,60,0) 36%, rgba(15,35,60,0.48) 82%, rgba(15,35,60,0.72) 100%)',
          panel: '#FFFFFF', panelBorder: '#CBE3F8',
          featuredBg: 'linear-gradient(180deg, #FFFFFF 0%, #F0F9FF 100%)', featuredBorder: '#0284C7',
          tileBg: '#FFFFFF',
          ctaGrad: 'linear-gradient(180deg, #C2410C 0%, #9A3412 100%)', ctaBorder: '#FED7AA', ctaRim: '#7C2D12', ctaInk: '#FFFFFF',
          accent: '#0369A1', heroAccent: '#7DD3FC', muted: '#475569', playAccent: '#0369A1', headerBg: '#0369A1',
          physicsPalette: ['#FB923C', '#38BDF8', '#FACC15', '#FB7185'],
        },
        speech: ['상쾌한 낮 비행! 오늘 미션 출발할까?', '실력이 늘면 난이도도 쑥 올라가!'],
      },
      afternoon: {
        slot: 'afternoon', slotLabel: '오후 · 16~20시', code: '별자리 캠프',
        engSub: '아빠·엄마가 만든 초2 수학 · 오후 캠프', title: '별자리 캠프 수학',
        heroImg: ILLUSTRATIONS[3],
        avatarPos: '38% 42%', bubblePos: 'right-2.5 top-[54px] max-w-[164px]', atmoMode: 'embers',
        noteText: '캠프 우체통에 편지가 도착했어요',
        glowPos: 'left-[48%] top-[26%]', glowColor: 'rgba(110, 231, 183, 0.44)',
        theme: {
          bg: '#ECFDF5', fade: 'linear-gradient(180deg, rgba(12,42,32,0.22) 0%, rgba(12,42,32,0) 36%, rgba(12,42,32,0.48) 82%, rgba(12,42,32,0.72) 100%)',
          panel: '#FFFFFF', panelBorder: '#B7EED6',
          featuredBg: 'linear-gradient(180deg, #FFFFFF 0%, #ECFDF5 100%)', featuredBorder: '#059669',
          tileBg: '#FFFFFF',
          ctaGrad: 'linear-gradient(180deg, #047857 0%, #065F46 100%)', ctaBorder: '#A7F3D0', ctaRim: '#064E3B', ctaInk: '#FFFFFF',
          accent: '#047857', heroAccent: '#6EE7B7', muted: '#475569', playAccent: '#047857', headerBg: '#047857',
          physicsPalette: ['#34D399', '#86EFAC', '#FACC15', '#A78BFA'],
        },
        speech: ['노을 지는 오후 캠프! 집중해 볼까?', '매번 새 문제가 나와서 진짜 재밌어!'],
      },
      night: {
        slot: 'night', slotLabel: '밤 · 20~06시', code: '별빛 관측소',
        engSub: '아빠·엄마가 만든 초2 수학 · 별빛 관측', title: '별빛 탐험 수학',
        heroImg: ILLUSTRATIONS[4],
        avatarPos: '50% 34%', bubblePos: 'right-2.5 top-[54px] max-w-[138px]', atmoMode: 'stars',
        noteText: '비밀 응원 메시지가 도착했어요',
        glowPos: 'right-[16%] top-[42%]', glowColor: 'rgba(251, 191, 36, 0.52)',
        theme: {
          bg: '#F3F6FF', fade: 'linear-gradient(180deg, rgba(20,30,65,0.22) 0%, rgba(20,30,65,0) 36%, rgba(20,30,65,0.48) 82%, rgba(20,30,65,0.72) 100%)',
          panel: '#FFFFFF', panelBorder: '#D6DEF7',
          featuredBg: 'linear-gradient(180deg, #FFFFFF 0%, #EEF2FF 100%)', featuredBorder: '#4F46E5',
          tileBg: '#FFFFFF',
          ctaGrad: 'linear-gradient(180deg, #FCD34D 0%, #F59E0B 100%)', ctaBorder: '#FEF3C7', ctaRim: '#B45309', ctaInk: '#1E1B4B',
          accent: '#4F46E5', heroAccent: '#FCD34D', muted: '#475569', playAccent: '#4F46E5', headerBg: '#3730A3',
          physicsPalette: ['#FBBF24', '#60A5FA', '#34D399', '#A78BFA'],
        },
        speech: ['별빛 랜턴 켜졌어! 오늘도 도전!', '한 단계씩 도전해서 최상위 레벨에 도착해 보자!'],
      }
    };

    const UI_ICONS = {
      soundOn: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
      soundOff: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`,
      lock: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
      plane: `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22 11 13 2 9 22 2Z"/></svg>`,
      trophy: `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
      arrowRight: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`,
      chevronRight: `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
      back: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>`,
      gift: `<svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>`,
      sparkle: `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z"/></svg>`,
    };

    const MISSION_COLORS = {
      carry: { accent: '#E11D48', glow: 'rgba(225, 29, 72, 0.12)' },
      jump: { accent: '#059669', glow: 'rgba(5, 150, 105, 0.12)' },
      clock: { accent: '#D97706', glow: 'rgba(217, 119, 6, 0.13)' },
      blocks: { accent: '#0284C7', glow: 'rgba(2, 132, 199, 0.12)' },
      mult: { accent: '#7C3AED', glow: 'rgba(124, 58, 237, 0.12)' },
      blocks4: { accent: '#0284C7', glow: 'rgba(2, 132, 199, 0.12)' },
      gugudan: { accent: '#DB2777', glow: 'rgba(219, 39, 119, 0.12)' },
      length: { accent: '#059669', glow: 'rgba(5, 150, 105, 0.12)' },
      elapsed: { accent: '#D97706', glow: 'rgba(217, 119, 6, 0.13)' },
      pattern: { accent: '#7C3AED', glow: 'rgba(124, 58, 237, 0.12)' },
      shapes: { accent: '#EA580C', glow: 'rgba(234, 88, 12, 0.12)' },
      graph: { accent: '#0891B2', glow: 'rgba(8, 145, 178, 0.12)' },
    };

    function missionVectorSvg(id, sizeCls = 'w-6 h-6', animCls = '') {
      if (id === 'carry') {
        return `<svg class="${sizeCls} ${animCls}" viewBox="0 0 28 28" fill="none">
          <path class="anim-stroke" d="M9.5 13.5v9M5 18h9" stroke="#E11D48" stroke-width="2.7" stroke-linecap="round"/>
          <path class="anim-stroke" d="M16.5 21.5C21 20 22.5 16 21 10" stroke="#D97706" stroke-width="2.2" stroke-linecap="round"/>
          <path class="anim-stroke" d="M18.2 12.2L21 9.2L23.6 12.4" stroke="#D97706" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <rect class="anim-stroke" x="15.5" y="4" width="9" height="4.5" rx="2" fill="#FDA4AF" fill-opacity="0.45" stroke="#E11D48" stroke-width="1.8"/>
        </svg>`;
      }
      if (id === 'jump') {
        return `<svg class="${sizeCls} ${animCls}" viewBox="0 0 28 28" fill="none">
          <path class="anim-stroke" d="M5 20Q14 5 23 18" stroke="#059669" stroke-width="2.3" stroke-linecap="round"/>
          <path class="anim-stroke" d="M19.5 17.5L23.5 18.5L22.5 14.5" stroke="#059669" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="5.5" cy="21" r="2.9" fill="#059669"/><circle cx="23" cy="21" r="2.9" fill="#D97706"/>
        </svg>`;
      }
      if (id === 'clock' || id === 'elapsed') {
        return `<svg class="${sizeCls} ${animCls}" viewBox="0 0 28 28" fill="none">
          <circle class="anim-stroke" cx="14" cy="14" r="10" fill="#FEF3C7" stroke="#D97706" stroke-width="2.1"/>
          <path class="anim-stroke" d="M14 8.5V14L18.5 16.5" stroke="#92400E" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
          ${id === 'elapsed' ? `<path class="anim-stroke" d="M21 5.5A11 11 0 0 1 24.5 13" stroke="#059669" stroke-width="2.2" stroke-linecap="round"/>` : ''}
          <circle cx="14" cy="14" r="1.8" fill="#B45309"/>
        </svg>`;
      }
      if (id === 'blocks' || id === 'blocks4') {
        return `<svg class="${sizeCls} ${animCls}" viewBox="0 0 28 28" fill="none">
          <rect class="anim-stroke" x="3.5" y="5" width="9" height="18" rx="2.5" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
          <line class="anim-stroke" x1="4" y1="11" x2="12" y2="11" stroke="#0284C7" stroke-width="1.5"/>
          <line class="anim-stroke" x1="4" y1="17" x2="12" y2="17" stroke="#0284C7" stroke-width="1.5"/>
          <rect class="anim-stroke" x="15.5" y="${id === 'blocks4' ? '5' : '14.5'}" width="9" height="${id === 'blocks4' ? '18' : '8.5'}" rx="2.5" fill="${id === 'blocks4' ? '#FECDD3' : '#FDE68A'}" stroke="${id === 'blocks4' ? '#E11D48' : '#D97706'}" stroke-width="2"/>
        </svg>`;
      }
      if (id === 'gugudan') {
        return `<svg class="${sizeCls} ${animCls}" viewBox="0 0 28 28" fill="none">
          <path class="anim-stroke" d="M7 7L21 21M21 7L7 21" stroke="#DB2777" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="14" cy="4.5" r="2.2" fill="#D97706"/><circle cx="14" cy="23.5" r="2.2" fill="#D97706"/>
        </svg>`;
      }
      if (id === 'length') {
        return `<svg class="${sizeCls} ${animCls}" viewBox="0 0 28 28" fill="none">
          <rect class="anim-stroke" x="3" y="9" width="22" height="10" rx="2.5" fill="#D1FAE5" stroke="#059669" stroke-width="2"/>
          <path class="anim-stroke" d="M8 9v4.2M12 9v2.8M16 9v4.2M20 9v2.8" stroke="#065F46" stroke-width="1.9" stroke-linecap="round"/>
        </svg>`;
      }
      if (id === 'pattern') {
        return `<svg class="${sizeCls} ${animCls}" viewBox="0 0 28 28" fill="none">
          <circle class="anim-stroke" cx="6.5" cy="18" r="3.1" fill="#DDD6FE" stroke="#7C3AED" stroke-width="2"/>
          <circle class="anim-stroke" cx="14" cy="14" r="3.1" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
          <circle class="anim-stroke" cx="21.5" cy="10" r="3.3" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
          <path class="anim-stroke" d="M9.5 16.5L11.2 15.5M17 12.5L18.5 11.5" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/>
        </svg>`;
      }
      if (id === 'shapes') {
        return `<svg class="${sizeCls} ${animCls}" viewBox="0 0 28 28" fill="none">
          <polygon class="anim-stroke" points="14,4 24,22 4,22" fill="#FFEDD5" stroke="#EA580C" stroke-width="2.1" stroke-linejoin="round"/>
          <circle cx="14" cy="4" r="2.3" fill="#C2410C"/>
          <circle cx="24" cy="22" r="2.3" fill="#C2410C"/>
          <circle cx="4" cy="22" r="2.3" fill="#C2410C"/>
        </svg>`;
      }
      if (id === 'graph') {
        return `<svg class="${sizeCls} ${animCls}" viewBox="0 0 28 28" fill="none">
          <rect class="anim-stroke" x="4" y="15" width="4.8" height="9" rx="1.5" fill="#A5F3FC" stroke="#0891B2" stroke-width="1.9"/>
          <rect class="anim-stroke" x="11.6" y="7" width="4.8" height="17" rx="1.5" fill="#FDE68A" stroke="#D97706" stroke-width="1.9"/>
          <rect class="anim-stroke" x="19.2" y="11" width="4.8" height="13" rx="1.5" fill="#A7F3D0" stroke="#059669" stroke-width="1.9"/>
        </svg>`;
      }
      return `<svg class="${sizeCls} ${animCls}" viewBox="0 0 28 28" fill="none">
        <rect class="anim-stroke" x="4.5" y="4.5" width="8" height="8" rx="2.2" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/>
        <rect class="anim-stroke" x="15.5" y="4.5" width="8" height="8" rx="2.2" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/>
        <rect class="anim-stroke" x="4.5" y="15.5" width="8" height="8" rx="2.2" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/>
        <rect class="anim-stroke" x="15.5" y="15.5" width="8" height="8" rx="2.2" fill="#7C3AED" stroke="#5B21B6" stroke-width="1.8"/>
      </svg>`;
    }

    /* ── 3. Full 2nd-Grade Curriculum: 2-1 (5 Stages) + 2-2 (5 Stages) ── */
    const MISSIONS_BY_SEM = {
      '2-1': [
        { id: 'carry', num: '01', name: '받아올림 계산', short: '받아올림', desc: '10묶음 합체 · 생활 문장제', time: '3분', badge: '불꽃 계산 배지' },
        { id: 'jump', num: '02', name: '수직선 점프', short: '수직선 점프', desc: '+10 로켓 · +1 스텝 이동', time: '3분', badge: '로켓 점프 배지' },
        { id: 'clock', num: '03', name: '5분 단위 시계', short: '5분 시계', desc: '바늘을 돌려 시간 맞추기', time: '3분', badge: '황금 시계 배지' },
        { id: 'blocks', num: '04', name: '세 자리 자릿값', short: '세 자리 블록', desc: '100 · 10 · 1 블록 조립하기', time: '3분', badge: '건축가 블록 배지' },
        { id: 'mult', num: '05', name: '곱셈 묶음 배열', short: '곱셈 배열', desc: '몇의 몇 배 묶어 세기 기초', time: '3분', badge: '별빛 배열 배지' },
        { id: 'shapes', num: '06', name: '여러 가지 도형', short: '여러 도형', desc: '삼각·사각·오각·육각형 변과 꼭짓점', time: '3분', badge: '도형 박사 배지' },
      ],
      '2-2': [
        { id: 'blocks4', num: '07', name: '네 자리 수 조립', short: '네 자리 수', desc: '1000 · 100 · 10 · 1 완성하기', time: '3분', badge: '천의 탑 배지' },
        { id: 'gugudan', num: '08', name: '곱셈구구 2~9단', short: '곱셈구구', desc: '묶음 시각화 · 생활 문장제', time: '3분', badge: '구구단 왕관 배지' },
        { id: 'length', num: '09', name: '길이 재기 (m·cm)', short: '길이 m·cm', desc: '1m = 100cm 변환과 길이 합', time: '3분', badge: '탐험 자 배지' },
        { id: 'elapsed', num: '10', name: '시각과 경과 시간', short: '경과 시간', desc: '몇 분·몇 시간 뒤 시각 구하기', time: '3분', badge: '시간 나침반 배지' },
        { id: 'pattern', num: '11', name: '규칙 찾기', short: '규칙 찾기', desc: '수 배열의 숨은 규칙 추리하기', time: '3분', badge: '황금 망원경 배지' },
        { id: 'graph', num: '12', name: '표와 그래프', short: '표와 그래프', desc: '그래프 읽고 합과 차 비교하기', time: '3분', badge: '자료 탐험 배지' },
      ],
    };
    const ALL_MISSIONS = [...MISSIONS_BY_SEM['2-1'], ...MISSIONS_BY_SEM['2-2']];
    const TIER_LABELS = { 1: '기초', 2: '도전', 3: '마스터', 4: '심화', 5: '최상위' };
    const SESSION_Q_COUNT = 5;

    /* ── 4. Procedural Infinite Adaptive Question Generator (5 Non-Repeating Questions per Run) ── */
    const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1); return (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0) ? a : b; };
    const numJosa = (n, a, b) => [0, 1, 3, 6, 7, 8].indexOf(Math.floor(Math.abs(Number(n))) % 10) !== -1 ? a : b;

    function lengthAddHint(barA, barB) {
      const [m1, cm1] = barA.match(/\d+/g).map(Number);
      const [m2, cm2] = barB.match(/\d+/g).map(Number);
      const cm = cm1 + cm2;
      return `m끼리, cm끼리 더하면 ${m1 + m2}m와 ${cm}cm예요.${cm >= 100 ? ' 100cm를 1m로 바꿔 더해 보세요.' : ' 100cm보다 작으니 cm는 그대로 두세요.'}`;
    }

    function elapsedForwardHint(sh, sm, addH, addM) {
      return `${sh}시 ${sm}분에 ${addH ? addH + '시간 ' : ''}${addM}분을 더해 보세요. 분끼리 더해서 60분이 되거나 넘으면 60분을 1시간으로 바꿔 보세요.`;
    }

    function makeSmartChoices(ans, offsets, minVal = 1) {
      const set = new Set([ans]);
      for (const off of shuffle(offsets)) {
        if (set.size >= 4) break;
        const cand = ans + off;
        if (cand >= minVal && cand !== ans) set.add(cand);
      }
      let step = 1;
      while (set.size < 4) { set.add(ans + step); step++; }
      return valuesOf(set).sort((a, b) => a - b);
    }

    function generateQuestion(mid, tier, usedKeys) {
      for (let attempt = 0; attempt < 40; attempt++) {
        let q = null, key = '';

        if (mid === 'carry') {
          if (tier === 4) {
            const a = randInt(16, 48), b = randInt(15, 39);
            const sum = a + b;
            if (sum > 98 || (a % 10) + (b % 10) < 10) continue;
            const askFirst = Math.random() < 0.5;
            const ans = askFirst ? a : b;
            key = `c4-${a}-${b}-${askFirst}`;
            const story = askFirst
              ? `어떤 수에 ${b}${numJosa(b, '을', '를')} 더했더니 ${sum}${numJosa(sum, '이', '가')} 되었어요. 어떤 수는 얼마일까요?`
              : `${a}에 어떤 수를 더했더니 ${sum}${numJosa(sum, '이', '가')} 되었어요. 어떤 수는 얼마일까요?`;
            q = {
              mode: 'blank', a, b, sum, askFirst, ans, story,
              eqText: askFirst ? `□ + ${b} = ${sum}` : `${a} + □ = ${sum}`,
              choices: makeSmartChoices(ans, [-10, 10, -2, 2, -1, 1], 5),
              hint: `합(${sum})에서 알고 있는 수(${askFirst ? b : a})를 거꾸로 빼 보면 □를 구할 수 있어!`
            };
          } else if (tier === 5) {
            const variant = Math.random() < 0.5 ? 'compare' : 'addsub';
            if (variant === 'compare') {
              const base = randInt(18, 36), d1 = randInt(12, 24), d2 = randInt(9, 19);
              const ans = base + d1 + d2;
              if (ans > 98) continue;
              key = `c5-cmp-${base}-${d1}-${d2}`;
              q = {
                mode: 'word2', a: base, b: d1, c: d2, ans,
                story: `민수는 스티커가 ${base}장 있어요. 지수는 민수보다 ${d1}장 더 많고, 하루는 지수보다 ${d2}장 더 많아요. 하루는 모두 몇 장일까요?`,
                eqText: `${base} + ${d1} + ${d2} = ?`,
                stepLabels: [`민수 ${base}장`, `지수 +${d1}`, `하루 +${d2}`],
                choices: makeSmartChoices(ans, [-10, 10, -d2, -2, 2, -1, 1], 10),
                hint: `먼저 지수의 스티커(${base} + ${d1})를 구한 다음, 거기에 ${d2}장을 더해 봐!`
              };
            } else {
              const a = randInt(26, 48), b = randInt(17, 35), c = randInt(12, 28);
              const ans = a + b - c;
              if (a + b > 95 || ans < 12) continue;
              key = `c5-as-${a}-${b}-${c}`;
              q = {
                mode: 'word2', a, b, c, ans,
                story: `바구니에 사과 ${a}개와 배 ${b}개가 있었어요. 그중 ${c}개를 친구들에게 나누어 주었다면 남은 과일은 모두 몇 개일까요?`,
                eqText: `${a} + ${b} - ${c} = ?`,
                stepLabels: [`사과 ${a}개`, `배 +${b}개`, `나눔 -${c}개`],
                choices: makeSmartChoices(ans, [-10, 10, -2, 2, -1, 1], 5),
                hint: `사과와 배를 먼저 모두 더한(${a} + ${b}) 뒤, 나누어 준 ${c}개를 빼 봐!`
              };
            }
          } else {
            const tA = tier === 1 ? randInt(1, 3) : (tier === 2 ? randInt(2, 5) : randInt(3, 6));
            const tB = tier === 1 ? randInt(1, 2) : (tier === 2 ? randInt(2, 3) : randInt(2, 8 - tA));
            const oA = randInt(4, 9);
            const oB = randInt(Math.max(2, 11 - oA), 9);
            const a = tA * 10 + oA, b = tB * 10 + oB, ans = a + b;
            if (ans > 99) continue;
            key = `${a}+${b}`;
            const carryStories = [
              `우주 스티커 ${a}장과 ${b}장을 모으면 모두 몇 장일까요?`,
              `도서관에 동화책이 ${a}권 있었는데 ${b}권이 더 들어왔어요. 모두 몇 권일까요?`,
              `과수원에서 사과 ${a}개와 배 ${b}개를 땄어요. 과일은 모두 몇 개일까요?`,
            ];
            const story = tier >= 2 && Math.random() < 0.5 ? carryStories[randInt(0, carryStories.length - 1)] : '';
            q = { a, b, ans, story, choices: makeSmartChoices(ans, [-10, 10, -1, 1, -2, 2]) };
          }
        }
        else if (mid === 'jump') {
          if (tier === 5) {
            const start = randInt(14, 34);
            const add1 = randInt(13, 25), add2 = randInt(12, 24);
            const add = add1 + add2, target = start + add;
            if (target > 95) continue;
            const min = Math.max(0, Math.floor(start / 5) * 5 - 5);
            const max = Math.ceil(target / 5) * 5 + 5;
            key = `j5-${start}-${add1}-${add2}`;
            const t10 = Math.floor(add / 10), t1 = add % 10;
            q = {
              start, add, add1, add2, target, min, max, twoStep: true,
              hint: `먼저 +${add1}${numJosa(add1, '과', '와')} +${add2}${numJosa(add2, '을', '를')} 합치면 모두 +${add} 점프야! (+10 ${t10}번, +1 ${t1}번)`
            };
          } else {
            const start = tier === 1 ? randInt(12, 35) : (tier === 2 ? randInt(22, 52) : (tier === 3 ? randInt(25, 58) : randInt(16, 42)));
            const add = tier === 1 ? randInt(11, 16) : (tier === 2 ? randInt(14, 26) : (tier === 3 ? randInt(23, 36) : randInt(32, 48)));
            const target = start + add;
            if (target > 96) continue;
            const min = Math.max(0, Math.floor(start / 5) * 5 - 5);
            const max = Math.ceil(target / 5) * 5 + 5;
            key = `${start}+${add}`;
            const t10 = Math.floor(add / 10), t1 = add % 10;
            q = { start, add, target, min, max, hint: `+10 점프 ${t10}번, +1 점프 ${t1}번이면 ${target}에 딱 도착해!` };
          }
        }
        else if (mid === 'clock') {
          if (tier === 4) {
            const th = randInt(1, 12);
            const base5 = randInt(0, 11) * 5;
            const off1 = [1, 2, 3, 4][randInt(0, 3)];
            const tm = (base5 + off1) % 60;
            const deltaM = Math.random() > 0.5 ? -18 : 17;
            let startTot = th * 60 + tm + deltaM;
            if (startTot < 60) startTot += 720;
            const startH = ((Math.floor(startTot / 60) - 1 + 12) % 12) + 1;
            const startM = ((startTot % 60) + 60) % 60;
            key = `c4-${th}:${tm}`;
            q = { th, tm, startH, startM, use1m: true };
          } else if (tier === 5) {
            const refH = randInt(1, 12);
            const refM = randInt(1, 11) * 5 + randInt(0, 4);
            const isAfter = Math.random() < 0.5;
            const delta = [15, 20, 25, 35, 40, 45][randInt(0, 5)] + randInt(1, 3);
            let targetTot = refH * 60 + refM + (isAfter ? delta : -delta);
            if (targetTot < 60) targetTot += 720;
            const th = ((Math.floor(targetTot / 60) - 1 + 12) % 12) + 1;
            const tm = ((targetTot % 60) + 60) % 60;
            key = `c5-${refH}:${refM}-${isAfter ? '+' : '-'}${delta}`;
            q = { th, tm, startH: refH, startM: refM, refH, refM, delta, isAfter, use1m: true, inferMode: true };
          } else {
            const th = randInt(1, 12);
            const tm = tier === 1 ? randInt(1, 6) * 5 : (tier === 2 ? randInt(7, 11) * 5 : randInt(1, 11) * 5);
            const deltaM = tier === 3 ? (Math.random() > 0.5 ? -35 : 35) : (Math.random() > 0.5 ? -20 : 20);
            let startTot = th * 60 + tm + deltaM;
            if (startTot < 60) startTot += 720;
            const startH = ((Math.floor(startTot / 60) - 1 + 12) % 12) + 1;
            const startM = ((startTot % 60) + 60) % 60;
            key = `${th}:${tm}`;
            q = { th, tm, startH, startM };
          }
        }
        else if (mid === 'blocks') {
          if (tier === 4) {
            const h = randInt(2, 8), t = randInt(1, 5), diff = randInt(2, 4);
            const o = t + diff;
            if (o > 9) continue;
            const target = h * 100 + t * 10 + o;
            key = `b4-${target}`;
            q = {
              target,
              clueText: `백의 자리는 ${h}, 십의 자리는 ${t}, 일의 자리는 십의 자리보다 ${diff} 큰 세 자리 수예요.`,
              hint: `십의 자리가 ${t}이고 일의 자리는 ${t}보다 ${diff} 크니까 ${o}${numJosa(o, '이야', '야')}! (${target})`
            };
          } else if (tier === 5) {
            const h = randInt(3, 9), t = randInt(1, 6), diff = randInt(1, 3);
            const o = t + diff;
            if (o > 9) continue;
            const target = h * 100 + t * 10 + o;
            key = `b5-${target}`;
            q = {
              target,
              clueText: `① 백의 자리는 ${h} · ② 십의 자리와 일의 자리의 합은 ${t + o} · ③ 일의 자리가 십의 자리보다 ${diff} 더 큰 수`,
              hint: `더해서 ${t + o}이고 차이가 ${diff}인 두 숫자는 ${t}${numJosa(t, '과', '와')} ${o}${numJosa(o, '이야', '야')}! (백 ${h}, 십 ${t}, 일 ${o})`
            };
          } else {
            const h = tier === 1 ? randInt(1, 3) : (tier === 2 ? randInt(4, 6) : randInt(7, 9));
            const t = tier === 3 && Math.random() < 0.4 ? 0 : randInt(1, 8);
            const o = randInt(1, 8);
            const target = h * 100 + t * 10 + o;
            key = `${target}`;
            q = { target, hint: `100 블록 ${h}개, 10 블록 ${t}개, 1 블록 ${o}개를 조립해 봐!` };
          }
        }
        else if (mid === 'mult') {
          if (tier === 4) {
            const per = randInt(3, 7), groups = randInt(3, 6), rem = randInt(2, per - 1);
            const ans = per * groups + rem;
            key = `m4-${per}x${groups}+${rem}`;
            q = {
              mode: 'rem', per, groups, rem, ans,
              choices: makeSmartChoices(ans, [-per, per, -rem, rem, -1, 1], 4),
              hint: `${per}개씩 ${groups}묶음(${per * groups}개)에 남는 낱개 ${rem}개를 더해 봐!`
            };
          } else if (tier === 5) {
            const p1 = randInt(4, 8), g1 = randInt(3, 6);
            const p2 = randInt(3, 7), g2 = randInt(2, 5);
            const askDiff = Math.random() < 0.5 && (p1 * g1 > p2 * g2);
            const ans = askDiff ? (p1 * g1 - p2 * g2) : (p1 * g1 + p2 * g2);
            if (ans <= 0) continue;
            key = `m5-${p1}x${g1}-${askDiff ? '-' : '+'}-${p2}x${g2}`;
            q = {
              mode: 'twoBox', per: p1, groups: g1, p1, g1, p2, g2, askDiff, ans,
              choices: makeSmartChoices(ans, [-p1, p1, -p2, p2, -2, 2, -1, 1], 2),
              hint: `파란 상자는 ${p1}×${g1}=${p1 * g1}개, 노란 상자는 ${p2}×${g2}=${p2 * g2}개야! 두 수를 ${askDiff ? '빼' : '더해'} 봐!`
            };
          } else {
            const per = tier === 1 ? randInt(2, 4) : (tier === 2 ? randInt(3, 6) : randInt(5, 8));
            const groups = tier === 1 ? randInt(2, 4) : (tier === 2 ? randInt(3, 5) : randInt(3, 6));
            const ans = per * groups;
            key = `${per}x${groups}`;
            q = { per, groups, ans, choices: makeSmartChoices(ans, [-per, per, -2, 2, -1, 1]) };
          }
        }
        else if (mid === 'blocks4') {
          if (tier === 4) {
            const th = randInt(2, 7), h = randInt(1, 5), diff = randInt(2, 4), o = randInt(1, 8);
            const t = h + diff;
            if (t > 9) continue;
            const target = th * 1000 + h * 100 + t * 10 + o;
            key = `b4-4-${target}`;
            q = {
              target,
              clueText: `천의 자리는 ${th}, 백의 자리는 ${h}, 십의 자리는 백의 자리보다 ${diff} 큰 수, 일의 자리는 ${o}${numJosa(o, '이에요', '예요')}.`,
              hint: `백의 자리(${h})보다 ${diff} 큰 십의 자리는 ${t}${numJosa(t, '이야', '야')}! (${target.toLocaleString()})`
            };
          } else if (tier === 5) {
            const th = randInt(2, 4), h = th * 2, t = randInt(1, 8), o = randInt(1, 9 - th);
            const target = th * 1000 + h * 100 + t * 10 + o;
            key = `b4-5-${target}`;
            q = {
              target,
              clueText: `① 천의 자리는 ${th} · ② 백의 자리는 천의 자리의 2배 · ③ 십의 자리는 ${t} · ④ 천의 자리와 일의 자리 합은 ${th + o}`,
              hint: `백의 자리는 ${th} × 2 = ${h}, 일의 자리는 ${th + o} - ${th} = ${o}${numJosa(o, '이야', '야')}! (${target.toLocaleString()})`
            };
          } else {
            const th = tier === 1 ? randInt(1, 3) : (tier === 2 ? randInt(2, 5) : randInt(4, 9));
            const h = tier === 3 && Math.random() < 0.35 ? 0 : randInt(1, 6);
            const t = tier === 1 ? randInt(1, 5) : (Math.random() < 0.3 ? 0 : randInt(1, 7));
            const o = tier === 1 ? 0 : randInt(1, 7);
            const target = th * 1000 + h * 100 + t * 10 + o;
            key = `${target}`;
            q = { target, hint: `1000×${th}, 100×${h}, 10×${t}, 1×${o} 블록을 조립해 ${target.toLocaleString()}${numJosa(target, '을', '를')} 만들어 봐!` };
          }
        }
        else if (mid === 'gugudan') {
          if (tier === 4) {
            const a = randInt(3, 9), b = randInt(3, 9), prod = a * b;
            key = `g4-${a}x?=${prod}`;
            const useStory = Math.random() < 0.5;
            q = {
              mode: 'blank', a, b, prod, ans: b,
              story: useStory ? `사탕 ${prod}개를 한 봉지에 ${a}개씩 담으려고 해요. 모두 몇 봉지가 필요할까요?` : '',
              eqText: `${a} × □ = ${prod}`,
              choices: makeSmartChoices(b, [-2, -1, 1, 2, 3], 2),
              hint: `${a}단을 외워 봐! ${a}에 몇을 곱하면 ${prod}${numJosa(prod, '이', '가')} 나올까?`
            };
          } else if (tier === 5) {
            const a = randInt(4, 9), b = randInt(4, 9);
            const isSub = Math.random() < 0.5;
            const rem = randInt(5, 16);
            const ans = isSub ? (a * b - rem) : (a * b + rem);
            if (ans <= 5) continue;
            key = `g5-${a}x${b}${isSub ? '-' : '+'}${rem}`;
            q = {
              mode: 'twoStep', a, b, rem, isSub, ans,
              story: isSub
                ? `귤을 한 상자에 ${a}개씩 ${b}상자 샀는데, 그중 ${rem}개를 먹었어요. 남은 귤은 모두 몇 개일까요?`
                : `색연필을 ${a}자루씩 ${b}묶음 사고, 낱개로 ${rem}자루를 더 샀어요. 색연필은 모두 몇 자루일까요?`,
              eqText: `${a} × ${b} ${isSub ? '-' : '+'} ${rem} = ?`,
              choices: makeSmartChoices(ans, [-a, a, -2, 2, -1, 1], 4),
              hint: `먼저 ${a} × ${b} = ${a * b}${numJosa(a * b, '을', '를')} 구한 뒤, ${rem}${numJosa(rem, '을', '를')} ${isSub ? '빼' : '더해'} 봐!`
            };
          } else {
            const a = tier === 1 ? randInt(2, 5) : (tier === 2 ? randInt(4, 7) : randInt(6, 9));
            const b = tier === 1 ? randInt(2, 6) : randInt(3, 9);
            const ans = a * b;
            key = `${a}x${b}`;
            const guguStories = [
              `한 상자에 귤이 ${a}개씩 ${b}상자 있어요. 귤은 모두 몇 개일까요?`,
              `색연필을 ${a}자루씩 ${b}묶음 샀어요. 색연필은 모두 몇 자루일까요?`,
              `놀이기구 한 칸에 ${a}명씩 ${b}칸에 탔어요. 모두 몇 명일까요?`,
            ];
            const story = tier >= 2 && Math.random() < 0.5 ? guguStories[randInt(0, guguStories.length - 1)] : '';
            q = { a, b, ans, story, choices: makeSmartChoices(ans, [-a, a, -b, b, -2, 2]) };
          }
        }
        else if (mid === 'length') {
          const labelOf = (v) => `${Math.floor(v / 100)}m ${v % 100}cm`;
          if (tier === 1) {
            const m = randInt(1, 3), cm = randInt(1, 9) * 10;
            const ans = m * 100 + cm;
            key = `conv-${m}-${cm}`;
            q = {
              mode: 'conv', prompt: `${m}m ${cm}cm는 모두 몇 cm일까요?`, badge: `1m = 100cm 변환`,
              barA: `${m}m`, barB: `${cm}cm`, ans, unit: 'cm',
              choices: makeSmartChoices(ans, [-100, 100, -10, 10, 20]),
              hint: `1m는 100cm야! ${m}m는 ${m * 100}cm니까 거기에 ${cm}cm를 더해 봐!`
            };
          } else if (tier === 4) {
            const m1 = randInt(3, 5), m2 = randInt(1, m1 - 1);
            const c1 = randInt(1, 4) * 10, c2 = randInt(6, 9) * 10;
            const totCm = (m1 * 100 + c1) - (m2 * 100 + c2);
            key = `sub-${m1}-${c1}-${m2}-${c2}`;
            const rawChoices = makeSmartChoices(totCm, [-100, 100, -10, 10, -20, 20], 50);
            q = {
              mode: 'sub', prompt: `${m1}m ${c1}cm - ${m2}m ${c2}cm는?`, badge: `심화 · 받아내림 길이 뺄셈`,
              barA: `${m1}m ${c1}cm`, barB: `${m2}m ${c2}cm`, ans: totCm, ansLabel: labelOf(totCm),
              choices: rawChoices.map(v => ({ val: v, label: labelOf(v) })),
              hint: `${c1}cm에서 ${c2}cm를 뺄 수 없으니 ${m1}m에서 1m(100cm)를 빌려와 ${c1 + 100}cm - ${c2}cm를 계산해 봐!`
            };
          } else if (tier === 5) {
            const len1 = randInt(6, 9) * 10 + randInt(1, 4) * 5;
            const len2 = randInt(6, 9) * 10 + randInt(1, 4) * 5;
            const ov = [10, 15, 20, 25][randInt(0, 3)];
            const totCm = len1 + len2 - ov;
            if (totCm < 110) continue;
            key = `ov-${len1}-${len2}-${ov}`;
            const rawChoices = makeSmartChoices(totCm, [ov, -ov, 10, -10, 20, -20], 100);
            q = {
              mode: 'overlap', len1, len2, ov,
              prompt: `${len1}cm와 ${len2}cm 색테이프를 ${ov}cm 겹쳐 이어 붙였어요.<br/>전체 길이는 얼마일까요?`,
              badge: `최상위 사고력 · 겹쳐 이은 테이프`,
              barA: `${len1}cm`, barB: `${len2}cm`, ans: totCm, ansLabel: labelOf(totCm),
              choices: rawChoices.map(v => ({ val: v, label: labelOf(v) })),
              hint: `두 테이프를 더한(${len1} + ${len2} = ${len1 + len2}cm) 뒤, 겹친 부분 ${ov}cm를 한 번 빼 줘야 해!`
            };
          } else {
            const m1 = randInt(1, 2), m2 = randInt(1, 2);
            const c1 = tier === 2 ? randInt(1, 4) * 10 : randInt(5, 8) * 10;
            const c2 = tier === 2 ? randInt(1, 4) * 10 : randInt(5, 8) * 10;
            const totCm = (m1 + m2) * 100 + c1 + c2;
            key = `add-${m1}-${c1}-${m2}-${c2}`;
            const rawChoices = makeSmartChoices(totCm, [-100, 100, -10, 10, -20, 20], 100);
            q = {
              mode: 'add', prompt: `${m1}m ${c1}cm + ${m2}m ${c2}cm는?`, badge: `길이 덧셈 (m·cm)`,
              barA: `${m1}m ${c1}cm`, barB: `${m2}m ${c2}cm`, ans: totCm, ansLabel: labelOf(totCm),
              choices: rawChoices.map(v => ({ val: v, label: labelOf(v) })),
              hint: lengthAddHint(`${m1}m ${c1}cm`, `${m2}m ${c2}cm`)
            };
          }
        }
        else if (mid === 'elapsed') {
          const fmt = (h, m) => `${h}시 ${m === 0 ? '정각' : m + '분'}`;
          if (tier === 4) {
            const sh = randInt(3, 11), sm = randInt(1, 5) * 5;
            const subH = Math.random() < 0.5 ? 1 : 0;
            const subM = randInt(6, 10) * 5;
            const tot = sh * 60 + sm - (subH * 60 + subM);
            if (tot < 60) continue;
            const eh = ((Math.floor(tot / 60) - 1 + 12) % 12) + 1, em = tot % 60;
            key = `el4-${sh}:${sm}-${subH}:${subM}`;
            const opts = new Map([[tot, fmt(eh, em)]]);
            for (const off of shuffle([-15, -10, -5, 5, 10, 15, 60])) {
              if (opts.size >= 4) break;
              const v = tot + off;
              if (v >= 60 && !opts.has(v)) {
                const ch = ((Math.floor(v / 60) - 1 + 12) % 12) + 1;
                opts.set(v, fmt(ch, v % 60));
              }
            }
            q = {
              mode: 'before', sh, sm, addH: subH, addM: subM, ans: tot, ansLabel: fmt(eh, em),
              choices: mapEntries(opts).sort((a, b) => a[0] - b[0]).map(([val, label]) => ({ val, label })),
              hint: `${sh}시 ${sm}분에서 거꾸로 ${subH ? subH + '시간 ' : ''}${subM}분 전으로 되돌아가 봐!`
            };
          } else if (tier === 5) {
            const sh = randInt(1, 9), sm = randInt(4, 10) * 5;
            const m1 = randInt(4, 8) * 5, m2 = randInt(5, 9) * 5;
            const tot = sh * 60 + sm + m1 + m2;
            const eh = ((Math.floor(tot / 60) - 1 + 12) % 12) + 1, em = tot % 60;
            key = `el5-${sh}:${sm}+${m1}+${m2}`;
            const opts = new Map([[tot, fmt(eh, em)]]);
            for (const off of shuffle([-20, -15, -10, -5, 5, 10, 15, 20, 60])) {
              if (opts.size >= 4) break;
              const v = tot + off;
              if (v >= 60 && !opts.has(v)) {
                const ch = ((Math.floor(v / 60) - 1 + 12) % 12) + 1;
                opts.set(v, fmt(ch, v % 60));
              }
            }
            q = {
              mode: 'twoAct', sh, sm, m1, m2, addH: 0, addM: m1 + m2, ans: tot, ansLabel: fmt(eh, em),
              choices: mapEntries(opts).sort((a, b) => a[0] - b[0]).map(([val, label]) => ({ val, label })),
              hint: `걸어간 시간(${m1}분)과 논 시간(${m2}분)을 합치면 모두 ${m1 + m2}분${m1 + m2 > 60 ? `(1시간 ${m1 + m2 - 60}분)` : (m1 + m2 === 60 ? '(1시간)' : '')}이 지났어!`
            };
          } else {
            const sh = randInt(1, 10);
            const sm = tier === 1 ? randInt(0, 5) * 5 : randInt(4, 10) * 5;
            const addH = tier === 3 ? 1 : 0;
            const addM = tier === 1 ? randInt(2, 5) * 5 : (tier === 2 ? randInt(5, 9) * 5 : randInt(3, 7) * 5);
            const tot = sh * 60 + sm + addH * 60 + addM;
            const eh = ((Math.floor(tot / 60) - 1 + 12) % 12) + 1;
            const em = tot % 60;
            key = `${sh}:${sm}+${addH}:${addM}`;
            const opts = new Map([[tot, fmt(eh, em)]]);
            for (const off of shuffle([-15, -10, -5, 5, 10, 15, 60])) {
              if (opts.size >= 4) break;
              const v = tot + off;
              if (v > 60 && !opts.has(v)) {
                const ch = ((Math.floor(v / 60) - 1 + 12) % 12) + 1;
                opts.set(v, fmt(ch, v % 60));
              }
            }
            q = {
              sh, sm, addH, addM, ans: tot, ansLabel: fmt(eh, em),
              choices: mapEntries(opts).sort((a, b) => a[0] - b[0]).map(([val, label]) => ({ val, label })),
              hint: elapsedForwardHint(sh, sm, addH, addM)
            };
          }
        }
        else if (mid === 'pattern') {
          if (tier === 5) {
            const start = randInt(2, 15);
            const d0 = randInt(1, 4), dk = randInt(1, 3);
            const seq = [start];
            for (let i = 0; i < 4; i++) seq.push(seq[i] + d0 + dk * i);
            const hideIdx = randInt(3, 4);
            const ans = seq[hideIdx];
            key = `p5-${start}-${d0}-${dk}-${hideIdx}`;
            q = {
              seq, hideIdx, step: dk, isDiffSeq: true, ans,
              choices: makeSmartChoices(ans, [-dk, dk, -(d0 + dk), d0 + dk, -2, 2, -1, 1], 2),
              hint: `칸마다 커지는 수가 +${d0}, +${d0 + dk}, +${d0 + dk * 2}, +${d0 + dk * 3}처럼 ${dk}씩 더 커지는 규칙이야!`
            };
          } else {
            const step = tier === 1 ? [2, 3, 5][randInt(0, 2)] : (tier === 2 ? [4, 6, 7, -5][randInt(0, 3)] : (tier === 3 ? [8, 9, 11, 12, -7][randInt(0, 4)] : [13, 14, 15, -9, -11, -12][randInt(0, 5)]));
            const start = step > 0 ? randInt(5, 25) : randInt(60, 90);
            const seq = times(5, i => start + step * i);
            const hideIdx = tier === 1 ? 4 : (tier === 4 ? randInt(1, 3) : randInt(2, 4));
            const ans = seq[hideIdx];
            key = `${start}:${step}:${hideIdx}`;
            q = {
              seq, hideIdx, step, ans,
              choices: makeSmartChoices(ans, [-Math.abs(step), Math.abs(step), -2, 2, -1, 1], 1),
              hint: `앞뒤 숫자가 얼마씩 ${step > 0 ? '커지는지' : '작아지는지'} 살펴봐! (${step > 0 ? '+' + step : step} 규칙)`
            };
          }
        }
        else if (mid === 'shapes') {
          const POLY = [
            { n: 3, name: '삼각형', color: '#EA580C' },
            { n: 4, name: '사각형', color: '#0284C7' },
            { n: 5, name: '오각형', color: '#7C3AED' },
            { n: 6, name: '육각형', color: '#059669' },
          ];
          if (tier === 1) {
            const p = POLY[randInt(0, 3)];
            const askKind = Math.random() < 0.5 ? 'sides' : 'name';
            if (askKind === 'sides') {
              const part = Math.random() < 0.5 ? '변' : '꼭짓점';
              key = `sh-1-${p.n}-${part}`;
              q = {
                mode: 'count', shapes: [p], prompt: `이 ${p.name}의 ${part}은 모두 몇 개일까요?`,
                badge: `도형의 ${part} 세기`, ans: p.n, ansLabel: `${p.n}개`,
                choices: [3, 4, 5, 6].map(v => ({ val: v, label: `${v}개` })),
                hint: `${p.name}의 뾰족한 꼭짓점과 곧은 변을 하나씩 세어 봐!`
              };
            } else {
              key = `sh-1-name-${p.n}`;
              q = {
                mode: 'name', shapes: [p], prompt: `변이 ${p.n}개, 꼭짓점이 ${p.n}개인<br/>이 도형의 이름은 무엇일까요?`,
                badge: `여러 가지 도형 이름`, ans: p.n, ansLabel: p.name,
                choices: POLY.map(x => ({ val: x.n, label: x.name })),
                hint: `변이 ${p.n}개인 도형은 ‘${p.name[0]}’${josa(p.name[0], '으로', '로')} 시작해!`
              };
            }
          } else if (tier === 2) {
            const pair = shuffle(POLY);
            const p1 = pair[0], p2 = pair[1];
            const part = Math.random() < 0.5 ? '변' : '꼭짓점';
            const ans = p1.n + p2.n;
            key = `sh-2-${p1.n}-${p2.n}-${part}`;
            q = {
              mode: 'sum', shapes: [p1, p2], prompt: `${p1.name} 1개와 ${p2.name} 1개의<br/>${part}은 모두 몇 개일까요?`,
              badge: `도형 ${part} 합하기`, ans, ansLabel: `${ans}개`,
              choices: makeSmartChoices(ans, [-2, -1, 1, 2, 3], 4).map(v => ({ val: v, label: `${v}개` })),
              hint: `${p1.name}은 ${p1.n}개, ${p2.name}은 ${p2.n}개야! 두 수를 더해 봐!`
            };
          } else if (tier === 4) {
            const p1 = POLY[randInt(2, 3)], p2 = POLY[randInt(0, 1)];
            const c1 = randInt(2, 3), c2 = randInt(1, 2);
            const ans = p1.n * c1 - p2.n * c2;
            if (ans <= 1) continue;
            key = `sh-4-${p1.n}x${c1}-${p2.n}x${c2}`;
            q = {
              mode: 'diff', shapes: [p1, p2],
              prompt: `${p1.name} ${c1}개의 변의 수는 ${p2.name} ${c2}개의 변의 수보다<br/>몇 개 더 많을까요?`,
              badge: `심화 · 복합 도형 변 비교`, ans, ansLabel: `${ans}개`,
              choices: makeSmartChoices(ans, [-3, -2, -1, 1, 2, 3], 1).map(v => ({ val: v, label: `${v}개` })),
              hint: `${p1.name} ${c1}개는 ${p1.n * c1}개, ${p2.name} ${c2}개는 ${p2.n * c2}개야! 두 수의 차를 구해 봐!`
            };
          } else if (tier === 5) {
            const p1 = POLY[0]; // 삼각형 (3)
            const p2 = POLY[randInt(2, 3)]; // 오각형(5) 또는 육각형(6)
            const cnt1 = randInt(1, 3), cnt2 = randInt(1, 3);
            const totalCnt = cnt1 + cnt2;
            const totalSides = p1.n * cnt1 + p2.n * cnt2;
            key = `sh-5-${p1.n}x${cnt1}+${p2.n}x${cnt2}`;
            q = {
              mode: 'combo', shapes: [p1, p2],
              prompt: `${p1.name}과 ${p2.name}을 합쳐 모두 ${totalCnt}개 만들었더니<br/>변이 모두 ${totalSides}개였어요. ${p2.name}은 몇 개일까요?`,
              badge: `최상위 사고력 · 도형 조합 추론`, ans: cnt2, ansLabel: `${cnt2}개`,
              choices: makeSmartChoices(cnt2, [-1, 1, 2, 3], 1).map(v => ({ val: v, label: `${v}개` })),
              hint: `모두 ${p1.name}이라면 변이 ${p1.n * totalCnt}개인데 ${totalSides - p1.n * totalCnt}개가 더 많아! ${p2.name} 1개마다 변이 ${p2.n - p1.n}개 늘어나!`
            };
          } else {
            const p1 = POLY[randInt(0, 2)];
            const cnt = randInt(2, 3);
            const p2 = POLY[randInt(1, 3)];
            const useMulti = Math.random() < 0.5;
            if (useMulti) {
              const ans = p1.n * cnt;
              key = `sh-3-mul-${p1.n}-${cnt}`;
              q = {
                mode: 'sum', shapes: times(cnt, () => p1),
                prompt: `${p1.name} ${cnt}개를 겹치지 않게 만들려면<br/>막대가 모두 몇 개 필요할까요?`,
                badge: `교과서 응용 · 도형 만들기`, ans, ansLabel: `${ans}개`,
                choices: makeSmartChoices(ans, [-p1.n, -2, -1, 1, 2, p1.n], 5).map(v => ({ val: v, label: `${v}개` })),
                hint: `${p1.name} 1개에 막대가 ${p1.n}개 필요해! ${p1.n}씩 ${cnt}번 더해 봐!`
              };
            } else {
              const ans = p1.n * 2 + p2.n;
              key = `sh-3-mix-${p1.n}-${p2.n}`;
              q = {
                mode: 'sum', shapes: [p1, p1, p2],
                prompt: `${p1.name} 2개와 ${p2.name} 1개의<br/>꼭짓점은 모두 몇 개일까요?`,
                badge: `교과서 응용 · 복합 도형`, ans, ansLabel: `${ans}개`,
                choices: makeSmartChoices(ans, [-3, -2, -1, 1, 2, 3], 6).map(v => ({ val: v, label: `${v}개` })),
                hint: `${p1.name} 2개는 ${p1.n * 2}개, 거기에 ${p2.name} ${p2.n}개를 더해 봐!`
              };
            }
          }
        }
        else if (mid === 'graph') {
          const THEMES = [
            { title: '좋아하는 과일', items: ['사과', '포도', '딸기', '귤'], colors: ['#E11D48', '#7C3AED', '#DB2777', '#D97706'] },
            { title: '좋아하는 동물', items: ['강아지', '고양이', '토끼', '판다'], colors: ['#0284C7', '#EA580C', '#DB2777', '#059669'] },
            { title: '좋아하는 운동', items: ['축구', '수영', '줄넘기', '달리기'], colors: ['#059669', '#0284C7', '#D97706', '#E11D48'] },
            { title: '탐험대 간식', items: ['쿠키', '우유', '젤리', '빵'], colors: ['#D97706', '#0284C7', '#DB2777', '#EA580C'] },
          ];
          const th = THEMES[randInt(0, THEMES.length - 1)];
          const pool = shuffle([2, 3, 4, 5, 6, 7]).slice(0, 4);
          const rows = th.items.map((label, idx) => ({ label, count: pool[idx], color: th.colors[idx] }));
          const maxRow = rows.reduce((a, b) => b.count > a.count ? b : a, rows[0]);
          const minRow = rows.reduce((a, b) => b.count < a.count ? b : a, rows[0]);
          const sumAll = rows.reduce((acc, r) => acc + r.count, 0);

          if (tier === 1) {
            const askMax = Math.random() < 0.5;
            const target = askMax ? maxRow : rows[randInt(0, 3)];
            const ans = target.count;
            key = `gr-1-${th.title}-${pool.join('-')}-${askMax ? 'max' : target.label}`;
            q = {
              title: th.title, rows, ans, ansLabel: `${ans}명`,
              badge: `표와 그래프 읽기`,
              prompt: askMax ? `가장 인기 있는 ‘${target.label}’${josa(target.label, '을', '를')}<br/>고른 학생은 몇 명일까요?` : `‘${target.label}’${josa(target.label, '을', '를')} 고른 학생은<br/>모두 몇 명일까요?`,
              choices: makeSmartChoices(ans, [-2, -1, 1, 2, 3], 1).map(v => ({ val: v, label: `${v}명` })),
              hint: `‘${target.label}’ 줄의 동그라미(●) 개수를 위에서부터 세어 봐!`
            };
          } else if (tier === 2) {
            const ans = maxRow.count - minRow.count;
            key = `gr-2-${th.title}-${pool.join('-')}`;
            q = {
              title: th.title, rows, ans, ansLabel: `${ans}명`,
              badge: `그래프 비교 · 차 구하기`,
              prompt: `가장 인기 있는 ‘${maxRow.label}’${josa(maxRow.label, '은', '는')} 가장 적은 ‘${minRow.label}’보다<br/>몇 명 더 많을까요?`,
              choices: makeSmartChoices(ans, [-2, -1, 1, 2, 3], 1).map(v => ({ val: v, label: `${v}명` })),
              hint: `${maxRow.label}(${maxRow.count}명)에서 ${minRow.label}(${minRow.count}명)을 빼면 돼!`
            };
          } else if (tier === 4) {
            const sorted = [...rows].sort((a, b) => b.count - a.count);
            const ans = (sorted[0].count + sorted[1].count) - sorted[2].count;
            key = `gr-4-${th.title}-${pool.join('-')}`;
            q = {
              title: th.title, rows, ans, ansLabel: `${ans}명`,
              badge: `심화 · 합과 차 비교`,
              prompt: `‘${sorted[0].label}’${josa(sorted[0].label, '과', '와')} ‘${sorted[1].label}’${josa(sorted[1].label, '을', '를')} 합한 학생 수는<br/>‘${sorted[2].label}’보다 몇 명 더 많을까요?`,
              choices: makeSmartChoices(ans, [-3, -2, -1, 1, 2, 3], 1).map(v => ({ val: v, label: `${v}명` })),
              hint: `${sorted[0].label}(${sorted[0].count}) + ${sorted[1].label}(${sorted[1].count})에서 ${sorted[2].label}(${sorted[2].count})을 빼 봐!`
            };
          } else if (tier === 5) {
            const hiddenIdx = randInt(0, 3);
            const ans = rows[hiddenIdx].count;
            const visibleSum = sumAll - ans;
            key = `gr-5-${th.title}-${pool.join('-')}-${hiddenIdx}`;
            q = {
              title: th.title, rows, hiddenIdx, sumAll, ans, ansLabel: `${ans}명`,
              badge: `최상위 사고력 · 가려진 항목 추론`,
              prompt: `전체 학생이 모두 ${sumAll}명일 때,<br/>가려진 ‘${rows[hiddenIdx].label}’${josa(rows[hiddenIdx].label, '을', '를')} 고른 학생은 몇 명일까요?`,
              choices: makeSmartChoices(ans, [-2, -1, 1, 2, 3], 1).map(v => ({ val: v, label: `${v}명` })),
              hint: `보이는 세 항목을 모두 더하면 ${visibleSum}명이야! 전체 ${sumAll}명에서 ${visibleSum}명을 빼 봐!`
            };
          } else {
            const askTotal = Math.random() < 0.6;
            if (askTotal) {
              const ans = sumAll;
              key = `gr-3-sum-${th.title}-${pool.join('-')}`;
              q = {
                title: th.title, rows, ans, ansLabel: `${ans}명`,
                badge: `교과서 응용 · 전체 합계`,
                prompt: `조사에 참여한 학생은<br/>모두 몇 명일까요?`,
                choices: makeSmartChoices(ans, [-3, -2, -1, 1, 2, 3], 6).map(v => ({ val: v, label: `${v}명` })),
                hint: `네 항목(${rows.map(r => r.count).join(' + ')})을 모두 더해 봐!`
              };
            } else {
              const sorted = [...rows].sort((a, b) => b.count - a.count);
              const ans = sorted[0].count + sorted[1].count;
              key = `gr-3-top2-${th.title}-${pool.join('-')}`;
              q = {
                title: th.title, rows, ans, ansLabel: `${ans}명`,
                badge: `교과서 응용 · 두 항목 합`,
                prompt: `가장 인기 있는 두 항목(‘${sorted[0].label}’${josa(sorted[0].label, '과', '와')} ‘${sorted[1].label}’)을<br/>합하면 모두 몇 명일까요?`,
                choices: makeSmartChoices(ans, [-3, -2, -1, 1, 2, 3], 4).map(v => ({ val: v, label: `${v}명` })),
                hint: `${sorted[0].label}(${sorted[0].count}명) + ${sorted[1].label}(${sorted[1].count}명)을 계산해 봐!`
              };
            }
          }
        }

        if (q && !usedKeys.has(key)) {
          usedKeys.add(key);
          return q;
        }
      }
      return null;
    }

    function generateSession(mid, tier) {
      const used = new Set();
      const list = [];
      for (let i = 0; i < SESSION_Q_COUNT; i++) {
        const q = generateQuestion(mid, tier, used);
        if (q) list.push(q);
      }
      return list;
    }

    /* ── 5. Persistent Adaptive State ── */
    const STORAGE_KEY = 'starlight_math_adaptive_v2';
    const state = {
      timeOverride: 'auto',
      companion: 'fox',
      attendanceDates: [],
      attendanceStickers: {}, // { 'YYYY-MM-DD': { tier: 'perfect'|'great'|'good'|'try', pct: 100 } }
      dailyStats: {}, // { 'YYYY-MM-DD': { solved: 0, attempts: 0 } }
      diffMode: 'auto', // 'auto' | '1' | '2' | '3'
      semester: '2-1',  // '2-1' | '2-2'
      screen: 'home',
      selectedIdxBySem: { '2-1': 0, '2-2': 0 },
      stageStats: {}, // { [mid]: { clears: 0, tier: 1 } }
      stageProgress: {}, // { [mid]: { done: 2, total: 5 } }
      solvedTotal: 0,
      attemptsTotal: 0,
      wrongLog: [], // [{ id, mid, stageNum, stageName, tier, qText, childAns, correctAns, time }]
      gradedLog: [], // [{ id, mid, stageNum, stageName, tier, qText, childAns, correctAns, correct, time }]
      reportFilter: 'wrong', // 'wrong' | 'all'
      parentTab: 'report', // 'report' | 'settings'
      copyToast: '',
      confirmReset: false,
      showLevelGuide: false,
      secretMsg: '오늘도 스스로 탐험을 시작한 우리 탐험 대장! 틀려도 괜찮으니까 천천히 도전해 봐. 언제나 응원해!',
      // Active Play Session
      playMissionId: 'carry',
      sessionQuestions: [],
      sessionTier: 1,
      sessionWrong: 0,
      promotedMsg: '',
      qIdx: 0,
      qSolved: false,
      qWrong: false,
      qFeedback: '',
      carryBundled: false,
      jumpPos: 24, jumpPrevPos: 24, jumpHops: [],
      clockH: 3, clockM: 0,
      blk1000: 0, blk100: 0, blk10: 0, blk1: 0,
      multLit: 1,
      patternRuleShown: false,
      eqShown: false,
      hintShown: false,
      selectedChoiceVal: null,
      selectedChoiceLabel: '',
    };

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        if (saved.stageStats) state.stageStats = saved.stageStats;
        if (saved.stageProgress && typeof saved.stageProgress === 'object') state.stageProgress = saved.stageProgress;
        if (typeof saved.solvedTotal === 'number') state.solvedTotal = saved.solvedTotal;
        if (typeof saved.attemptsTotal === 'number') state.attemptsTotal = saved.attemptsTotal;
        if (Array.isArray(saved.wrongLog)) state.wrongLog = saved.wrongLog.slice(0, 30);
        if (Array.isArray(saved.gradedLog)) state.gradedLog = saved.gradedLog.slice(0, 30);
        if (saved.selectedIdxBySem && typeof saved.selectedIdxBySem === 'object') {
          if (typeof saved.selectedIdxBySem['2-1'] === 'number') state.selectedIdxBySem['2-1'] = Math.min(MISSIONS_BY_SEM['2-1'].length - 1, Math.max(0, saved.selectedIdxBySem['2-1']));
          if (typeof saved.selectedIdxBySem['2-2'] === 'number') state.selectedIdxBySem['2-2'] = Math.min(MISSIONS_BY_SEM['2-2'].length - 1, Math.max(0, saved.selectedIdxBySem['2-2']));
        }
        if (typeof saved.secretMsg === 'string' && saved.secretMsg.trim()) state.secretMsg = saved.secretMsg;
        if (typeof saved.timeOverride === 'string') state.timeOverride = saved.timeOverride;
        if (saved.companion && COMPANIONS[saved.companion]) state.companion = saved.companion;
        if (Array.isArray(saved.attendanceDates)) state.attendanceDates = saved.attendanceDates.filter(d => typeof d === 'string').slice(-365);
        if (saved.attendanceStickers && typeof saved.attendanceStickers === 'object') state.attendanceStickers = saved.attendanceStickers;
        if (saved.dailyStats && typeof saved.dailyStats === 'object') state.dailyStats = saved.dailyStats;
        if (typeof saved.diffMode === 'string') state.diffMode = saved.diffMode;
        if (saved.semester === '2-1' || saved.semester === '2-2') state.semester = saved.semester;
      }
    } catch (_) {}

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          stageStats: state.stageStats,
          stageProgress: state.stageProgress,
          solvedTotal: state.solvedTotal,
          attemptsTotal: state.attemptsTotal,
          wrongLog: state.wrongLog.slice(0, 30),
          gradedLog: state.gradedLog.slice(0, 30),
          selectedIdxBySem: state.selectedIdxBySem,
          secretMsg: state.secretMsg,
          timeOverride: state.timeOverride,
          companion: state.companion,
          attendanceDates: state.attendanceDates.slice(-365),
          attendanceStickers: state.attendanceStickers,
          dailyStats: state.dailyStats,
          diffMode: state.diffMode,
          semester: state.semester,
        }));
      } catch (_) {}
    }

    function getStageStat(mid) {
      return state.stageStats[mid] || { clears: 0, tier: 1 };
    }

    function getEffectiveTier(mid) {
      if (state.diffMode !== 'auto') return parseInt(state.diffMode, 10);
      return getStageStat(mid).tier;
    }

    function formatQuestionSummary(mid, q) {
      if (!q) return { qText: '-', correctAns: '-' };
      if (mid === 'carry') return { qText: q.story ? `${q.story} (${q.eqText || `${q.a} + ${q.b}`})` : `${q.a} + ${q.b} = ?`, correctAns: `${q.ans}` };
      if (mid === 'jump') return { qText: q.twoStep ? `수직선 점프: ${q.start}에서 +${q.add1}, 다시 +${q.add2} 이동하기` : `수직선 점프: ${q.start} + ${q.add} = ?`, correctAns: `${q.target}` };
      if (mid === 'clock') return { qText: q.inferMode ? `${q.refH}시 ${q.refM}분보다 ${q.delta}분 ${q.isAfter ? '뒤' : '전'} 시각으로 시계 맞추기` : `시계 바늘을 ${q.th}시 ${q.tm}분으로 맞추기`, correctAns: `${q.th}시 ${pad2(q.tm)}분` };
      if (mid === 'blocks') return { qText: q.clueText ? `조건 추리 블록 조립: ${q.clueText}` : `세 자리 자릿값 블록으로 ${q.target.toLocaleString()} 만들기`, correctAns: q.target.toLocaleString() };
      if (mid === 'blocks4') return { qText: q.clueText ? `조건 추리 네 자리 블록: ${q.clueText}` : `네 자리 자릿값 블록으로 ${q.target.toLocaleString()} 만들기`, correctAns: q.target.toLocaleString() };
      if (mid === 'mult') {
        if (q.mode === 'rem') return { qText: `별 ${q.per}개씩 ${q.groups}묶음과 낱개 ${q.rem}개는 모두 몇 개일까요?`, correctAns: `${q.ans}` };
        if (q.mode === 'twoBox') return { qText: `파란 상자(${q.p1}×${q.g1})와 노란 상자(${q.p2}×${q.g2})의 ${q.askDiff ? '차' : '합'}은?`, correctAns: `${q.ans}` };
        return { qText: `별 ${q.per}개씩 ${q.groups}묶음은 모두 몇 개일까요? (${q.per} × ${q.groups})`, correctAns: `${q.ans}` };
      }
      if (mid === 'gugudan') return { qText: q.story ? `${q.story} (${q.eqText || `${q.a} × ${q.b}`})` : (q.eqText || `${q.a} × ${q.b} = ?`), correctAns: `${q.ans}` };
      if (mid === 'length') return { qText: q.prompt.replace(/<[^>]+>/g, ' ').trim(), correctAns: q.ansLabel || `${q.ans}cm` };
      if (mid === 'elapsed') {
        if (q.mode === 'before') return { qText: `${q.sh}시 ${q.sm}분보다 ${q.addH ? q.addH + '시간 ' : ''}${q.addM}분 전은 몇 시 몇 분일까요?`, correctAns: q.ansLabel };
        if (q.mode === 'twoAct') return { qText: `${q.sh}시 ${q.sm}분 출발 → ${q.m1}분 걷고 ${q.m2}분 논 뒤 끝난 시각은 몇 시 몇 분일까요?`, correctAns: q.ansLabel };
        return { qText: `${q.sh}시 ${q.sm}분에서 ${q.addH ? q.addH + '시간 ' : ''}${q.addM}분 뒤는 몇 시 몇 분일까요?`, correctAns: q.ansLabel };
      }
      if (mid === 'pattern') return { qText: `빈칸(?)에 들어갈 수 찾기: [${q.seq.map((v, i) => i === q.hideIdx ? '?' : v).join(', ')}]`, correctAns: `${q.ans}` };
      if (mid === 'shapes') return { qText: q.prompt.replace(/<[^>]+>/g, ' ').trim(), correctAns: q.ansLabel || `${q.ans}` };
      if (mid === 'graph') return { qText: `[${q.title}] ${q.prompt.replace(/<[^>]+>/g, ' ').trim()}`, correctAns: q.ansLabel || `${q.ans}명` };
      return { qText: '-', correctAns: '-' };
    }

    function recordWrong(mid, q, childAnsLabel) {
      const m = findMission(mid);
      const { qText, correctAns } = formatQuestionSummary(mid, q);
      const now = new Date();
      const time = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
      // Deduplicate consecutive identical wrong logs for the same problem
      if (state.wrongLog.length && state.wrongLog[0].mid === mid && state.wrongLog[0].qText === qText && state.wrongLog[0].childAns === String(childAnsLabel)) {
        state.wrongLog[0].time = time;
      } else {
        state.wrongLog.unshift({
          id: Date.now() + Math.random(),
          mid,
          stageNum: m ? m.num : '01',
          stageName: m ? m.short : mid,
          tier: state.sessionTier,
          qText,
          childAns: String(childAnsLabel),
          correctAns,
          time,
        });
        if (state.wrongLog.length > 30) state.wrongLog.length = 30;
      }
      const curProg = state.stageProgress[mid] || { done: state.qIdx, total: state.sessionQuestions.length || SESSION_Q_COUNT, wrong: 0 };
      state.stageProgress[mid] = { done: Math.max(curProg.done || 0, state.qIdx), total: state.sessionQuestions.length || SESSION_Q_COUNT, wrong: state.sessionWrong, tier: state.sessionTier, questions: state.sessionQuestions };
      recordTodayAttempt(false);
      recordGraded(mid, q, childAnsLabel, false);
      saveState();
    }

    function recordGraded(mid, q, childAnsLabel, isCorrect) {
      const m = findMission(mid);
      const { qText, correctAns } = formatQuestionSummary(mid, q);
      const now = new Date();
      const time = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
      state.gradedLog.unshift({
        id: Date.now() + Math.random(),
        mid,
        stageNum: m ? m.num : '01',
        stageName: m ? m.short : mid,
        tier: state.sessionTier,
        qText,
        childAns: String(childAnsLabel),
        correctAns,
        correct: !!isCorrect,
        time,
      });
      if (state.gradedLog.length > 30) state.gradedLog.length = 30;
    }

    function getTodayDateKey() {
      const now = new Date();
      return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
    }

    const MIN_DAILY_STICKER_Q = 5;

    function getStickerTierFromStats(solved, attempts) {
      if (!solved || solved < MIN_DAILY_STICKER_Q) return 'sprout';
      const pct = attempts > 0 ? Math.round((solved / attempts) * 100) : 0;
      if (pct >= 100) return 'perfect';
      if (pct >= 80) return 'great';
      if (pct >= 60) return 'good';
      return 'try';
    }

    const STICKER_META = {
      perfect: { label: '100점', name: '왕관 스마일', bg: '#FEF3C7', border: '#F59E0B', text: '#B45309' },
      great:   { label: '80~99점', name: '활짝 스마일', bg: '#FEF9C3', border: '#EAB308', text: '#A16207' },
      good:    { label: '60~79점', name: '미소 스마일', bg: '#DCFCE7', border: '#22C55E', text: '#15803D' },
      try:     { label: '0~59점', name: '파이팅 스마일', bg: '#E0F2FE', border: '#38BDF8', text: '#0369A1' },
      sprout:  { label: '5문제 미만', name: '새싹 스마일', bg: '#F3E8FF', border: '#A855F7', text: '#7E22CE' },
    };

    function renderSmileStickerSvg(tier = 'great', sizeCls = 'w-6 h-6') {
      if (tier === 'perfect') {
        return `<svg class="${sizeCls} mx-auto" viewBox="0 0 32 32" fill="none" style="transform:rotate(-5deg);">
          <path d="M9 9.5 L11 4.5 L16 7.5 L21 4.5 L23 9.5 Z" fill="#F59E0B" stroke="#B45309" stroke-width="1.3" stroke-linejoin="round"/>
          <circle cx="16" cy="18.5" r="11.5" fill="#FDE047" stroke="#D97706" stroke-width="2"/>
          <path d="M11.5 14.2 L12.2 15.8 L13.8 16.5 L12.2 17.2 L11.5 18.8 L10.8 17.2 L9.2 16.5 L10.8 15.8 Z" fill="#B45309"/>
          <path d="M20.5 14.2 L21.2 15.8 L22.8 16.5 L21.2 17.2 L20.5 18.8 L19.8 17.2 L18.2 16.5 L19.8 15.8 Z" fill="#B45309"/>
          <ellipse cx="9.2" cy="19.5" rx="1.8" ry="1.1" fill="#FB7185" opacity="0.75"/>
          <ellipse cx="22.8" cy="19.5" rx="1.8" ry="1.1" fill="#FB7185" opacity="0.75"/>
          <path d="M11.2 21.2 C12.5 25, 19.5 25, 20.8 21.2 Z" fill="#EA580C" stroke="#78350F" stroke-width="1.3" stroke-linejoin="round"/>
        </svg>`;
      }
      if (tier === 'sprout') {
        // Under 5 problems solved today: Cute Lilac Sprout Smile
        return `<svg class="${sizeCls} mx-auto" viewBox="0 0 32 32" fill="none" style="transform:rotate(-4deg);">
          <path d="M16 9.5 V5.5" stroke="#16A34A" stroke-width="2" stroke-linecap="round"/>
          <path d="M16 6.5 C12.5 3.5, 9.5 6.5, 13.5 8.5 Z" fill="#4ADE80" stroke="#15803D" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M16 6.5 C19.5 3.5, 22.5 6.5, 18.5 8.5 Z" fill="#86EFAC" stroke="#15803D" stroke-width="1.2" stroke-linejoin="round"/>
          <circle cx="16" cy="18.5" r="11.2" fill="#F3E8FF" stroke="#9333EA" stroke-width="2"/>
          <circle cx="12" cy="17" r="1.5" fill="#581C87"/>
          <circle cx="20" cy="17" r="1.5" fill="#581C87"/>
          <path d="M13 21.5 C14.5 23, 17.5 23, 19 21.5" stroke="#581C87" stroke-width="1.9" stroke-linecap="round" fill="none"/>
        </svg>`;
      }
      if (tier === 'good') {
        return `<svg class="${sizeCls} mx-auto" viewBox="0 0 32 32" fill="none" style="transform:rotate(4deg);">
          <circle cx="16" cy="16" r="13" fill="#BBF7D0" stroke="#16A34A" stroke-width="2"/>
          <circle cx="11.5" cy="13.5" r="1.7" fill="#14532D"/>
          <circle cx="20.5" cy="13.5" r="1.7" fill="#14532D"/>
          <path d="M11.5 19.2 C13.2 21.8, 18.8 21.8, 20.5 19.2" stroke="#14532D" stroke-width="2.1" stroke-linecap="round" fill="none"/>
        </svg>`;
      }
      if (tier === 'try') {
        return `<svg class="${sizeCls} mx-auto" viewBox="0 0 32 32" fill="none" style="transform:rotate(-4deg);">
          <circle cx="16" cy="16" r="13" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
          <path d="M9.5 11.5 L13.5 12.8 M22.5 11.5 L18.5 12.8" stroke="#0C4A6E" stroke-width="1.7" stroke-linecap="round"/>
          <circle cx="11.5" cy="14.8" r="1.6" fill="#0C4A6E"/>
          <circle cx="20.5" cy="14.8" r="1.6" fill="#0C4A6E"/>
          <path d="M12.5 20 C14.2 21.4, 17.8 21.4, 19.5 20" stroke="#0C4A6E" stroke-width="2" stroke-linecap="round" fill="none"/>
        </svg>`;
      }
      return `<svg class="${sizeCls} mx-auto" viewBox="0 0 32 32" fill="none" style="transform:rotate(-6deg);">
        <circle cx="16" cy="16" r="13" fill="#FDE047" stroke="#D97706" stroke-width="2"/>
        <circle cx="11.5" cy="13" r="1.8" fill="#78350F"/>
        <circle cx="20.5" cy="13" r="1.8" fill="#78350F"/>
        <ellipse cx="8.8" cy="16.2" rx="2" ry="1.2" fill="#FB7185" opacity="0.65"/>
        <ellipse cx="23.2" cy="16.2" rx="2" ry="1.2" fill="#FB7185" opacity="0.65"/>
        <path d="M10.5 18.5 C12 22.5, 20 22.5, 21.5 18.5" stroke="#78350F" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      </svg>`;
    }

    function recordTodayAttempt(isCorrect) {
      const k = getTodayDateKey();
      const cur = state.dailyStats[k] || { solved: 0, attempts: 0 };
      cur.attempts++;
      if (isCorrect) cur.solved++;
      state.dailyStats[k] = cur;
      if (state.attendanceDates.indexOf(k) !== -1) {
        const pct = cur.attempts > 0 ? Math.round((cur.solved / cur.attempts) * 100) : 0;
        state.attendanceStickers[k] = { tier: getStickerTierFromStats(cur.solved, cur.attempts), pct, solved: cur.solved };
      }
    }

    function getTodayAccuracyInfo() {
      const k = getTodayDateKey();
      const cur = state.dailyStats[k] || { solved: 0, attempts: 0 };
      const pct = cur.attempts > 0 ? Math.round((cur.solved / cur.attempts) * 100) : 0;
      return {
        hasAttempts: cur.attempts > 0,
        solved: cur.solved,
        attempts: cur.attempts,
        pct,
        tier: getStickerTierFromStats(cur.solved, cur.attempts),
      };
    }

    function getAttendanceStats(rewards = getDailyPracticeStatus().rewards) {
      const set = new Set((state.attendanceDates || []).concat(Object.keys(rewards)));
      const todayKey = getTodayDateKey();
      const checkedToday = set.has(todayKey);
      const now = new Date();
      const ymPrefix = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-`;
      const monthCount = valuesOf(set).filter(k => k.indexOf(ymPrefix) === 0).length;
      let streak = 0;
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      if (!checkedToday) d.setDate(d.getDate() - 1);
      while (true) {
        const k = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
        if (set.has(k)) { streak++; d.setDate(d.getDate() - 1); }
        else break;
      }
      const todayInfo = getTodayAccuracyInfo();
      return { set, todayKey, checkedToday, monthCount, totalCount: set.size, streak, todayInfo };
    }

    function getAttendanceStickerTier(date, rewards, fallback = 'great') {
      const reward = rewards[date];
      // A Daily 20 set always has 20 answered questions, even with a low score.
      if (reward) {
        const correct = reward.correct;
        return correct === 20 ? 'perfect' : (correct >= 16 ? 'great' : (correct >= 12 ? 'good' : 'try'));
      }
      return (state.attendanceStickers[date] || {}).tier || fallback;
    }

    const SMILE_STICKER_SVG = renderSmileStickerSvg('perfect', 'w-7 h-7');
    const SMILE_MINI_SVG = `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#FDE047" stroke="#D97706" stroke-width="2"/><circle cx="8.8" cy="10" r="1.3" fill="#78350F"/><circle cx="15.2" cy="10" r="1.3" fill="#78350F"/><path d="M8.2 14.2 C9.4 17, 14.6 17, 15.8 14.2" stroke="#78350F" stroke-width="1.9" stroke-linecap="round" fill="none"/></svg>`;

    const CURRICULUM_DOMAINS = [
      { id: 'num', name: '수와 연산', mids: ['carry', 'jump', 'blocks', 'blocks4', 'mult', 'gugudan'] },
      { id: 'meas', name: '측정 (시계·길이)', mids: ['clock', 'length', 'elapsed'] },
      { id: 'geo', name: '도형', mids: ['shapes'] },
      { id: 'pat', name: '규칙성', mids: ['pattern'] },
      { id: 'data', name: '자료와 그래프', mids: ['graph'] },
    ];

    const LEVEL_GUIDE = [
      { lv: 1, name: '기초', ref: '교과서 개념·원리', desc: '기본 계산, 5분 시계, 기초 도형·그래프 읽기' },
      { lv: 2, name: '도전', ref: '교과서 익힘책·문장제', desc: '생활 문장제, 구구단 기본, 길이 덧셈' },
      { lv: 3, name: '마스터', ref: '유형서·교과 응용', desc: '복합 도형, 1시간 경과, 그래프 전체 합·비교' },
      { lv: 4, name: '심화', ref: '응용심화서 수준', desc: '빈칸 역산, 1분 시계, 받아내림 길이, 자릿값 추리' },
      { lv: 5, name: '최상위', ref: '초2 사고력·경시 입문', desc: '2단계 추론, 도형 조합, 겹친 색테이프, 계차 수열' },
    ];

    function computeParentDiagnosis() {
      // tier is the next adaptive level. Older saves do not identify the level actually completed.
      const completedTiers = new Map();
      ALL_MISSIONS.forEach(({ id }) => {
        const st = getStageStat(id);
        if (st.clears > 0 && Number.isInteger(st.lastClearedTier) && st.lastClearedTier >= 1 && st.lastClearedTier <= 5) {
          completedTiers.set(id, st.lastClearedTier);
        }
      });
      const domainStats = CURRICULUM_DOMAINS.map(d => {
        const evaluated = d.mids.filter(mid => completedTiers.has(mid));
        const avgTier = evaluated.length ? evaluated.reduce((total, mid) => total + completedTiers.get(mid), 0) / evaluated.length : null;
        const wrongs = state.wrongLog.filter(w => evaluated.indexOf(w.mid) !== -1).length;
        return { ...d, evaluatedCount: evaluated.length, clearedCount: d.mids.filter(mid => getStageStat(mid).clears > 0).length, totalCount: d.mids.length, avgTier, wrongs };
      });
      const activeDomains = domainStats.filter(d => d.evaluatedCount > 0);
      const hasAllDomains = activeDomains.length === domainStats.length;
      const overallTier = hasAllDomains ? valuesOf(completedTiers).reduce((a, b) => a + b, 0) / completedTiers.size : null;
      const ranked = [...activeDomains].sort((a, b) => b.avgTier - a.avgTier);
      const focusRanked = [...activeDomains].sort((a, b) => (b.wrongs - a.wrongs) || (a.avgTier - b.avgTier));
      const bestDomain = ranked.length > 1 && ranked[0].avgTier > ranked[ranked.length - 1].avgTier ? ranked[0] : null;
      const focusDomain = focusRanked.length && focusRanked[0].wrongs > 0 ? focusRanked[0] : null;
      return {
        domainStats, overallTier, bestDomain, focusDomain, completedTiers,
        stageTitle: hasAllDomains ? `완료한 단계 평균 LV.${overallTier.toFixed(1)}` : '종합 평가 보류',
        stageBadge: hasAllDomains ? '앱 풀이 기록 기준' : `영역 기록 ${activeDomains.length}/${domainStats.length}`,
        stageComment: hasAllDomains
          ? `난이도가 확인된 ${completedTiers.size}개 단계의 마지막 완료 기록을 모았어요.`
          : (!state.attemptsTotal ? '아직 푼 문제가 없어요. 각 영역에서 단계를 하나 이상 마치면 종합 기록을 볼 수 있어요.' : '다섯 영역 모두 완료 난이도가 확인되면 종합 기록을 보여 드려요. 이전 기록의 완료 난이도를 확인할 수 없으면 다시 마친 뒤 반영해요.'),
      };
    }

    function copyReportToClipboard() {
      const totalDone = ALL_MISSIONS.filter(m => getStageStat(m.id).clears > 0).length;
      const acc = state.attemptsTotal > 0 ? `${Math.round((state.solvedTotal / state.attemptsTotal) * 100)}%` : '아직 푼 문제가 없어요';
      const diag = computeParentDiagnosis();
      const lines = [
        `[아마수학 · 초2 수준 진단 리포트]`,
        `- 종합 수준: ${diag.stageTitle} (${diag.stageBadge})`,
        `- 완료 스테이지: ${totalDone}/${ALL_MISSIONS.length} | 맞힌 문제: ${state.solvedTotal}/${state.attemptsTotal} | 정확도: ${acc}`,
        `- 출석 스마일 스티커: 연속 ${getAttendanceStats().streak}일 · 이번 달 ${getAttendanceStats().monthCount}개 (총 ${getAttendanceStats().totalCount}개)`,
        `\n[5대 영역별 성취도]`,
        ...diag.domainStats.map(d => `- ${d.name}: ${d.evaluatedCount ? `완료 평균 LV.${d.avgTier.toFixed(1)} (${d.evaluatedCount}/${d.totalCount}개 반영)` : '평가 보류'}${d.wrongs ? ` · 오답 ${d.wrongs}건` : ''}`),
        state.wrongLog.length ? `\n[오답 노트 (${state.wrongLog.length}건)]` : `\n[오답 노트] ${state.attemptsTotal ? '기록된 오답 없음' : '아직 푼 문제가 없어요'}`,
        ...state.wrongLog.slice(0, 10).map((w, i) => `${i + 1}. [${w.stageName} LV.${w.tier}] ${w.qText} → 아이 답: ${w.childAns} (정답: ${w.correctAns})`),
      ];
      const text = lines.join('\n');
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        state.copyToast = '리포트가 복사되었어요!';
      } catch (_) {
        state.copyToast = '복사에 실패했어요.';
      }
    }

    function detectTimeSlot() {
      if (state.timeOverride !== 'auto') return state.timeOverride;
      const h = new Date().getHours();
      if (h >= 6 && h < 16) return 'day';
      if (h >= 16 && h < 20) return 'afternoon';
      return 'night';
    }
    const getCurrentWorld = () => {
      const base = WORLDS[detectTimeSlot()];
      const comp = getCompanion();
      if (comp.id === 'fox') return { ...base, compName: comp.name };
      return {
        ...base,
        heroImg: comp.img,
        avatarPos: comp.avatarPos,
        speech: comp.speech,
        compName: comp.name,
      };
    };


    /* ── 6. Motion & Canvas Lifecycle ── */
    let speechTimer = null, speechIdx = -1, atmoRaf = 0, physicsRunner = null;

    function cleanupEngines() {
      if (speechTimer) { clearTimeout(speechTimer); speechTimer = null; }
      if (atmoRaf) { cancelAnimationFrame(atmoRaf); atmoRaf = 0; }
      if (physicsRunner) {
        try { cancelAnimationFrame(physicsRunner.raf); if (window.Matter) Matter.Engine.clear(physicsRunner.engine); } catch (_) {}
        physicsRunner = null;
      }
      if (window.gsap) gsap.killTweensOf('.gsap-stagger');
    }

    function startHeroAtmosphere(canvas, mode, accent) {
      const ctx = canvas.getContext('2d');
      const w = canvas.width, h = canvas.height;
      const particles = times(24, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: mode === 'wind' ? 1.2 + Math.random() * 1.6 : 1 + Math.random() * 2.1,
        vx: mode === 'wind' ? 0.55 + Math.random() * 0.75 : (Math.random() - 0.5) * 0.22,
        vy: mode === 'embers' ? -(0.35 + Math.random() * 0.55) : (mode === 'wind' ? -0.08 : -(0.12 + Math.random() * 0.2)),
        phase: Math.random() * Math.PI * 2, color: Math.random() > 0.35 ? accent : '#FFFDF7'
      }));
      let shooter = null, tick = 0;
      function loop() {
        tick++; ctx.clearRect(0, 0, w, h);
        if ((mode === 'stars' || mode === 'embers') && !shooter && tick % 200 === 80) {
          shooter = { x: 40 + Math.random() * (w * 0.55), y: 18 + Math.random() * 48, vx: 4.8, vy: 2.1, life: 28 };
        }
        if (shooter) {
          const alpha = Math.min(1, shooter.life / 16);
          const grad = ctx.createLinearGradient(shooter.x, shooter.y, shooter.x - shooter.vx * 8, shooter.y - shooter.vy * 8);
          grad.addColorStop(0, `rgba(255,253,247,${alpha})`); grad.addColorStop(1, 'rgba(255,253,247,0)');
          ctx.strokeStyle = grad; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(shooter.x, shooter.y); ctx.lineTo(shooter.x - shooter.vx * 8, shooter.y - shooter.vy * 8); ctx.stroke();
          shooter.x += shooter.vx; shooter.y += shooter.vy; shooter.life--;
          if (shooter.life <= 0) shooter = null;
        }
        for (const p of particles) {
          p.x += p.vx; p.y += p.vy; p.phase += 0.04;
          if (p.x > w + 8) p.x = -8; if (p.x < -8) p.x = w + 8;
          if (p.y < -8) { p.y = h + 6; p.x = Math.random() * w; } if (p.y > h + 8) p.y = -6;
          ctx.globalAlpha = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(p.phase));
          ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1; atmoRaf = requestAnimationFrame(loop);
      }
      atmoRaf = requestAnimationFrame(loop);
    }

    function drawStar(ctx, x, y, r, color, angle) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fillStyle = color; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
    }

    function launchPhysicsStars(palette) {
      if (!window.Matter) return;
      const canvas = document.getElementById('physicsCanvas');
      if (!canvas) return;
      if (!physicsRunner) {
        const { Engine, World, Bodies } = Matter;
        const engine = Engine.create({ gravity: { x: 0, y: 1.05 } });
        const w = canvas.width, h = canvas.height;
        World.add(engine.world, [
          Bodies.rectangle(w / 2, h + 16, w + 40, 36, { isStatic: true, restitution: 0.62 }),
          Bodies.rectangle(-16, h / 2, 32, h * 2, { isStatic: true }),
          Bodies.rectangle(w + 16, h / 2, 32, h * 2, { isStatic: true }),
        ]);
        const ctx = canvas.getContext('2d'); const items = [];
        const loop = () => {
          Engine.update(engine, 1000 / 60); ctx.clearRect(0, 0, w, h);
          for (let i = items.length - 1; i >= 0; i--) {
            const it = items[i]; it.life--;
            if (it.life <= 0) { World.remove(engine.world, it.body); items.splice(i, 1); continue; }
            ctx.globalAlpha = Math.min(1, it.life / 45);
            if (it.kind === 'star') drawStar(ctx, it.body.position.x, it.body.position.y, it.radius, it.color, it.body.angle);
            else {
              ctx.save(); ctx.translate(it.body.position.x, it.body.position.y); ctx.rotate(it.body.angle);
              ctx.fillStyle = it.color; ctx.beginPath();
              ctx.moveTo(0, -it.radius); ctx.lineTo(it.radius * 0.72, 0); ctx.lineTo(0, it.radius); ctx.lineTo(-it.radius * 0.72, 0);
              ctx.closePath(); ctx.fill(); ctx.restore();
            }
            ctx.globalAlpha = 1;
          }
          if (items.length > 0) physicsRunner.raf = requestAnimationFrame(loop);
          else { ctx.clearRect(0, 0, w, h); physicsRunner = null; }
        };
        physicsRunner = { engine, items, raf: 0, start: () => { if (!physicsRunner.raf) physicsRunner.raf = requestAnimationFrame(loop); } };
      }
      const { Bodies, Body, World } = Matter;
      const w = canvas.width;
      for (let i = 0; i < 22; i++) {
        const r = 8 + Math.random() * 7;
        const body = Bodies.circle(40 + Math.random() * (w - 80), 40 + Math.random() * 45, r, { restitution: 0.62, friction: 0.12, frictionAir: 0.012 });
        Body.setVelocity(body, { x: (Math.random() - 0.5) * 6, y: -2 - Math.random() * 4 });
        Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.25);
        World.add(physicsRunner.engine.world, body);
        physicsRunner.items.push({ body, radius: r, color: palette[i % palette.length], kind: i % 3 === 0 ? 'crystal' : 'star', life: 165 + Math.floor(Math.random() * 60) });
      }
      physicsRunner.start();
    }

    function spawnRadialBurst(container, x, y, color) {
      ['★', '·', '★', '·', '★', '·'].forEach((sym, i) => {
        const dot = document.createElement('span'); dot.className = 'burst-dot'; dot.textContent = sym;
        dot.style.left = x + 'px'; dot.style.top = y + 'px'; dot.style.color = i % 2 === 0 ? color : '#FFFDF7';
        container.appendChild(dot);
        const angle = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.4, dist = 24 + Math.random() * 20;
        if (window.gsap) gsap.fromTo(dot, { scale: 0.4, opacity: 1, x: 0, y: 0 }, { scale: 1.15, opacity: 0, x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 8, duration: 0.58, ease: 'power2.out', onComplete: () => dot.remove() });
        else setTimeout(() => dot.remove(), 450);
      });
    }

    function showLunaSpeech(text) {
      const box = document.getElementById('speechBox'), txtEl = document.getElementById('speechText');
      if (!box || !txtEl) return;
      if (speechTimer) clearTimeout(speechTimer);
      if (window.gsap) gsap.killTweensOf(box);
      txtEl.textContent = text; box.classList.remove('hidden');
      if (window.gsap) {
        gsap.fromTo(box, { scale: 0.45, rotate: -5, y: 8, opacity: 0 }, {
          scale: 1, rotate: 0, y: 0, opacity: 1, duration: 0.34, ease: 'back.out(2)',
          onComplete: () => gsap.to(box, { y: -3, duration: 1.1, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        });
      }
      speechTimer = setTimeout(() => {
        if (window.gsap) { gsap.killTweensOf(box); gsap.to(box, { scale: 0.72, y: 6, opacity: 0, duration: 0.22, ease: 'power2.in', onComplete: () => box.classList.add('hidden') }); }
        else box.classList.add('hidden');
      }, 3800);
    }

    function openSheet(bId, cId) {
      const b = document.getElementById(bId), c = document.getElementById(cId);
      if (!b || !c) return;
      b.classList.remove('hidden');
      if (window.gsap) {
        gsap.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power2.out' });
        gsap.fromTo(c, { y: 42, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.34, ease: 'back.out(1.4)' });
      }
    }

    function closeSheet(bId, cId) {
      const b = document.getElementById(bId), c = document.getElementById(cId);
      if (!b || !c) return;
      if (window.gsap) {
        gsap.to(c, { y: 28, opacity: 0, duration: 0.18, ease: 'power2.in' });
        gsap.to(b, { opacity: 0, duration: 0.2, onComplete: () => b.classList.add('hidden') });
      } else b.classList.add('hidden');
    }

    /* ── 7. Session Flow & Adaptive Promotion ── */
    function startMissionSession(mid) {
      const prog = state.stageProgress[mid];
      const hasSavedQs = !!(prog && Array.isArray(prog.questions) && prog.questions.length === SESSION_Q_COUNT && (prog.done || 0) < SESSION_Q_COUNT);
      const tier = (hasSavedQs && typeof prog.tier === 'number') ? prog.tier : getEffectiveTier(mid);
      state.playMissionId = mid;
      state.sessionTier = tier;
      const resumeIdx = (prog && prog.done > 0 && prog.done < SESSION_Q_COUNT) ? prog.done : 0;
      state.sessionWrong = (prog && typeof prog.wrong === 'number') ? prog.wrong : 0;
      state.promotedMsg = '';
      state.sessionQuestions = hasSavedQs ? prog.questions : generateSession(mid, tier);
      initQuestion(resumeIdx);
    }

    function initQuestion(qIdx) {
      state.qIdx = qIdx;
      state.qSolved = false;
      state.qWrong = false;
      state.qFeedback = '';
      state.eqShown = false;
      state.hintShown = false;
      state.selectedChoiceVal = null;
      state.selectedChoiceLabel = '';
      const mid = state.playMissionId;
      const q = state.sessionQuestions[qIdx];
      if (!q) return;
      if (mid === 'carry') state.carryBundled = false;
      else if (mid === 'jump') { state.jumpPos = q.start; state.jumpPrevPos = q.start; state.jumpHops = []; }
      else if (mid === 'clock') { state.clockH = q.startH; state.clockM = q.startM; }
      else if (mid === 'blocks' || mid === 'blocks4') { state.blk1000 = 0; state.blk100 = 0; state.blk10 = 0; state.blk1 = 0; }
      else if (mid === 'mult') state.multLit = 1;
      else if (mid === 'pattern') state.patternRuleShown = false;
    }

    function markQuestionSolved(msg) {
      if (state.qSolved) return;
      state.qSolved = true;
      state.qWrong = false;
      state.qFeedback = msg;
      state.solvedTotal++;
      state.attemptsTotal++;
      recordTodayAttempt(true);
      const curQ = state.sessionQuestions[state.qIdx];
      if (curQ) {
        const sum = formatQuestionSummary(state.playMissionId, curQ);
        recordGraded(state.playMissionId, curQ, sum.correctAns, true);
      }

      const isLast = state.qIdx === state.sessionQuestions.length - 1;
      const mid = state.playMissionId;
      if (isLast) {
        const st = getStageStat(mid);
        const newClears = st.clears + 1;
        let newTier = st.tier;
        if (state.diffMode === 'auto' && state.sessionWrong <= 1 && st.tier < 5) {
          newTier = st.tier + 1;
          state.promotedMsg = `축하해! 다음부터는 LV.${newTier} (${TIER_LABELS[newTier]}) 난이도로 업그레이드돼!`;
          SFX.levelUp();
        } else {
          SFX.win();
        }
        state.stageStats[mid] = { clears: newClears, tier: newTier, lastClearedTier: state.sessionTier };
        delete state.stageProgress[mid];
        // Move the progress rail selection to the next stage.
        const semKey = MISSIONS_BY_SEM['2-1'].some(m => m.id === mid) ? '2-1' : '2-2';
        const list = MISSIONS_BY_SEM[semKey];
        const curIdx = findIndex(list, m => m.id === mid);
        if (curIdx >= 0 && curIdx + 1 < list.length) {
          state.semester = semKey;
          state.selectedIdxBySem[semKey] = curIdx + 1;
        } else if (semKey === '2-1') {
          state.semester = '2-2';
          state.selectedIdxBySem['2-2'] = 0;
        }
      } else {
        state.stageProgress[mid] = { done: state.qIdx + 1, total: state.sessionQuestions.length, wrong: state.sessionWrong, tier: state.sessionTier, questions: state.sessionQuestions };
        SFX.win();
      }
      saveState();
    }

    /* ── 8. HOME SCREEN RENDERER ── */
    function getDailyPracticeStatus() {
      const status = { diagnosed: false, done: false, progress: 0, literacyLv: 2, rewards: {}, rewardStars: 0 };
      try {
        const saved = JSON.parse(localStorage.getItem('ama_diag_daily20_v1') || 'null');
        if (!saved || typeof saved !== 'object') return status;
        const domains = saved.domains || {};
        status.diagnosed = saved.diagnosed === true && ['place', 'addsub', 'mult', 'measure', 'shape', 'literacy'].every(id => {
          const rec = domains[id];
          return rec && typeof rec.lv === 'number' && rec.lv >= 1 && rec.lv <= 5 && rec.lv % 1 === 0 && ['fast', 'slow', 'weak'].indexOf(rec.fluency) >= 0;
        });
        if (status.diagnosed) status.literacyLv = domains.literacy.lv;
        const today = getTodayDateKey();
        const rewards = saved.dailyRewards;
        if (rewards && typeof rewards === 'object') {
          Object.keys(rewards).forEach(date => {
            const rec = rewards[date];
            if (/^\d{4}-\d{2}-\d{2}$/.test(date) && rec && typeof rec.correct === 'number' && rec.correct % 1 === 0 && rec.correct >= 0 && rec.correct <= 20 &&
                typeof rec.stars === 'number' && rec.stars % 1 === 0 && rec.stars > 0 && rec.stars <= 99) {
              status.rewards[date] = rec;
              status.rewardStars += rec.stars;
            }
          });
        }
        status.done = !!status.rewards[today] || (Array.isArray(saved.daysCompleted) && saved.daysCompleted.indexOf(today) >= 0);
        const daily = saved.daily;
        // Only show resume when daily.html will accept and resume this saved set.
        const isInt = n => typeof n === 'number' && n % 1 === 0;
        if (saved.domains && daily && daily.dateKey === today && daily.done === false &&
            isInt(daily.idx) && daily.idx > 0 && daily.idx < 20 &&
            isInt(daily.correct) && isInt(daily.wrongs) && daily.correct >= 0 && daily.wrongs >= 0 && daily.correct + daily.wrongs === daily.idx &&
            Array.isArray(daily.items) && daily.items.length === 20 && daily.items.every(item => item &&
              Array.isArray(item.choices) && item.choices.length === 4 && item.choices.every(c => c && typeof c.text === 'string' && typeof c.correct === 'boolean'))) {
          status.progress = daily.idx;
        }
      } catch (_) {}
      return status;
    }
    window.addEventListener('pageshow', event => {
      if (event.persisted && state.screen === 'home') renderApp({ animateEntrance: false });
    });
    function getLiteracyPracticeStatus(defaultLv) {
      const status = { lv: defaultLv, setsDone: 0, progress: 0 };
      try {
        const saved = JSON.parse(localStorage.getItem('ama_literacy10_v1') || 'null');
        if (!saved || typeof saved !== 'object') return status;
        if (typeof saved.lv === 'number' && saved.lv >= 1 && saved.lv <= 5 && saved.lv % 1 === 0) status.lv = saved.lv;
        if (typeof saved.setsDone === 'number' && saved.setsDone > 0 && saved.setsDone <= 9007199254740991 && saved.setsDone % 1 === 0) status.setsDone = saved.setsDone;
        const session = saved.session;
        if (session && (typeof session.dateKey === 'undefined' || session.dateKey === getTodayDateKey()) && session.done === false &&
            Array.isArray(session.items) && session.items.length === 10 &&
            typeof session.idx === 'number' && session.idx > 0 && session.idx < 10 && session.idx % 1 === 0) status.progress = session.idx;
      } catch (_) {}
      return status;
    }
    function getArcadeStarTotal() {
      try {
        const raw = localStorage.getItem('ama_mult_arcade_pro_v2');
        const parsed = raw ? JSON.parse(raw) : null;
        const records = parsed && parsed.records;
        if (!records || typeof records !== 'object') return 0;
        return Object.keys(records).reduce((total, key) => {
          if (!/^(balloon|cannon|racing)_(2-5|5-7|7-9|2-9)_x(5|9)$/.test(key)) return total;
          const stars = records[key] && records[key].stars;
          return total + (typeof stars === 'number' && stars >= 0 && stars <= 3 && stars % 1 === 0 ? stars : 0);
        }, 0);
      } catch (_) { return 0; }
    }
    function renderHomeScreen(w) {
      const t = w.theme;
      const semMissions = MISSIONS_BY_SEM[state.semester];
      const selIdx = state.selectedIdxBySem[state.semester] || 0;
      const nextTodoIdx = findIndex(semMissions, m => getStageStat(m.id).clears === 0);
      const dailyStatus = getDailyPracticeStatus();
      const todayReward = dailyStatus.rewards[getTodayDateKey()];
      const attendance = getAttendanceStats(dailyStatus.rewards);
      const arcStars = getArcadeStarTotal();
      const starTotal = arcStars + dailyStatus.rewardStars;
      const literacyStatus = getLiteracyPracticeStatus(dailyStatus.literacyLv);
      const totalDoneCount = ALL_MISSIONS.filter(m => getStageStat(m.id).clears > 0).length;
      const dashOffset = 97 * (1 - totalDoneCount / ALL_MISSIONS.length);
      const accuracy = state.attemptsTotal > 0 ? Math.round((state.solvedTotal / state.attemptsTotal) * 100) : null;

      return `
        <div class="relative flex-1 min-h-[100dvh] sm:min-h-0 flex flex-col" style="background:${t.bg}; color:#0F172A;">
          <!-- LIVING FULL-BLEED CINEMATIC HERO -->
          <div id="heroArea" class="relative w-full h-[clamp(206px,31dvh,284px)] overflow-hidden cursor-pointer shrink-0">
            <img src="${w.heroImg}" alt="${w.title}" data-hero-scene="${getCompanion().id === 'fox' ? w.slot : 'companion'}" class="hero-parallax w-full h-full object-cover object-center scale-[1.06] will-change-transform" />
            <canvas id="atmoCanvas" class="pointer-events-none absolute inset-0 w-full h-full z-[5]" width="412" height="258"></canvas>
            <div class="glow-halo hero-flare pointer-events-none absolute ${w.glowPos} w-24 h-24 rounded-full blur-2xl z-[6]" style="background:${w.glowColor};"></div>
            <div class="pointer-events-none absolute inset-0 z-[7]" style="background:${t.fade};"></div>

            <!-- Floating Top Bar -->
            <div class="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2 z-10">
              <button type="button" data-action="openCompanions" class="flex items-center gap-2 pr-3 pl-1 py-1 rounded-full backdrop-blur-md text-left" style="background:rgba(20,35,62,0.58); border:1px solid rgba(255,255,255,0.32);">
                <div class="relative w-8 h-8 shrink-0">
                  <svg class="w-8 h-8 -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2.5"/>
                    <circle cx="18" cy="18" r="15.5" fill="none" stroke="${t.heroAccent}" stroke-width="2.5" stroke-dasharray="97" stroke-dashoffset="${dashOffset}" stroke-linecap="round"/>
                  </svg>
                  <img src="${w.heroImg}" alt="${w.compName}" class="absolute inset-[3px] w-[26px] h-[26px] rounded-full object-cover" style="object-position:${w.avatarPos};" />
                </div>
                <div class="leading-none">
                  <div class="flex items-center gap-1.5">
                    <span class="text-[12px] font-black text-white">${w.compName}</span>
                    <span class="px-1.5 py-0.5 rounded-full text-[8.5px] font-black" style="background:rgba(255,255,255,0.2); color:#FFFDF7;">변경</span>
                  </div>
                  <div class="tabular inline-flex items-center gap-0.5 text-[10.5px] font-black mt-0.5" style="color:#FDE047;">
                    <span>${totalDoneCount}/${ALL_MISSIONS.length} 단계 완료</span>
                  </div>
                </div>
              </button>

              <div class="flex items-center gap-1.5 shrink-0">
                <a href="arcade.html" aria-label="구구단 아케이드"
                   class="h-8 px-2.5 rounded-full flex shrink-0 items-center gap-1 backdrop-blur-md whitespace-nowrap"
                   style="background:#FFFBEB; border:1.5px solid #F59E0B; color:#92400E; text-decoration:none;">
                  <svg width="15" height="15" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="6" width="20" height="12" rx="4"/>
                    <line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/>
                    <circle cx="15.5" cy="11" r="1" fill="currentColor"/><circle cx="18" cy="13" r="1" fill="currentColor"/>
                  </svg>
                  <span class="text-[11px] font-black">아케이드</span>
                </a>
                <button type="button" data-action="sound" aria-label="소리" class="w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md" style="margin-right:6px; background:rgba(15,23,42,0.52); border:1px solid ${soundEnabled ? t.heroAccent : 'rgba(255,255,255,0.3)'}; color:${soundEnabled ? t.heroAccent : '#E2E8F0'};">
                  ${soundEnabled ? UI_ICONS.soundOn : UI_ICONS.soundOff}
                </button>
                <button type="button" data-action="lock" aria-label="학부모 설정" class="w-8 h-8 rounded-full flex items-center justify-center text-white backdrop-blur-md" style="background:rgba(9,14,26,0.58); border:1px solid rgba(255,255,255,0.16);">${UI_ICONS.lock}</button>
              </div>
            </div>

            <!-- Open-Sky Character Speech Bubble -->
            <div id="speechBox" class="hidden pointer-events-none absolute ${w.bubblePos} z-20" style="transform-origin: 0% 78%;">
              <div class="relative px-2.5 py-2 rounded-2xl text-[11px] font-extrabold text-slate-900 leading-snug break-keep" style="background:#FFFDF7; border:1.5px solid ${t.accent};">
                <span id="speechText" class="block"></span>
                <svg class="absolute -left-[8px] bottom-2.5 w-3 h-3.5 overflow-visible" viewBox="0 0 12 14" fill="none">
                  <path d="M12 1 C7 3, 2 6, 0 10 C5 10, 9 11, 12 12 Z" fill="#FFFDF7"/>
                  <path d="M12 1 C7 3, 2 6, 0 10 C5 10, 9 11, 12 12" stroke="${t.accent}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                </svg>
              </div>
            </div>

            <!-- Title + Semester Inline Pill -->
            <div class="gsap-stagger absolute inset-x-4 bottom-2.5 flex items-end justify-between gap-2 z-10">
              <div>
                <div class="text-[9.5px] font-extrabold tracking-[0.18em] uppercase" style="color:${t.heroAccent};">${w.engSub}</div>
                <h1 class="text-[22px] font-black tracking-tight text-[#FFFDF7] leading-tight mt-0.5">아마수학</h1>
              </div>
              <div class="inline-flex p-0.5 rounded-full backdrop-blur-md" style="background:rgba(20,35,62,0.56); border:1px solid rgba(255,255,255,0.28);">
                <button type="button" data-action="setSem" data-sem="2-1" class="px-2.5 py-1 rounded-full text-[10.5px] font-black" style="${state.semester === '2-1' ? `background:${t.heroAccent}; color:#0F172A;` : 'color:#E2E8F0;'}">2-1학기</button>
                <button type="button" data-action="setSem" data-sem="2-2" class="px-2.5 py-1 rounded-full text-[10.5px] font-black" style="${state.semester === '2-2' ? `background:${t.heroAccent}; color:#0F172A;` : 'color:#E2E8F0;'}">2-2학기</button>
              </div>
            </div>
          </div>

          <!-- BODY AREA (Fluid dvh-Proportional Stack — Zero Clip on 402px & Balanced Bottom on Tall Screens) -->
          <div class="home-body flex-1 px-4 pt-[clamp(6px,1.2dvh,12px)] pb-[max(clamp(16px,3dvh,26px),env(safe-area-inset-bottom))] flex flex-col gap-[clamp(8px,1.6dvh,14px)]">
            <!-- 6-Segment Progress Rail + Treasure -->
            <div class="gsap-stagger flex items-center gap-1.5">
              ${semMissions.map((m, i) => {
                const done = getStageStat(m.id).clears > 0;
                const prog = state.stageProgress[m.id];
                const inP = !!(prog && prog.done > 0 && prog.done < prog.total);
                const barCol = done ? '#10B981' : (inP ? '#F59E0B' : (i === selIdx ? t.accent : '#CBD5E1'));
                return `<div class="h-1.5 flex-1 rounded-full transition-all" style="background:${barCol};"></div>`;
              }).join('')}
              <button type="button" data-action="openAttend" class="ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-black whitespace-nowrap tabular" style="background:${attendance.checkedToday ? '#FEF9C3' : '#FFFBEB'}; border:1.5px solid #F59E0B; color:#92400E;">${SMILE_MINI_SVG}<span>${attendance.checkedToday ? `출석 ${attendance.monthCount}일` : '출석체크!'}</span></button>
              <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[9.5px] font-black whitespace-nowrap tabular" data-home-stars title="오늘의 20문제와 아케이드에서 모은 별" aria-label="모은 별 ${starTotal}개" style="background:#FFFBEB; border:1px solid #F59E0B; color:#92400E;">★ ${starTotal}</span>
              <button type="button" data-action="treasure" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-extrabold whitespace-nowrap tabular" style="background:${t.panel}; border:1px solid ${t.panelBorder}; color:${t.accent};">${UI_ICONS.gift}<span>보물 ${totalDoneCount}/${ALL_MISSIONS.length}</span></button>
            </div>

            ${(() => {
              const inProg = dailyStatus.progress > 0;
              const doneToday = !inProg && dailyStatus.done;
              const diagDone = dailyStatus.diagnosed;
              const pillTxt = doneToday ? '오늘 완료!' : (inProg ? `진행 중 (${dailyStatus.progress}/20)` : (diagDone ? '맞춤 처방' : '매일 루틴'));
              const rightTag = doneToday ? (todayReward ? '스마일 획득' : '학습 기록 저장') : (inProg ? '이어 풀기' : '20문제');
              const descTxt = doneToday
                ? (todayReward
                    ? `출석 스마일과 별 ${todayReward.stars}개를 저장했어요. 보상은 하루 한 번만 받을 수 있어요.`
                    : '오늘의 학습 기록을 저장했어요. 같은 날 다시 풀어도 중복 집계되지 않아요.')
                : (inProg
                    ? `오늘 풀던 ${dailyStatus.progress + 1}번 문제부터 바로 이어서 진행할 수 있어요.`
                    : (diagDone
                        ? '6대 영역(문해력 포함) 정밀 진단 결과를 반영해 매일 자동으로 조합해요.'
                        : '버튼 한 번으로 초2 핵심 문제를 자동 출제해요. 학부모 설정에서 18문항 진단 가능!'));
              const ctaLabel = doneToday ? '오늘의 20문제 한 세트 더 풀기' : (inProg ? `오늘의 20문제 이어하기 (${dailyStatus.progress}/20)` : '오늘의 20문제 시작하기');
              const ctaWord = doneToday ? '다시' : (inProg ? '계속' : '출발');

              const theme = doneToday
                ? { bg:'#F0F9FF', border:'#0EA5E9', badgeBg:'#E0F2FE', ink:'#0369A1', cta:'#1E3A5F' }
                : (inProg
                    ? { bg:'#FFFBEB', border:'#F59E0B', badgeBg:'#FEF3C7', ink:'#92400E', cta:'#B45309' }
                    : { bg:'#ECFDF5', border:'#10B981', badgeBg:'#D1FAE5', ink:'#065F46', cta:'#047857' });

              return `
                <div data-daily-state="${inProg ? 'resume' : (doneToday ? 'complete' : 'start')}" class="gsap-stagger rounded-2xl flex flex-col"
                     style="padding:clamp(12px,1.9dvh,16px); gap:clamp(9px,1.5dvh,12px); background:${theme.bg}; border:2px solid ${theme.border};">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                         style="background:${theme.badgeBg}; border:1.5px solid ${theme.border}; color:${theme.ink};">
                      <svg width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                      </svg>
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center justify-between gap-1">
                        <span class="inline-flex items-center gap-1 text-[10px] font-black tracking-wider flex-wrap" style="color:${theme.ink};">
                          <span class="live-dot w-1.5 h-1.5 rounded-full" style="background:${theme.border};"></span>
                          <span>${pillTxt}</span><span class="opacity-60">·</span><span>정답 자동 넘김</span>
                        </span>
                        <span class="tabular inline-flex items-center shrink-0 whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-black"
                              style="background:${theme.badgeBg}; border:1.5px solid ${theme.border}; color:${theme.ink};">${rightTag}</span>
                      </div>
                      <div class="text-[17px] font-black text-slate-900 leading-tight mt-0.5 truncate">오늘의 20문제</div>
                      <div class="text-[11.5px] font-bold mt-0.5 leading-snug break-keep" style="color:${theme.ink};">${descTxt}</div>
                    </div>
                  </div>
                  <a href="daily.html?mode=daily"
                     class="cta-crafted w-full gap-2 px-3.5 py-2.5 rounded-xl flex items-center justify-between text-[14px] font-black text-white"
                     style="background:${theme.cta}; text-decoration:none;">
                    <span class="tabular">${ctaLabel}</span>
                    <span class="inline-flex items-center gap-1 shrink-0"><span>${ctaWord}</span>${UI_ICONS.arrowRight}</span>
                  </a>
                </div>
              `;
            })()}

            <!-- MULTIPLICATION ARCADE BANNER (1-Line Entry to arcade.html) -->
            ${(() => {
              return `
                <a href="arcade.html" class="gsap-stagger w-full px-3.5 py-2.5 rounded-2xl flex items-center justify-between gap-2.5 text-left" style="background:#FFFBEB; border:2px solid #F59E0B; text-decoration:none;">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style="background:#FEF3C7; border:1.5px solid #F59E0B; color:#B45309;">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15.5" cy="11" r="1" fill="currentColor"/><circle cx="18" cy="13" r="1" fill="currentColor"/></svg>
                    </div>
                    <div class="min-w-0 leading-tight">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="text-[13px] font-black text-slate-900">구구단 아케이드</span>
                        <span class="tabular px-1.5 py-0.5 rounded-full text-[10px] font-black" style="background:#FEF3C7; color:#92400E;">★ ${arcStars}/72</span>
                      </div>
                      <div class="text-[11px] font-bold truncate mt-0.5" style="color:#92400E;">풍선 팡팡 · 레이저 캐논 · 3차선 레이싱</div>
                    </div>
                  </div>
                  <span class="px-2.5 py-1.5 rounded-xl text-[11.5px] font-black text-white shrink-0 inline-flex items-center gap-1" style="background:#D97706;">
                    <span>놀기</span>${UI_ICONS.arrowRight}
                  </span>
                </a>
              `;
            })()}

            <div class="flex items-center justify-between pt-1.5 px-0.5">
              <span class="text-[12px] font-black text-slate-700">영역별 단계 학습</span>
              <span class="text-[11px] font-bold text-slate-500 tabular">${state.semester === '2-1' ? '2-1학기' : '2-2학기'} · 6개 영역 + 문해력</span>
            </div>

            <!-- Six stages in two columns, with the existing literacy card beneath -->
            <div class="grid grid-cols-2 gap-[clamp(8px,1.4dvh,12px)]">
              ${semMissions.map((m, idx) => {
                const mc = MISSION_COLORS[m.id];
                const st = getStageStat(m.id);
                const tr = getEffectiveTier(m.id);
                const prog = state.stageProgress[m.id];
                const isInProg = !!(prog && prog.done > 0 && prog.done < prog.total);
                const isDone = st.clears > 0;
                const isNext = idx === nextTodoIdx && !isInProg;
                const cardBg = isInProg ? '#FFFBEB' : (isDone ? '#F0FDF4' : (isNext ? '#EFF6FF' : t.tileBg));
                const cardBorder = isInProg ? '#F59E0B' : (isDone ? '#34D399' : (isNext ? t.accent : t.panelBorder));
                const barCol = isInProg ? '#F59E0B' : (isDone ? '#10B981' : (isNext ? t.accent : mc.accent));
                const statusColor = isInProg ? '#D97706' : (isDone ? '#059669' : (isNext ? t.accent : t.muted));
                const statusLabel = isInProg ? `진행 중 ${prog.done}/${prog.total}` : (isDone ? `✓ 완료 · LV.${tr}` : (isNext ? '→ 다음 차례' : `LV.${tr}`));
                return `
                  <button type="button" data-action="tile" data-midx="${idx}" class="gsap-stagger quest-card relative py-[clamp(8px,1.5dvh,13px)] pl-3.5 pr-3 rounded-2xl flex items-center text-left overflow-hidden" style="padding-left:14px; padding-right:12px; background:${cardBg}; border:${isInProg || isNext ? '1.5px' : '1px'} solid ${cardBorder};">
                    <span class="absolute left-0 inset-y-2.5 w-[3.5px] rounded-r-full" style="background:${barCol};"></span>
                    <div class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style="margin-right:9px; background:${mc.glow}; border:1px solid ${mc.accent}44;">
                      ${missionVectorSvg(m.id, 'w-5 h-5')}
                    </div>
                    <div class="min-w-0 flex-1 leading-tight">
                      <span class="tabular text-[9.5px] font-extrabold block" style="color:${statusColor};"><span class="whitespace-nowrap">STAGE ${m.num}</span> <span class="whitespace-nowrap">· ${statusLabel}</span></span>
                      <div class="text-[11.5px] font-black text-slate-900 break-keep mt-0.5">${m.short}</div>
                    </div>
                  </button>
                `;
              }).join('')}
              ${(() => {
                return `
                  <a href="daily.html?mode=literacy" class="gsap-stagger quest-card col-span-2 relative py-3 pl-3.5 pr-3 rounded-2xl flex items-center justify-between gap-2 text-left overflow-hidden" style="background:#F5F3FF; border:1.5px solid #8B5CF6; text-decoration:none;">
                    <span class="absolute left-0 inset-y-2.5 w-[3.5px] rounded-r-full" style="background:#7C3AED;"></span>
                    <div class="flex items-center gap-2.5 min-w-0">
                      <div class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" aria-hidden="true" style="background:#EDE9FE; border:1px solid #C4B5FD; color:#5B21B6;">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                      </div>
                      <div class="min-w-0 leading-tight">
                        <span class="tabular text-[9.5px] font-extrabold block whitespace-nowrap" style="color:#6D28D9;">문장제 집중 · LV.${literacyStatus.lv} · 10문제</span>
                        <div class="text-[12.5px] font-black text-slate-900 whitespace-nowrap mt-0.5">수학 문해력 집중</div>
                        <div class="text-[10.5px] font-bold truncate mt-0.5" style="color:#5B21B6;">비교 · 역산 · 2단계 조건 · 함정 찾기</div>
                      </div>
                    </div>
                    <span class="px-2.5 py-1.5 rounded-xl text-[11px] font-black text-white shrink-0 whitespace-nowrap inline-flex items-center gap-1" style="background:#6D28D9;">
                      <span>${literacyStatus.progress ? `이어하기 (${literacyStatus.progress}/10)` : (literacyStatus.setsDone > 0 ? '한 세트 더' : '풀기')}</span>${UI_ICONS.arrowRight}
                    </span>
                  </a>
                `;
              })()}
            </div>

            <!-- Bottom Secret Message Strip (Bright Card) -->
            <button type="button" data-action="note" class="gsap-stagger letter-strip mt-[clamp(2px,0.6dvh,5px)] w-full px-3 py-[clamp(9px,1.3dvh,12px)] rounded-xl flex items-center justify-between gap-2 text-left hover:border-slate-500" style="background:${t.panel}; border:1px solid ${t.panelBorder};">
              <div class="flex items-center gap-2 min-w-0">
                <span class="w-6 h-6 rounded-lg flex items-center justify-center shrink-0" style="margin-right:8px; background:#F1F5F9; color:${t.accent};">${UI_ICONS.plane}</span>
                <span class="text-[11.5px] font-bold text-slate-800 truncate">${w.noteText}</span>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="live-dot w-1.5 h-1.5 rounded-full" style="background:${t.accent};"></span>
                <span style="color:${t.muted};">${UI_ICONS.chevronRight}</span>
              </div>
            </button>
          </div>

                              <!-- Sheet A: Daily Attendance Smile Sticker Board -->
          <div id="attendBackdrop" data-action="closeAttend" class="hidden absolute inset-0 z-30 flex items-end p-3.5" style="background:rgba(15,23,42,0.52); backdrop-filter:blur(3px);">
            ${(() => {
              const att = attendance;
              const now = new Date();
              const year = now.getFullYear(), month = now.getMonth(), todayDate = now.getDate();
              const firstDay = new Date(year, month, 1).getDay();
              const daysInMonth = new Date(year, month + 1, 0).getDate();
              const cells = [];
              for (let i = 0; i < firstDay; i++) cells.push({ empty: true });
              for (let d = 1; d <= daysInMonth; d++) {
                const key = `${year}-${pad2(month + 1)}-${pad2(d)}`;
                cells.push({ day: d, key, stamped: att.set.has(key), isToday: d === todayDate });
              }
              return `
                <div id="attendCard" class="w-full max-h-[86vh] rounded-2xl flex flex-col overflow-hidden" style="background:#FFFDF7; border:2px solid #F59E0B; color:#0F172A;">
                  <div class="shrink-0 flex items-center justify-between" style="padding:14px 16px 12px 16px; background:#FEF9C3; border-bottom:1.5px solid #FDE047;">
                    <div class="flex items-center gap-2">
                      ${SMILE_STICKER_SVG}
                      <div>
                        <div class="text-[9.5px] font-extrabold tracking-[0.14em] uppercase" style="color:#B45309;">DAILY SMILE STICKERS · ${year}년 ${month + 1}월</div>
                        <div class="text-[14.5px] font-black text-slate-900">매일 출석 스마일 스티커판</div>
                      </div>
                    </div>
                    <button type="button" data-action="closeAttend" class="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-[11px] font-bold text-amber-900">닫기</button>
                  </div>
                  <div class="flex-1 overflow-y-auto flex flex-col gap-3" style="padding:12px 16px 16px 16px; -webkit-overflow-scrolling:touch;">
                    <div class="grid grid-cols-3 gap-2 text-center tabular">
                      <div class="p-2 rounded-xl bg-white border border-amber-200">
                        <div class="text-[10px] font-bold text-slate-500">연속 출석</div>
                        <div class="text-sm font-black mt-0.5" style="color:#D97706;">${att.streak}일째</div>
                      </div>
                      <div class="p-2 rounded-xl bg-white border border-amber-200">
                        <div class="text-[10px] font-bold text-slate-500">이번 달 스티커</div>
                        <div class="text-sm font-black text-emerald-700 mt-0.5">${att.monthCount}개</div>
                      </div>
                      <div class="p-2 rounded-xl bg-white border border-amber-200">
                        <div class="text-[10px] font-bold text-slate-500">총 누적 출석</div>
                        <div class="text-sm font-black text-slate-900 mt-0.5">${att.totalCount}일</div>
                      </div>
                    </div>

                    <!-- 5-Tier Sticker Legend (4 Accuracy Tiers + Under 5 Problems Sprout) -->
                    <div class="grid grid-cols-5 gap-1 text-center">
                      ${['perfect', 'great', 'good', 'try', 'sprout'].map(tk => {
                        const m = STICKER_META[tk];
                        return `<div class="p-1 rounded-xl" style="background:${m.bg}; border:1px solid ${m.border};">
                          ${renderSmileStickerSvg(tk, 'w-5 h-5')}
                          <div class="text-[8.5px] font-black mt-0.5 tabular leading-tight" style="color:${m.text};">${m.label}</div>
                        </div>`;
                      }).join('')}
                    </div>

                    <!-- Today's Accuracy & Minimum Problems Preview -->
                    ${todayReward ? '' : `<div class="px-3 py-2 rounded-xl bg-white border border-amber-200 flex items-center justify-between gap-2 text-[11px] font-bold tabular">
                      <span class="text-slate-600 shrink-0">오늘 풀이 (${att.todayInfo.solved}문제)</span>
                      <span class="text-right" style="color:${STICKER_META[att.todayInfo.tier].text}; font-weight:900;">
                        ${att.todayInfo.solved >= MIN_DAILY_STICKER_Q
                          ? `${att.todayInfo.pct}점 → ${STICKER_META[att.todayInfo.tier].name}`
                          : `새싹 스마일 (${MIN_DAILY_STICKER_Q - att.todayInfo.solved}문제 더 풀면 점수 스티커!)`}
                      </span>
                    </div>`}

                    <!-- Monthly Calendar Smile Sticker Grid -->
                    <div class="p-2.5 rounded-2xl bg-white border border-amber-200">
                      <div class="grid grid-cols-7 gap-1 text-center text-[10px] font-black text-slate-400 mb-1.5">
                        <span class="text-rose-500">일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span class="text-sky-600">토</span>
                      </div>
                      <div class="grid grid-cols-7 gap-1">
                        ${cells.map(c => {
                          if (c.empty) return `<div class="h-10"></div>`;
                          if (c.isToday && !c.stamped) {
                            return `<button type="button" data-action="stampToday" class="h-10 rounded-xl flex flex-col items-center justify-center tabular" style="background:#FEF3C7; border:2px dashed #D97706;">
                              <span class="text-[10px] font-black" style="color:#B45309;">${c.day}</span>
                              <span class="text-[8.5px] font-black" style="color:#D97706;">터치!</span>
                            </button>`;
                          }
                          const tierKey = getAttendanceStickerTier(c.key, dailyStatus.rewards);
                          const meta = STICKER_META[tierKey] || STICKER_META.great;
                          return `<div class="h-10 rounded-xl flex flex-col items-center justify-center tabular" style="background:${c.stamped ? meta.bg : '#F8FAFC'}; border:${c.isToday ? `2px solid ${meta.border}` : (c.stamped ? `1px solid ${meta.border}` : '1px solid #F1F5F9')};">
                            ${c.stamped ? renderSmileStickerSvg(tierKey, 'w-6 h-6') : `<span class="text-[10.5px] font-bold text-slate-400">${c.day}</span>`}
                          </div>`;
                        }).join('')}
                      </div>
                    </div>

                    ${att.checkedToday ? `
                      <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-center text-[11.5px] font-black text-emerald-700">
                        ✓ 오늘 ‘${STICKER_META[getAttendanceStickerTier(att.todayKey, dailyStatus.rewards, att.todayInfo.tier)].name}’ 붙이기 완료! ${todayReward ? '오늘의 20문제 완주 보상이에요.' : '(문제를 더 풀면 점수에 맞춰 자동 변경돼요)'}
                      </div>
                    ` : `
                      <button type="button" data-action="stampToday" class="w-full py-3 rounded-xl text-[13.5px] font-black text-white flex items-center justify-center gap-1.5" style="background:#D97706;">
                        <span>오늘 ${STICKER_META[att.todayInfo.tier].name} 붙이기!</span>
                      </button>
                    `}
                  </div>
                </div>
              `;
            })()}
          </div>

          <!-- Sheet 0: Explorer Companion Picker -->
          <div id="compBackdrop" data-action="closeCompanions" class="hidden absolute inset-0 z-30 flex items-end p-3.5" style="background:rgba(15,23,42,0.52); backdrop-filter:blur(3px);">
            <div id="compCard" class="w-full rounded-2xl p-4 flex flex-col gap-3" style="background:#FFFFFF; border:1.5px solid ${t.accent}; color:#0F172A;">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-[9.5px] font-extrabold tracking-[0.14em] uppercase" style="color:${t.accent};">EXPLORER PARTNER</div>
                  <div class="text-[14.5px] font-black text-slate-900">함께 탐험할 캐릭터를 골라봐!</div>
                </div>
                <button type="button" data-action="closeCompanions" class="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-300 text-[11px] font-bold text-slate-700">닫기</button>
              </div>
              <div class="grid grid-cols-3 gap-2">
                ${Object.keys(COMPANIONS).map(key => {
                  const c = COMPANIONS[key];
                  const active = state.companion === c.id;
                  return `
                    <button type="button" data-action="setCompanion" data-comp="${c.id}" class="p-2 rounded-2xl flex flex-col items-center gap-1.5 text-center" style="background:${active ? '#EFF6FF' : '#F8FAFC'}; border:${active ? `2px solid ${t.accent}` : '1px solid #E2E8F0'};">
                      <img src="${c.thumb}" alt="${c.name}" class="w-16 h-16 rounded-full object-cover border-2" style="object-position:${c.avatarPos}; border-color:${active ? t.accent : '#CBD5E1'};" />
                      <div class="leading-tight">
                        <div class="text-[12px] font-black text-slate-900">${c.name}</div>
                        <div class="text-[9.5px] font-bold text-slate-500">${c.role}</div>
                      </div>
                      <span class="px-2 py-0.5 rounded-full text-[9px] font-black" style="${active ? `background:${t.accent}; color:#FFFFFF;` : 'background:#E2E8F0; color:#475569;'}">${active ? '선택됨' : '선택'}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <!-- Sheet 1: Secret Letter -->
          <div id="letterBackdrop" data-action="closeNote" class="hidden absolute inset-0 z-30 flex items-end p-3.5" style="background:rgba(4,8,18,0.68); backdrop-filter:blur(3px);">
            <div id="letterCard" class="w-full rounded-2xl p-4 flex flex-col gap-3" style="background:#FCF9F2; border:1.5px solid ${t.accent}; color:#0F172A;">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="w-7 h-7 rounded-xl flex items-center justify-center" style="background:${t.headerBg}; color:${t.heroAccent};">${UI_ICONS.plane}</span>
                  <div>
                    <div class="text-[9.5px] font-extrabold tracking-[0.14em] uppercase text-slate-400">SECRET MESSAGE</div>
                    <div class="text-[13px] font-black text-slate-900">엄마·아빠의 비밀 응원 편지</div>
                  </div>
                </div>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-black" style="background:${t.headerBg}; color:${t.heroAccent};">★ 도착</span>
              </div>
              <p class="text-[12.5px] font-bold text-slate-700 leading-relaxed bg-white rounded-xl p-3 border border-slate-200">“${state.secretMsg}”</p>
              <button type="button" data-action="closeNote" class="w-full py-2.5 rounded-xl text-[12.5px] font-black" style="background:${t.headerBg}; color:#FFFFFF;">응원 받고 탐험 계속하기</button>
            </div>
          </div>

          <!-- Sheet 2: Treasure & Badge Collection (Bright Card) -->
          <div id="treasureBackdrop" data-action="closeTreasure" class="hidden absolute inset-0 z-30 flex items-end p-3.5" style="background:rgba(15,23,42,0.5); backdrop-filter:blur(3px);">
            <div id="treasureCard" class="w-full max-h-[82vh] rounded-2xl flex flex-col overflow-hidden" style="background:#FFFFFF; border:1.5px solid ${t.accent}; color:#0F172A;">
              <div class="flex items-center justify-between shrink-0" style="padding:14px 16px 12px 16px; background:#FFFFFF; border-bottom:1px solid #E2E8F0;">
                <div>
                  <div class="text-[9.5px] font-extrabold tracking-[0.14em] uppercase" style="color:${t.accent};">EXPLORER BADGES · 2-1 &amp; 2-2</div>
                  <div class="text-[14px] font-black text-slate-900">보물 배지 도감 (${totalDoneCount}/${ALL_MISSIONS.length} 획득)</div>
                </div>
                <button type="button" data-action="closeTreasure" class="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-300 text-[11px] font-bold text-slate-700">닫기</button>
              </div>
              <div class="flex-1 overflow-y-auto" style="padding:12px 16px 16px 16px; -webkit-overflow-scrolling:touch;">
                <div class="grid grid-cols-1 gap-1.5">
                ${ALL_MISSIONS.map(m => {
                  const st = getStageStat(m.id);
                  const unlocked = st.clears > 0;
                  return `
                    <div class="flex items-center justify-between p-2 rounded-xl border" style="background:${unlocked ? '#F0FDF4' : '#F8FAFC'}; border-color:${unlocked ? '#34D399' : '#E2E8F0'};">
                      <div class="flex items-center gap-2.5">
                        <div class="w-8 h-8 rounded-lg flex items-center justify-center bg-white border border-slate-200" style="margin-right:8px;">${missionVectorSvg(m.id, 'w-5 h-5')}</div>
                        <div>
                          <div class="text-[11.5px] font-black text-slate-900">${m.badge}</div>
                          <div class="text-[10px] text-slate-500">STAGE ${m.num} · ${m.name}</div>
                        </div>
                      </div>
                      <span class="tabular text-[10px] font-black ${unlocked ? 'text-emerald-700' : 'text-slate-400'}">${unlocked ? `LV.${st.tier} (${st.clears}회)` : '잠김'}</span>
                    </div>
                  `;
                }).join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- Sheet 3: Parent Briefing — Korean Red-Pencil Graded Exam Sheet Style! -->
          <div id="parentBackdrop" data-action="closeParent" class="hidden absolute inset-0 z-30 flex items-end p-3.5" style="background:rgba(15,23,42,0.52); backdrop-filter:blur(3px);">
            <div id="parentCard" class="w-full max-h-[86vh] rounded-2xl flex flex-col overflow-hidden" style="background:#FFFDF9; border:2px solid #CBD5E1; color:#0F172A;">
              <div class="shrink-0 flex flex-col gap-2.5" style="padding:14px 16px 12px 16px; background:#FFFDF9; border-bottom:1px solid #E2E8F0;">
              <div class="flex items-center justify-between gap-2 pb-2" style="border-bottom:2px double #334155;">
                <div class="min-w-0 break-keep">
                  <div class="text-[9.5px] font-extrabold tracking-[0.14em] uppercase text-slate-500">초2 수학 채점지 · PARENT BRIEFING</div>
                  <div class="text-[15px] font-black text-slate-900">학부모 채점 리포트 &amp; 오답 노트</div>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  ${accuracy === null ? '<span class="px-2 py-1 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-bold">풀이 전</span>' : `<div class="relative px-2 py-0.5 text-center whitespace-nowrap" style="transform:rotate(-6deg);">
                    <div class="tabular text-[18px] font-black leading-none" style="color:#DC2626;">${accuracy}점</div>
                    <svg class="w-12 h-2 mx-auto" viewBox="0 0 60 8" fill="none"><path d="M2 3 C20 1, 40 2, 58 3 M5 6 C22 5, 38 6, 55 6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round"/></svg>
                  </div>`}
                  <button type="button" data-action="closeParent" class="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-300 text-[11px] font-bold text-slate-700">닫기</button>
                </div>
              </div>

              <!-- 2-Tab Bar -->
              <div class="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200">
                <button type="button" data-action="setParentTab" data-tab="report" class="py-1.5 rounded-lg text-[11.5px] font-black" style="${state.parentTab === 'report' ? 'background:#DC2626; color:#FFFFFF;' : 'color:#475569;'}">수준 분석 · 오답 (${state.wrongLog.length})</button>
                <button type="button" data-action="setParentTab" data-tab="settings" class="py-1.5 rounded-lg text-[11.5px] font-black" style="${state.parentTab === 'settings' ? `background:${t.headerBg}; color:#FFFFFF;` : 'color:#475569;'}">설정 · 응원 편지</button>
              </div>
              </div>
              <div class="parent-report-scroll flex-1 overflow-y-auto flex flex-col gap-3" style="padding:12px 16px 16px 16px; -webkit-overflow-scrolling:touch;">

              ${state.parentTab === 'report' ? (() => {
                const counts = {};
                const diag = computeParentDiagnosis();
                state.wrongLog.filter(x => diag.completedTiers.has(x.mid)).forEach(x => { counts[x.stageName] = (counts[x.stageName] || 0) + 1; });
                const topWeak = Object.keys(counts).map(key => [key, counts[key]]).sort((a, b) => b[1] - a[1])[0];
                const redStarSvg = `<svg class="w-6 h-6 shrink-0" viewBox="0 0 28 28" fill="none" style="transform:rotate(-8deg);"><path d="M14 2.8 L17.3 9.9 L25 10.8 L19.2 16.1 L20.8 23.8 L14 19.9 L7.2 23.8 L8.8 16.1 L3 10.8 L10.7 9.9 Z" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/><path d="M14 4.2 L16.8 10.3 L23.5 11.1 L18.4 15.8 L19.8 22.4 L14 19 L8.2 22.4 L9.6 15.8 L4.5 11.1 L11.2 10.3 Z" stroke="#EF4444" stroke-width="0.9" stroke-linejoin="round" opacity="0.65"/></svg>`;
                return `
                  <div class="p-3 rounded-xl space-y-2" style="background:#EFF6FF; border:1.5px solid #93C5FD;">
                    <div class="text-[13px] font-black" style="color:#1E3A8A;">6대 영역 정밀 진단 <span class="text-[11px]">· 18문항</span></div>
                    <p class="text-[11px] font-bold text-slate-700 leading-snug break-keep" style="margin:0;">${dailyStatus.diagnosed ? '진단 결과가 오늘의 20문제에 반영됐어요.' : '수학 문해력을 포함한 6대 영역을 살피고 오늘의 20문제에 반영해요.'}</p>
                    ${dailyStatus.diagnosed ? `
                      <div class="grid grid-cols-2 gap-1.5">
                        <a href="daily.html?mode=report" class="py-2.5 rounded-xl text-[11.5px] font-black text-white text-center" style="background:#1E3A5F; text-decoration:none;">정밀 진단 결과</a>
                        <a href="daily.html?mode=diag" class="py-2.5 rounded-xl text-[11.5px] font-black text-center" style="background:#FFFFFF; border:1.5px solid #93C5FD; color:#1E40AF; text-decoration:none;">다시 진단</a>
                      </div>` : `<a href="daily.html?mode=diag" class="block w-full py-2.5 rounded-xl text-[12px] font-black text-white text-center" style="background:#1E3A5F; text-decoration:none;">정밀 진단 시작</a>`}
                  </div>

                  <!-- Overall Level Diagnosis Card -->
                  <div class="p-3 rounded-xl bg-white border border-slate-300 space-y-2">
                    <div class="flex items-center justify-between gap-2">
                      <div class="text-[10px] font-extrabold text-slate-500">초2 수학 풀이 기록</div>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-slate-100 text-slate-700 whitespace-nowrap">${diag.stageBadge}</span>
                    </div>
                    <div class="text-[14.5px] font-black text-slate-900 leading-tight">${diag.stageTitle}</div>
                    <p class="text-[11px] font-bold text-slate-600 leading-snug break-keep" style="margin:0;">${diag.stageComment}</p>
                    ${diag.bestDomain || diag.focusDomain ? `
                      <div class="flex flex-wrap items-center justify-between gap-2 pt-1 text-[10.5px] font-bold" style="border-top:1px dashed #E2E8F0;">
                        ${diag.bestDomain ? `<span class="text-emerald-700">완료 난이도가 높은 영역: ${diag.bestDomain.name} (LV.${diag.bestDomain.avgTier.toFixed(1)})</span>` : ''}
                        ${diag.focusDomain ? `<span class="text-rose-600">오답 복습 추천: ${diag.focusDomain.name}</span>` : ''}
                      </div>
                    ` : ''}
                  </div>

                  <div class="grid grid-cols-3 gap-2 text-center tabular">
                    <div class="p-2 rounded-xl bg-white border border-slate-200">
                      <div class="text-[10px] text-slate-500 font-bold">완료 스테이지</div>
                      <div class="text-sm font-black text-emerald-700 mt-0.5">${totalDoneCount} / ${ALL_MISSIONS.length}</div>
                    </div>
                    <div class="p-2 rounded-xl bg-white border border-slate-200">
                      <div class="text-[10px] text-slate-500 font-bold">맞힌 문제</div>
                      <div class="text-sm font-black text-slate-900 mt-0.5">${state.solvedTotal} / ${state.attemptsTotal}</div>
                    </div>
                    <div class="p-2 rounded-xl bg-white border border-slate-200">
                      <div class="text-[10px] text-slate-500 font-bold">정확도</div>
                      <div class="text-sm font-black mt-0.5" style="color:${accuracy === null ? '#475569' : '#DC2626'};">${accuracy === null ? '기록 없음' : `${accuracy}%`}</div>
                    </div>
                  </div>

                  <!-- 5-Domain Achievement Breakdown -->
                  <div class="p-3 rounded-xl bg-white border border-slate-200 space-y-2">
                    <div class="flex items-center justify-between">
                      <span class="text-[11px] font-black text-slate-800">초2 수학 5대 영역별 성취도</span>
                      <button type="button" data-action="toggleLevelGuide" class="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-600">${state.showLevelGuide ? '기준표 닫기' : 'LV.1~5 기준표'}</button>
                    </div>
                    ${state.showLevelGuide ? `
                      <div class="p-2 rounded-lg bg-slate-50 border border-slate-200 space-y-1 text-[10px]">
                        ${LEVEL_GUIDE.map(g => `
                          <div class="flex items-start gap-1.5">
                            <span class="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-black text-slate-800 shrink-0 tabular">LV.${g.lv} ${g.name}</span>
                            <div class="min-w-0 leading-snug"><b class="text-slate-800">${g.ref}</b> <span class="text-slate-500">— ${g.desc}</span></div>
                          </div>
                        `).join('')}
                      </div>
                    ` : ''}
                    <div class="space-y-1.5">
                      ${diag.domainStats.map(d => {
                        const barColor = !d.evaluatedCount ? '#475569' : (d.avgTier >= 4 ? '#7C3AED' : (d.avgTier >= 3 ? '#047857' : (d.avgTier >= 2 ? '#0369A1' : '#B45309')));
                        const lvLabel = d.evaluatedCount ? `완료 평균 LV.${d.avgTier.toFixed(1)}` : '평가 보류';
                        return `
                          <div class="space-y-0.5">
                            <div class="flex items-center justify-between text-[10.5px] font-bold tabular">
                              <span class="text-slate-700">${d.name} <span class="text-slate-500">(${d.evaluatedCount}/${d.totalCount})</span></span>
                              <span style="color:${barColor}; font-weight:900;">${lvLabel}${d.wrongs ? ` · 오답 ${d.wrongs}` : ''}</span>
                            </div>
                            <div class="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                              <div class="h-full rounded-full" style="width:${d.evaluatedCount ? Math.round(d.avgTier / 5 * 100) : 0}%; background:${barColor};"></div>
                            </div>
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>

                  <!-- Weakness Focus Banner -->
                  <div class="px-3 py-2 rounded-xl border text-[11px] font-bold flex items-center justify-between gap-2" style="background:${topWeak ? '#FEF2F2' : '#F0FDF4'}; border-color:${topWeak ? '#FECACA' : '#BBF7D0'}; color:${topWeak ? '#B91C1C' : '#047857'};">
                    <span>${topWeak ? `★ 집중 복습 단원: ${topWeak[0]} (${topWeak[1]}문제 틀림)` : (state.attemptsTotal ? (state.wrongLog.length ? '아래에서 기록된 오답을 볼 수 있어요.' : '기록된 오답이 없어요.') : '아직 푼 문제가 없어요.')}</span>
                    <span class="tabular text-[10px] font-black shrink-0">총 ${state.wrongLog.length}문제</span>
                  </div>

                  <!-- Wrong Problems Exam Paper List (Only Wrong Problems, Full Question Text + Red Star) -->
                  <div class="rounded-xl bg-white border border-slate-300 overflow-hidden">
                    ${state.wrongLog.length === 0
                      ? `<div class="p-5 text-center text-[11.5px] font-bold text-slate-400">틀린 문제가 생기면 빨간 별표(★)와 함께 문제 전체가 여기에 기록돼요!</div>`
                      : state.wrongLog.map((item, idx) => `
                        <div class="p-3 flex flex-col gap-1.5" style="border-bottom:1px solid #E2E8F0; background:${idx % 2 === 0 ? '#FFFFFF' : '#FFFDF9'};">
                          <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-1.5 min-w-0">
                              ${redStarSvg}
                              <span class="tabular text-[11.5px] font-black" style="color:#DC2626;">${pad2(idx + 1)}번</span>
                              <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-black">${item.stageName}</span>
                              <span class="text-[10px] font-bold text-slate-400">LV.${item.tier} · ${item.time}</span>
                            </div>
                            <button type="button" data-action="practiceWrong" data-mid="${item.mid}" class="shrink-0 px-2 py-1 rounded-lg text-[10px] font-black" style="background:#FEF2F2; border:1px solid #FCA5A5; color:#B91C1C;">이 단원 다시 연습</button>
                          </div>
                          <div class="text-[12.5px] font-black text-slate-900 leading-snug break-keep" style="padding-left:2px;">${item.qText}</div>
                          <div class="flex items-center gap-2 text-[11.5px] font-bold tabular" style="padding-left:2px;">
                            <span style="color:#DC2626; text-decoration:line-through;">아이 답: ${item.childAns}</span>
                            <span style="color:#DC2626; font-weight:900;">→ 정답: ${item.correctAns}</span>
                          </div>
                        </div>
                      `).join('')}
                  </div>

                  ${state.copyToast ? `<div class="text-center text-[11px] font-black text-emerald-700">${state.copyToast}</div>` : ''}

                  <div class="grid grid-cols-2 gap-2">
                    <button type="button" data-action="clearWrongLog" class="py-2 rounded-xl text-[11.5px] font-bold bg-slate-100 border border-slate-300 text-slate-700">오답 비우기</button>
                    <button type="button" data-action="copyReport" class="py-2 rounded-xl text-[11.5px] font-black text-white" style="background:${t.headerBg};">리포트 복사</button>
                  </div>
                `;
              })() : `
                <!-- Adaptive Difficulty Mode -->
                <div class="space-y-1.5">
                  <div class="flex items-center justify-between text-[11px]">
                    <span class="font-bold text-slate-700">난이도 조절 모드</span>
                    <span class="text-[10px] font-bold text-emerald-700">${state.diffMode === 'auto' ? '실력에 따라 LV.1→5 자동 상승' : `LV.${state.diffMode} (${TIER_LABELS[state.diffMode]}) 고정`}</span>
                  </div>
                  <div class="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200">
                    ${[
                      { k: 'auto', label: '자동 상승' },
                      { k: '1', label: 'LV.1 기초' },
                      { k: '2', label: 'LV.2 도전' },
                      { k: '3', label: 'LV.3 마스터' },
                      { k: '4', label: 'LV.4 심화' },
                      { k: '5', label: 'LV.5 최상위' },
                    ].map(opt => `
                      <button type="button" data-action="setDiff" data-diff="${opt.k}" class="py-1.5 rounded-lg text-[10.5px] font-black" style="${state.diffMode === opt.k ? 'background:#047857; color:#FFFFFF;' : 'color:#475569;'}">${opt.label}</button>
                    `).join('')}
                  </div>
                </div>

                <!-- Time-of-Day Theme Mode -->
                <div class="space-y-1.5">
                  <div class="flex items-center justify-between text-[11px]">
                    <span class="font-bold text-slate-700">시간대 테마 모드</span>
                    <span class="text-[10px] font-bold text-slate-500">${state.timeOverride === 'auto' ? `자동 (${w.slotLabel})` : w.slotLabel}</span>
                  </div>
                  <div class="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200">
                    ${[
                      { k: 'auto', label: '자동' },
                      { k: 'day', label: '낮' },
                      { k: 'afternoon', label: '오후' },
                      { k: 'night', label: '밤' },
                    ].map(opt => `
                      <button type="button" data-action="setTime" data-time="${opt.k}" class="py-1.5 rounded-lg text-[11px] font-black" style="${state.timeOverride === opt.k ? `background:${t.headerBg}; color:#FFFFFF;` : 'color:#475569;'}">${opt.label}</button>
                    `).join('')}
                  </div>
                </div>

                <div class="space-y-1.5">
                  <label for="parentInput" class="text-[11px] font-bold text-slate-700 block">아이에게 보낼 비밀 응원 메시지</label>
                  <textarea id="parentInput" rows="2" class="w-full rounded-xl bg-white border border-slate-300 p-2.5 text-[16px] leading-snug text-slate-900 font-medium focus:outline-none focus:border-amber-400">${state.secretMsg}</textarea>
                </div>
                ${state.confirmReset ? `
                  <div class="p-2.5 rounded-xl bg-rose-50 border border-rose-400 space-y-2">
                    <div class="text-[11px] font-bold text-rose-700 text-center">완료 기록·채점 노트를 모두 초기화할까요?</div>
                    <div class="grid grid-cols-2 gap-2">
                      <button type="button" data-action="cancelReset" class="py-2 rounded-xl text-[11.5px] font-bold bg-white border border-slate-300 text-slate-700">취소</button>
                      <button type="button" data-action="confirmResetProgress" class="py-2 rounded-xl text-[11.5px] font-black bg-rose-500 text-white">네, 초기화</button>
                    </div>
                  </div>
                ` : `
                  <div class="grid grid-cols-2 gap-2">
                    <button type="button" data-action="askResetProgress" class="py-2.5 rounded-xl text-[11.5px] font-bold bg-slate-100 border border-slate-300 text-slate-700">전체 기록 초기화</button>
                    <button type="button" data-action="saveParentMsg" class="py-2.5 rounded-xl text-[12px] font-black text-white" style="background:${t.headerBg};">편지 저장</button>
                  </div>
                `}
              `}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    /* ── 9. PLAYABLE MISSION RENDERERS (ALL 10 STAGES) ── */
    function renderNumberLineSvg(prob, pos, hops) {
      const span = Math.max(1, prob.max - prob.min);
      const toX = v => 22 + ((Math.max(prob.min, Math.min(prob.max, v)) - prob.min) / span) * 268;
      let cur = prob.start;
      const arcs = hops.map((h, idx) => {
        const x1 = toX(cur), x2 = toX(cur + h), mid = (x1 + x2) / 2;
        const isTen = h === 10, last = idx === hops.length - 1;
        const stroke = isTen ? '#A45809' : '#0369A1';
        cur += h;
        return `<path class="${last ? 'hop-arc-new' : ''}" d="M ${x1} 67 Q ${mid} ${isTen ? 8 : 45} ${x2} 67" fill="none" stroke="${stroke}" stroke-width="${isTen ? 2.8 : 1.8}" stroke-linecap="round"/>${isTen || last ? `<text x="${mid}" y="${isTen ? 29 : 50}" text-anchor="middle" font-size="13" font-weight="900" fill="${stroke}" stroke="#F0F9FF" stroke-width="3" paint-order="stroke">+${h}</text>` : ''}`;
      }).join('');
      const stepTick = span > 35 ? 10 : 5;
      const ticks = [];
      for (let v = prob.min; v <= prob.max; v++) {
        const x = toX(v), major = (v - prob.min) % stepTick === 0;
        ticks.push(`<line x1="${x}" y1="${major ? 63 : 67}" x2="${x}" y2="${major ? 74 : 71}" stroke="${major ? '#475569' : '#64748B'}" stroke-width="${major ? 1.7 : 1}"/>${major ? `<text x="${x}" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">${v}</text>` : ''}`);
      }
      const startX = toX(prob.start), curX = toX(pos), targetX = toX(prob.target), solved = pos === prob.target;
      const lineInk = solved ? '#047857' : '#0369A1';
      return `<svg viewBox="0 0 312 97" class="math-number-line" role="img" aria-label="출발 ${prob.start}, 현재 ${pos}">
        <path d="M15 67 H300 M295 62 L300 67 L295 72" stroke="#64748B" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="${startX}" y1="67" x2="${curX}" y2="67" stroke="${lineInk}" stroke-width="3" stroke-linecap="round"/>
        ${ticks.join('')}${arcs}
        <circle cx="${targetX}" cy="67" r="5.1" fill="#FEF3C7" stroke="#A45809" stroke-width="2"/>
        <circle cx="${startX}" cy="67" r="3.7" fill="#475569"/>
        <circle cx="${curX}" cy="67" r="6" fill="${lineInk}" stroke="#FFFFFF" stroke-width="2"/>
      </svg>`;
    }

    function renderClockSvg(h, m, elapsed = false) {
      const mDeg = m * 6, hDeg = ((h % 12) + m / 60) * 30;
      const nums = times(12, i => {
        const n = i + 1, rad = (n * 30 - 90) * (Math.PI / 180);
        return `<text x="${(100 + Math.cos(rad) * 62).toFixed(1)}" y="${(106 + Math.sin(rad) * 62).toFixed(1)}" text-anchor="middle" font-size="17" font-weight="800" fill="#1E293B">${n}</text>`;
      }).join('');
      const ticks = times(60, i => {
        const rad = (i * 6 - 90) * (Math.PI / 180), major = i % 5 === 0, r1 = major ? 78 : 84;
        return `<line x1="${(100 + Math.cos(rad) * r1).toFixed(1)}" y1="${(100 + Math.sin(rad) * r1).toFixed(1)}" x2="${(100 + Math.cos(rad) * 90).toFixed(1)}" y2="${(100 + Math.sin(rad) * 90).toFixed(1)}" stroke="${major ? '#334155' : '#64748B'}" stroke-width="${major ? 2.4 : 1.25}" stroke-linecap="round"/>`;
      }).join('');
      return `<svg viewBox="0 0 200 200" class="math-clock${elapsed ? ' math-clock--elapsed' : ' math-clock--interactive'}" role="img" aria-label="아날로그 시계">
        <circle cx="100" cy="100" r="97" fill="#BAE6FD" stroke="#7DD3FC" stroke-width="1.5"/>
        <circle cx="100" cy="100" r="93.8" fill="#FFFFFF"/>
        ${ticks}${nums}
        <circle cx="100" cy="100" r="30" fill="#F5F8FD"/>
        <line x1="100" y1="100" x2="100" y2="63" stroke="#312E81" stroke-width="7" stroke-linecap="round" transform="rotate(${hDeg.toFixed(1)} 100 100)"/>
        <line x1="100" y1="100" x2="100" y2="47" stroke="#FFFFFF" stroke-width="6.7" stroke-linecap="round" transform="rotate(${mDeg.toFixed(1)} 100 100)"/>
        <line x1="100" y1="100" x2="100" y2="47" stroke="#0E7490" stroke-width="4" stroke-linecap="round" transform="rotate(${mDeg.toFixed(1)} 100 100)"/>
        <circle cx="100" cy="100" r="5.5" fill="#1E293B" stroke="#FFFFFF" stroke-width="1.5"/>
      </svg>`;
    }

    function renderClockKey() {
      return `<div class="math-clock-key"><span><i aria-hidden="true"></i>짧은 바늘 · 시</span><span><i aria-hidden="true"></i>긴 바늘 · 분</span></div>`;
    }

    function renderPlacePlate(label, count, unit, palette, newTen = false, scroll = false, carry = false) {
      return `<div class="math-plate math-visual math-${palette}${carry ? ' math-plate--carry' : ''}">
        <span class="math-plate-label">${label}<b class="math-count tabular">${count}개</b></span>
        <div class="math-pieces${unit === 1 ? ' math-pieces--ones' : ''}${scroll ? ' math-pieces--scroll' : ''}" aria-hidden="true">${count ? times(count, i => `<span class="math-piece math-piece--${unit}${newTen && i === count - 1 ? ' math-gold' : ''}"></span>`).join('') : '<span class="math-empty">·</span>'}</div>
      </div>`;
    }

    function renderMathStars(count, on = true) {
      return times(count, () => `<svg viewBox="0 0 24 24"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2 1.2-6.8-5-4.9 6.9-1z" fill="${on ? '#C4B5FD' : '#E2E8F0'}" stroke="${on ? '#5B21B6' : '#64748B'}" stroke-width="1.5" stroke-linejoin="round"/></svg>`).join('');
    }

    function renderMissionPlayBody(w) {
      const t = w.theme;
      const mid = state.playMissionId;
      const q = state.sessionQuestions[state.qIdx];
      const choiceCls = (val, ans) => {
        if (state.qSolved && val === ans) return 'bg-emerald-500 border-emerald-600 text-white';
        if (state.selectedChoiceVal === val) return 'bg-sky-50 border-sky-400 text-sky-950';
        return 'bg-slate-50 border-slate-300 text-slate-900';
      };
      const renderChoiceConfirmBtn = () => state.qSolved ? '' : `<button type="button" data-action="submitChoice" ${state.selectedChoiceVal === null ? 'disabled' : ''} class="w-full py-2.5 rounded-xl text-[13px] font-black" style="${state.selectedChoiceVal === null ? 'background:#E2E8F0; color:#94A3B8; cursor:default;' : `background:${t.playAccent}; color:#FFFFFF;`}">${state.selectedChoiceVal === null ? '답을 먼저 골라 주세요' : '정답 확인하기'}</button>`;
      const renderEqToggle = (eqText) => state.eqShown
        ? `<div class="mt-2 flex justify-center"><button type="button" data-action="toggleEq" class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border-2 text-[22px] font-black tabular leading-none" style="border-color:${t.playAccent}; color:${t.playAccent};"><span>${eqText}</span><span class="w-5 h-5 rounded-full bg-slate-100 text-slate-500 text-[12px] font-black inline-flex items-center justify-center">×</span></button></div>`
        : `<div class="mt-2 flex justify-center"><button type="button" data-action="toggleEq" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-[12px] font-black text-slate-700"><span>식 보기</span><span class="px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 text-[10px]">숨김</span></button></div>`;

      if (mid === 'carry') {
        if (q.mode === 'blank' || q.mode === 'word2') {
          return {
            badge: q.mode === 'blank' ? `심화 · 빈칸 역산 추론` : `최상위 사고력 · 2단계 문장제`,
            prompt: `<span class="text-[17px] leading-snug block break-keep">${q.story}</span>${renderEqToggle(q.eqText)}`,
            hint: q.hint,
            body: `
              <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-3">
                ${q.mode === 'blank' ? `
                  <div class="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-50 border border-amber-200 tabular text-[20px] font-black text-slate-900">
                    <span class="px-3 py-1 rounded-lg ${q.askFirst ? 'bg-amber-200 text-amber-950 border-2 border-amber-400' : 'bg-white border border-slate-200'}">${q.askFirst ? (state.qSolved ? q.ans : '□') : q.a}</span>
                    <span class="text-slate-500">+</span>
                    <span class="px-3 py-1 rounded-lg ${!q.askFirst ? 'bg-amber-200 text-amber-950 border-2 border-amber-400' : 'bg-white border border-slate-200'}">${!q.askFirst ? (state.qSolved ? q.ans : '□') : q.b}</span>
                    <span class="text-slate-500">=</span>
                    <span class="px-3 py-1 rounded-lg bg-sky-50 border border-sky-200 text-sky-900">${q.sum}</span>
                  </div>
                ` : `
                  <div class="flex items-center justify-center gap-1.5 flex-wrap py-2 px-2 rounded-xl bg-sky-50 border border-sky-200 text-[11.5px] font-black text-slate-800 tabular">
                    ${q.stepLabels.map((lb, idx) => `${idx > 0 ? '<span class="text-slate-400">→</span>' : ''}<span class="px-2.5 py-1 rounded-lg bg-white border border-sky-200">${lb}</span>`).join('')}
                  </div>
                `}
                <div class="grid grid-cols-4 gap-2 pt-0.5">
                  ${q.choices.map(ch => `<button type="button" data-action="pickAns" data-val="${ch}" class="tabular py-2.5 rounded-xl text-sm font-black border-2 ${choiceCls(ch, q.ans)}">${ch}</button>`).join('')}
                </div>
                ${renderChoiceConfirmBtn()}
              </div>`
          };
        }
        const tensA = Math.floor(q.a / 10), onesA = q.a % 10;
        const tensB = Math.floor(q.b / 10), onesB = q.b % 10;
        const totalTens = tensA + tensB + (state.carryBundled ? 1 : 0);
        const totalOnes = state.carryBundled ? (onesA + onesB - 10) : (onesA + onesB);
        return {
          badge: q.story ? `생활 문장제 · 받아올림` : `받아올림 덧셈`,
          prompt: q.story
            ? `<span class="text-[17px] leading-snug block">${q.story}</span>${renderEqToggle(`${q.a} + ${q.b} = ?`)}`
            : `<span class="tabular text-[34px] font-black tracking-tight leading-none block mt-0.5" style="color:${t.playAccent};">${q.a} + ${q.b} = ?</span><span class="text-[13.5px] font-bold text-slate-600 block mt-1.5">낱개 10개를 묶어서 더해 보세요!</span>`,
          hint: state.carryBundled ? `10묶음이 ${totalTens}개, 낱개가 ${totalOnes}개! 합치면 얼마일까?` : `낱개가 ${onesA + onesB}개야! 먼저 ‘10묶음 합체!’ 버튼을 눌러 봐!`,
          body: `
            <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-3">
              <div class="grid grid-cols-2 gap-2.5 text-center">
                ${renderPlacePlate('10묶음', totalTens, 10, 'blue', state.carryBundled, false, true)}
                ${renderPlacePlate('낱개', totalOnes, 1, 'gold', false, false, true)}
              </div>
              <button type="button" data-action="carryBundle" ${state.carryBundled ? 'disabled' : ''} class="w-full py-2 rounded-xl text-xs font-black ${state.carryBundled ? 'bg-emerald-50 border border-emerald-300 text-emerald-700' : 'bg-amber-100 border-2 border-amber-400 text-amber-950'}">
                ${state.carryBundled ? '✓ 낱개 10개 → 10묶음 1개로 받아올림 완료!' : `<span class="inline-flex items-center justify-center gap-1"><svg class="w-3.5 h-3.5 shrink-0 inline-block" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z"/></svg><span>낱개 10개 → 10묶음 합체!</span></span>`}
              </button>
              <div class="grid grid-cols-4 gap-2 pt-0.5">
                ${q.choices.map(ch => `<button type="button" data-action="pickAns" data-val="${ch}" class="tabular py-2.5 rounded-xl text-sm font-black border-2 ${choiceCls(ch, q.ans)}">${ch}</button>`).join('')}
              </div>
              ${renderChoiceConfirmBtn()}
            </div>`
        };
      }

      if (mid === 'jump') {
        const moved = state.jumpPos - q.start, over = state.jumpPos > q.target;
        return {
          badge: q.twoStep ? `최상위 사고력 · 2단계 수직선 점프` : `수직선 점프`,
          prompt: q.twoStep
            ? `<span class="text-[17px] font-black leading-snug block break-keep">${q.start}에서 <span style="color:${t.playAccent};">+${q.add1}</span>만큼 간 뒤,<br/>다시 <span style="color:${t.playAccent};">+${q.add2}</span>만큼 더 가면 어디에 도착할까요?</span>`
            : `<span class="tabular text-[34px] font-black tracking-tight leading-none block mt-0.5" style="color:${t.playAccent};">${q.start} + ${q.add} = ?</span><span class="text-[13.5px] font-bold text-slate-600 block mt-1.5">+10과 +1 점프로 도착하는 수를 찾아보세요!</span>`,
          hint: over ? `앗, ${q.target}보다 ${state.jumpPos - q.target} 지나쳤어! 초기화로 다시 점프해 봐!` : q.hint,
          body: `
            <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : (over ? 'border-rose-400' : 'border-slate-200')} space-y-2.5">
              <div class="flex items-center justify-between text-xs font-bold text-slate-500 tabular">
                <span>출발 <b class="text-slate-900">${q.start}</b></span>
                <span>현재 <b id="posNum" class="text-xl" style="color:${state.qSolved ? '#059669' : (over ? '#E11D48' : t.playAccent)};">${state.jumpPos}</b></span>
                <span>이동 <b class="${over ? 'text-rose-600' : 'text-amber-600'}">+${moved}</b></span>
              </div>
              <div class="math-visual math-blue math-line-frame">
                ${renderNumberLineSvg(q, state.jumpPos, state.jumpHops)}
                <div class="math-line-key" style="--current-dot:${state.qSolved ? '#047857' : '#0369A1'};"><span><i aria-hidden="true"></i>출발</span><span><i aria-hidden="true"></i>현재</span><span><i aria-hidden="true"></i>도착점</span></div>
              </div>
              <div class="grid grid-cols-3 gap-2 pt-1">
                <button type="button" data-action="hop10" class="py-2.5 rounded-xl bg-amber-50 border-2 border-amber-400 text-xs font-black text-amber-950">+10 점프</button>
                <button type="button" data-action="hop1" class="py-2.5 rounded-xl bg-sky-50 border-2 border-sky-400 text-xs font-black text-sky-950">+1 점프</button>
                <button type="button" data-action="hopReset" class="py-2.5 rounded-xl bg-slate-50 border-2 border-slate-300 text-xs font-bold text-slate-600">초기화</button>
              </div>
              ${state.qSolved ? '' : `<button type="button" data-action="jumpCheck" class="w-full py-2.5 rounded-xl text-[13px] font-black text-white" style="background:${t.playAccent};">정답 확인하기</button>`}
            </div>`
        };
      }

      if (mid === 'clock') {
        const fmtM = pad2(state.clockM);
        return {
          badge: q.inferMode ? `최상위 사고력 · 시각 추론 맞추기` : (q.use1m ? `심화 · 1분 단위 시계` : `5분 단위 시계`),
          prompt: q.inferMode
            ? `<span class="text-[17px] font-black leading-snug block break-keep">지금은 <span style="color:${t.playAccent};">${q.refH}시 ${q.refM}분</span>이에요.<br/>이보다 ${q.delta}분 ${q.isAfter ? '뒤' : '전'} 시각으로 바늘을 맞춰 보세요!</span>`
            : `<span class="tabular text-[32px] font-black tracking-tight leading-none block mt-0.5" style="color:${t.playAccent};">${q.th}시 ${q.tm}분</span><span class="text-[13.5px] font-bold text-slate-600 block mt-1.5">시계 바늘을 돌려 이 시각을 맞춰 보세요!</span>`,
          hint: q.inferMode
            ? `${q.refH}시 ${q.refM}분에서 ${q.delta}분 ${q.isAfter ? '뒤' : '전'}은 ${q.th}시 ${q.tm}분이야! (현재 바늘: ${state.clockH}시 ${fmtM}분)`
            : `긴 바늘(분침)은 작은 눈금 1칸이 1분, 숫자 1칸이 5분이야! (현재 바늘: ${state.clockH}시 ${fmtM}분)`,
          body: `
            <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-2.5">
              <div class="flex items-center justify-between text-xs font-bold text-slate-500 tabular">
                <span>아날로그 시계</span>
                <span class="px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 font-black text-xs">${state.qSolved || state.hintShown ? `${state.clockH}시 ${fmtM}분` : '바늘을 보고 맞춰 봐!'}</span>
              </div>
              <div class="math-visual math-blue">
                ${renderClockSvg(state.clockH, state.clockM)}
                ${renderClockKey()}
              </div>
              <div class="grid grid-cols-4 gap-1.5">
                <button type="button" data-action="clkM" data-delta="-5" class="math-minute-control py-2 rounded-xl border-2 text-[11.5px] font-black">-5분</button>
                <button type="button" data-action="clkM" data-delta="5" class="math-minute-control py-2 rounded-xl border-2 text-[11.5px] font-black">+5분</button>
                <button type="button" data-action="clkH" data-delta="1" class="math-hour-control py-2 rounded-xl border-2 text-[11.5px] font-black">+1시간</button>
                <button type="button" data-action="clkReset" class="py-2 rounded-xl bg-slate-50 border-2 border-slate-300 text-[11px] font-bold text-slate-600">초기화</button>
              </div>
              ${q.use1m ? `
                <div class="grid grid-cols-2 gap-1.5">
                  <button type="button" data-action="clkM" data-delta="-1" class="math-minute-control py-1.5 rounded-xl border text-[11px] font-black">-1분 (미세 조절)</button>
                  <button type="button" data-action="clkM" data-delta="1" class="math-minute-control py-1.5 rounded-xl border text-[11px] font-black">+1분 (미세 조절)</button>
                </div>
              ` : ''}
              <button type="button" data-action="clkCheck" class="w-full py-2.5 rounded-xl text-[13px] font-black text-white" style="background:${t.playAccent};">정답 확인하기</button>
            </div>`
        };
      }

      if (mid === 'blocks' || mid === 'blocks4') {
        const is4 = mid === 'blocks4';
        const curVal = state.blk1000 * 1000 + state.blk100 * 100 + state.blk10 * 10 + state.blk1;
        return {
          badge: q.clueText ? (is4 ? `사고력 · 네 자리 수 조건 추리` : `사고력 · 세 자리 수 조건 추리`) : (is4 ? `네 자리 수 만들기` : `세 자리 수 만들기`),
          prompt: q.clueText
            ? `<span class="text-[15.5px] font-black leading-snug block break-keep text-slate-900">${q.clueText}</span><span class="text-[12px] font-bold text-slate-500 block mt-1">어떤 수인지 추리해서 블록으로 조립해 보세요!</span>`
            : `<span class="tabular text-[34px] font-black tracking-tight leading-none block mt-0.5" style="color:${t.playAccent};">${q.target.toLocaleString()}</span><span class="text-[13.5px] font-bold text-slate-600 block mt-1.5">블록을 눌러 이 수를 만들어 보세요!</span>`,
          hint: q.hint,
          body: `
            <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-2.5">
              <div class="flex items-center justify-between text-xs font-bold text-slate-500 tabular">
                <span>조립한 수</span>
                <span class="text-xl font-black" style="color:${state.qSolved ? '#059669' : t.playAccent};">${curVal.toLocaleString()}</span>
              </div>
              <div class="grid ${is4 ? 'grid-cols-4' : 'grid-cols-3'} gap-1.5 text-center">
                ${is4 ? renderPlacePlate('천 · 1000', state.blk1000, 1000, 'rose', false, true) : ''}
                ${renderPlacePlate('백 · 100', state.blk100, 100, 'violet', false, true)}
                ${renderPlacePlate('십 · 10', state.blk10, 10, 'blue', false, true)}
                ${renderPlacePlate('일 · 1', state.blk1, 1, 'gold', false, true)}
              </div>
              <div class="grid ${is4 ? 'grid-cols-5' : 'grid-cols-4'} gap-1.5">
                ${is4 ? `<button type="button" data-action="addBlk" data-u="1000" class="py-2 rounded-xl bg-rose-50 border-2 border-rose-400 text-[10.5px] font-black text-rose-950">+1000</button>` : ''}
                <button type="button" data-action="addBlk" data-u="100" class="py-2 rounded-xl bg-violet-50 border-2 border-violet-400 text-[11px] font-black text-violet-950">+100</button>
                <button type="button" data-action="addBlk" data-u="10" class="py-2 rounded-xl bg-sky-50 border-2 border-sky-400 text-[11px] font-black text-sky-950">+10</button>
                <button type="button" data-action="addBlk" data-u="1" class="py-2 rounded-xl bg-amber-50 border-2 border-amber-400 text-[11px] font-black text-amber-950">+1</button>
                <button type="button" data-action="resetBlk" class="py-2 rounded-xl bg-slate-50 border-2 border-slate-300 text-[10.5px] font-bold text-slate-600">비우기</button>
              </div>
              ${state.qSolved ? '' : `<button type="button" data-action="blkCheck" class="w-full py-2.5 rounded-xl text-[13px] font-black text-white" style="background:${t.playAccent};">정답 확인하기</button>`}
            </div>`
        };
      }

      if (mid === 'mult') {
        if (q.mode === 'rem' || q.mode === 'twoBox') {
          return {
            badge: q.mode === 'rem' ? `심화 · 묶음과 낱개 혼합` : `최상위 사고력 · 두 묶음 비교`,
            prompt: q.mode === 'rem'
              ? `<span class="text-[17px] font-black leading-snug block break-keep">별 ${q.per}개씩 ${q.groups}묶음과<br/>낱개 ${q.rem}개가 더 있어요. 모두 몇 개일까요?</span>${renderEqToggle(`${q.per} × ${q.groups} + ${q.rem} = ?`)}`
              : `<span class="text-[16.5px] font-black leading-snug block break-keep">파란 상자에 별 ${q.p1}개씩 ${q.g1}묶음,<br/>노란 상자에 ${q.p2}개씩 ${q.g2}묶음 있어요.<br/>${q.askDiff ? '파란 상자가 몇 개 더 많을까요?' : '두 상자의 별은 모두 몇 개일까요?'}</span>${renderEqToggle(`(${q.p1} × ${q.g1}) ${q.askDiff ? '-' : '+'} (${q.p2} × ${q.g2}) = ?`)}`,
            hint: q.hint,
            body: `
              <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-2.5">
                ${q.mode === 'rem' ? `
                  <div class="math-visual math-violet math-groups">
                    ${times(q.groups, i => `<div class="math-group-row"><div class="math-group-icons" aria-hidden="true">${renderMathStars(q.per)}</div><span class="tabular">${i + 1}묶음</span></div>`).join('')}
                    <div class="math-group-row math-group-loose"><div class="math-group-icons" aria-hidden="true">${renderMathStars(q.rem)}</div><span class="tabular">낱개 ${q.rem}개</span></div>
                  </div>
                ` : `
                  <div class="grid grid-cols-2 gap-2 text-center">
                    ${[[q.p1, q.g1, '파란 상자', 'blue'], [q.p2, q.g2, '노란 상자', 'gold']].map(([count, groups, label, palette]) => `
                      <div class="math-visual math-${palette} math-group-box">
                        <div class="math-visual-label tabular">${label}<br/>${count}개 × ${groups}묶음</div>
                        ${times(groups, () => `<div class="math-group-icons" aria-hidden="true">${renderMathStars(count)}</div>`).join('')}
                      </div>`).join('')}
                  </div>
                `}
                <div class="grid grid-cols-4 gap-2">
                  ${q.choices.map(ch => `<button type="button" data-action="pickAns" data-val="${ch}" class="tabular py-2.5 rounded-xl text-sm font-black border-2 ${choiceCls(ch, q.ans)}">${ch}</button>`).join('')}
                </div>
                ${renderChoiceConfirmBtn()}
              </div>`
          };
        }
        const litTotal = state.multLit * q.per;
        return {
          badge: `곱셈 묶어 세기`,
          prompt: `<span class="text-[18px] font-black leading-snug block">별 ${q.per}개씩 ${q.groups}묶음은<br/>모두 몇 개일까요?</span>${renderEqToggle(`${q.per} × ${q.groups} = ?`)}`,
          hint: `묶음 추가를 눌러 ${q.per}씩 뛰어 세어 봐! (${times(state.multLit, i => (i + 1) * q.per).join(' → ')})`,
          body: `
            <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-2.5">
              <div class="flex items-center justify-between text-xs font-bold text-slate-500 tabular">
                <span>켜진 묶음 <b class="text-slate-900">${state.multLit} / ${q.groups}</b></span>
                <span>현재 개수 <b style="color:${t.playAccent};">${litTotal}개</b></span>
              </div>
              <div class="math-visual math-violet math-groups">
                ${times(q.groups, r => {
                  const on = r < state.multLit;
                  return `<div class="math-group-row${on ? '' : ' math-group-row--off'}">
                    <div class="math-group-icons" aria-hidden="true">${renderMathStars(q.per, on)}</div>
                    <span class="tabular">${(r + 1) * q.per}</span>
                  </div>`;
                }).join('')}
              </div>
              <button type="button" data-action="multAdd" ${state.multLit >= q.groups ? 'disabled' : ''} class="w-full py-2 rounded-xl text-xs font-black ${state.multLit >= q.groups ? 'bg-emerald-50 border border-emerald-300 text-emerald-700' : 'bg-violet-100 border-2 border-violet-400 text-violet-950'}">
                ${state.multLit >= q.groups ? `✓ ${q.groups}묶음 완료! 아래에서 정답을 골라 보세요` : `+1 묶음 더 켜기 (+${q.per})`}
              </button>
              <div class="grid grid-cols-4 gap-2">
                ${q.choices.map(ch => `<button type="button" data-action="pickAns" data-val="${ch}" class="tabular py-2 rounded-xl text-sm font-black border-2 ${choiceCls(ch, q.ans)}">${ch}</button>`).join('')}
              </div>
              ${renderChoiceConfirmBtn()}
            </div>`
        };
      }

      if (mid === 'gugudan') {
        if (q.mode === 'blank' || q.mode === 'twoStep') {
          return {
            badge: q.mode === 'blank' ? `심화 · 거꾸로 구구단` : `최상위 사고력 · 2단계 곱셈 문장제`,
            prompt: q.story
              ? `<span class="text-[17px] leading-snug block break-keep">${q.story}</span>${renderEqToggle(q.eqText)}`
              : `<span class="tabular text-[32px] font-black tracking-tight leading-none block mt-0.5" style="color:${t.playAccent};">${q.a} × □ = ${q.prod}</span><span class="text-[13.5px] font-bold text-slate-600 block mt-1.5">빈칸(□)에 알맞은 수를 찾아보세요!</span>`,
            hint: q.hint,
            body: `
              <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-3">
                <div class="grid grid-cols-2 gap-2">
                  ${q.choices.map(ch => `<button type="button" data-action="pickAns" data-val="${ch}" class="tabular py-3 rounded-xl text-base font-black border-2 ${choiceCls(ch, q.ans)}">${ch}</button>`).join('')}
                </div>
                ${renderChoiceConfirmBtn()}
              </div>`
          };
        }
        return {
          badge: q.story ? `생활 문장제 · ${q.a}단` : `${q.a}단 구구단`,
          prompt: q.story
            ? `<span class="text-[17px] leading-snug block">${q.story}</span>${renderEqToggle(`${q.a} × ${q.b} = ?`)}`
            : `<span class="tabular text-[34px] font-black tracking-tight leading-none block mt-0.5" style="color:${t.playAccent};">${q.a} × ${q.b} = ?</span><span class="text-[13.5px] font-bold text-slate-600 block mt-1.5">${q.a}씩 ${q.b}묶음은 얼마일까요?</span>`,
          hint: `${q.a}씩 ${q.b}번 더하면 돼! (${q.a} × ${q.b - 1} = ${q.a * (q.b - 1)}에 ${q.a}${numJosa(q.a, '을', '를')} 더해 봐!)`,
          body: `
            <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-3">
              <div class="math-visual math-rose math-array" style="--array-cols:${q.b <= 6 ? q.b : Math.ceil(q.b / 2)};">
                ${times(q.b, i => `
                  <div class="math-array-piece tabular" aria-label="${q.a}씩 한 묶음">
                    <div class="math-array-dots" aria-hidden="true">${'<span></span>'.repeat(q.a)}</div>
                    <span aria-hidden="true">${q.a}</span>
                  </div>
                `).join('')}
              </div>
              <div class="grid grid-cols-2 gap-2">
                ${q.choices.map(ch => `<button type="button" data-action="pickAns" data-val="${ch}" class="tabular py-3 rounded-xl text-base font-black border-2 ${choiceCls(ch, q.ans)}">${ch}</button>`).join('')}
              </div>
              ${renderChoiceConfirmBtn()}
            </div>`
        };
      }

      if (mid === 'length') {
        const asCm = label => {
          const m = label.match(/(\d+)m(?:\s|$)/), cm = label.match(/(\d+)cm$/);
          return (m ? Number(m[1]) * 100 : 0) + (cm ? Number(cm[1]) : 0);
        };
        const maxCm = Math.max(asCm(q.barA), asCm(q.barB));
        const rulerBar = (label, palette) => `<div class="math-ruler math-${palette} tabular"><span>${label}</span><span class="math-ruler-track" aria-hidden="true"><span class="math-ruler-fill" style="width:${100 * asCm(label) / maxCm}%;"></span></span></div>`;
        const bigPrompt = q.mode === 'conv'
          ? `<span class="tabular text-[28px] font-black tracking-tight leading-none block mt-0.5" style="color:${t.playAccent};">${q.barA.split(' ')[0]} ${q.barB} = ? cm</span><span class="text-[13.5px] font-bold text-slate-600 block mt-1.5">모두 몇 cm인지 골라 보세요!</span>`
          : (q.mode === 'overlap'
            ? `<span class="text-[16.5px] font-black leading-snug block break-keep">${q.prompt}</span>`
            : `<span class="tabular text-[22px] font-black tracking-tight leading-tight block mt-0.5" style="color:${t.playAccent};">${q.barA} ${q.mode === 'sub' ? '-' : '+'} ${q.barB} = ?</span><span class="text-[13.5px] font-bold text-slate-600 block mt-1.5">${q.mode === 'sub' ? '큰 길이에서 작은 길이를 빼 보세요!' : '두 길이를 더하면 얼마일까요?'}</span>`);
        return {
          badge: q.badge,
          prompt: bigPrompt,
          hint: q.mode === 'add' ? lengthAddHint(q.barA, q.barB) : q.hint,
          body: `
            <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-3">
              ${q.mode === 'overlap' ? `
                <figure class="math-visual math-green math-rulers">
                  <figcaption class="math-visual-label">겹쳐 이은 테이프 · 겹침 ${q.ov}cm</figcaption>
                  <div class="math-tape" aria-hidden="true" style="--tape-grid:${q.len1 - q.ov}fr ${q.ov}fr ${q.len2 - q.ov}fr;">
                    <span class="math-tape-a"></span><span class="math-tape-b"></span><span class="math-tape-overlap"></span>
                  </div>
                  <svg class="math-tape-legacy" aria-hidden="true" viewBox="0 0 ${q.len1 + q.len2 - q.ov} 34" preserveAspectRatio="none">
                    <rect width="${q.len1}" height="16" fill="#BBF7D0" stroke="#15803D"/>
                    <rect x="${q.len1 - q.ov}" y="18" width="${q.len2}" height="16" fill="#FDE68A" stroke="#A16207"/>
                    <rect x="${q.len1 - q.ov}" width="${q.ov}" height="34" fill="#FDA4AF" fill-opacity=".32" stroke="#9F1239" stroke-dasharray="2 2"/>
                  </svg>
                  <div class="math-tape-key tabular"><span>초록 ${q.len1}cm</span><span>노랑 ${q.len2}cm</span></div>
                </figure>
              ` : `
                <div class="math-visual math-green math-rulers">
                  <div class="math-visual-label">${q.mode === 'sub' ? '두 길이 비교' : '두 길이 더하기'}</div>
                  ${rulerBar(q.barA, 'green')}
                  ${rulerBar(q.barB, 'gold')}
                </div>
              `}
              <div class="grid grid-cols-2 gap-2">
                ${q.mode === 'conv'
                  ? q.choices.map(ch => `<button type="button" data-action="pickAns" data-val="${ch}" class="tabular py-3 rounded-xl text-sm font-black border-2 ${choiceCls(ch, q.ans)}">${ch}cm</button>`).join('')
                  : q.choices.map(ch => `<button type="button" data-action="pickAns" data-val="${ch.val}" class="tabular py-3 rounded-xl text-sm font-black border-2 ${choiceCls(ch.val, q.ans)}">${ch.label}</button>`).join('')}
              </div>
              ${renderChoiceConfirmBtn()}
            </div>`
        };
      }

      if (mid === 'elapsed') {
        const isBefore = q.mode === 'before', isTwo = q.mode === 'twoAct';
        return {
          badge: isTwo ? `최상위 사고력 · 연속 활동 시각` : (isBefore ? `심화 · 거꾸로 시각 구하기` : `지나는 시간 구하기`),
          prompt: isTwo
            ? `<span class="text-[16.5px] font-black leading-snug block break-keep">${q.sh}시 ${q.sm}분에 출발해 ${q.m1}분 걸어가고,<br/>공원에서 ${q.m2}분 놀았어요. 끝난 시각은 몇 시 몇 분일까요?</span>${renderEqToggle(`${q.sh}시 ${q.sm}분 + ${q.m1}분 + ${q.m2}분`)}`
            : (isBefore
              ? `<span class="text-[17.5px] font-black leading-snug block break-keep">지금이 ${q.sh}시 ${q.sm}분이라면,<br/>${q.addH ? q.addH + '시간 ' : ''}${q.addM}분 전은 몇 시 몇 분일까요?</span>${renderEqToggle(`${q.sh}시 ${q.sm}분 - ${q.addH ? q.addH + '시간 ' : ''}${q.addM}분`)}`
              : `<span class="text-[18px] font-black leading-snug block">${q.sh}시 ${q.sm}분에서 ${q.addH ? q.addH + '시간 ' : ''}${q.addM}분 뒤는<br/>몇 시 몇 분일까요?</span>${renderEqToggle(`${q.sh}시 ${q.sm}분 + ${q.addH ? q.addH + '시간 ' : ''}${q.addM}분`)}`),
          hint: isBefore || isTwo ? q.hint : elapsedForwardHint(q.sh, q.sm, q.addH, q.addM),
          body: `
            <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-3">
              <div class="math-visual math-blue math-elapsed">
                <div class="math-elapsed-face"><span class="math-visual-label">${isBefore ? '기준 시각' : '시작 시각'}</span>${renderClockSvg(q.sh, q.sm, true)}</div>
                <div class="math-elapsed-time">${isBefore ? '되돌아갈 시간' : (isTwo ? '총 걸린 시간' : '지나는 시간')}<b class="tabular">${isBefore ? '−' : '+'}${isTwo ? `${q.m1}분 + ${q.m2}분` : `${q.addH ? q.addH + '시간 ' : ''}${q.addM}분`}</b></div>
              </div>
              <div class="grid grid-cols-2 gap-2">
                ${q.choices.map(ch => `<button type="button" data-action="pickAns" data-val="${ch.val}" class="tabular py-2.5 rounded-xl text-sm font-black border-2 ${choiceCls(ch.val, q.ans)}">${ch.label}</button>`).join('')}
              </div>
              ${renderChoiceConfirmBtn()}
            </div>`
        };
      }

      if (mid === 'shapes') {
        const renderPolySvg = p => {
          const cx = 50, cy = 50, r = 39;
          const outline = ({3:'#9A3412', 4:'#075985', 5:'#5B21B6', 6:'#065F46'})[p.n];
          const pts = times(p.n, i => {
            const ang = (Math.PI * 2 * i) / p.n - Math.PI / 2;
            return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
          });
          const ptsStr = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
          return `<svg viewBox="0 0 100 100" aria-hidden="true">
            <polygon points="${ptsStr}" fill="${p.color}" fill-opacity="0.23" stroke="${outline}" stroke-width="3.7" stroke-linejoin="round"/>
            ${pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.3" fill="#FFFFFF" stroke="${outline}" stroke-width="2.3"/>`).join('')}
          </svg>`;
        };
        const sz = q.shapes.length === 1 ? 146 : (q.shapes.length === 2 ? 124 : 105);
        return {
          badge: q.badge,
          prompt: q.prompt,
          hint: q.hint,
          body: `
            <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-3">
              <div class="math-visual math-gold math-shapes" style="--shape-size:${sz}px">
                ${q.shapes.map(p => `<div class="math-shape">${renderPolySvg(p)}${q.mode !== 'name' ? `<span class="math-shape-label">${p.name}</span>` : ''}</div>`).join('')}
              </div>
              <div class="grid grid-cols-2 gap-2">
                ${q.choices.map(ch => `<button type="button" data-action="pickAns" data-val="${ch.val}" class="tabular py-3 rounded-xl text-sm font-black border-2 ${choiceCls(ch.val, q.ans)}">${ch.label}</button>`).join('')}
              </div>
              ${renderChoiceConfirmBtn()}
            </div>`
        };
      }

      if (mid === 'graph') {
        return {
          badge: `${q.badge} · ${q.title}`,
          prompt: q.prompt,
          hint: q.hint,
          body: `
            <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-3">
              <figure class="math-visual math-graph" style="margin:0 auto;">
                <figcaption>${q.title} · 동그라미 1개 = 1명</figcaption>
                ${q.rows.map((r, rIdx) => {
                  const isHidden = (typeof q.hiddenIdx === 'number' && q.hiddenIdx === rIdx && !state.qSolved);
                  return `<div class="math-graph-row${isHidden ? ' math-graph-hidden' : ''}">
                    <span>${r.label}</span>
                    ${isHidden ? '<span class="text-center">가려짐</span>' : `<div class="math-graph-dots" aria-hidden="true">${times(r.count, () => `<span class="math-graph-dot" style="background:${r.color};"></span>`).join('')}</div>`}
                    <span class="tabular text-right">${isHidden ? '?' : r.count}</span>
                  </div>`;
                }).join('')}
              </figure>
              <div class="grid grid-cols-2 gap-2">
                ${q.choices.map(ch => `<button type="button" data-action="pickAns" data-val="${ch.val}" class="tabular py-2.5 rounded-xl text-sm font-black border-2 ${choiceCls(ch.val, q.ans)}">${ch.label}</button>`).join('')}
              </div>
              ${renderChoiceConfirmBtn()}
            </div>`
        };
      }

      // STAGE 11: PATTERN
      return {
        badge: `규칙 찾기`,
        prompt: `<span class="text-[20px] font-black leading-snug block">빈칸(?)에 들어갈 수는 무엇일까요?</span><span class="text-[13.5px] font-bold text-slate-600 block mt-1">숫자가 어떻게 변하는지 규칙을 찾아보세요!</span>`,
        hint: q.hint,
        body: `
          <div class="my-2 p-3.5 rounded-2xl bg-white border-2 ${state.qSolved ? 'border-emerald-500' : 'border-slate-200'} space-y-3">
            <div class="math-visual math-pattern tabular">
              ${q.seq.map((v, i) => `
                <div class="math-pattern-cell rounded-xl font-black border-2 ${i === q.hideIdx ? (state.qSolved ? 'bg-emerald-500 border-emerald-600 text-white' : 'bg-amber-100 border-amber-400 text-amber-900') : 'bg-violet-50 border-violet-200 text-slate-900'}">${i === q.hideIdx && !state.qSolved ? '?' : v}</div>
              `).join('')}
            </div>
            <div class="grid grid-cols-4 gap-2">
              ${q.choices.map(ch => `<button type="button" data-action="pickAns" data-val="${ch}" class="tabular py-2.5 rounded-xl text-sm font-black border-2 ${choiceCls(ch, q.ans)}">${ch}</button>`).join('')}
            </div>
            ${renderChoiceConfirmBtn()}
          </div>`
      };
    }

    function renderPlayScreen(w) {
      const t = w.theme;
      const mission = findMission(state.playMissionId) || ALL_MISSIONS[0];
      const totalQ = state.sessionQuestions.length;
      const ui = renderMissionPlayBody(w);
      const isLastQ = state.qIdx === totalQ - 1;

      return `
        <div class="play-cream-surface relative flex-1 flex flex-col justify-between min-h-[100dvh] overflow-hidden" style="background:#FCF9F2; color:#0F172A;">
          <canvas id="physicsCanvas" width="412" height="672" class="pointer-events-none absolute inset-0 w-full h-full z-30"></canvas>

          <div class="px-4 pt-3.5 pb-3 flex items-center justify-between relative z-10" style="background:${t.headerBg}; color:#FFFFFF;">
            <button type="button" data-action="backHome" class="w-8 h-8 rounded-xl flex items-center justify-center text-white" style="background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.16);">${UI_ICONS.back}</button>
            <div class="text-center">
              <div class="tabular text-[9.5px] font-extrabold tracking-[0.14em]" style="color:${t.heroAccent};">STAGE ${mission.num} · LV.${state.sessionTier} ${TIER_LABELS[state.sessionTier]} (${state.qIdx + 1}/${totalQ})</div>
              <div class="flex items-center justify-center gap-1 mt-1">
                ${times(totalQ, i => `<span class="h-1.5 rounded-full transition-all" style="width:${i === state.qIdx ? '22px' : '12px'}; background:${i < state.qIdx || (i === state.qIdx && state.qSolved) ? '#34D399' : (i === state.qIdx ? t.accent : 'rgba(255,255,255,0.22)')};"></span>`).join('')}
              </div>
            </div>
            <button type="button" data-action="burst" title="별빛 물리 폭죽" class="w-8 h-8 rounded-xl flex items-center justify-center text-amber-300" style="background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.16);">${UI_ICONS.sparkle}</button>
          </div>

          <div class="play-math-content p-4 flex-1 flex flex-col relative z-10">
            <div class="gsap-stagger text-center">
              <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100/80 border border-amber-300/70 text-[10.5px] font-black text-amber-900 mb-1.5 tabular">${ui.badge}</div>
              <h2 class="text-[19px] font-black text-slate-900 leading-snug tracking-tight">${ui.prompt}</h2>
            </div>

            <div class="gsap-stagger">${ui.body}</div>

            <div class="gsap-stagger space-y-2.5">
              ${state.promotedMsg ? `<div class="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-400 text-[11.5px] font-black text-emerald-800 flex items-center justify-center gap-1.5"><svg class="w-4 h-4 shrink-0 inline-block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.5 5.2L20 9l-4 3.9.9 5.6L12 15.8 7.1 18.5 8 12.9 4 9l5.5-.8L12 3z"/></svg><span>${state.promotedMsg}</span></div>` : ''}
              ${state.qFeedback ? `
                <div class="flex items-center p-2.5 rounded-2xl bg-white border" style="border-color:${state.qWrong ? '#FCA5A5' : '#6EE7B7'};">
                  <img src="${w.heroImg}" alt="${w.compName}" class="w-10 h-10 rounded-xl object-cover shrink-0 border border-slate-200" style="object-position:${w.avatarPos}; margin-right:10px;" />
                  <p class="flex-1 min-w-0 break-keep text-[12px] font-bold leading-snug ${state.qWrong ? 'text-rose-600' : 'text-emerald-700'}" style="margin:0;">
                    ${state.qFeedback}
                  </p>
                </div>
              ` : ''}
              ${!state.qSolved ? (state.hintShown ? `
                <div class="flex items-center p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                  <img src="${w.heroImg}" alt="${w.compName}" class="w-9 h-9 rounded-xl object-cover shrink-0 border border-amber-300" style="object-position:${w.avatarPos}; margin-right:10px;" />
                  <p class="flex-1 min-w-0 break-keep text-[12px] font-bold leading-snug text-amber-950" style="margin:0;">“${ui.hint}”</p>
                  <button type="button" data-action="toggleHint" class="shrink-0 ml-1 px-2 py-1 rounded-lg bg-white border border-amber-300 text-[11px] font-black text-amber-800">×</button>
                </div>
              ` : `
                <div class="flex justify-center">
                  <button type="button" data-action="toggleHint" class="math-play-hint px-3 py-1 rounded-full font-bold" style="background:transparent;">힌트 보기</button>
                </div>
              `) : ''}
              ${state.qSolved
                ? (isLastQ
                  ? `<div class="flex flex-col gap-2">
                      <div class="grid grid-cols-2 gap-2">
                      <button type="button" data-action="replayStage" class="py-3 rounded-2xl text-[13px] font-black text-white" style="background:${t.headerBg};">새 문제 5개 더!</button>
                      <button type="button" data-action="backHome" class="py-3 rounded-2xl text-[13px] font-black text-white" style="background:#047857;">다음 단계로</button>
                      </div>
                      <a href="arcade.html" class="w-full py-2.5 px-4 rounded-2xl text-[13px] font-black flex items-center justify-center gap-1.5" style="background:#FEF3C7; border:1.5px solid #F59E0B; color:#92400E; text-decoration:none;">
                        <span>보너스! 구구단 게임 한 판 하기</span>${UI_ICONS.arrowRight}
                      </a>
                    </div>`
                  : `<button type="button" data-action="nextQ" class="cta-crafted w-full pl-4 pr-3 py-3 rounded-2xl text-[14px] font-black text-white flex items-center justify-between" style="background:#047857;">
                      <span>정답! 다음 문제(${state.qIdx + 2}/${totalQ}) 도전하기</span>
                      <span class="cta-arrow w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center">${UI_ICONS.arrowRight}</span>
                    </button>`)
                : `<button type="button" data-action="backHome" class="cta-crafted w-full pl-4 pr-3 py-3 rounded-2xl text-[14px] font-black text-white flex items-center justify-between" style="background:${t.headerBg};">
                    <span>홈 화면으로 돌아가기</span>
                    <span class="cta-arrow w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center">${UI_ICONS.arrowRight}</span>
                  </button>`}
            </div>
          </div>
        </div>
      `;
    }

    /* ── 10. Main Render & Event Wiring ── */
    function renderApp(opts = {}) {
      const { animateEntrance = true, triggerWinBurst = false, tweenJump = false, reopenParent = false, reopenAttend = false, scrollTop = false } = opts;
      cleanupEngines();
      const w = getCurrentWorld();
      document.body.style.background = window.innerWidth < 1100 ? w.theme.bg : '#E2EEFA';
      const root = document.getElementById('appRoot');
      root.innerHTML = state.screen === 'home' ? renderHomeScreen(w) : renderPlayScreen(w);

      if (state.screen === 'home') {
        const cv = document.getElementById('atmoCanvas');
        if (cv) startHeroAtmosphere(cv, w.atmoMode, w.theme.accent);
        const hero = document.getElementById('heroArea');
        if (hero) {
          const img = hero.querySelector('.hero-parallax'), flare = hero.querySelector('.hero-flare');
          hero.addEventListener('pointermove', (e) => {
            if (!window.gsap || !img) return;
            const r = hero.getBoundingClientRect();
            gsap.to(img, { x: -(((e.clientX - r.left) / r.width - 0.5) * 2) * 7, y: -(((e.clientY - r.top) / r.height - 0.5) * 2) * 5, scale: 1.07, duration: 0.45, ease: 'power2.out' });
          });
          hero.addEventListener('pointerleave', () => { if (window.gsap && img) gsap.to(img, { x: 0, y: 0, scale: 1.06, duration: 0.6, ease: 'power2.out' }); });
          hero.addEventListener('click', (e) => {
            for (let el = e.target; el && el !== hero; el = el.parentElement) {
              if (el.tagName && /^(a|button)$/i.test(el.tagName)) return;
            }
            SFX.fox();
            speechIdx = (speechIdx + 1) % w.speech.length;
            const r = hero.getBoundingClientRect();
            spawnRadialBurst(hero, e.clientX - r.left, e.clientY - r.top, w.theme.accent);
            if (flare && window.gsap) gsap.fromTo(flare, { scale: 1.45, opacity: 0.92 }, { scale: 1, opacity: 0.45, duration: 0.5, ease: 'power2.out' });
            showLunaSpeech(w.speech[speechIdx]);
          });
        }
        [['attendBackdrop', 'attendCard'], ['compBackdrop', 'compCard'], ['letterBackdrop', 'letterCard'], ['treasureBackdrop', 'treasureCard'], ['parentBackdrop', 'parentCard']].forEach(([bId, cId]) => {
          const el = document.getElementById(bId);
          if (el) el.addEventListener('click', (e) => { if (e.target === el) { if (bId === 'parentBackdrop') { state.confirmReset = false; state.copyToast = ''; } closeSheet(bId, cId); } });
        });
      }

      Array.prototype.forEach.call(root.querySelectorAll('button[data-action]'), btn => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.action;
          if (act === 'sound') { soundEnabled = !soundEnabled; if (soundEnabled) SFX.tap(); renderApp({ animateEntrance: false }); }
          else if (act === 'lock') { SFX.sheet(); state.confirmReset = false; state.copyToast = ''; renderApp({ animateEntrance: false, reopenParent: true }); }
          else if (act === 'closeParent') { state.confirmReset = false; state.copyToast = ''; closeSheet('parentBackdrop', 'parentCard'); }
          else if (act === 'openAttend') { SFX.sheet(); openSheet('attendBackdrop', 'attendCard'); }
          else if (act === 'closeAttend') closeSheet('attendBackdrop', 'attendCard');
          else if (act === 'stampToday') {
            const todayKey = getTodayDateKey();
            const tInfo = getTodayAccuracyInfo();
            if (!getAttendanceStats().checkedToday) {
              state.attendanceDates.push(todayKey);
              state.attendanceStickers[todayKey] = { tier: tInfo.tier, pct: tInfo.hasAttempts ? tInfo.pct : 0 };
              SFX.levelUp();
              saveState();
            } else {
              SFX.tap();
            }
            renderApp({ animateEntrance: false, reopenAttend: true });
          }
          else if (act === 'openCompanions') { SFX.sheet(); openSheet('compBackdrop', 'compCard'); }
          else if (act === 'closeCompanions') closeSheet('compBackdrop', 'compCard');
          else if (act === 'setCompanion') {
            SFX.win(); state.companion = btn.dataset.comp; saveState();
            closeSheet('compBackdrop', 'compCard');
            setTimeout(() => { renderApp({ animateEntrance: false }); showLunaSpeech(getCurrentWorld().speech[0]); }, 180);
          }
          else if (act === 'note') { SFX.sheet(); openSheet('letterBackdrop', 'letterCard'); }
          else if (act === 'closeNote') closeSheet('letterBackdrop', 'letterCard');
          else if (act === 'treasure') { SFX.sheet(); openSheet('treasureBackdrop', 'treasureCard'); }
          else if (act === 'closeTreasure') closeSheet('treasureBackdrop', 'treasureCard');
          else if (act === 'setSem') {
            SFX.tap(); state.semester = btn.dataset.sem; saveState(); renderApp({ animateEntrance: true });
          } else if (act === 'setTime') {
            SFX.tap(); state.timeOverride = btn.dataset.time; saveState(); renderApp({ animateEntrance: false, reopenParent: true });
          } else if (act === 'setParentTab') {
            SFX.tap(); state.parentTab = btn.dataset.tab; state.copyToast = ''; state.confirmReset = false; renderApp({ animateEntrance: false, reopenParent: true });
          } else if (act === 'practiceWrong') {
            SFX.fox();
            const mid = btn.dataset.mid;
            state.screen = 'play';
            startMissionSession(mid);
            renderApp({ animateEntrance: true, scrollTop: true });
          } else if (act === 'setReportFilter') {
            SFX.tap(); state.reportFilter = btn.dataset.filter; renderApp({ animateEntrance: false, reopenParent: true });
          } else if (act === 'clearWrongLog') {
            SFX.tap(); state.wrongLog = []; state.gradedLog = []; state.copyToast = ''; saveState(); renderApp({ animateEntrance: false, reopenParent: true });
          } else if (act === 'toggleLevelGuide') {
            SFX.tap(); state.showLevelGuide = !state.showLevelGuide; renderApp({ animateEntrance: false, reopenParent: true });
          } else if (act === 'copyReport') {
            SFX.tap(); copyReportToClipboard(); renderApp({ animateEntrance: false, reopenParent: true });
          } else if (act === 'setDiff') {
            SFX.tap(); state.diffMode = btn.dataset.diff; saveState(); renderApp({ animateEntrance: false, reopenParent: true });
          } else if (act === 'saveParentMsg') {
            const inp = document.getElementById('parentInput');
            if (inp && inp.value.trim()) { state.secretMsg = inp.value.trim(); saveState(); }
            SFX.win(); closeSheet('parentBackdrop', 'parentCard');
            setTimeout(() => { renderApp({ animateEntrance: false }); showLunaSpeech('새 응원 편지가 우체통에 도착했어!'); }, 200);
          } else if (act === 'askResetProgress') {
            SFX.tap(); state.confirmReset = true; renderApp({ animateEntrance: false, reopenParent: true });
          } else if (act === 'cancelReset') {
            SFX.tap(); state.confirmReset = false; renderApp({ animateEntrance: false, reopenParent: true });
          } else if (act === 'confirmResetProgress') {
            state.stageStats = {}; state.stageProgress = {}; state.attendanceDates = []; state.attendanceStickers = {}; state.dailyStats = {}; state.solvedTotal = 0; state.attemptsTotal = 0; state.wrongLog = []; state.gradedLog = [];
            state.selectedIdxBySem = { '2-1': 0, '2-2': 0 }; state.confirmReset = false;
            saveState(); SFX.tap(); renderApp({ animateEntrance: true });
          } else if (act === 'tile') {
            const idx = parseInt(btn.dataset.midx, 10);
            const mission = MISSIONS_BY_SEM[state.semester][idx];
            if (!mission) return;
            state.selectedIdxBySem[state.semester] = idx;
            saveState();
            SFX.fox();
            state.screen = 'play'; startMissionSession(mission.id); renderApp({ animateEntrance: true, scrollTop: true });
          } else if (act === 'replayStage') {
            SFX.fox(); startMissionSession(state.playMissionId); renderApp({ animateEntrance: true, scrollTop: true });
          } else if (act === 'backHome') {
            SFX.tap(); state.screen = 'home'; renderApp({ animateEntrance: true });
          } else if (act === 'burst') {
            SFX.win(); launchPhysicsStars(w.theme.physicsPalette);
          } else if (act === 'nextQ') {
            SFX.fox(); initQuestion(state.qIdx + 1); renderApp({ animateEntrance: true });
          } else if (act === 'carryBundle') {
            SFX.bundle(); state.carryBundled = true; renderApp({ animateEntrance: false });
          } else if (act === 'showRule') {
            SFX.tap(); state.patternRuleShown = true; renderApp({ animateEntrance: false });
          } else if (act === 'toggleEq') {
            SFX.tap(); state.eqShown = !state.eqShown; renderApp({ animateEntrance: false });
          } else if (act === 'toggleHint') {
            SFX.tap(); state.hintShown = !state.hintShown; renderApp({ animateEntrance: false });
          } else if (act === 'pickAns') {
            if (state.qSolved) return;
            SFX.tap();
            state.selectedChoiceVal = parseInt(btn.dataset.val, 10);
            state.selectedChoiceLabel = btn.textContent.trim();
            state.qWrong = false; state.qFeedback = '';
            renderApp({ animateEntrance: false });
          } else if (act === 'submitChoice') {
            if (state.qSolved || state.selectedChoiceVal === null) return;
            const q = state.sessionQuestions[state.qIdx];
            if (state.selectedChoiceVal === q.ans) {
              markQuestionSolved(`정답이야! ${q.ansLabel || q.ans}, 정확하게 풀었어!`);
              renderApp({ animateEntrance: false, triggerWinBurst: true });
            } else {
              state.attemptsTotal++; state.sessionWrong++; state.qWrong = true;
              recordWrong(state.playMissionId, q, state.selectedChoiceLabel || String(state.selectedChoiceVal));
              state.qFeedback = `조금 아쉬워! 아래 힌트를 보거나 다른 답을 골라 확인해 볼까?`;
              SFX.oops(); saveState(); renderApp({ animateEntrance: false });
            }
          } else if (act === 'hop10' || act === 'hop1') {
            if (state.qSolved) return;
            const q = state.sessionQuestions[state.qIdx], delta = act === 'hop10' ? 10 : 1;
            if (state.jumpPos + delta > q.max + 4) return;
            state.jumpPrevPos = state.jumpPos; state.jumpPos += delta; state.jumpHops.push(delta);
            state.qWrong = false; state.qFeedback = '';
            act === 'hop10' ? SFX.hop10() : SFX.hop1();
            renderApp({ animateEntrance: false, tweenJump: true });
          } else if (act === 'jumpCheck') {
            if (state.qSolved) return;
            const q = state.sessionQuestions[state.qIdx];
            if (state.jumpPos === q.target) {
              markQuestionSolved(`정확해! ${q.start} + ${q.add} = ${q.target} 완벽 도착!`);
              renderApp({ animateEntrance: false, triggerWinBurst: true });
            } else {
              state.attemptsTotal++; state.sessionWrong++; state.qWrong = true;
              recordWrong('jump', q, `${state.jumpPos}`);
              state.qFeedback = `조금 아쉬워! +10과 +1을 몇 번 점프했는지 다시 확인해 볼까?`;
              SFX.oops(); saveState(); renderApp({ animateEntrance: false });
            }
          } else if (act === 'hopReset') {
            const q = state.sessionQuestions[state.qIdx];
            state.jumpPrevPos = state.jumpPos; state.jumpPos = q.start; state.jumpHops = []; state.qWrong = false;
            SFX.tap(); renderApp({ animateEntrance: false, tweenJump: true });
          } else if (act === 'clkM') {
            if (state.qSolved) return;
            SFX.tick();
            const delta = parseInt(btn.dataset.delta, 10);
            let total = state.clockH * 60 + state.clockM + delta;
            if (total < 60) total += 720;
            state.clockH = ((Math.floor(total / 60) - 1 + 12) % 12) + 1;
            state.clockM = ((total % 60) + 60) % 60;
            state.qWrong = false; state.qFeedback = ''; renderApp({ animateEntrance: false });
          } else if (act === 'clkH') {
            if (state.qSolved) return;
            SFX.tick(); state.clockH = (state.clockH % 12) + 1; state.qWrong = false; state.qFeedback = '';
            renderApp({ animateEntrance: false });
          } else if (act === 'clkReset') {
            if (state.qSolved) return;
            const q = state.sessionQuestions[state.qIdx];
            state.clockH = q.startH; state.clockM = q.startM; state.qWrong = false; state.qFeedback = '';
            SFX.tap(); renderApp({ animateEntrance: false });
          } else if (act === 'clkCheck') {
            if (state.qSolved) return;
            const q = state.sessionQuestions[state.qIdx];
            if (state.clockH === q.th && state.clockM === q.tm) {
              markQuestionSolved(`딱 맞았어! ${q.th}시 ${q.tm}분 완벽해!`);
              renderApp({ animateEntrance: false, triggerWinBurst: true });
            } else {
              state.attemptsTotal++; state.sessionWrong++; state.qWrong = true;
              recordWrong('clock', q, `${state.clockH}시 ${pad2(state.clockM)}분`);
              state.qFeedback = `조금 아쉬워! 짧은 바늘(시)과 긴 바늘(분) 위치를 다시 살펴볼까?`;
              SFX.oops(); saveState(); renderApp({ animateEntrance: false });
            }
          } else if (act === 'addBlk') {
            if (state.qSolved) return;
            const u = parseInt(btn.dataset.u, 10);
            if (u === 1000 && state.blk1000 < 15) state.blk1000++;
            else if (u === 100 && state.blk100 < 20) state.blk100++;
            else if (u === 10 && state.blk10 < 20) state.blk10++;
            else if (u === 1 && state.blk1 < 30) state.blk1++;
            state.qWrong = false; state.qFeedback = ''; SFX.tick();
            renderApp({ animateEntrance: false });
          } else if (act === 'blkCheck') {
            if (state.qSolved) return;
            const cur = state.blk1000 * 1000 + state.blk100 * 100 + state.blk10 * 10 + state.blk1;
            const q = state.sessionQuestions[state.qIdx];
            if (cur === q.target) {
              markQuestionSolved(`완벽해! ${q.target.toLocaleString()} 자릿값 블록 조립 성공!`);
              renderApp({ animateEntrance: false, triggerWinBurst: true });
            } else {
              state.attemptsTotal++; state.sessionWrong++; state.qWrong = true;
              recordWrong(state.playMissionId, q, cur.toLocaleString());
              state.qFeedback = `조금 아쉬워! 블록을 다시 세어 보고 목표 수를 만들어 볼까?`;
              SFX.oops(); saveState(); renderApp({ animateEntrance: false });
            }
          } else if (act === 'resetBlk') {
            state.blk1000 = 0; state.blk100 = 0; state.blk10 = 0; state.blk1 = 0; state.qWrong = false; state.qFeedback = '';
            SFX.tap(); renderApp({ animateEntrance: false });
          } else if (act === 'multAdd') {
            const q = state.sessionQuestions[state.qIdx];
            if (state.multLit < q.groups) { state.multLit++; SFX.hop1(); renderApp({ animateEntrance: false }); }
          }
        });
      });

      if (window.gsap) {
        if (animateEntrance) gsap.fromTo('.gsap-stagger', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.035, ease: 'power3.out', clearProps: 'transform' });
        if (tweenJump) {
          const el = document.getElementById('posNum');
          if (el && state.jumpPrevPos !== state.jumpPos) {
            const obj = { v: state.jumpPrevPos };
            gsap.to(obj, { v: state.jumpPos, duration: 0.32, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(obj.v); } });
          }
        }
      }

      if (window.anime) {
        if (document.querySelector('.hop-arc-new')) {
          anime({ targets: '.hop-arc-new', strokeDashoffset: [anime.setDashoffset, 0], easing: 'easeOutCubic', duration: 420 });
        }
      }

      if (reopenAttend && state.screen === 'home') {
        const ab = document.getElementById('attendBackdrop');
        if (ab) ab.classList.remove('hidden');
      }
      if (reopenParent && state.screen === 'home') {
        const b = document.getElementById('parentBackdrop');
        if (b) b.classList.remove('hidden');
      }
      if (scrollTop) { window.scrollTo(0, 0); if (document.scrollingElement) document.scrollingElement.scrollTop = 0; }
      if (triggerWinBurst) setTimeout(() => launchPhysicsStars(w.theme.physicsPalette), 70);
    }

    let lastAutoSlot = detectTimeSlot();
    setInterval(() => {
      if (state.timeOverride === 'auto') {
        const curSlot = detectTimeSlot();
        if (curSlot !== lastAutoSlot) { lastAutoSlot = curSlot; renderApp({ animateEntrance: true }); }
      }
    }, 60000);

    document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
    document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });

    renderApp({ animateEntrance: true });
  })();
