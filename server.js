import QRCode from 'qrcode';
import { library, categories } from './words.js';
import { randomUUID, randomInt, timingSafeEqual } from 'node:crypto';
import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import os from 'node:os';
import { readFileSync } from 'node:fs';
import { clearArrestEvent, deliverPendingArrestEvent } from './arrest-events.js';

const app = express();
const PORT = Number(process.env.PORT || 3000);
if (process.env.RENDER) app.set('trust proxy', 1);

function localIPv4() {
  const candidates = [];
  for (const [name, items] of Object.entries(os.networkInterfaces())) {
    for (const item of items || []) {
      if (item.family !== 'IPv4' || item.internal) continue;
      const ip = item.address;
      if (/^10\./.test(ip) || /^192\.168\./.test(ip) || /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(ip)) candidates.push({ ip, name });
    }
  }
  return (candidates.find(x => /wi-?fi|wireless|ethernet/i.test(x.name)) || candidates[0])?.ip || '';
}
function inviteOrigin(req) {
  if (process.env.PUBLIC_ORIGIN) return process.env.PUBLIC_ORIGIN.replace(/\/$/, '');
  const host = String(req.get('host') || '').toLowerCase();
  if (/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) {
    const ip = localIPv4();
    if (ip) return `http://${ip}:${PORT}`;
  }
  return `${req.protocol}://${req.get('host')}`;
}

const rooms = new Map();
app.get('/invite-url', (req, res) => {
  const code = String(req.query.code || '');
  if (!/^\d{6}$/.test(code) || !rooms.has(code)) return res.sendStatus(404);
  const url = new URL('/', inviteOrigin(req)); url.searchParams.set('room', code);
  res.set('Cache-Control', 'no-store').json({ url: url.href });
});
app.get('/invite-qr', async (req, res) => {
  try {
    const code = String(req.query.code || '');
    if (!/^\d{6}$/.test(code) || !rooms.has(code)) return res.sendStatus(404);
    const url = new URL('/', inviteOrigin(req)); url.searchParams.set('room', code);
    res.set('Cache-Control', 'no-store').type('svg').send(await QRCode.toString(url.href, { type: 'svg', margin: 3, errorCorrectionLevel: 'M' }));
  } catch { res.sendStatus(400); }
});
app.get('/ice-config', (req, res) => {
  const iceServers = [{ urls: 'stun:stun.l.google.com:19302' }];
  if (process.env.TURN_URLS && process.env.TURN_USERNAME && process.env.TURN_CREDENTIAL) iceServers.push({ urls: process.env.TURN_URLS.split(',').map(x => x.trim()), username: process.env.TURN_USERNAME, credential: process.env.TURN_CREDENTIAL });
  res.set('Cache-Control', 'no-store').json({ iceServers });
});
app.get('/healthz', (req, res) => res.json({ ok: true }));
app.use(express.static('public'));
const server = createServer(app), io = new Server(server);

const legacyAvatars = ['😎', '🦊', '🐱', '🤖', '👻', '🐸', '🐼', '🦁', '🦉', '🐯', '👽', '🐵'];
const characterCatalog = JSON.parse(readFileSync(new URL('./public/characters/catalog.json', import.meta.url), 'utf8'));
const characterIds = new Set([...characterCatalog.map(character => character.id), ...legacyAvatars]);
const normalizeAvatar = value => characterCatalog.some(character => character.id === value) ? value : characterCatalog.find(character => character.type === 'emoji' && character.emoji === value)?.id || 'emoji-cool';
const audioClips = ['police-siren', 'chicken', 'explosion', 'door-opening', 'funny-burp'];
const stats = () => ({ rounds: 0, guesses: 0, correct: 0, imposterRounds: 0, escapes: 0, streak: 0, bestStreak: 0 });
const isImp = (r, id) => r.imposters?.includes(id);
const safeTokenMatch = (a, b) => {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  return timingSafeEqual(Buffer.from(a), Buffer.from(b));
};
function publicPlayers(r) {
  return r.players.map(({ id, name, score, socket, voice, arrests, avatar, statistics, reconnecting, left }) => ({ id, name, score, avatar: normalizeAvatar(avatar), statistics: statistics || stats(), arrests: arrests || 0, online: !!socket, reconnecting: !!reconnecting, left: !!left, host: r.host === id, voice: voice || { enabled: false, speaking: false } }));
}
function settings(r) {
  return { double: r.double, detectiveMode: r.detectiveMode, seconds: r.seconds, limit: r.limit, wheel: r.wheel, roundCategory: r.roundCategory, customPairs: r.custom, deadline: r.deadline, finished: r.phase === 'result' && r.limit > 0 && r.round >= r.limit, championshipEnded: !!r.championshipEnded, forcedCompletion: r.forcedCompletion || null };
}
function send(r) {
  for (const p of r.players) {
    if (!p.socket) continue;
    const voteOutcome = r.phase === 'result' && r.resultId && !isImp(r, p.id) && r.votes.has(p.id) ? isImp(r, r.votes.get(p.id)) : null;
    io.to(p.socket).emit('state', { ...settings(r), detective: r.detective === p.id, clue: r.detective === p.id ? r.clue : null, code: r.code, category: r.category, difficulty: r.difficulty, host: r.host === p.id, mode: r.mode, phase: r.phase, round: r.round, players: publicPlayers(r), me: p.id, word: ['describe', 'vote'].includes(r.phase) ? p.word : null, turn: r.players[r.turn]?.id, stops: [...r.stops], messages: r.messages, voted: r.votes.has(p.id), blocked: r.phase === 'vote' && isImp(r, p.id) ? p.id : null, voteCount: r.votes.size, missingOfflineVotes: r.players.filter(x => !x.socket && !r.votes.has(x.id)).map(x => x.name), connectedVotesPending: r.players.some(x => x.socket && !r.votes.has(x.id)), result: r.result, resultId: r.resultId || null, voteOutcome, spectatorCount: r.spectators.size });
  }
  for (const sid of r.spectators) io.to(sid).emit('state', { ...settings(r), code: r.code, mode: r.mode, phase: r.phase, round: r.round, players: publicPlayers(r).map(({ voice, ...p }) => p), turn: r.players[r.turn]?.id, stops: [...r.stops], messages: r.messages, voteCount: r.votes.size, result: r.phase === 'result' ? r.result : null, spectator: true, spectatorCount: r.spectators.size });
}
function arm(r) {
  clearTimeout(r.timer); r.deadline = 0;
  if (r.phase === 'describe' && r.seconds) {
    r.deadline = Date.now() + r.seconds * 1000;
    r.timer = setTimeout(() => {
      if (r.phase !== 'describe') return;
      if (r.mode === 'text') r.messages.push({ name: r.players[r.turn].name, text: '(Time expired)' });
      advance(r); send(r);
    }, r.seconds * 1000);
    r.timer.unref();
  }
}
function advance(r) { r.turn = (r.turn + 1) % r.players.length; arm(r); }
function start(r) {
  r.players = r.players.filter(p => !p.left);
  const eligible = categories.filter(c => c !== 'All' && library.some(x => x.category === c && (r.difficulty === 'All' || x.difficulty === r.difficulty)));
  r.roundCategory = r.wheel && !r.custom.length && eligible.length ? eligible[randomInt(eligible.length)] : r.category;
  const pool = r.custom.length ? r.custom : library.filter(x => (r.roundCategory === 'All' || x.category === r.roundCategory) && (r.difficulty === 'All' || x.difficulty === r.difficulty)).map(x => x.pair);
  const pairKey = x => x.map(v => v.toLocaleLowerCase()).sort().join('|');
  const available = pool.filter(x => pairKey(x) !== r.lastPair), choices = available.length ? available : pool;
  const pair = choices[randomInt(choices.length)].slice(); r.lastPair = pairKey(pair);
  if (randomInt(2)) pair.reverse();
  const ids = r.players.map(p => p.id);
  r.imposters = [ids.splice(randomInt(ids.length), 1)[0]];
  if (r.double) r.imposters.push(ids.splice(randomInt(ids.length), 1)[0]);
  r.detective = r.detectiveMode ? ids[randomInt(ids.length)] : null; r.clue = null;
  for (const p of r.players) p.word = pair[isImp(r, p.id) ? 1 : 0];
  r.phase = 'describe'; r.round++; r.turn = randomInt(r.players.length); r.stops = new Set(); r.votes = new Map(); r.messages = []; r.result = null; r.resultId = null; clearArrestEvent(r); r.imposterDisconnects = new Set(); r.forcedCompletion = null; r.resolved = false; arm(r);
}
function playerFor(r, pid, socketId) { return r?.players.find(p => p.id === pid && p.socket === socketId); }
function resolveRound(r, forced = null) {
  if (r.phase !== 'vote' || r.resolved) return false;
  r.resolved = true; clearTimeout(r.timer);
  let wrong = 0, correct = 0, validRegularVotes = 0;
  const regular = r.players.filter(p => !isImp(r, p.id));
  for (const p of r.players) {
    p.statistics.rounds++;
    if (isImp(r, p.id)) continue;
    const target = r.votes.get(p.id);
    if (target === undefined) continue; // Abstention: no guess, no penalty, no bonus trigger.
    validRegularVotes++; p.statistics.guesses++;
    if (isImp(r, target)) { p.score++; p.statistics.correct++; correct++; }
    else wrong++;
  }
  const bonus = validRegularVotes > 0 && correct === 0 ? 3 : 0;
  const caught = regular.every(p => r.votes.has(p.id) && isImp(r, r.votes.get(p.id)));
  const disconnectBonus = [...(r.imposterDisconnects || [])].some(id => isImp(r, id) && !r.players.find(p => p.id === id)?.socket) ? .5 : 0;
  if (disconnectBonus) for (const p of r.players) p.score += disconnectBonus;
  for (const culprit of r.players.filter(p => isImp(r, p.id))) {
    culprit.score += wrong * .5 + bonus; culprit.statistics.imposterRounds++;
    if (bonus) { culprit.statistics.escapes++; culprit.statistics.streak++; culprit.statistics.bestStreak = Math.max(culprit.statistics.bestStreak, culprit.statistics.streak); }
    else culprit.statistics.streak = 0;
    if (caught) culprit.arrests = (culprit.arrests || 0) + 1;
  }
  r.resultId = randomUUID();
  const arrested = caught ? r.players.find(p => p.id === r.imposters.map(id => ({ id, votes: [...r.votes.values()].filter(target => target === id).length })).sort((a, b) => b.votes - a.votes || a.id.localeCompare(b.id))[0]?.id) : null;
  r.result = { outcome: caught ? 'arrested' : bonus ? 'escaped' : 'exposed', imposter: r.players.filter(p => isImp(r, p.id)).map(p => p.name).join(' & '), arrestedPlayerId: arrested?.id || null, arrestedCharacterId: arrested ? normalizeAvatar(arrested.avatar) : null, wrong, correct, bonus, disconnectBonus, abstentions: r.players.filter(p => !isImp(r, p.id) && !r.votes.has(p.id)).map(p => p.name), forced, words: r.players.map(p => ({ id: p.id, name: p.name, avatar: normalizeAvatar(p.avatar), word: p.word })) };
  r.phase = 'result'; r.forcedCompletion = forced; emitArrest(r); return true;
}
function normSettings(d, r) {
  const custom = Array.isArray(d.customPairs) ? d.customPairs.map(x => [String(x?.[0] || '').trim().slice(0, 80), String(x?.[1] || '').trim().slice(0, 80)]).filter(x => x[0] && x[1] && x[0].toLowerCase() !== x[1].toLowerCase()).slice(0, 100) : String(d.custom || '').split('\n').map(x => x.split('|').map(y => y.trim().slice(0, 80))).filter(x => x.length === 2 && x[0] && x[1] && x[0].toLowerCase() !== x[1].toLowerCase()).slice(0, 100);
  return { category: categories.includes(d.category) ? d.category : 'All', difficulty: ['Easy', 'Medium', 'Hard'].includes(d.difficulty) ? d.difficulty : 'All', custom, double: d.double === true, detectiveMode: d.detective === true || d.detectiveMode === true, wheel: d.wheel === true, seconds: [15, 30, 60, 90].includes(Number(d.seconds)) ? Number(d.seconds) : 0, limit: [3, 5, 10].includes(Number(d.limit)) ? Number(d.limit) : 0, mode: ['verbal', 'text', 'voice'].includes(d.mode) ? d.mode : (r?.mode || 'verbal') };
}
function applySettings(r, d) {
  Object.assign(r, normSettings(d, r));
  if (!['voice', 'text'].includes(r.mode)) for (const p of r.players) p.voice = { enabled: false, speaking: false };
}
function hostAction(r, pid, socketId) { return !!playerFor(r, pid, socketId) && r.host === pid; }
function ensureHost(r) {
  const current = r.players.find(p => p.id === r.host);
  if (current && current.socket && !current.left) return;
  r.host = r.players.find(p => p.socket && !p.left)?.id || null;
}
function emitArrest(r) {
  if (r.result?.outcome !== 'arrested' || r.arrestEvent?.roundId === `${r.code}:${r.round}`) return;
  const caughtImposters = r.imposters.map(id => ({ id, votes: [...r.votes.values()].filter(target => target === id).length })).sort((a, b) => b.votes - a.votes || a.id.localeCompare(b.id));
  const arrested = r.players.find(p => p.id === caughtImposters[0]?.id);
  if (!arrested) return;
  const event = { id: randomUUID(), roundId: `${r.code}:${r.round}`, arrestedPlayerId: arrested.id, characterId: normalizeAvatar(arrested.avatar), name: arrested.name, arrests: arrested.arrests || 0, startsAt: Date.now() + 1200 };
  r.arrestEvent = event;
  for (const p of r.players) if (p.socket) io.to(p.socket).emit('arrestEvent', event);
  for (const sid of r.spectators) io.to(sid).emit('arrestEvent', event);
}
function notifyForced(r, type, absent) {
  r.forcedCompletion = { type, absent: [...absent], by: r.players.find(p => p.id === r.host)?.name || 'Host' };
  for (const p of r.players) if (p.socket) io.to(p.socket).emit('forcedCompletion', r.forcedCompletion);
  for (const sid of r.spectators) io.to(sid).emit('forcedCompletion', r.forcedCompletion);
}

io.on('connection', s => {
  let r, pid;
  const fail = m => s.emit('errorMessage', m);
  s.on('create', d => {
    if (r) return;
    const name = String(d.name || '').trim().slice(0, 30);
    if (!name || !['verbal', 'text', 'voice'].includes(d.mode)) return fail('Enter a name and mode');
    let code; do { code = String(randomInt(100000, 1000000)); } while (rooms.has(code));
    pid = randomUUID();
    const opts = normSettings(d);
    r = { ...opts, code, host: pid, phase: 'lobby', spectators: new Set(), round: 0, players: [{ id: pid, socket: s.id, token: randomUUID(), name, score: 0, avatar: normalizeAvatar(d.avatar), statistics: stats() }], turn: 0, stops: new Set(), votes: new Map(), messages: [], result: null, resolved: false, championshipEnded: false, gameEnded: false };
    rooms.set(code, r); s.emit('session', { code, token: r.players[0].token }); send(r);
  });
  s.on('join', d => {
    if (r) return;
    const room = rooms.get(String(d.code)), name = String(d.name || '').trim().slice(0, 30);
    if (!room || room.phase !== 'lobby' || room.players.length >= 20 || !name || room.players.some(p => p.name.toLowerCase() === name.toLowerCase())) return fail('Room unavailable or name already used');
    r = room; pid = randomUUID();
    const p = { id: pid, socket: s.id, token: randomUUID(), name, score: 0, avatar: normalizeAvatar(d.avatar), statistics: stats() };
    r.players.push(p); s.emit('session', { code: r.code, token: p.token }); send(r);
  });
  s.on('watch', d => {
    if (r) return;
    const room = rooms.get(String(d.code));
    if (!room || room.spectators.size >= 50) return fail('Room unavailable or spectator limit reached');
    r = room; r.spectators.add(s.id); s.emit('watchSession', { code: r.code }); send(r);
  });
  s.on('avatar', a => { const p = playerFor(r, pid, s.id); if (p && characterIds.has(a)) { p.avatar = normalizeAvatar(a); send(r); } });
  s.on('resume', d => {
    if (r || typeof d?.code !== 'string' || typeof d?.token !== 'string') return;
    const room = rooms.get(d.code), p = room?.players.find(x => safeTokenMatch(x.token, d.token));
    if (!p) return s.emit('sessionExpired');
    const oldSocket = p.socket;
    p.socket = null; p.reconnecting = true; send(room);
    r = room; pid = p.id; p.socket = s.id; p.reconnecting = false;
    if (oldSocket && oldSocket !== s.id) io.sockets.sockets.get(oldSocket)?.disconnect(true);
    if (r.imposterDisconnects?.has(p.id) && ['describe', 'vote'].includes(r.phase) && !r.resolved) r.imposterDisconnects.delete(p.id);
    ensureHost(r);
    s.emit('session', { code: r.code, token: p.token }); send(r);
    deliverPendingArrestEvent(r, s);
  });
  s.on('start', d => {
    if (!hostAction(r, pid, s.id) || !['lobby', 'result'].includes(r.phase) || r.championshipEnded || r.players.filter(p => !p.left).length < (r.double ? 6 : 3) || (r.limit && r.round >= r.limit)) return;
    if (r.phase === 'result' && d?.settings) applySettings(r, d.settings);
    start(r); send(r);
  });
  s.on('next', d => {
    if (!playerFor(r, pid, s.id) || r.phase !== 'describe' || r.players[r.turn]?.id !== pid) return;
    if (r.mode === 'text') { const t = String(d?.text || '').trim().slice(0, 500); if (!t) return fail('Enter a description'); r.messages.push({ name: r.players[r.turn].name, text: t }); }
    advance(r); send(r);
  });
  s.on('stop', () => {
    if (!playerFor(r, pid, s.id) || r.phase !== 'describe') return;
    r.stops.has(pid) ? r.stops.delete(pid) : r.stops.add(pid);
    if (r.players.every(p => p.socket ? r.stops.has(p.id) : r.stops.has(p.id))) { r.phase = 'vote'; clearTimeout(r.timer); r.deadline = 0; }
    send(r);
  });
  s.on('forceStop', () => {
    if (!hostAction(r, pid, s.id) || r.phase !== 'describe') return;
    const absent = r.players.filter(p => !p.socket).map(p => p.name);
    for (const p of r.players.filter(p => !p.socket)) r.stops.add(p.id);
    notifyForced(r, 'stop', absent);
    if (r.players.every(p => r.stops.has(p.id))) { r.phase = 'vote'; clearTimeout(r.timer); r.deadline = 0; }
    send(r);
  });
  s.on('vote', id => {
    if (!playerFor(r, pid, s.id) || r.phase !== 'vote' || r.votes.has(pid) || !r.players.some(p => p.id === id) || (isImp(r, pid) && id === pid)) return;
    r.votes.set(pid, id);
    if (r.players.every(p => r.votes.has(p.id))) { resolveRound(r); }
    send(r);
  });
  s.on('forceVoting', () => {
    if (!hostAction(r, pid, s.id) || r.phase !== 'vote') return;
    const absent = r.players.filter(p => !p.socket && !r.votes.has(p.id)).map(p => p.name);
    if (!absent.length) return fail('No disconnected players are waiting for votes');
    if (r.players.some(p => p.socket && !r.votes.has(p.id))) return fail('Wait for connected players to vote before completing voting');
    notifyForced(r, 'voting', absent);
    resolveRound(r, { type: 'voting', absent }); send(r);
  });
  s.on('investigate', id => {
    if (!playerFor(r, pid, s.id) || r.phase !== 'describe' || r.detective !== pid || r.clue || id === pid || !r.players.some(p => p.id === id)) return;
    r.clue = { name: r.players.find(p => p.id === id).name, imposter: isImp(r, id) }; send(r);
  });
  s.on('updateSettings', d => {
    if (!hostAction(r, pid, s.id) || !['lobby', 'result'].includes(r.phase) || r.championshipEnded) return;
    applySettings(r, d); send(r);
  });
  s.on('endChampionship', () => {
    if (!hostAction(r, pid, s.id) || !r.limit || !r.round || r.phase === 'lobby' || r.championshipEnded) return;
    clearTimeout(r.timer); r.championshipEnded = true;
    if (r.phase !== 'result') { r.phase = 'result'; r.result = { outcome: 'championship-ended', imposter: '', wrong: 0, bonus: 0, words: [] }; }
    send(r);
  });
  s.on('returnLobby', () => {
    if (!hostAction(r, pid, s.id) || !['result', 'ended'].includes(r.phase)) return;
    r.players = r.players.filter(p => !p.left);
    clearTimeout(r.timer); r.phase = 'lobby'; r.round = 0; r.championshipEnded = false; r.gameEnded = false; r.imposters = []; r.detective = null; r.clue = null; r.result = null; r.resolved = false; r.stops.clear(); r.votes.clear(); r.messages = []; r.forcedCompletion = null;
    for (const p of r.players) { p.score = 0; p.statistics = stats(); p.arrests = 0; }
    send(r);
  });
  s.on('endGame', () => {
    if (!hostAction(r, pid, s.id) || r.phase !== 'result') return;
    r.phase = 'ended'; r.gameEnded = true; send(r);
  });
  s.on('soundboard', key => {
    const p = playerFor(r, pid, s.id);
    if (!p || !audioClips.includes(key) || Date.now() - (p.lastSound || 0) < 2500) return;
    p.lastSound = Date.now(); const event = { key, name: p.name, eventId: randomUUID() }; for (const q of r.players) if (q.socket) io.to(q.socket).emit('soundboard', event); for (const sid of r.spectators) io.to(sid).emit('soundboard', event);
  });
  s.on('reaction', emoji => {
    const p = playerFor(r, pid, s.id);
    if (!p || !['😂', '🤨', '👀', '🤫', '🔥', '💀', '👏', '😈', '🚨', '🤣'].includes(emoji) || Date.now() - (p.lastReaction || 0) < 900) return;
    p.lastReaction = Date.now(); for (const other of r.players) if (other.socket) io.to(other.socket).emit('reaction', { name: p.name, emoji }); for (const sid of r.spectators) io.to(sid).emit('reaction', { name: p.name, emoji });
  });
  s.on('voiceStatus', d => {
    const p = playerFor(r, pid, s.id); if (!p || !['voice', 'text'].includes(r.mode)) return;
    p.voice = { enabled: d?.enabled === true, speaking: d?.enabled === true && d?.speaking === true };
    for (const other of r.players) if (other.socket) io.to(other.socket).emit('voiceStatus', { id: pid, ...p.voice });
  });
  s.on('signal', d => {
    if (!playerFor(r, pid, s.id) || !['voice', 'text'].includes(r.mode)) return;
    const target = r.players.find(p => p.id === d?.to && p.socket);
    if (target) io.to(target.socket).emit('signal', { from: pid, data: d.data });
  });
  s.on('leaveRoom', () => {
    if (!r) return;
    const p = playerFor(r, pid, s.id);
    if (p) { if (isImp(r, p.id) && ['describe', 'vote'].includes(r.phase) && !r.resolved) r.imposterDisconnects?.add(p.id); p.socket = null; p.left = true; p.token = randomUUID(); p.voice = { enabled: false, speaking: false }; ensureHost(r); }
    r.spectators.delete(s.id);
    s.disconnect(true); send(r);
  });
  s.on('disconnect', () => {
    if (!r) return;
    r.spectators.delete(s.id);
    const p = r.players.find(x => x.id === pid);
    if (p?.socket === s.id) {
      if (isImp(r, p.id) && ['describe', 'vote'].includes(r.phase) && !r.resolved) r.imposterDisconnects?.add(p.id);
      p.socket = null; p.reconnecting = false; p.voice = { enabled: false, speaking: false }; ensureHost(r);
    }
    send(r);
    const room = r;
    setTimeout(() => { if (room.players.every(x => !x.socket) && !room.spectators.size) rooms.delete(room.code); }, 30 * 60 * 1000).unref();
  });
});
server.listen(PORT, '0.0.0.0');
