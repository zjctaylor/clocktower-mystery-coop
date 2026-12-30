// Shared authoritative game engine used by BOTH Node.js WebSocket server
// and browser-hosted WebRTC P2P / Solo Twin-View mode on GitHub Pages.

export const SOLUTIONS = {
  clockSync: {
    studyHour: 21,
    studyMinute: 45,
    studySymbols: ['moon', 'star', 'sun'],
    gearLevers: [1, 2, 0]
  },
  reagentLab: {
    requiredReagent: 'dragendorff',
    correctDiagnosis: 'dual_poison'
  },
  birdcageLock: {
    dial: ['A', 'C', '7']
  },
  wallSafe: {
    digits: [1, 9, 1, 8],
    chimes: ['G', 'E', 'C']
  },
  contradictions: {
    lie_gu: {
      suspectId: 'gu',
      statementId: 'gu_s2',
      acceptedClues: ['clue_burned_will', 'clue_warm_tea', 'clue_gu_ledger']
    },
    lie_lu: {
      suspectId: 'lu',
      statementId: 'lu_s2',
      acceptedClues: ['clue_silver_cap', 'clue_conservatory_mud']
    },
    lie_xu: {
      suspectId: 'xu',
      statementId: 'xu_s2',
      acceptedClues: ['clue_vent_blueprint', 'clue_patent_1918', 'clue_bootprint_38']
    }
  },
  deductionPairs: [
    {
      id: 'ded_time_trick',
      title: '伪造死亡时间诡计',
      summary: '凶手在机房拨慢主摆30分钟，使书房落地钟停在21:15，实际致死时间为21:45。',
      pair: ['clue_stopped_clock', 'clue_uv_blueprint']
    },
    {
      id: 'ded_locked_room',
      title: '反锁书房的密道出入',
      summary: '书房并非真正密室——身材纤细者可借钟楼齿轮机房的维修风道往返，并留下38码左跟缺口泥印。',
      pair: ['clue_bootprint_38', 'clue_vent_blueprint']
    },
    {
      id: 'ded_contact_poison',
      title: '双层迷雾与接触式乌头碱',
      summary: '茶中的「夜安散」仅起安眠作用；真正致命的是涂抹在星钟发条旋钮与门闩上的高浓度乌头碱。',
      pair: ['clue_tox_report', 'clue_clock_key_residue']
    },
    {
      id: 'ded_motive_1918',
      title: '1918星钟火案与十年复仇',
      summary: '顾明远当年窃取许崇山「双摆星钟」专利并在火案后收养其女许知微；今夜得知旧案曝光，新遗嘱成为导火索。',
      pair: ['clue_patent_1918', 'clue_true_will']
    }
  ],
  verdict: {
    culprit: 'xu',
    deathTime: '2145',
    trick: 'vent_and_pendulum',
    method: 'aconite_contact',
    motive: 'patent_fire_revenge'
  }
};

export const BOARD_SLOTS = [
  { x: 36, y: 36 }, { x: 272, y: 36 }, { x: 508, y: 36 }, { x: 744, y: 36 },
  { x: 36, y: 186 }, { x: 272, y: 186 }, { x: 508, y: 186 }, { x: 744, y: 186 },
  { x: 36, y: 336 }, { x: 272, y: 336 }, { x: 508, y: 336 }, { x: 744, y: 336 },
  { x: 36, y: 486 }, { x: 272, y: 486 }, { x: 508, y: 486 }, { x: 744, y: 486 }
];

export function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function generateRoomCode(existingChecker = () => false) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return existingChecker(code) ? generateRoomCode(existingChecker) : code;
}

export function createInitialRoom(code, mode = 'coop') {
  const now = Date.now();
  return {
    code,
    mode,
    createdAt: now,
    updatedAt: now,
    act: 1,
    players: {
      A: {
        role: 'A',
        codename: '林默 · 现场探员',
        name: '',
        connected: false,
        clientId: null,
        activeRoom: 'study',
        activeTool: 'loupe'
      },
      B: {
        role: 'B',
        codename: '苏晚 · 档案鉴识员',
        name: '',
        connected: false,
        clientId: null,
        activeRoom: 'archive',
        activeTool: 'uv_lamp'
      }
    },
    discoveredClues: ['clue_case_brief'],
    inspectedHotspots: {},
    puzzles: {
      clockSync: {
        studyHour: 21,
        studyMinute: 15,
        studySymbols: ['sun', 'sun', 'sun'],
        gearLevers: [0, 0, 0],
        solved: false
      },
      pneumatic: {
        inTransit: null,
        inventoryA: [],
        inventoryB: [],
        transfers: []
      },
      reagentLab: {
        receivedSample: false,
        testedReagents: [],
        diagnosis: null,
        solved: false
      },
      birdcageLock: {
        dial: ['A', 'A', '1'],
        solved: false
      },
      wallSafe: {
        digits: [0, 0, 0, 0],
        chimes: ['', '', ''],
        solved: false
      },
      ventInspect: {
        unlocked: false
      }
    },
    interrogation: {
      asked: { gu: [], shen: [], lu: [], xu: [] },
      brokenLies: []
    },
    board: {
      nodes: {
        clue_case_brief: { x: 36, y: 36 }
      },
      links: [],
      notes: [
        {
          id: 'note_init',
          x: 744,
          y: 486,
          text: '关键疑点：落地钟停在 21:15，为何管家坚称 21:30 仍听到书房报时？',
          by: 'SYSTEM',
          color: 'amber'
        }
      ],
      deductions: []
    },
    verdict: {
      A: { culprit: '', deathTime: '', trick: '', method: '', motive: '', locked: false },
      B: { culprit: '', deathTime: '', trick: '', method: '', motive: '', locked: false },
      submitted: false,
      result: null
    },
    chat: [
      {
        id: uid('msg'),
        sender: 'SYSTEM',
        name: '星钟公馆 · 铜管通讯',
        text: '1928年10月29日 22:10。暴雨封山，星钟书房发生反锁命案。林默负责主楼现场勘查，苏晚负责地下钟楼档案鉴识——请通过铜管对讲机与共享推理墙通力合作！',
        kind: 'system',
        at: now
      }
    ],
    hintsUsed: 0,
    unlockedHints: {}
  };
}

export function addClue(room, clueId) {
  if (!room.discoveredClues.includes(clueId)) {
    room.discoveredClues.push(clueId);
    const idx = (room.discoveredClues.length - 1) % BOARD_SLOTS.length;
    if (!room.board.nodes[clueId]) {
      room.board.nodes[clueId] = {
        x: BOARD_SLOTS[idx].x,
        y: BOARD_SLOTS[idx].y
      };
    }
    return true;
  }
  return false;
}

export function pushSystemMsg(room, text, kind = 'system') {
  room.chat.push({
    id: uid('msg'),
    sender: 'SYSTEM',
    name: kind === 'tube' ? '气动传送暗管' : '案件进展',
    text,
    kind,
    at: Date.now()
  });
  if (room.chat.length > 120) {
    room.chat = room.chat.slice(-120);
  }
}

export function recomputeAct(room) {
  const prev = room.act;
  if (room.act < 2 && room.puzzles.clockSync.solved) {
    room.act = 2;
    pushSystemMsg(room, '【第二幕解锁：暗管交锋】落地星钟暗格弹开，雨夜玻璃花房与钟楼齿轮机房已开放调查，气动传送暗管恢复通气！');
  }
  if (
    room.act < 3 &&
    room.puzzles.reagentLab.solved &&
    room.puzzles.wallSafe.solved
  ) {
    room.act = 3;
    pushSystemMsg(room, '【第三幕解锁：证词交锋】毒理报告与墙内保险柜密档均已到手！现在可全面讯问四位嫌疑人并举证戳破谎言。');
  }
  if (
    room.act < 4 &&
    (room.interrogation.brokenLies.length >= 2 || room.board.deductions.length >= 3)
  ) {
    room.act = 4;
    pushSystemMsg(room, '【第四幕解锁：双生终审】关键谎言已被瓦解！请在共享推理墙串联全部核心真相，并与搭档同步提交结案指认。');
  }
  return room.act !== prev;
}

export function serializeRoom(room) {
  return JSON.parse(
    JSON.stringify({
      code: room.code,
      mode: room.mode,
      createdAt: room.createdAt,
      act: room.act,
      players: room.players,
      discoveredClues: room.discoveredClues,
      inspectedHotspots: room.inspectedHotspots,
      puzzles: room.puzzles,
      interrogation: room.interrogation,
      board: room.board,
      verdict: room.verdict,
      chat: room.chat,
      hintsUsed: room.hintsUsed,
      unlockedHints: room.unlockedHints
    })
  );
}

function evaluateVerdict(room) {
  const va = room.verdict.A;
  const vb = room.verdict.B;
  if (!va.locked || !vb.locked) return null;

  const fields = ['culprit', 'deathTime', 'trick', 'method', 'motive'];
  const mismatch = fields.filter((f) => va[f] !== vb[f]);
  if (mismatch.length > 0) {
    va.locked = false;
    vb.locked = false;
    pushSystemMsg(room, `双人结案意见尚未统一（分歧项：${mismatch.length}处），请通过铜管对讲机核对推理后重新锁定！`);
    return { type: 'VERDICT_MISMATCH', fields: mismatch };
  }

  let correctCount = 0;
  const details = {};
  for (const f of fields) {
    const ok = va[f] === SOLUTIONS.verdict[f];
    details[f] = ok;
    if (ok) correctCount += 1;
  }

  const liesBonus = room.interrogation.brokenLies.length * 6;
  const deductionBonus = room.board.deductions.length * 5;
  const hintPenalty = room.hintsUsed * 4;
  const rawScore = Math.max(
    10,
    Math.min(100, correctCount * 14 + liesBonus + deductionBonus - hintPenalty)
  );

  let endingId = 'ending_mist';
  if (correctCount === 5 && room.interrogation.brokenLies.length >= 2) {
    endingId = 'ending_true';
  } else if (details.culprit && correctCount >= 3) {
    endingId = 'ending_partial';
  }

  let rank = 'C';
  if (endingId === 'ending_true' && rawScore >= 90) rank = 'S';
  else if (endingId === 'ending_true' || rawScore >= 75) rank = 'A';
  else if (rawScore >= 55) rank = 'B';

  room.verdict.submitted = true;
  room.verdict.result = {
    rank,
    score: rawScore,
    endingId,
    correctCount,
    totalFields: fields.length,
    details,
    elapsedSeconds: Math.floor((Date.now() - room.createdAt) / 1000),
    brokenLiesCount: room.interrogation.brokenLies.length,
    deductionsCount: room.board.deductions.length,
    transfersCount: room.puzzles.pneumatic.transfers.length,
    hintsUsed: room.hintsUsed
  };

  pushSystemMsg(
    room,
    endingId === 'ending_true'
      ? `【真结局达成 · ${rank}级神探搭档】星钟止息，十年火案与密室真相水落石出！`
      : `【结案报告已生成 · ${rank}级】推理存在未解迷雾，可随时回溯至推理墙重新核验。`
  );
  return { type: 'VERDICT_RESULT', result: room.verdict.result };
}

export function applyAction(room, actorRole, msg) {
  room.updatedAt = Date.now();

  switch (msg.type) {
    case 'SET_PRESENCE': {
      const p = room.players[actorRole];
      if (!p) return { changed: false };
      if (typeof msg.activeRoom === 'string') p.activeRoom = msg.activeRoom;
      if (typeof msg.activeTool === 'string') p.activeTool = msg.activeTool;
      return { changed: true, event: null };
    }

    case 'INSPECT_HOTSPOT': {
      const { hotspotId, clueId, itemId, label } = msg;
      if (!hotspotId) return { changed: false };
      room.inspectedHotspots[hotspotId] = { by: actorRole, at: Date.now() };
      let newlyDiscovered = false;
      if (clueId) {
        newlyDiscovered = addClue(room, clueId);
      }
      if (itemId) {
        const invKey = actorRole === 'A' ? 'inventoryA' : 'inventoryB';
        if (!room.puzzles.pneumatic[invKey].includes(itemId)) {
          room.puzzles.pneumatic[invKey].push(itemId);
        }
      }
      if (hotspotId === 'gear_vent' && room.puzzles.clockSync.solved) {
        room.puzzles.ventInspect.unlocked = true;
      }
      if (newlyDiscovered && label) {
        pushSystemMsg(
          room,
          `【${actorRole === 'A' ? '林默' : '苏晚'}】发现关键线索：「${label}」，已同步至共享推理墙。`
        );
      }
      return {
        changed: true,
        event: newlyDiscovered ? { type: 'CLUE_FOUND', clueId, by: actorRole, label } : null
      };
    }

    case 'UPDATE_CLOCK_SYNC': {
      const cs = room.puzzles.clockSync;
      if (cs.solved) return { changed: false };
      if (actorRole === 'A') {
        if (typeof msg.studyHour === 'number') cs.studyHour = ((msg.studyHour % 24) + 24) % 24;
        if (typeof msg.studyMinute === 'number') cs.studyMinute = ((msg.studyMinute % 60) + 60) % 60;
        if (Array.isArray(msg.studySymbols) && msg.studySymbols.length === 3) {
          cs.studySymbols = msg.studySymbols;
        }
      } else if (Array.isArray(msg.gearLevers) && msg.gearLevers.length === 3) {
        cs.gearLevers = msg.gearLevers.map((v) => Math.max(0, Math.min(2, Number(v) || 0)));
      }

      const sol = SOLUTIONS.clockSync;
      const aMatch =
        cs.studyHour === sol.studyHour &&
        cs.studyMinute === sol.studyMinute &&
        cs.studySymbols.every((s, i) => s === sol.studySymbols[i]);
      const bMatch = cs.gearLevers.every((v, i) => v === sol.gearLevers[i]);

      if (aMatch && bMatch) {
        cs.solved = true;
        addClue(room, 'clue_burned_will');
        addClue(room, 'clue_clock_key_residue');
        addClue(room, 'clue_vent_blueprint');
        recomputeAct(room);
        return { changed: true, event: { type: 'PUZZLE_SOLVED', puzzle: 'clockSync' } };
      }
      return { changed: true, event: { type: 'MECHANISM_TICK', puzzle: 'clockSync', by: actorRole } };
    }

    case 'SEND_TUBE_ITEM': {
      const { itemId, itemName } = msg;
      const pneu = room.puzzles.pneumatic;
      const fromKey = actorRole === 'A' ? 'inventoryA' : 'inventoryB';
      const toRole = actorRole === 'A' ? 'B' : 'A';
      const toKey = toRole === 'A' ? 'inventoryA' : 'inventoryB';

      if (!pneu[fromKey].includes(itemId)) return { changed: false };
      pneu[fromKey] = pneu[fromKey].filter((i) => i !== itemId);
      if (!pneu[toKey].includes(itemId)) {
        pneu[toKey].push(itemId);
      }
      if (itemId === 'tea_sample' && toRole === 'B') {
        room.puzzles.reagentLab.receivedSample = true;
      }
      pneu.transfers.push({ itemId, from: actorRole, to: toRole, at: Date.now() });
      pushSystemMsg(
        room,
        `${actorRole === 'A' ? '林默' : '苏晚'} 通过气动暗管向 ${toRole === 'A' ? '林默' : '苏晚'} 传送了物证【${itemName || itemId}】！`,
        'tube'
      );
      return {
        changed: true,
        event: { type: 'TUBE_SENT', itemId, itemName, from: actorRole, to: toRole }
      };
    }

    case 'TEST_REAGENT': {
      const lab = room.puzzles.reagentLab;
      if (!lab.receivedSample || lab.solved) return { changed: false };
      const { reagentId } = msg;
      if (reagentId && !lab.testedReagents.includes(reagentId)) {
        lab.testedReagents.push(reagentId);
      }
      return { changed: true, event: { type: 'REAGENT_TESTED', reagentId } };
    }

    case 'SUBMIT_REAGENT_DIAGNOSIS': {
      const lab = room.puzzles.reagentLab;
      if (!lab.receivedSample || lab.solved) return { changed: false };
      const { diagnosis } = msg;
      lab.diagnosis = diagnosis;
      if (
        diagnosis === SOLUTIONS.reagentLab.correctDiagnosis &&
        lab.testedReagents.includes(SOLUTIONS.reagentLab.requiredReagent)
      ) {
        lab.solved = true;
        addClue(room, 'clue_tox_report');
        if (!room.puzzles.pneumatic.inventoryB.includes('tox_report_capsule')) {
          room.puzzles.pneumatic.inventoryB.push('tox_report_capsule');
        }
        pushSystemMsg(room, '【苏晚】完成毒理显色鉴定：茶汤仅含安眠药「夜安散」，致命剧毒为涂于旋钮上的「乌头碱」！');
        recomputeAct(room);
        return { changed: true, event: { type: 'PUZZLE_SOLVED', puzzle: 'reagentLab' } };
      }
      return { changed: true, event: { type: 'PUZZLE_WRONG', puzzle: 'reagentLab' } };
    }

    case 'UPDATE_BIRDCAGE_LOCK': {
      const bc = room.puzzles.birdcageLock;
      if (bc.solved) return { changed: false };
      if (Array.isArray(msg.dial) && msg.dial.length === 3) {
        bc.dial = msg.dial.map((s) => String(s).toUpperCase().slice(0, 1));
      }
      if (bc.dial.every((v, i) => v === SOLUTIONS.birdcageLock.dial[i])) {
        bc.solved = true;
        addClue(room, 'clue_silver_cap');
        addClue(room, 'clue_conservatory_mud');
        pushSystemMsg(room, '【林默】打开玻璃花房黄铜鸟笼暗锁，找到染泥的银质药瓶盖与剪断的乌头草根茎！');
        return { changed: true, event: { type: 'PUZZLE_SOLVED', puzzle: 'birdcageLock' } };
      }
      return { changed: true, event: { type: 'MECHANISM_TICK', puzzle: 'birdcageLock', by: actorRole } };
    }

    case 'PLAY_CHIME_NOTE': {
      return {
        changed: false,
        broadcastOnlyEvent: { type: 'CHIME_PLAYED', note: msg.note, by: actorRole }
      };
    }

    case 'UPDATE_WALL_SAFE': {
      const wsSafe = room.puzzles.wallSafe;
      if (wsSafe.solved) return { changed: false };
      if (Array.isArray(msg.digits) && msg.digits.length === 4) {
        wsSafe.digits = msg.digits.map((n) => ((Number(n) || 0) % 10 + 10) % 10);
      }
      if (Array.isArray(msg.chimes) && msg.chimes.length === 3) {
        wsSafe.chimes = msg.chimes.map((c) => String(c || ''));
      }
      const sol = SOLUTIONS.wallSafe;
      const ok =
        wsSafe.digits.every((d, i) => d === sol.digits[i]) &&
        wsSafe.chimes.every((c, i) => c === sol.chimes[i]);
      if (ok) {
        wsSafe.solved = true;
        addClue(room, 'clue_true_will');
        addClue(room, 'clue_patent_1918');
        pushSystemMsg(room, '【壁画保险柜开启！】取得顾明远真遗嘱副本与《1918星钟厂火灾密档》！');
        recomputeAct(room);
        return { changed: true, event: { type: 'PUZZLE_SOLVED', puzzle: 'wallSafe' } };
      }
      if (msg.attemptSubmit) {
        return { changed: true, event: { type: 'PUZZLE_WRONG', puzzle: 'wallSafe' } };
      }
      return { changed: true, event: { type: 'MECHANISM_TICK', puzzle: 'wallSafe', by: actorRole } };
    }

    case 'ASK_SUSPECT': {
      const { suspectId, topicId, clueId } = msg;
      if (!room.interrogation.asked[suspectId]) return { changed: false };
      if (!room.interrogation.asked[suspectId].includes(topicId)) {
        room.interrogation.asked[suspectId].push(topicId);
      }
      if (clueId) addClue(room, clueId);
      return { changed: true, event: null };
    }

    case 'PRESENT_CONTRADICTION': {
      const { suspectId, statementId, clueId } = msg;
      const matchEntry = Object.entries(SOLUTIONS.contradictions).find(
        ([, cfg]) =>
          cfg.suspectId === suspectId &&
          cfg.statementId === statementId &&
          cfg.acceptedClues.includes(clueId)
      );
      if (matchEntry) {
        const [lieId] = matchEntry;
        if (!room.interrogation.brokenLies.includes(lieId)) {
          room.interrogation.brokenLies.push(lieId);
          const names = { gu: '顾怀安', lu: '陆伯舟', xu: '许知微', shen: '沈青黛' };
          pushSystemMsg(room, `【谎言击破！】搭档出示铁证戳穿了「${names[suspectId]}」的不在场证词漏洞！`);
          recomputeAct(room);
        }
        return { changed: true, event: { type: 'LIE_BROKEN', lieId, suspectId, by: actorRole } };
      }
      return { changed: true, event: { type: 'CONTRADICTION_MISS', suspectId, by: actorRole } };
    }

    case 'BOARD_MOVE_NODE': {
      const { nodeId, x, y } = msg;
      if (!nodeId) return { changed: false };
      room.board.nodes[nodeId] = {
        x: Math.max(20, Math.min(1100, Number(x) || 0)),
        y: Math.max(20, Math.min(720, Number(y) || 0))
      };
      return { changed: true, event: null };
    }

    case 'BOARD_ADD_LINK': {
      const { from, to } = msg;
      if (!from || !to || from === to) return { changed: false };
      const exists = room.board.links.some(
        (l) => (l.from === from && l.to === to) || (l.from === to && l.to === from)
      );
      if (exists) return { changed: false };

      const matchedDeduction = SOLUTIONS.deductionPairs.find(
        (d) =>
          (d.pair[0] === from && d.pair[1] === to) ||
          (d.pair[0] === to && d.pair[1] === from)
      );

      const link = {
        id: uid('lnk'),
        from,
        to,
        by: actorRole,
        verified: matchedDeduction ? matchedDeduction.id : null,
        label: matchedDeduction ? matchedDeduction.title : ''
      };
      room.board.links.push(link);

      let evt = { type: 'BOARD_LINKED', by: actorRole };
      if (matchedDeduction && !room.board.deductions.includes(matchedDeduction.id)) {
        room.board.deductions.push(matchedDeduction.id);
        pushSystemMsg(room, `【核心推论成立】「${matchedDeduction.title}」——${matchedDeduction.summary}`);
        recomputeAct(room);
        evt = { type: 'DEDUCTION_UNLOCKED', deduction: matchedDeduction, by: actorRole };
      }
      return { changed: true, event: evt };
    }

    case 'BOARD_REMOVE_LINK': {
      room.board.links = room.board.links.filter((l) => l.id !== msg.linkId);
      return { changed: true, event: null };
    }

    case 'BOARD_ADD_NOTE': {
      const text = String(msg.text || '').trim().slice(0, 120);
      if (!text) return { changed: false };
      room.board.notes.push({
        id: uid('note'),
        x: Math.max(40, Math.min(820, Number(msg.x) || 120)),
        y: Math.max(40, Math.min(540, Number(msg.y) || 120)),
        text,
        by: actorRole,
        color: actorRole === 'A' ? 'amber' : 'teal'
      });
      return { changed: true, event: null };
    }

    case 'BOARD_DELETE_NOTE': {
      room.board.notes = room.board.notes.filter((n) => n.id !== msg.noteId);
      return { changed: true, event: null };
    }

    case 'PING_TARGET': {
      return {
        changed: false,
        broadcastOnlyEvent: {
          type: 'PING',
          targetType: msg.targetType,
          targetId: msg.targetId,
          label: String(msg.label || '').slice(0, 48),
          x: msg.x,
          y: msg.y,
          by: actorRole,
          at: Date.now()
        }
      };
    }

    case 'SEND_CHAT': {
      const text = String(msg.text || '').trim().slice(0, 260);
      if (!text) return { changed: false };
      const p = room.players[actorRole];
      room.chat.push({
        id: uid('msg'),
        sender: actorRole,
        name: p?.name || (actorRole === 'A' ? '林默' : '苏晚'),
        text,
        kind: msg.kind === 'signal' ? 'signal' : 'chat',
        at: Date.now()
      });
      if (room.chat.length > 120) room.chat = room.chat.slice(-120);
      return { changed: true, event: { type: 'CHAT_MSG', by: actorRole, kind: msg.kind || 'chat' } };
    }

    case 'REQUEST_HINT': {
      const { puzzleId } = msg;
      if (!puzzleId) return { changed: false };
      const current = room.unlockedHints[puzzleId] || 0;
      if (current < 3) {
        room.unlockedHints[puzzleId] = current + 1;
        room.hintsUsed += 1;
        return { changed: true, event: { type: 'HINT_UNLOCKED', puzzleId, tier: current + 1 } };
      }
      return { changed: false };
    }

    case 'UPDATE_VERDICT': {
      const v = room.verdict[actorRole];
      if (!v || room.verdict.submitted) return { changed: false };
      for (const f of ['culprit', 'deathTime', 'trick', 'method', 'motive']) {
        if (typeof msg[f] === 'string') v[f] = msg[f];
      }
      if (typeof msg.locked === 'boolean') {
        v.locked = msg.locked;
      }
      if (room.mode === 'solo-twin') {
        const other = actorRole === 'A' ? 'B' : 'A';
        room.verdict[other] = { ...v };
      }
      let verdictEvt = null;
      if (room.verdict.A.locked && room.verdict.B.locked) {
        verdictEvt = evaluateVerdict(room);
      }
      return { changed: true, event: verdictEvt };
    }

    case 'REWIND_VERDICT': {
      room.verdict.submitted = false;
      room.verdict.result = null;
      room.verdict.A.locked = false;
      room.verdict.B.locked = false;
      pushSystemMsg(room, '已回溯至推理结案阶段，两位探员可重新核验线索与证词后再作指认。');
      return { changed: true, event: null };
    }

    default:
      return { changed: false };
  }
}
