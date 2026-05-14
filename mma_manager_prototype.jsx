import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Calendar, Users, ShoppingCart, Trophy, Dumbbell, Mail,
  ChevronRight, Play, Pause, Star, X, Check, AlertCircle,
  Building2, ArrowRight, Sword, Eye, Flame, FileText, Activity,
  Brain, Shield, Target, Zap, TrendingUp, TrendingDown, Heart,
  Home, Search, MessageSquare, Award, Crosshair, ScrollText,
  Handshake, FastForward, SkipForward, Hash
} from 'lucide-react';

// =============== CONSTANTS / DATA ===============

const WEIGHT_CLASSES = [
  { id: 'fw', name: '페더급', limit: 66 },
  { id: 'lw', name: '라이트급', limit: 70 },
  { id: 'ww', name: '웰터급', limit: 77 },
  { id: 'mw', name: '미들급', limit: 84 },
  { id: 'lhw', name: '라이트헤비급', limit: 93 },
];

const LEAGUES = [
  { id: 'gcl', name: 'GCL', fullName: 'Global Championship League', tier: 1, prestige: 100, color: '#dc2626', purse: 500000 },
  { id: 'pfc', name: 'PFC', fullName: 'Premier Fighting Championship', tier: 2, prestige: 75, color: '#ea580c', purse: 200000 },
  { id: 'ifc', name: 'IFC', fullName: 'International Fight Circuit', tier: 3, prestige: 55, color: '#d97706', purse: 80000 },
  { id: 'afc', name: 'AFC', fullName: 'Asia Fighting Championship', tier: 4, prestige: 40, color: '#ca8a04', purse: 30000 },
  { id: 'kfc', name: 'KFC', fullName: 'Korean Fighting Circuit', tier: 5, prestige: 25, color: '#65a30d', purse: 10000 },
  { id: 'lcs', name: 'LCS', fullName: 'Local Combat Series', tier: 6, prestige: 10, color: '#16a34a', purse: 3000 },
];

const PLAY_STYLES = [
  { id: 'pressure', name: '프레셔 파이터', desc: '전진 압박형, 끊임없이 거리를 좁힘' },
  { id: 'point', name: '아웃파이터', desc: '거리유지/포인트 위주의 수비적 파이팅' },
  { id: 'counter', name: '카운터 스트라이커', desc: '상대 공격을 받아치는 반격형' },
  { id: 'finisher', name: '피니셔', desc: '초반에 결판을 보려는 화끈한 스타일' },
  { id: 'grappler', name: '그래플러', desc: '테이크다운 후 그라운드 컨트롤' },
  { id: 'wrestler', name: '레슬링 베이스', desc: '레슬링으로 우위를 점하는 스타일' },
  { id: 'allrounder', name: '올라운더', desc: '전 영역에서 균형 잡힌 스타일' },
];

const TRAINING_PROGRAMS = [
  { id: 'striking', name: '타격 훈련', icon: '🥊', focus: ['punching', 'kicking', 'striking_def'], fatigue: 15 },
  { id: 'grappling', name: '그래플링 훈련', icon: '🤼', focus: ['bjj', 'wrestling', 'td_def'], fatigue: 18 },
  { id: 'wrestling', name: '레슬링 훈련', icon: '🤸', focus: ['td_off', 'wrestling', 'strength'], fatigue: 20 },
  { id: 'cardio', name: '카디오 훈련', icon: '🏃', focus: ['cardio', 'recovery'], fatigue: 22 },
  { id: 'strength', name: '근력 훈련', icon: '🏋️', focus: ['strength', 'punching', 'td_def'], fatigue: 25 },
  { id: 'sparring', name: '스파링', icon: '⚡', focus: ['punching', 'kicking', 'speed', 'fightiq'], fatigue: 30, injury: 0.03 },
  { id: 'film', name: '영상 분석', icon: '📹', focus: ['fightiq', 'composure'], fatigue: 5 },
  { id: 'recovery', name: '회복 / 휴식', icon: '😴', focus: [], fatigue: -25 },
];

// 가상 강팀 - "EPL 빅4" 컨셉. NERD팀, ATT같은 실존팀 컨셉 반영
const TEAMS = [
  { id: 't1', name: 'BLACK HOUSE', country: 'BRA', league: 'gcl', reputation: 95, prestige: 'elite' },
  { id: 't2', name: 'AKA', country: 'USA', league: 'gcl', reputation: 92, prestige: 'elite' },
  { id: 't3', name: 'JACKSON WINK', country: 'USA', league: 'gcl', reputation: 90, prestige: 'elite' },
  { id: 't4', name: 'TIGER MUAY', country: 'THA', league: 'gcl', reputation: 88, prestige: 'elite' },
  { id: 't5', name: 'TEAM ALPHA', country: 'USA', league: 'pfc', reputation: 75, prestige: 'top' },
  { id: 't6', name: 'NOVA UNIÃO', country: 'BRA', league: 'pfc', reputation: 72, prestige: 'top' },
  { id: 't7', name: 'CHUTE BOXE', country: 'BRA', league: 'pfc', reputation: 70, prestige: 'top' },
  { id: 't8', name: 'EVOLVE', country: 'SGP', league: 'ifc', reputation: 60, prestige: 'mid' },
  { id: 't9', name: 'KILL CLIFF', country: 'USA', league: 'ifc', reputation: 58, prestige: 'mid' },
  { id: 't10', name: 'TEAM HABEAS', country: 'KOR', league: 'afc', reputation: 50, prestige: 'mid' },
  { id: 't11', name: 'MAD FIGHTER', country: 'KOR', league: 'afc', reputation: 45, prestige: 'mid' },
  { id: 't12', name: 'BUSAN BJJ', country: 'KOR', league: 'kfc', reputation: 35, prestige: 'low' },
  { id: 't13', name: 'SEOUL STRIKE', country: 'KOR', league: 'kfc', reputation: 30, prestige: 'low' },
  // Player team
  { id: 'player', name: '내 체육관', country: 'KOR', league: 'lcs', reputation: 15, prestige: 'low', isPlayer: true },
  { id: 't14', name: 'INCHEON COMBAT', country: 'KOR', league: 'lcs', reputation: 18, prestige: 'low' },
  { id: 't15', name: 'DAEGU FC', country: 'KOR', league: 'lcs', reputation: 12, prestige: 'low' },
];

const FIRST_NAMES_KR = ['민준', '서준', '도윤', '예준', '시우', '주원', '하준', '지호', '준서', '준우', '현우', '도현', '지훈', '건우', '우진', '선우', '서진', '민재', '현준', '연우'];
const LAST_NAMES_KR = ['김', '이', '박', '최', '정', '강', '조', '윤', '장', '임', '한', '오', '서', '신', '권', '황', '안'];
const FIRST_NAMES_INTL = ['Carlos', 'Diego', 'Marco', 'Rafael', 'Jose', 'Eduardo', 'Lucas', 'Pedro', 'Anderson', 'Bruno', 'John', 'Mike', 'Tom', 'Jake', 'Ryan', 'Alex', 'Daniel', 'Chris', 'Khabib', 'Islam', 'Zabit', 'Yusuf', 'Khamzat'];
const LAST_NAMES_INTL = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Pereira', 'Costa', 'Ferreira', 'Rocha', 'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Nurmagomedov', 'Makhachev', 'Magomedov'];

const NICKNAMES = ['The Reaper', 'The Bull', '폭격기', '독사', 'The Storm', 'The Wizard', '강철', 'Bonecrusher', '천둥', '번개', 'The Predator', '진공', '코리안좀비', 'Stoneface', 'The Shark', '광인'];

// =============== HELPERS ===============

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randFloat = (min, max) => Math.random() * (max - min) + min;
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

function generateFighter(id, options = {}) {
  const isKorean = options.korean ?? (Math.random() < 0.4);
  const name = isKorean
    ? pick(LAST_NAMES_KR) + pick(FIRST_NAMES_KR)
    : pick(FIRST_NAMES_INTL) + ' ' + pick(LAST_NAMES_INTL);
  const nickname = Math.random() < 0.6 ? pick(NICKNAMES) : null;

  const tier = options.tier ?? 5;
  // tier 1 = top elite (overall 16-19), tier 6 = local (overall 6-10)
  const ovrBase = { 1: 17, 2: 14, 3: 12, 4: 10, 5: 8, 6: 7 }[tier];
  const ovrSpread = 2;
  const targetOverall = Math.max(5, Math.min(19, ovrBase + rand(-ovrSpread, ovrSpread)));

  // Generate attributes biased around overall, with specialization
  const specialty = options.style ?? pick(PLAY_STYLES).id;
  const att = {};
  const fields = ['punching', 'kicking', 'striking_def', 'speed', 'accuracy',
    'bjj', 'wrestling', 'td_off', 'td_def', 'clinch',
    'strength', 'cardio', 'chin', 'recovery',
    'patience', 'aggression', 'fightiq', 'composure', 'media'];

  fields.forEach(f => {
    att[f] = Math.max(3, Math.min(20, targetOverall + rand(-3, 3)));
  });

  // Apply specialty boost
  const boost = (keys, val = 2) => keys.forEach(k => att[k] = Math.min(20, att[k] + val));
  if (specialty === 'pressure') { boost(['aggression', 'cardio', 'strength']); }
  if (specialty === 'point') { boost(['striking_def', 'patience', 'fightiq', 'accuracy']); }
  if (specialty === 'counter') { boost(['accuracy', 'fightiq', 'patience', 'composure']); }
  if (specialty === 'finisher') { boost(['punching', 'aggression', 'speed']); }
  if (specialty === 'grappler') { boost(['bjj', 'td_off', 'clinch']); }
  if (specialty === 'wrestler') { boost(['wrestling', 'td_off', 'strength', 'td_def']); }

  const overall = Math.round(Object.values(att).reduce((a, b) => a + b, 0) / fields.length);
  const potential = Math.max(overall, Math.min(20, overall + rand(0, 6)));

  const age = options.age ?? rand(20, 36);
  const weightClassId = options.weightClass ?? pick(WEIGHT_CLASSES).id;
  const weightClass = WEIGHT_CLASSES.find(w => w.id === weightClassId);

  const wins = rand(2, 25);
  const losses = rand(0, Math.max(2, Math.floor(wins / 2.5)));

  // Salary scaling
  const baseSalary = Math.round(Math.pow(overall, 2.3) * 80);
  const fame = Math.max(1, overall - 5 + rand(-2, 4));
  const marketValue = Math.round(baseSalary * (10 + (potential - overall)) * 0.8);

  return {
    id, name, nickname, age,
    height: 165 + rand(-5, 30), reach: 165 + rand(-5, 32),
    weight: weightClass.limit - randFloat(0.2, 1.5),
    weightClassId,
    nationality: isKorean ? 'KOR' : pick(['USA', 'BRA', 'RUS', 'JPN', 'IRE', 'NZL', 'GBR']),
    team: options.team ?? null,
    attributes: att,
    overall, potential,
    playStyle: specialty,
    record: {
      wins, losses, draws: rand(0, 1),
      koWins: Math.floor(wins * randFloat(0.2, 0.6)),
      subWins: Math.floor(wins * randFloat(0.1, 0.4)),
    },
    salary: baseSalary,
    contractMonths: options.contractMonths ?? rand(6, 36),
    fame,
    marketValue,
    condition: 90 + rand(-10, 10),
    fatigue: rand(0, 25),
    morale: 70 + rand(-15, 25),
    injuryDays: 0,
    trainingFocus: 'sparring',
    tactics: {
      stance: 'balanced', // aggressive, balanced, defensive
      preferred: specialty === 'grappler' || specialty === 'wrestler' ? 'grappling' : 'striking',
      pace: 'medium',
    },
  };
}

function teamTier(team) {
  return LEAGUES.find(l => l.id === team.league)?.tier ?? 6;
}

function generateInitialFighters() {
  const fighters = [];
  let idCounter = 1;

  TEAMS.forEach(team => {
    const tier = teamTier(team);
    const count = team.isPlayer ? 6 : (tier <= 2 ? rand(5, 7) : rand(3, 5));
    for (let i = 0; i < count; i++) {
      fighters.push(generateFighter('f' + idCounter++, { tier, team: team.id }));
    }
  });

  // Free agents
  for (let i = 0; i < 25; i++) {
    fighters.push(generateFighter('f' + idCounter++, { tier: rand(3, 6), team: null }));
  }

  return fighters;
}

function formatMoney(n) {
  if (n >= 100000000) return `₩${(n / 100000000).toFixed(1)}억`;
  if (n >= 10000) return `₩${(n / 10000).toFixed(0)}만`;
  return `₩${n.toLocaleString()}`;
}

function formatDate(d) {
  return `${d.year}년 ${d.month}월 ${d.day}일`;
}

function advanceDateBy(date, days) {
  const monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let { year, month, day } = date;
  for (let i = 0; i < days; i++) {
    day++;
    if (day > monthDays[month - 1]) { day = 1; month++; }
    if (month > 12) { month = 1; year++; }
  }
  return { year, month, day };
}

function dateDiff(d1, d2) {
  const toDays = d => d.year * 365 + d.month * 30 + d.day;
  return toDays(d2) - toDays(d1);
}

// =============== FIGHT SIMULATION ENGINE ===============

function simulateFightTick(state, f1, f2, t1Tactics, t2Tactics) {
  // state: { pos1, pos2, hp1, hp2, sta1, sta2, position, log, round, timeLeft }
  // returns updated state

  const newState = { ...state, log: [...state.log] };
  const dist = Math.hypot(state.pos1.x - state.pos2.x, state.pos1.y - state.pos2.y);

  // Decide actions based on stats, tactics, position
  // Position: standing, clinch, ground_top1, ground_top2

  function actorAdvantage(actor, opponent) {
    return (actor.overall - opponent.overall) * 0.05;
  }

  function strikeAccuracy(actor, opponent) {
    const skill = (actor.attributes.accuracy + actor.attributes.speed) / 2;
    const def = (opponent.attributes.striking_def + opponent.attributes.speed) / 2;
    return 0.35 + (skill - def) * 0.04;
  }

  function strikeDamage(actor, type) {
    const power = type === 'kick' ? actor.attributes.kicking * 1.3 : actor.attributes.punching;
    const strBonus = actor.attributes.strength * 0.3;
    return Math.max(2, Math.round((power + strBonus) * 0.4 + Math.random() * 6));
  }

  function tryTakedown(actor, opponent) {
    const off = actor.attributes.td_off + actor.attributes.wrestling * 0.5 + actor.attributes.strength * 0.3;
    const def = opponent.attributes.td_def + opponent.attributes.wrestling * 0.5;
    return Math.random() < (off - def) * 0.04 + 0.35;
  }

  function tryGetUp(actor, opponent) {
    const escape = actor.attributes.wrestling + actor.attributes.strength * 0.5 + actor.attributes.bjj * 0.3;
    const hold = opponent.attributes.bjj + opponent.attributes.wrestling * 0.5;
    return Math.random() < (escape - hold) * 0.04 + 0.3;
  }

  function trySubmission(actor, opponent) {
    const sub = actor.attributes.bjj * 1.2;
    const def = opponent.attributes.bjj + opponent.attributes.composure * 0.4;
    return Math.random() < (sub - def) * 0.025 + 0.05;
  }

  // Stamina drain
  const sta1Drain = randFloat(0.3, 0.9);
  const sta2Drain = randFloat(0.3, 0.9);
  newState.sta1 = Math.max(0, state.sta1 - sta1Drain);
  newState.sta2 = Math.max(0, state.sta2 - sta2Drain);

  // Cardio matters - low stamina = penalty
  const sta1Mult = newState.sta1 < 30 ? 0.6 : newState.sta1 < 60 ? 0.85 : 1.0;
  const sta2Mult = newState.sta2 < 30 ? 0.6 : newState.sta2 < 60 ? 0.85 : 1.0;

  // Active fighter (random pick weighted by aggression)
  const agg1Bias = f1.attributes.aggression + (t1Tactics.stance === 'aggressive' ? 5 : 0) - (t1Tactics.stance === 'defensive' ? 5 : 0);
  const agg2Bias = f2.attributes.aggression + (t2Tactics.stance === 'aggressive' ? 5 : 0) - (t2Tactics.stance === 'defensive' ? 5 : 0);
  const f1Active = Math.random() < (agg1Bias / (agg1Bias + agg2Bias));

  const actor = f1Active ? f1 : f2;
  const opponent = f1Active ? f2 : f1;
  const actorTactics = f1Active ? t1Tactics : t2Tactics;
  const aMult = f1Active ? sta1Mult : sta2Mult;

  // ===== POSITION-BASED ACTIONS =====
  if (state.position === 'standing') {
    // Movement
    if (dist > 100) {
      // Close distance or maintain
      const wantsClose = actorTactics.stance === 'aggressive' || actor.attributes.aggression > 13;
      if (wantsClose) {
        const dx = state.pos2.x - state.pos1.x, dy = state.pos2.y - state.pos1.y;
        const len = Math.hypot(dx, dy) || 1;
        const moveAmt = 20;
        if (f1Active) {
          newState.pos1 = { x: state.pos1.x + dx / len * moveAmt, y: state.pos1.y + dy / len * moveAmt };
        } else {
          newState.pos2 = { x: state.pos2.x - dx / len * moveAmt, y: state.pos2.y - dy / len * moveAmt };
        }
      }
    } else {
      // Within striking range - act
      const action = Math.random();
      const wantsTD = actorTactics.preferred === 'grappling';

      if (wantsTD && action < 0.35) {
        // Takedown attempt
        if (tryTakedown(actor, opponent)) {
          newState.position = f1Active ? 'ground_top1' : 'ground_top2';
          newState.log.push({ t: state.timeLeft, text: `${actor.name}, 깔끔한 테이크다운 성공!`, type: 'td' });
          newState[f1Active ? 'hp2' : 'hp1'] = Math.max(0, (f1Active ? state.hp2 : state.hp1) - rand(3, 8));
        } else {
          newState.log.push({ t: state.timeLeft, text: `${actor.name}의 테이크다운 시도 - ${opponent.name}이(가) 방어!`, type: 'miss' });
        }
      } else {
        // Strike
        const strikeType = Math.random() < 0.7 ? 'punch' : 'kick';
        const acc = strikeAccuracy(actor, opponent) * aMult;
        if (Math.random() < acc) {
          const dmg = strikeDamage(actor, strikeType);
          if (f1Active) newState.hp2 = Math.max(0, state.hp2 - dmg);
          else newState.hp1 = Math.max(0, state.hp1 - dmg);

          const verb = strikeType === 'kick' ? '강력한 킥' : (dmg > 12 ? '묵직한 펀치' : dmg > 7 ? '깨끗한 펀치' : '잽');
          newState.log.push({ t: state.timeLeft, text: `${actor.name}의 ${verb}이 ${opponent.name}에게 적중!`, type: 'hit', dmg });

          // Damage flash
          newState.flash = f1Active ? 'p2' : 'p1';
        } else {
          newState.log.push({ t: state.timeLeft, text: `${actor.name}의 ${strikeType === 'kick' ? '킥' : '펀치'} - ${opponent.name}이(가) 위빙으로 회피!`, type: 'miss' });
        }
      }
    }
  } else if (state.position === 'ground_top1' || state.position === 'ground_top2') {
    const topIsF1 = state.position === 'ground_top1';
    const top = topIsF1 ? f1 : f2;
    const bot = topIsF1 ? f2 : f1;

    if (Math.random() < 0.3) {
      // Bottom tries to get up
      if (tryGetUp(bot, top)) {
        newState.position = 'standing';
        newState.log.push({ t: state.timeLeft, text: `${bot.name} 가드에서 일어나기 성공!`, type: 'escape' });
      } else {
        newState.log.push({ t: state.timeLeft, text: `${bot.name} 일어나려 시도... ${top.name}이(가) 컨트롤 유지`, type: 'control' });
      }
    } else if (Math.random() < 0.4 && top.attributes.bjj > 11) {
      // Top tries submission
      if (trySubmission(top, bot)) {
        if (topIsF1) newState.hp2 = 0; else newState.hp1 = 0;
        newState.log.push({ t: state.timeLeft, text: `${top.name}의 ${pick(['리어 네이키드 초크', '암바', '트라이앵글', '길로틴'])} 서브미션!! 탭아웃!`, type: 'sub' });
        newState.finishedBy = 'submission';
      } else {
        newState.log.push({ t: state.timeLeft, text: `${top.name} 서브미션 시도... ${bot.name} 디펜스`, type: 'control' });
      }
    } else {
      // Ground and pound
      const dmg = rand(2, 5);
      if (topIsF1) newState.hp2 = Math.max(0, state.hp2 - dmg);
      else newState.hp1 = Math.max(0, state.hp1 - dmg);
      newState.log.push({ t: state.timeLeft, text: `${top.name}의 그라운드 파운드! (${dmg} dmg)`, type: 'gnp' });
    }
  }

  // Check finish conditions
  if (newState.hp1 <= 0 && !newState.finishedBy) {
    newState.finishedBy = 'ko';
    newState.winnerId = f2.id;
    newState.log.push({ t: state.timeLeft, text: `${f2.name}의 KO 승리!`, type: 'finish' });
  } else if (newState.hp2 <= 0 && !newState.finishedBy) {
    newState.finishedBy = 'ko';
    newState.winnerId = f1.id;
    newState.log.push({ t: state.timeLeft, text: `${f1.name}의 KO 승리!`, type: 'finish' });
  } else if (newState.finishedBy === 'submission') {
    newState.winnerId = state.position === 'ground_top1' ? f1.id : f2.id;
  }

  return newState;
}

// =============== UI COMPONENTS ===============

const COLORS = {
  bg: '#0a0a0a',
  surface: '#161616',
  surfaceLight: '#1f1f1f',
  border: '#2a2a2a',
  text: '#e5e5e5',
  textDim: '#888',
  primary: '#dc2626',
  primaryDark: '#991b1b',
  accent: '#f59e0b',
  success: '#22c55e',
  danger: '#ef4444',
};

function Stat({ label, value, max = 20 }) {
  const pct = (value / max) * 100;
  const color = value >= 16 ? '#facc15' : value >= 13 ? '#22c55e' : value >= 9 ? '#94a3b8' : '#64748b';
  return (
    <div className="flex items-center gap-2 text-xs">
      <div className="w-20 text-neutral-400">{label}</div>
      <div className="flex-1 h-1.5 bg-neutral-800 rounded-sm overflow-hidden">
        <div style={{ width: `${pct}%`, background: color }} className="h-full transition-all" />
      </div>
      <div style={{ color, fontFamily: 'JetBrains Mono, monospace' }} className="w-6 text-right font-bold">{value}</div>
    </div>
  );
}

function OverallBadge({ value, potential, size = 'md' }) {
  const color = value >= 16 ? 'from-yellow-500 to-amber-600' :
                value >= 13 ? 'from-emerald-500 to-emerald-700' :
                value >= 9 ? 'from-slate-400 to-slate-600' : 'from-slate-600 to-slate-800';
  const sizeCls = size === 'lg' ? 'w-16 h-16 text-2xl' : size === 'sm' ? 'w-9 h-9 text-sm' : 'w-12 h-12 text-lg';
  return (
    <div className="flex flex-col items-center">
      <div className={`${sizeCls} rounded-md bg-gradient-to-br ${color} flex items-center justify-center font-bold text-black shadow-lg`}
        style={{ fontFamily: 'Oswald, sans-serif' }}>
        {value}
      </div>
      {potential && potential > value && (
        <div className="text-[10px] text-neutral-500 mt-0.5">잠재 {potential}</div>
      )}
    </div>
  );
}

function FighterAvatar({ fighter, size = 'md' }) {
  const initials = (fighter.name.match(/[A-Z]/g)?.join('') || fighter.name.slice(0, 2));
  const colorIdx = fighter.id.charCodeAt(1) % 6;
  const colors = ['#dc2626', '#ea580c', '#0891b2', '#7c3aed', '#c026d3', '#65a30d'];
  const sizeCls = size === 'lg' ? 'w-16 h-16 text-xl' : size === 'sm' ? 'w-8 h-8 text-xs' : 'w-12 h-12 text-base';
  return (
    <div className={`${sizeCls} rounded-md flex items-center justify-center font-bold text-white shrink-0 relative overflow-hidden`}
      style={{ background: `linear-gradient(135deg, ${colors[colorIdx]}, ${colors[colorIdx]}99)` }}>
      <span style={{ fontFamily: 'Oswald, sans-serif' }}>{initials.slice(0, 2).toUpperCase()}</span>
    </div>
  );
}

// =============== MAIN APP ===============

export default function MMAManagerApp() {
  // Load fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=JetBrains+Mono:wght@400;500;700&family=Oswald:wght@300;400;500;600;700&family=Noto+Sans+KR:wght@300;400;500;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch (e) { } };
  }, []);

  const [date, setDate] = useState({ year: 2026, month: 5, day: 14 });
  const [fighters, setFighters] = useState(() => generateInitialFighters());
  const [teams] = useState(TEAMS);
  const [money, setMoney] = useState(50000000);
  const [reputation, setReputation] = useState(15);
  const [tab, setTab] = useState('home');
  const [selectedFighter, setSelectedFighter] = useState(null);
  const [emails, setEmails] = useState([
    { id: 1, from: '관리자', subject: 'MMA 매니저에 오신 것을 환영합니다', body: '체육관장님, 환영합니다! 좌측 탭에서 선수를 관리하고 경기를 진행해보세요. 일정에 따라 평가전과 이적 제의가 들어올 것입니다.', date: { year: 2026, month: 5, day: 14 }, read: false },
    { id: 2, from: 'LCS 운영위', subject: '신규 시즌 일정 안내', body: 'LCS 시즌이 진행 중입니다. 소속 선수들의 매치메이킹이 곧 시작됩니다.', date: { year: 2026, month: 5, day: 14 }, read: false },
  ]);
  const [scheduledFights, setScheduledFights] = useState([]);
  const [activeFight, setActiveFight] = useState(null);

  // Initialize: schedule first fight for a player fighter
  useEffect(() => {
    if (scheduledFights.length === 0) {
      const playerFighters = fighters.filter(f => f.team === 'player');
      if (playerFighters.length > 0) {
        const f = playerFighters[0];
        const opponent = fighters.find(o => o.team !== 'player' && o.weightClassId === f.weightClassId && Math.abs(o.overall - f.overall) <= 3);
        if (opponent) {
          setScheduledFights([{
            id: 'fight1',
            date: advanceDateBy(date, 7),
            league: 'lcs',
            fighter1Id: f.id,
            fighter2Id: opponent.id,
            isMain: false,
            rounds: 3,
          }]);
        }
      }
    }
    // eslint-disable-next-line
  }, []);

  const playerFighters = fighters.filter(f => f.team === 'player');
  const playerTeam = teams.find(t => t.id === 'player');

  function advanceDay(days = 1) {
    let curDate = date;
    let newFighters = [...fighters];
    let newEmails = [...emails];
    let newScheduled = [...scheduledFights];
    let newMoney = money;
    let newRep = reputation;

    for (let i = 0; i < days; i++) {
      curDate = advanceDateBy(curDate, 1);

      // Daily training effects
      newFighters = newFighters.map(f => {
        if (f.team !== 'player') return f;
        const prog = TRAINING_PROGRAMS.find(p => p.id === f.trainingFocus) || TRAINING_PROGRAMS[0];
        let newFatigue = Math.max(0, Math.min(100, f.fatigue + prog.fatigue / 7));
        let newCond = Math.max(0, Math.min(100, f.condition + (prog.id === 'recovery' ? 5 : -1)));
        let newInjury = f.injuryDays;
        if (prog.injury && Math.random() < prog.injury && f.injuryDays === 0) {
          newInjury = rand(7, 21);
        }
        if (newInjury > 0) newInjury--;

        // Training progress (slow, gradual)
        let newAtt = { ...f.attributes };
        if (newInjury === 0 && Math.random() < 0.15 && prog.focus.length > 0 && f.overall < f.potential) {
          const targetAttr = pick(prog.focus);
          if (newAtt[targetAttr] !== undefined && newAtt[targetAttr] < 20) {
            newAtt[targetAttr] = Math.min(20, newAtt[targetAttr] + 1);
          }
        }
        const newOverall = Math.round(Object.values(newAtt).reduce((a, b) => a + b, 0) / Object.keys(newAtt).length);

        return { ...f, fatigue: newFatigue, condition: newCond, attributes: newAtt, overall: newOverall, injuryDays: newInjury };
      });

      // Check scheduled fights
      const todaysFights = newScheduled.filter(f => f.date.year === curDate.year && f.date.month === curDate.month && f.date.day === curDate.day);
      if (todaysFights.length > 0) {
        // Open the first fight - stop advancing
        setDate(curDate);
        setFighters(newFighters);
        setEmails(newEmails);
        setScheduledFights(newScheduled);
        setMoney(newMoney);
        setReputation(newRep);
        setActiveFight(todaysFights[0]);
        return;
      }

      // Random events
      if (Math.random() < 0.08) {
        // New email
        const eventTypes = [
          { from: 'AFC 매치메이커', subject: '평가전 제의', body: '귀 소속 선수에게 AFC 평가전 제의가 들어왔습니다. 좋은 모습을 보이면 상위 리그 진출이 가능합니다.' },
          { from: '스카우터 박감독', subject: '유망주 발견', body: '지방 대회에서 유망한 선수를 발견했습니다. 이적시장에서 확인해보세요.' },
          { from: '미디어', subject: '인터뷰 요청', body: '체육관 소속 선수의 인터뷰 요청이 들어왔습니다. 노출 기회입니다.' },
        ];
        const e = pick(eventTypes);
        newEmails = [...newEmails, { id: Date.now() + i, ...e, date: curDate, read: false }];
      }
    }

    setDate(curDate);
    setFighters(newFighters);
    setEmails(newEmails);
    setScheduledFights(newScheduled);
    setMoney(newMoney);
    setReputation(newRep);
  }

  function handleFightResult(result) {
    // result: { winnerId, loserId, method, round, time }
    setActiveFight(null);
    let newFighters = fighters.map(f => {
      if (f.id === result.winnerId) {
        return {
          ...f,
          record: {
            ...f.record,
            wins: f.record.wins + 1,
            koWins: f.record.koWins + (result.method === 'ko' ? 1 : 0),
            subWins: f.record.subWins + (result.method === 'submission' ? 1 : 0),
          },
          fame: Math.min(20, f.fame + 1),
          fatigue: Math.min(100, f.fatigue + 30),
          condition: Math.max(40, f.condition - 15),
          morale: Math.min(100, f.morale + 10),
        };
      }
      if (f.id === result.loserId) {
        return {
          ...f,
          record: { ...f.record, losses: f.record.losses + 1 },
          fatigue: Math.min(100, f.fatigue + 35),
          condition: Math.max(20, f.condition - 25),
          morale: Math.max(10, f.morale - 15),
        };
      }
      return f;
    });
    setFighters(newFighters);

    // Add news email
    const winner = newFighters.find(f => f.id === result.winnerId);
    const loser = newFighters.find(f => f.id === result.loserId);
    setEmails(prev => [...prev, {
      id: Date.now(),
      from: 'LCS 미디어',
      subject: `${winner.name} 승리!`,
      body: `${winner.name}이(가) ${loser.name}을(를) ${result.round}라운드 ${result.method === 'ko' ? 'KO' : result.method === 'submission' ? '서브미션' : '판정'}으로 꺾었습니다. 명성이 상승했습니다.`,
      date,
      read: false,
    }]);

    // Award money & reputation
    if (winner.team === 'player') {
      setMoney(m => m + 2000000);
      setReputation(r => r + 3);
    }

    // Remove fight from schedule
    setScheduledFights(prev => prev.filter(s => s.id !== activeFight.id));
  }

  // =========== RENDER ===========

  if (activeFight) {
    return <FightSimulationView fight={activeFight} fighters={fighters} onComplete={handleFightResult} />;
  }

  return (
    <div className="min-h-screen text-white" style={{
      background: COLORS.bg,
      fontFamily: '"Noto Sans KR", system-ui, sans-serif'
    }}>
      <style>{`
        .display-font { font-family: 'Bebas Neue', 'Oswald', sans-serif; letter-spacing: 0.02em; }
        .mono { font-family: 'JetBrains Mono', monospace; }
        .oswald { font-family: 'Oswald', sans-serif; }
        .scrollbar-thin::-webkit-scrollbar { width: 6px; height: 6px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: #0a0a0a; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 3px; }
        .hover-row:hover { background: #1f1f1f; }
        @keyframes pulse-red { 0%, 100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.5); } 50% { box-shadow: 0 0 0 8px rgba(220, 38, 38, 0); } }
        .pulse-red { animation: pulse-red 2s infinite; }
      `}</style>

      <TopBar
        date={date}
        money={money}
        reputation={reputation}
        teamName={playerTeam.name}
        onAdvance={(d) => advanceDay(d)}
        emailCount={emails.filter(e => !e.read).length}
      />

      <Navigation tab={tab} setTab={setTab} />

      <div className="max-w-7xl mx-auto px-6 py-6">
        {tab === 'home' && <DashboardView fighters={playerFighters} scheduledFights={scheduledFights} teams={teams} date={date} reputation={reputation} onFighterSelect={setSelectedFighter} emails={emails} />}
        {tab === 'roster' && <RosterView fighters={playerFighters} onFighterSelect={setSelectedFighter} />}
        {tab === 'training' && <TrainingView fighters={playerFighters} setFighters={setFighters} allFighters={fighters} />}
        {tab === 'market' && <MarketView fighters={fighters} teams={teams} money={money} setMoney={setMoney} setFighters={setFighters} onSelect={setSelectedFighter} />}
        {tab === 'meeting' && <MeetingView fighters={playerFighters} setFighters={setFighters} allFighters={fighters} money={money} setMoney={setMoney} />}
        {tab === 'cooperation' && <CooperationView teams={teams} reputation={reputation} setReputation={setReputation} />}
        {tab === 'contract' && <ContractView fighters={playerFighters} money={money} />}
        {tab === 'computer' && <ComputerView emails={emails} setEmails={setEmails} fighters={fighters} teams={teams} date={date} scheduledFights={scheduledFights} />}
      </div>

      {selectedFighter && (
        <FighterDetailModal fighter={fighters.find(f => f.id === selectedFighter)} onClose={() => setSelectedFighter(null)} teams={teams} />
      )}
    </div>
  );
}

// =============== TOP BAR ===============

function TopBar({ date, money, reputation, teamName, onAdvance, emailCount }) {
  return (
    <div className="border-b sticky top-0 z-30" style={{ background: COLORS.surface, borderColor: COLORS.border }}>
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #dc2626, #7f1d1d)' }}>
            <Sword className="w-5 h-5" />
          </div>
          <div>
            <div className="display-font text-2xl tracking-wider">{teamName}</div>
            <div className="text-xs text-neutral-500">LCS · 평판 {reputation}</div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center">
            <div className="text-[10px] uppercase tracking-widest text-neutral-500">DATE</div>
            <div className="oswald text-lg">{formatDate(date)}</div>
          </div>

          <div className="flex flex-col items-end">
            <div className="text-[10px] uppercase tracking-widest text-neutral-500">팀자금</div>
            <div className="oswald text-lg" style={{ color: COLORS.accent }}>{formatMoney(money)}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onAdvance(1)}
            className="px-3 py-2 border rounded text-xs hover:bg-neutral-800 transition flex items-center gap-1.5"
            style={{ borderColor: COLORS.border }}
          >
            <ChevronRight className="w-3.5 h-3.5" /> 1일
          </button>
          <button
            onClick={() => onAdvance(7)}
            className="px-3 py-2 border rounded text-xs hover:bg-neutral-800 transition flex items-center gap-1.5"
            style={{ borderColor: COLORS.border }}
          >
            <FastForward className="w-3.5 h-3.5" /> 1주
          </button>
          <button
            onClick={() => onAdvance(30)}
            className="px-4 py-2 rounded text-sm font-bold transition flex items-center gap-1.5 oswald tracking-wider"
            style={{ background: COLORS.primary }}
          >
            <SkipForward className="w-4 h-4" /> 계속
          </button>
        </div>
      </div>
    </div>
  );
}

// =============== NAVIGATION ===============

function Navigation({ tab, setTab }) {
  const tabs = [
    { id: 'home', label: '체육관', icon: Home },
    { id: 'roster', label: '관원', icon: Users },
    { id: 'training', label: '훈련', icon: Dumbbell },
    { id: 'meeting', label: '면담', icon: MessageSquare },
    { id: 'cooperation', label: '협력', icon: Handshake },
    { id: 'contract', label: '계약', icon: FileText },
    { id: 'market', label: '이적시장', icon: ShoppingCart },
    { id: 'computer', label: '내 컴퓨터', icon: Mail },
  ];
  return (
    <div className="border-b" style={{ background: COLORS.surface, borderColor: COLORS.border }}>
      <div className="max-w-7xl mx-auto px-6 flex">
        {tabs.map(t => {
          const Icon = t.icon;
          const isActive = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="px-5 py-3 text-xs uppercase tracking-widest transition relative oswald"
              style={{
                color: isActive ? '#fff' : COLORS.textDim,
                borderBottom: isActive ? `2px solid ${COLORS.primary}` : '2px solid transparent',
              }}
            >
              <div className="flex items-center gap-2">
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// =============== DASHBOARD VIEW ===============

function DashboardView({ fighters, scheduledFights, teams, date, reputation, onFighterSelect, emails }) {
  const topFighter = [...fighters].sort((a, b) => b.overall - a.overall)[0];
  const recentEmails = [...emails].reverse().slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Gym Hero */}
      <div className="relative h-48 rounded overflow-hidden border" style={{ borderColor: COLORS.border }}>
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, #1c1917 0%, #0a0a0a 100%)',
        }}>
          {/* Octagon icon pattern */}
          <svg className="absolute right-0 top-0 h-full opacity-10" viewBox="0 0 400 200">
            <polygon points="100,30 250,30 320,100 250,170 100,170 30,100"
              fill="none" stroke="#dc2626" strokeWidth="2" />
            <polygon points="130,50 220,50 280,100 220,150 130,150 70,100"
              fill="none" stroke="#dc2626" strokeWidth="1" />
          </svg>
        </div>
        <div className="relative h-full flex items-center px-8">
          <div>
            <div className="text-xs uppercase tracking-widest text-neutral-500 mb-1">현재 시즌</div>
            <h1 className="display-font text-5xl">{date.year} 시즌</h1>
            <div className="mt-2 flex gap-6 text-sm">
              <div><span className="text-neutral-500">소속 선수: </span><span className="oswald text-lg">{fighters.length}</span></div>
              <div><span className="text-neutral-500">평판: </span><span className="oswald text-lg">{reputation}</span></div>
              <div><span className="text-neutral-500">예정 경기: </span><span className="oswald text-lg">{scheduledFights.length}</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Upcoming fights */}
        <div className="col-span-2 border rounded" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
          <div className="px-5 py-3 border-b flex items-center justify-between" style={{ borderColor: COLORS.border }}>
            <h2 className="oswald text-sm uppercase tracking-widest flex items-center gap-2">
              <Flame className="w-4 h-4 text-red-500" /> 예정된 경기
            </h2>
          </div>
          <div className="p-5 space-y-3">
            {scheduledFights.length === 0 ? (
              <div className="text-center py-8 text-neutral-500 text-sm">예정된 경기 없음. 매니저가 매치메이킹 중...</div>
            ) : scheduledFights.map(f => {
              const f1 = fighters.find(x => x.id === f.fighter1Id);
              const f2 = teams ? null : null;
              const all = window.__allFighters || [];
              return (
                <FightCard key={f.id} fight={f} fighter1={f1} />
              );
            })}
          </div>
        </div>

        {/* Star fighter */}
        <div className="border rounded p-5" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
          <h2 className="oswald text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-500" /> 간판 선수
          </h2>
          {topFighter ? (
            <button onClick={() => onFighterSelect(topFighter.id)} className="w-full text-left">
              <div className="flex items-center gap-3 mb-3">
                <FighterAvatar fighter={topFighter} size="lg" />
                <div className="flex-1">
                  <div className="oswald text-lg leading-tight">{topFighter.name}</div>
                  {topFighter.nickname && <div className="text-xs text-neutral-500 italic">"{topFighter.nickname}"</div>}
                  <div className="text-xs text-neutral-400 mt-1">
                    {WEIGHT_CLASSES.find(w => w.id === topFighter.weightClassId)?.name} · {topFighter.record.wins}-{topFighter.record.losses}
                  </div>
                </div>
                <OverallBadge value={topFighter.overall} potential={topFighter.potential} />
              </div>
              <div className="text-xs text-neutral-500 mt-2">
                {PLAY_STYLES.find(p => p.id === topFighter.playStyle)?.name}
              </div>
            </button>
          ) : (
            <div className="text-sm text-neutral-500">소속 선수가 없습니다.</div>
          )}
        </div>
      </div>

      {/* Recent emails preview */}
      <div className="border rounded" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
        <div className="px-5 py-3 border-b" style={{ borderColor: COLORS.border }}>
          <h2 className="oswald text-sm uppercase tracking-widest">최근 알림</h2>
        </div>
        <div className="divide-y" style={{ borderColor: COLORS.border }}>
          {recentEmails.map(e => (
            <div key={e.id} className="px-5 py-3 hover-row text-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {!e.read && <div className="w-1.5 h-1.5 rounded-full bg-red-500" />}
                  <span className="text-neutral-500 text-xs w-24">{e.from}</span>
                  <span>{e.subject}</span>
                </div>
                <span className="text-xs text-neutral-600">{e.date.month}/{e.date.day}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FightCard({ fight, fighter1 }) {
  const f1 = fighter1;
  if (!f1) return null;
  return (
    <div className="border rounded p-4" style={{ borderColor: COLORS.border, background: COLORS.surfaceLight }}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="oswald text-base">{LEAGUES.find(l => l.id === fight.league)?.name} · {fight.isMain ? '메인카드' : '언더카드'}</div>
          <div className="text-xs text-neutral-500">{formatDate(fight.date)} · {fight.rounds}라운드</div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 flex-1">
          <FighterAvatar fighter={f1} />
          <div>
            <div className="oswald">{f1.name}</div>
            <div className="text-xs text-neutral-500">{f1.record.wins}-{f1.record.losses} · OVR {f1.overall}</div>
          </div>
        </div>
        <div className="oswald text-2xl text-red-500">VS</div>
        <div className="flex-1 text-right">
          <div className="text-xs text-neutral-500">상대 선수</div>
          <div className="oswald text-sm">매치 확정됨</div>
        </div>
      </div>
    </div>
  );
}

// =============== ROSTER VIEW ===============

function RosterView({ fighters, onFighterSelect }) {
  const [sortBy, setSortBy] = useState('overall');
  const sorted = useMemo(() => {
    return [...fighters].sort((a, b) => {
      if (sortBy === 'overall') return b.overall - a.overall;
      if (sortBy === 'potential') return b.potential - a.potential;
      if (sortBy === 'age') return a.age - b.age;
      if (sortBy === 'salary') return b.salary - a.salary;
      return 0;
    });
  }, [fighters, sortBy]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="display-font text-3xl">관원 명단</h2>
        <div className="flex gap-2 text-xs">
          {[['overall', '능력치'], ['potential', '잠재력'], ['age', '나이'], ['salary', '연봉']].map(([id, label]) => (
            <button key={id} onClick={() => setSortBy(id)}
              className="px-3 py-1.5 rounded border oswald uppercase tracking-wider"
              style={{
                background: sortBy === id ? COLORS.primary : 'transparent',
                borderColor: sortBy === id ? COLORS.primary : COLORS.border,
              }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="border rounded overflow-hidden" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
        <div className="grid grid-cols-12 px-4 py-2 text-xs uppercase tracking-wider text-neutral-500 border-b oswald" style={{ borderColor: COLORS.border }}>
          <div className="col-span-4">선수</div>
          <div className="col-span-2">체급</div>
          <div className="col-span-1 text-center">OVR</div>
          <div className="col-span-2">전적</div>
          <div className="col-span-2">스타일</div>
          <div className="col-span-1 text-right">컨디션</div>
        </div>
        {sorted.map(f => (
          <button
            key={f.id}
            onClick={() => onFighterSelect(f.id)}
            className="w-full grid grid-cols-12 px-4 py-3 text-sm border-b hover-row text-left items-center"
            style={{ borderColor: COLORS.border }}
          >
            <div className="col-span-4 flex items-center gap-3">
              <FighterAvatar fighter={f} size="sm" />
              <div>
                <div className="leading-tight">{f.name} <span className="text-xs text-neutral-500">({f.age})</span></div>
                {f.nickname && <div className="text-xs text-neutral-600 italic">"{f.nickname}"</div>}
              </div>
            </div>
            <div className="col-span-2 text-xs text-neutral-400">{WEIGHT_CLASSES.find(w => w.id === f.weightClassId)?.name}</div>
            <div className="col-span-1 flex justify-center">
              <div className="mono text-sm" style={{ color: f.overall >= 13 ? COLORS.success : f.overall >= 9 ? '#94a3b8' : '#64748b' }}>
                {f.overall}/{f.potential}
              </div>
            </div>
            <div className="col-span-2 mono text-xs">{f.record.wins}-{f.record.losses}-{f.record.draws}</div>
            <div className="col-span-2 text-xs text-neutral-400">{PLAY_STYLES.find(p => p.id === f.playStyle)?.name}</div>
            <div className="col-span-1 flex justify-end items-center gap-1">
              {f.injuryDays > 0 ? (
                <span className="text-red-500 text-xs">부상 {f.injuryDays}일</span>
              ) : (
                <div className="w-16 h-1.5 bg-neutral-800 rounded-sm overflow-hidden">
                  <div style={{ width: `${f.condition}%`, background: f.condition > 70 ? COLORS.success : f.condition > 40 ? COLORS.accent : COLORS.danger }} className="h-full" />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// =============== FIGHTER DETAIL MODAL ===============

function FighterDetailModal({ fighter, onClose, teams }) {
  if (!fighter) return null;
  const team = teams.find(t => t.id === fighter.team);
  const wc = WEIGHT_CLASSES.find(w => w.id === fighter.weightClassId);
  const style = PLAY_STYLES.find(p => p.id === fighter.playStyle);

  const attrCategories = [
    { name: '타격', icon: Crosshair, attrs: ['punching', 'kicking', 'striking_def', 'speed', 'accuracy'], labels: ['펀치력', '킥력', '타격디펜스', '속도', '정확도'] },
    { name: '그래플링', icon: Activity, attrs: ['bjj', 'wrestling', 'td_off', 'td_def', 'clinch'], labels: ['주짓수', '레슬링', '테이크다운', 'TD 디펜스', '클린치'] },
    { name: '피지컬', icon: Zap, attrs: ['strength', 'cardio', 'chin', 'recovery'], labels: ['파워', '카디오', '맷집', '회복력'] },
    { name: '멘탈', icon: Brain, attrs: ['patience', 'aggression', 'fightiq', 'composure', 'media'], labels: ['인내심', '공격성', '파이트IQ', '침착함', '말빨'] },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.85)' }} onClick={onClose}>
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto scrollbar-thin border rounded"
        style={{ background: COLORS.surface, borderColor: COLORS.border }}
        onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b" style={{ borderColor: COLORS.border }}>
          <div className="flex justify-between items-start mb-4">
            <button onClick={onClose} className="ml-auto"><X className="w-5 h-5 text-neutral-500" /></button>
          </div>
          <div className="flex gap-6">
            <FighterAvatar fighter={fighter} size="lg" />
            <div className="flex-1">
              <div className="text-xs text-neutral-500 uppercase tracking-widest">{fighter.nationality} · {team?.name || '무소속'}</div>
              <h1 className="display-font text-4xl leading-none mt-1">{fighter.name}</h1>
              {fighter.nickname && <div className="text-neutral-400 italic mt-1">"{fighter.nickname}"</div>}
              <div className="flex gap-4 mt-3 text-sm">
                <div><span className="text-neutral-500">나이</span> <span className="oswald">{fighter.age}</span></div>
                <div><span className="text-neutral-500">신장</span> <span className="oswald">{fighter.height}cm</span></div>
                <div><span className="text-neutral-500">리치</span> <span className="oswald">{fighter.reach}cm</span></div>
                <div><span className="text-neutral-500">체급</span> <span className="oswald">{wc?.name}</span></div>
              </div>
            </div>
            <OverallBadge value={fighter.overall} potential={fighter.potential} size="lg" />
          </div>
        </div>

        <div className="p-6 grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            {attrCategories.map(cat => {
              const Icon = cat.icon;
              return (
                <div key={cat.name}>
                  <div className="oswald text-sm uppercase tracking-widest mb-3 flex items-center gap-2 text-neutral-400">
                    <Icon className="w-3.5 h-3.5" /> {cat.name}
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                    {cat.attrs.map((a, i) => (
                      <Stat key={a} label={cat.labels[i]} value={fighter.attributes[a]} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-5">
            <div>
              <div className="oswald text-xs uppercase tracking-widest text-neutral-500 mb-2">전적</div>
              <div className="text-3xl oswald">{fighter.record.wins}-{fighter.record.losses}-{fighter.record.draws}</div>
              <div className="text-xs text-neutral-500 mt-1">KO {fighter.record.koWins} · SUB {fighter.record.subWins}</div>
            </div>

            <div>
              <div className="oswald text-xs uppercase tracking-widest text-neutral-500 mb-2">파이팅 스타일</div>
              <div className="px-3 py-2 rounded border" style={{ borderColor: COLORS.border, background: COLORS.surfaceLight }}>
                <div className="oswald">{style?.name}</div>
                <div className="text-xs text-neutral-500 mt-1">{style?.desc}</div>
              </div>
            </div>

            <div>
              <div className="oswald text-xs uppercase tracking-widest text-neutral-500 mb-2">컨디션</div>
              <div className="space-y-2">
                {[['컨디션', fighter.condition], ['피로도', fighter.fatigue], ['사기', fighter.morale]].map(([l, v]) => (
                  <div key={l} className="text-xs">
                    <div className="flex justify-between mb-0.5"><span className="text-neutral-500">{l}</span><span className="mono">{Math.round(v)}</span></div>
                    <div className="h-1 bg-neutral-800 rounded-sm overflow-hidden">
                      <div style={{ width: `${v}%`, background: v > 70 ? COLORS.success : v > 40 ? COLORS.accent : COLORS.danger }} className="h-full" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="oswald text-xs uppercase tracking-widest text-neutral-500 mb-2">계약</div>
              <div className="text-xs space-y-1">
                <div className="flex justify-between"><span className="text-neutral-500">주급</span><span className="mono">{formatMoney(fighter.salary)}</span></div>
                <div className="flex justify-between"><span className="text-neutral-500">계약 기간</span><span className="mono">{fighter.contractMonths}개월</span></div>
                <div className="flex justify-between"><span className="text-neutral-500">시장가치</span><span className="mono text-yellow-500">{formatMoney(fighter.marketValue)}</span></div>
                <div className="flex justify-between"><span className="text-neutral-500">명성</span><span className="mono">{fighter.fame}/20</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// =============== TRAINING VIEW ===============

function TrainingView({ fighters, setFighters, allFighters }) {
  const [selected, setSelected] = useState(fighters[0]?.id);
  const fighter = allFighters.find(f => f.id === selected);

  function updateTraining(progId) {
    setFighters(allFighters.map(f => f.id === selected ? { ...f, trainingFocus: progId } : f));
  }

  return (
    <div className="space-y-4">
      <h2 className="display-font text-3xl">훈련 프로그램</h2>

      <div className="grid grid-cols-4 gap-6">
        <div className="col-span-1 space-y-1">
          {fighters.map(f => (
            <button key={f.id} onClick={() => setSelected(f.id)}
              className="w-full flex items-center gap-3 p-3 rounded text-left transition border"
              style={{
                background: selected === f.id ? COLORS.surfaceLight : 'transparent',
                borderColor: selected === f.id ? COLORS.primary : 'transparent',
              }}>
              <FighterAvatar fighter={f} size="sm" />
              <div className="flex-1 min-w-0">
                <div className="text-sm truncate">{f.name}</div>
                <div className="text-xs text-neutral-500">{TRAINING_PROGRAMS.find(p => p.id === f.trainingFocus)?.name}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="col-span-3 space-y-4">
          {fighter && (
            <>
              <div className="border rounded p-5" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <FighterAvatar fighter={fighter} />
                    <div>
                      <div className="oswald text-xl">{fighter.name}</div>
                      <div className="text-xs text-neutral-500">OVR {fighter.overall} / POT {fighter.potential}</div>
                    </div>
                  </div>
                  <div className="flex gap-4 text-xs">
                    <div className="text-center">
                      <div className="text-neutral-500 mb-1">컨디션</div>
                      <div className="mono">{Math.round(fighter.condition)}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-neutral-500 mb-1">피로</div>
                      <div className="mono" style={{ color: fighter.fatigue > 70 ? COLORS.danger : fighter.fatigue > 50 ? COLORS.accent : COLORS.success }}>
                        {Math.round(fighter.fatigue)}
                      </div>
                    </div>
                  </div>
                </div>

                {fighter.fatigue > 70 && (
                  <div className="mb-4 p-3 rounded text-xs flex items-center gap-2" style={{ background: '#7f1d1d40', color: '#fca5a5' }}>
                    <AlertCircle className="w-4 h-4" /> 피로도가 위험 수준입니다. 회복을 권장합니다.
                  </div>
                )}

                <div className="grid grid-cols-4 gap-2">
                  {TRAINING_PROGRAMS.map(p => {
                    const active = fighter.trainingFocus === p.id;
                    return (
                      <button key={p.id} onClick={() => updateTraining(p.id)}
                        className="p-3 rounded border text-left transition"
                        style={{
                          background: active ? COLORS.primary + '22' : COLORS.surfaceLight,
                          borderColor: active ? COLORS.primary : COLORS.border,
                        }}>
                        <div className="text-2xl mb-1">{p.icon}</div>
                        <div className="oswald text-sm">{p.name}</div>
                        <div className="text-xs text-neutral-500 mt-1">피로 +{p.fatigue}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border rounded p-5" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
                <div className="oswald text-sm uppercase tracking-widest mb-3 text-neutral-400">선수 작전 지침</div>
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <div className="text-neutral-500 mb-2">파이팅 스탠스</div>
                    <div className="space-y-1">
                      {['aggressive', 'balanced', 'defensive'].map(s => {
                        const labels = { aggressive: '공격적', balanced: '균형', defensive: '수비적' };
                        return (
                          <button key={s} onClick={() => setFighters(allFighters.map(f => f.id === selected ? { ...f, tactics: { ...f.tactics, stance: s } } : f))}
                            className="w-full py-1.5 px-3 rounded text-left text-xs border"
                            style={{
                              background: fighter.tactics.stance === s ? COLORS.primary + '22' : 'transparent',
                              borderColor: fighter.tactics.stance === s ? COLORS.primary : COLORS.border,
                            }}>{labels[s]}</button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="text-neutral-500 mb-2">선호 영역</div>
                    <div className="space-y-1">
                      {['striking', 'grappling'].map(s => {
                        const labels = { striking: '타격', grappling: '그래플링' };
                        return (
                          <button key={s} onClick={() => setFighters(allFighters.map(f => f.id === selected ? { ...f, tactics: { ...f.tactics, preferred: s } } : f))}
                            className="w-full py-1.5 px-3 rounded text-left text-xs border"
                            style={{
                              background: fighter.tactics.preferred === s ? COLORS.primary + '22' : 'transparent',
                              borderColor: fighter.tactics.preferred === s ? COLORS.primary : COLORS.border,
                            }}>{labels[s]}</button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="text-neutral-500 mb-2">페이스</div>
                    <div className="space-y-1">
                      {['fast', 'medium', 'slow'].map(s => {
                        const labels = { fast: '빠른 페이스', medium: '중간', slow: '느린 페이스' };
                        return (
                          <button key={s} onClick={() => setFighters(allFighters.map(f => f.id === selected ? { ...f, tactics: { ...f.tactics, pace: s } } : f))}
                            className="w-full py-1.5 px-3 rounded text-left text-xs border"
                            style={{
                              background: fighter.tactics.pace === s ? COLORS.primary + '22' : 'transparent',
                              borderColor: fighter.tactics.pace === s ? COLORS.primary : COLORS.border,
                            }}>{labels[s]}</button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// =============== MARKET VIEW ===============

function MarketView({ fighters, teams, money, setMoney, setFighters, onSelect }) {
  const [filter, setFilter] = useState('all'); // 'fa', 'all', 'wc-...'
  const available = fighters.filter(f => f.team !== 'player');

  let filtered = available;
  if (filter === 'fa') filtered = available.filter(f => f.team === null);
  else if (filter.startsWith('wc-')) filtered = available.filter(f => f.weightClassId === filter.slice(3));

  filtered = [...filtered].sort((a, b) => b.overall - a.overall).slice(0, 30);

  function buyFighter(f) {
    const cost = f.marketValue;
    if (money < cost) { alert('자금이 부족합니다.'); return; }
    if (!confirm(`${f.name}을(를) ${formatMoney(cost)}에 영입하시겠습니까?`)) return;
    setMoney(money - cost);
    setFighters(fighters.map(x => x.id === f.id ? { ...x, team: 'player' } : x));
  }

  return (
    <div className="space-y-4">
      <h2 className="display-font text-3xl">이적시장</h2>

      <div className="flex gap-2 text-xs">
        {[['all', '전체'], ['fa', 'FA'], ...WEIGHT_CLASSES.map(w => ['wc-' + w.id, w.name])].map(([id, label]) => (
          <button key={id} onClick={() => setFilter(id)}
            className="px-3 py-1.5 rounded border oswald uppercase tracking-wider"
            style={{
              background: filter === id ? COLORS.primary : 'transparent',
              borderColor: filter === id ? COLORS.primary : COLORS.border,
            }}>
            {label}
          </button>
        ))}
      </div>

      <div className="border rounded overflow-hidden" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
        <div className="grid grid-cols-12 px-4 py-2 text-xs uppercase tracking-wider text-neutral-500 border-b oswald" style={{ borderColor: COLORS.border }}>
          <div className="col-span-3">선수</div>
          <div className="col-span-2">소속</div>
          <div className="col-span-1 text-center">OVR</div>
          <div className="col-span-1 text-center">잠재</div>
          <div className="col-span-2">체급</div>
          <div className="col-span-2 text-right">가격</div>
          <div className="col-span-1"></div>
        </div>
        {filtered.map(f => {
          const team = teams.find(t => t.id === f.team);
          return (
            <div key={f.id} className="grid grid-cols-12 px-4 py-3 text-sm border-b hover-row items-center"
              style={{ borderColor: COLORS.border }}>
              <button onClick={() => onSelect(f.id)} className="col-span-3 flex items-center gap-3 text-left">
                <FighterAvatar fighter={f} size="sm" />
                <div>
                  <div className="leading-tight">{f.name} <span className="text-xs text-neutral-500">({f.age})</span></div>
                  {f.nickname && <div className="text-xs text-neutral-600 italic">"{f.nickname}"</div>}
                </div>
              </button>
              <div className="col-span-2 text-xs">
                {team ? team.name : <span className="text-yellow-500">FA</span>}
              </div>
              <div className="col-span-1 text-center mono">{f.overall}</div>
              <div className="col-span-1 text-center mono text-yellow-500">{f.potential}</div>
              <div className="col-span-2 text-xs">{WEIGHT_CLASSES.find(w => w.id === f.weightClassId)?.name}</div>
              <div className="col-span-2 text-right mono text-sm">{formatMoney(f.marketValue)}</div>
              <div className="col-span-1 text-right">
                <button onClick={() => buyFighter(f)}
                  className="px-3 py-1 rounded text-xs oswald uppercase tracking-wider transition"
                  style={{ background: money >= f.marketValue ? COLORS.primary : '#444', color: '#fff' }}>
                  영입
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// =============== MEETING VIEW ===============

function MeetingView({ fighters, setFighters, allFighters, money, setMoney }) {
  const [selected, setSelected] = useState(fighters[0]?.id);
  const [msg, setMsg] = useState(null);
  const fighter = allFighters.find(f => f.id === selected);

  function applyMeeting(type) {
    if (!fighter) return;
    if (type === 'praise') {
      setFighters(allFighters.map(f => f.id === selected ? { ...f, morale: Math.min(100, f.morale + 12) } : f));
      setMsg('칭찬 — 선수의 사기가 상승했습니다.');
    } else if (type === 'criticize') {
      setFighters(allFighters.map(f => f.id === selected ? { ...f, morale: Math.max(0, f.morale - 8) } : f));
      setMsg('비판 — 선수의 사기가 감소했지만 정신력이 자극되었습니다.');
    } else if (type === 'raise') {
      const cost = fighter.salary * 4;
      if (money < cost) { setMsg('자금이 부족합니다.'); return; }
      setMoney(money - cost);
      setFighters(allFighters.map(f => f.id === selected ? { ...f, salary: Math.round(f.salary * 1.2), morale: Math.min(100, f.morale + 20) } : f));
      setMsg(`연봉 인상 — ${formatMoney(cost)} 지출. 사기 대폭 상승.`);
    } else if (type === 'goal') {
      setFighters(allFighters.map(f => f.id === selected ? { ...f, morale: Math.min(100, f.morale + 5) } : f));
      setMsg('목표 설정 — 선수가 다음 경기에 집중하기로 했습니다.');
    }
    setTimeout(() => setMsg(null), 3500);
  }

  return (
    <div className="space-y-4">
      <h2 className="display-font text-3xl">선수 면담</h2>

      <div className="grid grid-cols-4 gap-6">
        <div className="col-span-1 space-y-1">
          {fighters.map(f => (
            <button key={f.id} onClick={() => setSelected(f.id)}
              className="w-full flex items-center gap-3 p-3 rounded text-left transition border"
              style={{
                background: selected === f.id ? COLORS.surfaceLight : 'transparent',
                borderColor: selected === f.id ? COLORS.primary : 'transparent',
              }}>
              <FighterAvatar fighter={f} size="sm" />
              <div className="flex-1 min-w-0">
                <div className="text-sm truncate">{f.name}</div>
                <div className="text-xs" style={{ color: f.morale > 70 ? COLORS.success : f.morale > 40 ? COLORS.accent : COLORS.danger }}>
                  사기 {Math.round(f.morale)}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="col-span-3">
          {fighter && (
            <div className="border rounded p-6" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
              <div className="flex items-center gap-4 mb-6">
                <FighterAvatar fighter={fighter} size="lg" />
                <div>
                  <div className="display-font text-2xl">{fighter.name}</div>
                  <div className="text-sm text-neutral-500 mt-1">"{fighter.nickname || PLAY_STYLES.find(p => p.id === fighter.playStyle)?.name}"</div>
                </div>
              </div>

              <div className="mb-6 p-4 rounded text-sm" style={{ background: COLORS.surfaceLight }}>
                <div className="text-xs text-neutral-500 mb-2 oswald uppercase tracking-wider">선수 발언</div>
                <p className="italic text-neutral-300">
                  {fighter.morale > 70
                    ? `"${fighter.team === 'player' ? '체육관' : '팀'} 분위기가 정말 좋습니다. 다음 경기 자신 있어요."`
                    : fighter.morale > 40
                      ? `"훈련은 잘 하고 있는데... 좀 더 기회가 있었으면 좋겠습니다."`
                      : `"솔직히 요즘 동기부여가 잘 안됩니다. 처우 개선이 필요할 것 같아요."`}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => applyMeeting('praise')}
                  className="p-4 rounded border text-left hover:bg-neutral-800 transition" style={{ borderColor: COLORS.border }}>
                  <div className="oswald uppercase tracking-wider text-sm">칭찬하기</div>
                  <div className="text-xs text-neutral-500 mt-1">사기 상승 · 짧은 동기부여</div>
                </button>
                <button onClick={() => applyMeeting('criticize')}
                  className="p-4 rounded border text-left hover:bg-neutral-800 transition" style={{ borderColor: COLORS.border }}>
                  <div className="oswald uppercase tracking-wider text-sm">엄하게 지도</div>
                  <div className="text-xs text-neutral-500 mt-1">정신력 자극 · 사기 소폭 하락</div>
                </button>
                <button onClick={() => applyMeeting('raise')}
                  className="p-4 rounded border text-left hover:bg-neutral-800 transition" style={{ borderColor: COLORS.border }}>
                  <div className="oswald uppercase tracking-wider text-sm">연봉 협상 · 인상</div>
                  <div className="text-xs text-neutral-500 mt-1">{formatMoney(fighter.salary * 4)} 지출 · 사기 대폭 상승</div>
                </button>
                <button onClick={() => applyMeeting('goal')}
                  className="p-4 rounded border text-left hover:bg-neutral-800 transition" style={{ borderColor: COLORS.border }}>
                  <div className="oswald uppercase tracking-wider text-sm">목표 설정</div>
                  <div className="text-xs text-neutral-500 mt-1">선수의 방향성 정립</div>
                </button>
              </div>

              {msg && (
                <div className="mt-4 p-3 rounded text-sm flex items-center gap-2" style={{ background: COLORS.surfaceLight }}>
                  <Check className="w-4 h-4 text-green-500" /> {msg}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// =============== COOPERATION VIEW ===============

function CooperationView({ teams, reputation, setReputation }) {
  const [msg, setMsg] = useState(null);
  const others = teams.filter(t => !t.isPlayer);

  function requestCamp(team) {
    if (reputation < team.reputation - 30) {
      setMsg(`${team.name}은(는) 우리 평판이 너무 낮다며 거절했습니다.`);
    } else {
      setReputation(r => r + 2);
      setMsg(`${team.name}과(와) 합동 훈련 캠프 성사! 선수들이 새로운 기술을 배웠습니다. 평판 +2`);
    }
    setTimeout(() => setMsg(null), 4000);
  }

  return (
    <div className="space-y-4">
      <h2 className="display-font text-3xl">팀 협력</h2>
      <p className="text-sm text-neutral-500 max-w-2xl">다른 체육관에 전지훈련을 요청해 선수들 간의 교류를 통해 기술과 노하우를 공유할 수 있습니다. 상위 팀일수록 자격 요건이 높습니다.</p>

      {msg && (
        <div className="p-3 rounded text-sm border" style={{ background: COLORS.surfaceLight, borderColor: COLORS.primary }}>
          {msg}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        {others.map(t => {
          const league = LEAGUES.find(l => l.id === t.league);
          const accessible = reputation >= t.reputation - 30;
          return (
            <div key={t.id} className="border rounded p-4 flex items-center justify-between"
              style={{ borderColor: COLORS.border, background: COLORS.surface }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded flex items-center justify-center oswald font-bold"
                  style={{ background: league.color + '33', color: league.color }}>
                  {t.name.slice(0, 2)}
                </div>
                <div>
                  <div className="oswald">{t.name}</div>
                  <div className="text-xs text-neutral-500">{t.country} · {league.name} · 평판 {t.reputation}</div>
                </div>
              </div>
              <button onClick={() => requestCamp(t)} disabled={!accessible}
                className="px-3 py-1.5 rounded text-xs oswald uppercase tracking-wider"
                style={{
                  background: accessible ? COLORS.primary : '#333',
                  color: accessible ? '#fff' : '#666',
                }}>
                {accessible ? '훈련 요청' : '평판 부족'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// =============== CONTRACT VIEW ===============

function ContractView({ fighters, money }) {
  const totalSalary = fighters.reduce((s, f) => s + f.salary, 0);
  return (
    <div className="space-y-4">
      <h2 className="display-font text-3xl">계약 현황</h2>

      <div className="grid grid-cols-3 gap-4">
        <div className="border rounded p-4" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
          <div className="text-xs text-neutral-500 oswald uppercase tracking-wider mb-1">팀 자금</div>
          <div className="text-2xl oswald">{formatMoney(money)}</div>
        </div>
        <div className="border rounded p-4" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
          <div className="text-xs text-neutral-500 oswald uppercase tracking-wider mb-1">주간 인건비</div>
          <div className="text-2xl oswald" style={{ color: COLORS.danger }}>-{formatMoney(totalSalary)}</div>
        </div>
        <div className="border rounded p-4" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
          <div className="text-xs text-neutral-500 oswald uppercase tracking-wider mb-1">소속 선수</div>
          <div className="text-2xl oswald">{fighters.length}명</div>
        </div>
      </div>

      <div className="border rounded overflow-hidden" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
        <div className="grid grid-cols-12 px-4 py-2 text-xs uppercase tracking-wider text-neutral-500 border-b oswald" style={{ borderColor: COLORS.border }}>
          <div className="col-span-4">선수</div>
          <div className="col-span-2 text-center">OVR</div>
          <div className="col-span-2 text-right">주급</div>
          <div className="col-span-2 text-right">시장가치</div>
          <div className="col-span-2 text-right">계약 잔여</div>
        </div>
        {fighters.map(f => (
          <div key={f.id} className="grid grid-cols-12 px-4 py-3 text-sm border-b items-center" style={{ borderColor: COLORS.border }}>
            <div className="col-span-4 flex items-center gap-3">
              <FighterAvatar fighter={f} size="sm" />
              <span>{f.name}</span>
            </div>
            <div className="col-span-2 text-center mono">{f.overall}</div>
            <div className="col-span-2 text-right mono">{formatMoney(f.salary)}</div>
            <div className="col-span-2 text-right mono text-yellow-500">{formatMoney(f.marketValue)}</div>
            <div className="col-span-2 text-right mono text-xs">{f.contractMonths}개월</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// =============== COMPUTER VIEW (Email + News + Rankings) ===============

function ComputerView({ emails, setEmails, fighters, teams, date, scheduledFights }) {
  const [section, setSection] = useState('email');
  const [selectedEmail, setSelectedEmail] = useState(null);

  return (
    <div className="border rounded" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
      <div className="flex border-b" style={{ borderColor: COLORS.border }}>
        {[
          { id: 'email', label: '메일함', icon: Mail },
          { id: 'rankings', label: '리그 랭킹', icon: Trophy },
          { id: 'calendar', label: '일정', icon: Calendar },
          { id: 'sns', label: '소셜', icon: Hash },
        ].map(s => (
          <button key={s.id} onClick={() => setSection(s.id)}
            className="px-5 py-3 text-xs oswald uppercase tracking-widest border-r flex items-center gap-2"
            style={{
              background: section === s.id ? COLORS.surfaceLight : 'transparent',
              borderColor: COLORS.border,
              color: section === s.id ? '#fff' : COLORS.textDim,
            }}>
            <s.icon className="w-3.5 h-3.5" /> {s.label}
          </button>
        ))}
      </div>

      <div className="p-5">
        {section === 'email' && (
          <div className="grid grid-cols-3 gap-4 min-h-[500px]">
            <div className="col-span-1 space-y-1 border-r pr-4" style={{ borderColor: COLORS.border }}>
              {[...emails].reverse().map(e => (
                <button key={e.id} onClick={() => { setSelectedEmail(e.id); setEmails(emails.map(x => x.id === e.id ? { ...x, read: true } : x)); }}
                  className="w-full p-3 rounded text-left hover-row"
                  style={{ background: selectedEmail === e.id ? COLORS.surfaceLight : 'transparent' }}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2 text-xs">
                      {!e.read && <div className="w-1.5 h-1.5 rounded-full bg-red-500" />}
                      <span className="text-neutral-400">{e.from}</span>
                    </div>
                    <span className="text-xs text-neutral-600">{e.date.month}/{e.date.day}</span>
                  </div>
                  <div className="text-sm truncate">{e.subject}</div>
                </button>
              ))}
            </div>
            <div className="col-span-2 p-4">
              {selectedEmail ? (() => {
                const e = emails.find(x => x.id === selectedEmail);
                return (
                  <div>
                    <div className="text-xs text-neutral-500 mb-1">From: {e.from} · {formatDate(e.date)}</div>
                    <h3 className="display-font text-2xl mb-4">{e.subject}</h3>
                    <p className="text-sm leading-relaxed text-neutral-300">{e.body}</p>
                  </div>
                );
              })() : (
                <div className="text-center text-neutral-500 text-sm pt-20">메일을 선택하여 내용을 확인하세요.</div>
              )}
            </div>
          </div>
        )}

        {section === 'rankings' && <RankingsSection fighters={fighters} teams={teams} />}
        {section === 'calendar' && <CalendarSection date={date} fights={scheduledFights} fighters={fighters} />}
        {section === 'sns' && <SNSSection fighters={fighters} />}
      </div>
    </div>
  );
}

function RankingsSection({ fighters, teams }) {
  const [leagueId, setLeagueId] = useState('lcs');
  const [wcId, setWcId] = useState('lw');

  const ranked = useMemo(() => {
    const leagueTeams = teams.filter(t => t.league === leagueId).map(t => t.id);
    return fighters
      .filter(f => leagueTeams.includes(f.team) && f.weightClassId === wcId)
      .sort((a, b) => b.overall * 10 + b.record.wins - a.record.losses - (a.overall * 10 + a.record.wins - a.record.losses))
      .slice(0, 15);
  }, [fighters, teams, leagueId, wcId]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2 text-xs">
        {LEAGUES.map(l => (
          <button key={l.id} onClick={() => setLeagueId(l.id)}
            className="px-3 py-1.5 rounded border oswald"
            style={{
              background: leagueId === l.id ? l.color : 'transparent',
              borderColor: leagueId === l.id ? l.color : COLORS.border,
            }}>
            {l.name}
          </button>
        ))}
      </div>
      <div className="flex gap-2 text-xs">
        {WEIGHT_CLASSES.map(w => (
          <button key={w.id} onClick={() => setWcId(w.id)}
            className="px-3 py-1.5 rounded border oswald"
            style={{
              background: wcId === w.id ? COLORS.primary : 'transparent',
              borderColor: wcId === w.id ? COLORS.primary : COLORS.border,
            }}>
            {w.name}
          </button>
        ))}
      </div>

      <div className="space-y-1">
        {ranked.map((f, i) => {
          const team = teams.find(t => t.id === f.team);
          return (
            <div key={f.id} className="flex items-center gap-4 px-4 py-2 rounded" style={{ background: i === 0 ? '#7f1d1d22' : COLORS.surfaceLight }}>
              <div className="w-8 oswald text-lg text-center" style={{ color: i === 0 ? COLORS.accent : COLORS.textDim }}>
                {i === 0 ? '★' : `#${i + 1}`}
              </div>
              <FighterAvatar fighter={f} size="sm" />
              <div className="flex-1">
                <div>{f.name} <span className="text-xs text-neutral-500">· {team?.name}</span></div>
              </div>
              <div className="mono text-xs">{f.record.wins}-{f.record.losses}</div>
              <div className="mono text-sm w-8 text-right">{f.overall}</div>
            </div>
          );
        })}
        {ranked.length === 0 && <div className="text-center text-neutral-500 text-sm py-8">해당 체급에 선수가 없습니다.</div>}
      </div>
    </div>
  );
}

function CalendarSection({ date, fights, fighters }) {
  const monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const days = monthDays[date.month - 1];

  return (
    <div>
      <div className="display-font text-2xl mb-4">{date.year}년 {date.month}월</div>
      <div className="grid grid-cols-7 gap-1 text-xs">
        {['일', '월', '화', '수', '목', '금', '토'].map(d => (
          <div key={d} className="text-center py-2 text-neutral-500 oswald">{d}</div>
        ))}
        {Array.from({ length: days }, (_, i) => i + 1).map(d => {
          const isToday = d === date.day;
          const dayFights = fights.filter(f => f.date.year === date.year && f.date.month === date.month && f.date.day === d);
          return (
            <div key={d} className="aspect-square p-2 rounded border relative"
              style={{
                borderColor: isToday ? COLORS.primary : COLORS.border,
                background: isToday ? COLORS.primary + '22' : COLORS.surfaceLight,
              }}>
              <div className="mono text-xs">{d}</div>
              {dayFights.length > 0 && (
                <div className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-red-500" title="경기" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SNSSection({ fighters }) {
  const posts = useMemo(() => {
    const playerFs = fighters.filter(f => f.team === 'player');
    const samples = [];
    playerFs.slice(0, 3).forEach((f, i) => {
      samples.push({
        author: f.name,
        avatar: f,
        time: `${i + 1}시간 전`,
        text: i === 0 ? '다음 경기 준비 중. 절대 안 진다.' :
              i === 1 ? '오늘 스파링 너무 좋았다. 코치님 감사합니다.' :
              '체급 감량 힘들지만 버틴다. 팬분들 응원 부탁드립니다.',
        likes: rand(45, 320), comments: rand(8, 60),
      });
    });
    return samples;
  }, [fighters]);

  return (
    <div className="space-y-3 max-w-xl">
      <div className="text-xs text-neutral-500 oswald uppercase tracking-wider">우리 선수 소셜 미디어</div>
      {posts.map((p, i) => (
        <div key={i} className="border rounded p-4" style={{ borderColor: COLORS.border, background: COLORS.surfaceLight }}>
          <div className="flex items-center gap-3 mb-3">
            <FighterAvatar fighter={p.avatar} size="sm" />
            <div>
              <div className="oswald text-sm">@{p.author.replace(/\s/g, '_').toLowerCase()}</div>
              <div className="text-xs text-neutral-500">{p.time}</div>
            </div>
          </div>
          <p className="text-sm mb-3">{p.text}</p>
          <div className="flex gap-4 text-xs text-neutral-500">
            <span>❤ {p.likes}</span>
            <span>💬 {p.comments}</span>
          </div>
        </div>
      ))}
      {posts.length === 0 && <div className="text-sm text-neutral-500">소속 선수가 없습니다.</div>}
    </div>
  );
}

// =============== FIGHT SIMULATION VIEW ===============

function FightSimulationView({ fight, fighters, onComplete }) {
  const f1 = fighters.find(f => f.id === fight.fighter1Id);
  const f2 = fighters.find(f => f.id === fight.fighter2Id);

  const [phase, setPhase] = useState('intro'); // intro -> weighin -> faceoff -> fighting -> done
  const [round, setRound] = useState(1);
  const [timeLeft, setTimeLeft] = useState(300); // 5min in seconds
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1); // 1x, 2x, 4x
  const [tactics1] = useState(f1.tactics);
  const [tactics2] = useState(f2.tactics);
  const [t1Override, setT1Override] = useState(f1.tactics);

  const [simState, setSimState] = useState({
    pos1: { x: 150, y: 200 },
    pos2: { x: 450, y: 200 },
    hp1: 100, hp2: 100,
    sta1: 100, sta2: 100,
    position: 'standing', // standing, ground_top1, ground_top2, clinch
    log: [],
    timeLeft: 300,
    round: 1,
    flash: null,
  });

  const [result, setResult] = useState(null);
  const intervalRef = useRef(null);

  // Simulation loop
  useEffect(() => {
    if (!running || result) return;
    intervalRef.current = setInterval(() => {
      setSimState(prev => {
        if (prev.finishedBy) {
          setResult({
            winnerId: prev.winnerId,
            loserId: prev.winnerId === f1.id ? f2.id : f1.id,
            method: prev.finishedBy,
            round: prev.round,
            time: 300 - prev.timeLeft,
          });
          setRunning(false);
          return prev;
        }

        const newTime = prev.timeLeft - 5;
        let nextState = simulateFightTick({ ...prev, timeLeft: newTime }, f1, f2, t1Override, tactics2);

        // Boundary check for positions
        nextState.pos1 = {
          x: Math.max(80, Math.min(520, nextState.pos1.x)),
          y: Math.max(80, Math.min(320, nextState.pos1.y)),
        };
        nextState.pos2 = {
          x: Math.max(80, Math.min(520, nextState.pos2.x)),
          y: Math.max(80, Math.min(520, nextState.pos2.y)),
        };

        // Round end
        if (newTime <= 0) {
          if (prev.round >= fight.rounds) {
            // Final decision
            const winner = (nextState.hp1 + nextState.sta1) > (nextState.hp2 + nextState.sta2) ? f1 : f2;
            const loser = winner.id === f1.id ? f2 : f1;
            nextState.log.push({ t: 0, text: `라운드 종료. 심판 판정: ${winner.name} 승!`, type: 'finish' });
            nextState.winnerId = winner.id;
            nextState.finishedBy = 'decision';
            setResult({
              winnerId: winner.id,
              loserId: loser.id,
              method: 'decision',
              round: prev.round,
              time: 300,
            });
            setRunning(false);
            return nextState;
          } else {
            nextState.timeLeft = 300;
            nextState.round = prev.round + 1;
            nextState.position = 'standing';
            nextState.pos1 = { x: 150, y: 200 };
            nextState.pos2 = { x: 450, y: 200 };
            nextState.sta1 = Math.min(100, nextState.sta1 + 25);
            nextState.sta2 = Math.min(100, nextState.sta2 + 25);
            nextState.log.push({ t: 300, text: `=== ${nextState.round} 라운드 시작 ===`, type: 'round' });
          }
        }

        // Clear flash after one tick
        if (prev.flash) nextState.flash = null;

        return nextState;
      });
    }, 600 / speed);

    return () => clearInterval(intervalRef.current);
  }, [running, speed, result, f1, f2, fight.rounds, t1Override, tactics2]);

  if (phase === 'intro') {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#000' }}>
        <div className="text-center max-w-2xl">
          <div className="text-xs text-neutral-500 oswald uppercase tracking-widest mb-2">{LEAGUES.find(l => l.id === fight.league)?.name} · {fight.isMain ? '메인이벤트' : '언더카드'}</div>
          <h1 className="display-font text-6xl mb-6">FIGHT NIGHT</h1>
          <div className="flex items-center justify-center gap-8 mb-8">
            <FighterCorner fighter={f1} color="red" />
            <div className="display-font text-5xl text-red-500">VS</div>
            <FighterCorner fighter={f2} color="blue" />
          </div>
          <button onClick={() => setPhase('weighin')}
            className="px-8 py-3 rounded oswald uppercase tracking-widest"
            style={{ background: COLORS.primary }}>
            계체량으로 진행
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'weighin') {
    const f1Pass = f1.weight <= WEIGHT_CLASSES.find(w => w.id === f1.weightClassId).limit + 0.5;
    const f2Pass = f2.weight <= WEIGHT_CLASSES.find(w => w.id === f2.weightClassId).limit + 0.5;
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#000' }}>
        <div className="text-center max-w-2xl">
          <h1 className="display-font text-5xl mb-2">WEIGH-IN</h1>
          <div className="text-xs text-neutral-500 oswald uppercase tracking-widest mb-8">계체량</div>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="border rounded p-6" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
              <FighterAvatar fighter={f1} size="lg" />
              <div className="oswald text-lg mt-3">{f1.name}</div>
              <div className="text-3xl oswald mt-3">{f1.weight.toFixed(1)} kg</div>
              <div className={`mt-2 text-sm ${f1Pass ? 'text-green-500' : 'text-red-500'}`}>
                {f1Pass ? '✓ 통과' : '✗ 초과'}
              </div>
            </div>
            <div className="border rounded p-6" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
              <FighterAvatar fighter={f2} size="lg" />
              <div className="oswald text-lg mt-3">{f2.name}</div>
              <div className="text-3xl oswald mt-3">{f2.weight.toFixed(1)} kg</div>
              <div className={`mt-2 text-sm ${f2Pass ? 'text-green-500' : 'text-red-500'}`}>
                {f2Pass ? '✓ 통과' : '✗ 초과'}
              </div>
            </div>
          </div>

          <button onClick={() => setPhase('faceoff')}
            className="px-8 py-3 rounded oswald uppercase tracking-widest"
            style={{ background: COLORS.primary }}>
            페이스오프로 진행
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'faceoff') {
    const event = Math.random();
    let eventText = '두 선수가 침착하게 서로를 응시합니다.';
    if (event < 0.25) eventText = `${f1.name}의 도발! ${f2.name}이(가) 흥분해 ${f2.attributes.composure < 12 ? '제어를 잃습니다.' : '냉정을 유지합니다.'}`;
    else if (event < 0.4) eventText = `${f2.name}이(가) 강한 시선으로 압박합니다.`;
    else if (event < 0.6) eventText = `두 선수가 강하게 머리를 맞대며 신경전을 펼칩니다.`;

    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#000' }}>
        <div className="text-center max-w-3xl">
          <h1 className="display-font text-5xl mb-2">FACE-OFF</h1>
          <div className="text-xs text-neutral-500 oswald uppercase tracking-widest mb-8">눈싸움</div>

          <div className="flex items-center justify-center gap-12 mb-8">
            <FighterCorner fighter={f1} color="red" />
            <div className="text-6xl">⚔</div>
            <FighterCorner fighter={f2} color="blue" />
          </div>

          <div className="p-4 rounded border italic text-neutral-300 mb-8" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
            "{eventText}"
          </div>

          <button onClick={() => { setPhase('fighting'); setRunning(true); setSimState(s => ({ ...s, log: [{ t: 300, text: '=== 1 라운드 시작 ===', type: 'round' }] })); }}
            className="px-10 py-4 rounded oswald uppercase tracking-widest pulse-red text-lg"
            style={{ background: COLORS.primary }}>
            경기 시작
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'fighting') {
    return (
      <div className="min-h-screen p-6" style={{ background: '#000' }}>
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="oswald text-xs text-neutral-500 uppercase tracking-widest">{LEAGUES.find(l => l.id === fight.league)?.name}</div>
              <div className="display-font text-2xl">ROUND {simState.round} / {fight.rounds}</div>
            </div>
            <div className="display-font text-4xl mono" style={{ color: simState.timeLeft < 30 ? COLORS.danger : '#fff' }}>
              {String(Math.floor(simState.timeLeft / 60)).padStart(2, '0')}:{String(simState.timeLeft % 60).padStart(2, '0')}
            </div>
            <div className="flex gap-2">
              <button onClick={() => setRunning(r => !r)}
                className="px-4 py-2 rounded oswald uppercase tracking-widest text-sm"
                style={{ background: COLORS.surfaceLight, border: `1px solid ${COLORS.border}` }}>
                {running ? <Pause className="w-4 h-4 inline" /> : <Play className="w-4 h-4 inline" />}
                {' '}{running ? '일시정지' : '재생'}
              </button>
              <button onClick={() => setSpeed(s => s === 4 ? 1 : s * 2)}
                className="px-4 py-2 rounded oswald uppercase tracking-widest text-sm"
                style={{ background: COLORS.surfaceLight, border: `1px solid ${COLORS.border}` }}>
                {speed}x
              </button>
            </div>
          </div>

          {/* HP bars */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <FighterHUD fighter={f1} hp={simState.hp1} sta={simState.sta1} side="left" flash={simState.flash === 'p1'} />
            <FighterHUD fighter={f2} hp={simState.hp2} sta={simState.sta2} side="right" flash={simState.flash === 'p2'} />
          </div>

          <div className="grid grid-cols-3 gap-4">
            {/* Octagon */}
            <div className="col-span-2 border rounded p-4" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
              <svg viewBox="0 0 600 400" className="w-full" style={{ background: '#1a1815' }}>
                {/* Octagon */}
                <polygon points="100,50 500,50 580,200 500,350 100,350 20,200"
                  fill="#262320" stroke="#444" strokeWidth="2" />
                <polygon points="150,80 450,80 530,200 450,320 150,320 70,200"
                  fill="none" stroke="#555" strokeWidth="1" strokeDasharray="4 4" />

                {/* Center logo */}
                <text x="300" y="210" textAnchor="middle" fill="#3a3a3a" fontSize="36" fontFamily="Bebas Neue, sans-serif">{LEAGUES.find(l => l.id === fight.league)?.name}</text>

                {/* Fighters */}
                <g style={{ transition: 'transform 0.4s ease-out' }} transform={`translate(${simState.pos1.x}, ${simState.pos1.y})`}>
                  <circle r="20" fill={simState.flash === 'p1' ? '#fbbf24' : '#dc2626'} stroke="#fff" strokeWidth="2" />
                  <text textAnchor="middle" y="5" fill="#fff" fontSize="12" fontFamily="Oswald, sans-serif" fontWeight="bold">R</text>
                  <text textAnchor="middle" y="-28" fill="#fff" fontSize="11" fontFamily="Oswald, sans-serif">{f1.name.split(' ')[0]}</text>
                </g>
                <g style={{ transition: 'transform 0.4s ease-out' }} transform={`translate(${simState.pos2.x}, ${simState.pos2.y})`}>
                  <circle r="20" fill={simState.flash === 'p2' ? '#fbbf24' : '#2563eb'} stroke="#fff" strokeWidth="2" />
                  <text textAnchor="middle" y="5" fill="#fff" fontSize="12" fontFamily="Oswald, sans-serif" fontWeight="bold">B</text>
                  <text textAnchor="middle" y="-28" fill="#fff" fontSize="11" fontFamily="Oswald, sans-serif">{f2.name.split(' ')[0]}</text>
                </g>

                {/* Position label */}
                <text x="300" y="380" textAnchor="middle" fill="#888" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  {simState.position === 'standing' ? 'STANDING' :
                   simState.position === 'ground_top1' ? `GROUND - ${f1.name.split(' ')[0]} TOP` :
                   simState.position === 'ground_top2' ? `GROUND - ${f2.name.split(' ')[0]} TOP` : ''}
                </text>
              </svg>
            </div>

            {/* Live commentary + Tactics */}
            <div className="space-y-4">
              <div className="border rounded p-4" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
                <div className="oswald text-xs uppercase tracking-widest text-neutral-500 mb-2">{f1.name} 작전</div>
                <div className="space-y-1">
                  {['aggressive', 'balanced', 'defensive'].map(s => {
                    const labels = { aggressive: '공격적', balanced: '균형', defensive: '수비' };
                    return (
                      <button key={s} onClick={() => setT1Override(t => ({ ...t, stance: s }))}
                        className="w-full py-1.5 px-3 rounded text-xs border oswald uppercase tracking-wider"
                        style={{
                          background: t1Override.stance === s ? COLORS.primary + '33' : 'transparent',
                          borderColor: t1Override.stance === s ? COLORS.primary : COLORS.border,
                        }}>
                        {labels[s]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border rounded p-4 max-h-[300px] overflow-y-auto scrollbar-thin" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
                <div className="oswald text-xs uppercase tracking-widest text-neutral-500 mb-2">실시간 코멘터리</div>
                <div className="space-y-1 text-xs">
                  {[...simState.log].slice(-15).reverse().map((entry, i) => (
                    <div key={i} className="leading-relaxed" style={{
                      color: entry.type === 'finish' ? COLORS.accent :
                             entry.type === 'hit' || entry.type === 'sub' ? '#fca5a5' :
                             entry.type === 'round' ? COLORS.accent :
                             entry.type === 'td' ? '#93c5fd' : '#aaa'
                    }}>
                      <span className="mono text-neutral-600">{Math.floor(entry.t / 60)}:{String(entry.t % 60).padStart(2, '0')}</span>
                      {' '}{entry.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {result && (
            <div className="mt-6 p-6 rounded border text-center" style={{ borderColor: COLORS.primary, background: '#7f1d1d22' }}>
              <div className="oswald text-xs uppercase tracking-widest text-neutral-500 mb-2">경기 종료</div>
              <div className="display-font text-4xl mb-2" style={{ color: COLORS.accent }}>
                {result.winnerId === f1.id ? f1.name : f2.name} 승!
              </div>
              <div className="text-sm text-neutral-400 mb-4">
                {result.round}라운드 {Math.floor(result.time / 60)}:{String(result.time % 60).padStart(2, '0')} ·{' '}
                {result.method === 'ko' ? 'KO/TKO' : result.method === 'submission' ? '서브미션' : '판정승'}
              </div>
              <button onClick={() => onComplete(result)}
                className="px-6 py-2 rounded oswald uppercase tracking-widest"
                style={{ background: COLORS.primary }}>
                결과 확정
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}

function FighterCorner({ fighter, color }) {
  return (
    <div className="text-center">
      <div className={`w-24 h-24 rounded mx-auto mb-3 flex items-center justify-center border-4 oswald text-3xl font-bold`}
        style={{
          borderColor: color === 'red' ? '#dc2626' : '#2563eb',
          background: '#1c1917',
        }}>
        {fighter.name.charAt(0).toUpperCase()}
      </div>
      <div className="display-font text-2xl">{fighter.name}</div>
      <div className="text-xs text-neutral-500 mt-1">{fighter.record.wins}-{fighter.record.losses} · OVR {fighter.overall}</div>
      {fighter.nickname && <div className="text-xs italic text-neutral-600 mt-1">"{fighter.nickname}"</div>}
    </div>
  );
}

function FighterHUD({ fighter, hp, sta, side, flash }) {
  return (
    <div className={`border rounded p-3 ${flash ? 'pulse-red' : ''}`} style={{ borderColor: side === 'left' ? '#dc2626' : '#2563eb', background: COLORS.surface }}>
      <div className={`flex items-center gap-3 ${side === 'right' ? 'flex-row-reverse' : ''}`}>
        <FighterAvatar fighter={fighter} />
        <div className={`flex-1 ${side === 'right' ? 'text-right' : ''}`}>
          <div className="oswald">{fighter.name}</div>
          <div className="text-xs text-neutral-500">OVR {fighter.overall}</div>
        </div>
      </div>
      <div className="mt-2 space-y-1.5">
        <div className="flex items-center gap-2 text-xs">
          <Heart className="w-3 h-3 text-red-500" />
          <div className="flex-1 h-2 bg-neutral-800 rounded-sm overflow-hidden">
            <div style={{ width: `${hp}%`, background: hp > 50 ? '#dc2626' : '#fbbf24', transition: 'width 0.3s' }} className="h-full" />
          </div>
          <span className="mono w-8 text-right">{Math.round(hp)}</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <Activity className="w-3 h-3 text-yellow-500" />
          <div className="flex-1 h-2 bg-neutral-800 rounded-sm overflow-hidden">
            <div style={{ width: `${sta}%`, background: '#eab308', transition: 'width 0.3s' }} className="h-full" />
          </div>
          <span className="mono w-8 text-right">{Math.round(sta)}</span>
        </div>
      </div>
    </div>
  );
}
