import { StyleSheet, Text, View } from 'react-native';
import { Sahne, renk } from './ortak';

function Icerik({ satirda }: { satirda?: boolean }) {
  return (
    <>
      <Text style={stiller.logo}>logo</Text>
      <View style={[stiller.baglantilar, satirda && stiller.satir]}>
        <Text style={stiller.yazi}>Ana sayfa</Text>
        <Text style={stiller.yazi}>Yazılar</Text>
        <Text style={stiller.yazi}>İletişim</Text>
      </View>
    </>
  );
}

export default function Menu() {
  return (
    <>
      <Sahne baslik="web'deki CSS'i aynen taşıyınca" yukseklik={180} style={stiller.eksik}>
        <Icerik />
      </Sahne>
      <Sahne baslik="flexDirection: 'row' ekleyince" yukseklik={80} style={stiller.menu}>
        <Icerik satirda />
      </Sahne>
    </>
  );
}

const stiller = StyleSheet.create({
  eksik: {
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
    padding: 16,
  },
  menu: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
    padding: 16,
  },
  baglantilar: { gap: 6 },
  satir: { flexDirection: 'row', gap: 14 },
  logo: { color: renk.vurgu, fontSize: 22, fontWeight: '800' },
  yazi: { color: renk.yazi, fontSize: 16 },
});
