import { StyleSheet, Text, View } from 'react-native';
import { Sahne, renk } from './ortak';

const ADLAR = ['bir', 'iki', 'üç', 'dört', 'beş', 'altı'];
const ZEMIN = [renk.a, renk.b, renk.c, renk.d, renk.a, renk.b];

function Liste() {
  return (
    <>
      {ADLAR.map((ad, i) => (
        <View key={ad} style={[stiller.hucre, { backgroundColor: ZEMIN[i] }]}>
          <Text style={stiller.yazi}>{ad}</Text>
        </View>
      ))}
    </>
  );
}

export default function Satirlar() {
  return (
    <>
      <Sahne baslik="alignContent yazmadan" yukseklik={220} style={stiller.alan}>
        <Liste />
      </Sahne>
      <Sahne baslik="alignContent: 'stretch'" yukseklik={220} style={[stiller.alan, stiller.ger]}>
        <Liste />
      </Sahne>
    </>
  );
}

const stiller = StyleSheet.create({
  alan: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    gap: 8,
  },
  ger: { alignContent: 'stretch' },
  hucre: { width: 108, borderRadius: 8, padding: 10 },
  yazi: { color: renk.yazi, fontSize: 16, fontWeight: '700' },
});
