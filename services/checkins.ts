import { db, serverTimestamp } from '@/firebase';
import { collection, doc, runTransaction, onSnapshot, query, where, orderBy } from 'firebase/firestore';
import { localYMD } from '@/utils/date';

export type Checkin = {
  uid: string;
  day: string;                      // 'YYYY-MM-DD'
  status: 'done' | 'skip' | 'miss';
  createdAt: any;
};

export async function checkInToday(roomId: string, uid: string) {
  const day = localYMD();
  const docId = `${day}_${uid}`;    // 例: 2025-10-11_abcd12
  const ref = doc(collection(db, 'rooms', roomId, 'checkins'), docId);

  await runTransaction(db, async (tx) => {
    const s = await tx.get(ref);
    if (s.exists()) return;         // 二重打刻を無視
    tx.set(ref, { uid, day, status: 'done', createdAt: serverTimestamp() } as Checkin);
  });

  return { ok: true, day };
}

export function watchTodayCheckins(roomId: string, cb: (rows: Checkin[]) => void) {
  const day = localYMD();
  const col = collection(db, 'rooms', roomId, 'checkins');
  const q = query(col, where('day', '==', day), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snap) => cb(snap.docs.map(d => d.data() as Checkin)));
}
