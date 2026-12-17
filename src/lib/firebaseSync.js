import { initializeApp } from 'firebase/app';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getFirestore,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';

const firebaseConfig = {
  projectId: 'saudi-residency-sync',
  appId: '1:864107556891:web:8fa17157b2edf335b848be',
  storageBucket: 'saudi-residency-sync.firebasestorage.app',
  apiKey: 'AIzaSyBKAUDUm7E02QibEm-ou5jSXLo6aTyGfqw',
  authDomain: 'saudi-residency-sync.firebaseapp.com',
  messagingSenderId: '864107556891',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, 'boss-sync-db');

const DECISIONS_COLLECTION = 'boss_decisions';
const LOGS_COLLECTION = 'boss_activity_logs';

function getSessionId() {
  try {
    const key = 'hajj_boss_session_id';
    let id = sessionStorage.getItem(key);
    if (!id) {
      id = `ses_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
      sessionStorage.setItem(key, id);
    }
    return id;
  } catch {
    return `ses_${Date.now().toString(36)}`;
  }
}

export function getDeviceContext() {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  let platform = 'Desktop';
  if (/iPhone/i.test(ua)) platform = 'iPhone';
  else if (/iPad/i.test(ua)) platform = 'iPad';
  else if (/Android/i.test(ua)) platform = 'Android';

  let browser = 'Browser';
  if (/CriOS|Chrome/i.test(ua) && !/Edg/i.test(ua)) browser = 'Chrome';
  else if (/Safari/i.test(ua) && !/Chrome|CriOS/i.test(ua)) browser = 'Safari';
  else if (/WhatsApp/i.test(ua)) browser = 'WhatsApp WebView';
  else if (/Edg/i.test(ua)) browser = 'Edge';

  const viewport =
    typeof window !== 'undefined'
      ? `${window.innerWidth}x${window.innerHeight}`
      : 'unknown';

  return {
    platform,
    deviceLabel: `${platform} (${browser})`.slice(0, 120),
    viewport: viewport.slice(0, 32),
    sessionId: getSessionId().slice(0, 64),
  };
}

export async function saveDecisionToCloud({
  question,
  option,
  customText = '',
  previousOptionId = '',
  eventType = 'option_select',
}) {
  const ctx = getDeviceContext();
  const nowMs = Date.now();
  const cleanCustom = String(customText || '').slice(0, 2000);

  await setDoc(doc(db, DECISIONS_COLLECTION, question.id), {
    questionId: question.id.slice(0, 64),
    number: String(question.number).slice(0, 8),
    title: String(question.title).slice(0, 200),
    optionId: option.id,
    optionBadge: String(option.badge).slice(0, 60),
    optionTitle: String(option.title).slice(0, 300),
    customText: cleanCustom,
    updatedAtMs: nowMs,
    updatedAt: serverTimestamp(),
    deviceLabel: ctx.deviceLabel,
    sessionId: ctx.sessionId,
  });

  await addDoc(collection(db, LOGS_COLLECTION), {
    eventType,
    questionId: question.id.slice(0, 64),
    questionNumber: String(question.number).slice(0, 8),
    questionTitle: String(question.title).slice(0, 200),
    previousOptionId: String(previousOptionId || '').slice(0, 16),
    newOptionId: String(option.id).slice(0, 16),
    optionBadge: String(option.badge).slice(0, 60),
    optionTitle: String(option.title).slice(0, 300),
    customText: cleanCustom,
    detail:
      previousOptionId && previousOptionId !== option.id
        ? `Changed ${previousOptionId} -> ${option.id}`
        : `Selected ${option.id}`,
    deviceLabel: ctx.deviceLabel,
    platform: ctx.platform,
    viewport: ctx.viewport,
    sessionId: ctx.sessionId,
    clientTimeMs: nowMs,
    createdAt: serverTimestamp(),
  });
}

export async function logBossActivity({
  eventType,
  questionId = '',
  questionNumber = '',
  questionTitle = '',
  previousOptionId = '',
  newOptionId = '',
  optionBadge = '',
  optionTitle = '',
  customText = '',
  detail = '',
}) {
  const ctx = getDeviceContext();
  const nowMs = Date.now();

  await addDoc(collection(db, LOGS_COLLECTION), {
    eventType,
    questionId: String(questionId).slice(0, 64),
    questionNumber: String(questionNumber).slice(0, 8),
    questionTitle: String(questionTitle).slice(0, 200),
    previousOptionId: String(previousOptionId).slice(0, 16),
    newOptionId: String(newOptionId).slice(0, 16),
    optionBadge: String(optionBadge).slice(0, 60),
    optionTitle: String(optionTitle).slice(0, 300),
    customText: String(customText).slice(0, 2000),
    detail: String(detail).slice(0, 400),
    deviceLabel: ctx.deviceLabel,
    platform: ctx.platform,
    viewport: ctx.viewport,
    sessionId: ctx.sessionId,
    clientTimeMs: nowMs,
    createdAt: serverTimestamp(),
  });
}

export async function clearDecisionsInCloud(questionIds) {
  await Promise.all(
    questionIds.map((id) => deleteDoc(doc(db, DECISIONS_COLLECTION, id)))
  );
  await logBossActivity({
    eventType: 'reset_all',
    detail: `Cleared ${questionIds.length} active selections (audit log preserved)`,
  });
}

export function subscribeDecisions(onUpdate, onError) {
  return onSnapshot(
    collection(db, DECISIONS_COLLECTION),
    (snapshot) => {
      const map = {};
      snapshot.forEach((snap) => {
        map[snap.id] = snap.data();
      });
      onUpdate(map);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export function subscribeActivityLogs(onUpdate, onError, maxItems = 250) {
  const q = query(
    collection(db, LOGS_COLLECTION),
    orderBy('clientTimeMs', 'desc'),
    limit(maxItems)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const list = [];
      snapshot.forEach((snap) => {
        list.push({ id: snap.id, ...snap.data() });
      });
      onUpdate(list);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}
