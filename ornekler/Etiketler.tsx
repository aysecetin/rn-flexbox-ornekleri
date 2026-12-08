import { StyleSheet, Text, View } from 'react-native';
import { Sahne, renk } from './ortak';

const ETIKETLER = ['React Native', 'Expo', 'TypeScript', 'Flexbox', 'Yoga', 'CSS', 'iOS', 'Android'];

function Liste() {
  return (
    <>
      {ETIKETLER.map((ad) => (
        <View key={ad} style={stiller.etiket}>
          <Text style={stiller.yazi}>{ad}</Text>
        </View>
      ))}
    </>
  );
}

export default function Etiketler() {
  return (
    <>
      <Sahne baslik="flexWrap yok" yukseklik={90} style={stiller.tekSatir}>
        <Liste />
      </Sahne>
      <Sahne baslik="flexWrap: 'wrap'" yukseklik={170} style={stiller.sarmali}>
        <Liste />
      </Sahne>
    </>
  );
}

const stiller = StyleSheet.create({
  tekSatir: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
  },
  sarmali: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    gap: 8,
  },
  etiket: { backgroundColor: renk.a, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 },
  yazi: { color: renk.yazi, fontSize: 15, fontWeight: '700' },
});
