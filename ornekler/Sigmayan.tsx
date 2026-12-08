import { StyleSheet, Text, View } from 'react-native';
import { Sahne, renk } from './ortak';

const METIN = 'Bu bildirim metni tek satıra sığmayacak kadar uzun.';

export default function Sigmayan() {
  return (
    <>
      <Sahne baslik="flexShrink yazmadan" yukseklik={110} style={stiller.satir}>
        <View style={stiller.avatar} />
        <Text style={stiller.metin}>{METIN}</Text>
      </Sahne>
      <Sahne baslik="metne flexShrink: 1" yukseklik={110} style={stiller.satir}>
        <View style={stiller.avatar} />
        <Text style={[stiller.metin, stiller.kuculebilir]}>{METIN}</Text>
      </Sahne>
    </>
  );
}

const stiller = StyleSheet.create({
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 10,
  },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: renk.b },
  metin: { color: renk.yazi, fontSize: 16, lineHeight: 22 },
  kuculebilir: { flexShrink: 1 },
});
