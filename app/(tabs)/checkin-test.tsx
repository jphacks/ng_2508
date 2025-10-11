import { useEffect, useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { auth } from '@/firebase';
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { checkInToday, watchTodayCheckins, Checkin } from '@/services/checkins';

const ROOM_ID = 'demo-room-1'; // 仮のルームID（後でちゃんと作る）

export default function CheckinTest() {
  const [uid, setUid] = useState<string | null>(null);
  const [rows, setRows] = useState<Checkin[]>([]);

  // 匿名サインイン
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) {
        const cred = await signInAnonymously(auth);
        setUid(cred.user.uid);
      } else {
        setUid(u.uid);
      }
    });
    return () => unsub();
  }, []);

  // 当日分を購読
  useEffect(() => {
    if (!uid) return;
    const off = watchTodayCheckins(ROOM_ID, setRows);
    return () => off();
  }, [uid]);

  return (
    <View style={{ flex:1, padding:16, gap:12 }}>
      <Text style={{ fontWeight:'600' }}>UID: {uid ?? 'signing in...'}</Text>
      <Button title="今日の達成を記録" onPress={() => uid && checkInToday(ROOM_ID, uid)} />
      <Text style={{ marginTop:12 }}>今日のチェックイン</Text>
      <FlatList
        data={rows}
        keyExtractor={(it) => `${it.day}_${it.uid}`}
        renderItem={({ item }) => (
          <Text>• {item.uid.slice(0,6)}: {item.status} ({item.day})</Text>
        )}
      />
    </View>
  );
}
