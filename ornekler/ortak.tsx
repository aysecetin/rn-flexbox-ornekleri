import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

export const renk = {
  zemin: '#171019',
  sahne: '#221726',
  cizgi: '#5e4366',
  yazi: '#faeefc',
  vurgu: '#f472b6',
  a: '#9d2f72',
  b: '#6a42a8',
  c: '#3a5f9e',
  d: '#a24a58',
};

type SahneProps = {
  baslik: string;
  yukseklik: number;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

// Her örnek aynı ölçüde bir sahnede duruyor: 370 genişlik, verilen yükseklik.
// "style" ile verilenler doğrudan örnek kapsayıcısına gider.
export function Sahne({ baslik, yukseklik, style, children }: SahneProps) {
  return (
    <View style={stiller.blok}>
      <Text style={stiller.baslik}>{baslik}</Text>
      <View style={[stiller.cerceve, { height: yukseklik }]}>
        <View style={style}>{children}</View>
      </View>
    </View>
  );
}

export function Kutu({ ad, zemin, style }: { ad: string; zemin: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[stiller.kutu, { backgroundColor: zemin }, style]}>
      <Text style={stiller.kutuYazi}>{ad}</Text>
    </View>
  );
}

const stiller = StyleSheet.create({
  blok: { marginBottom: 16 },
  baslik: { color: renk.vurgu, fontSize: 14, fontWeight: '700', height: 24 },
  cerceve: {
    width: 370,
    backgroundColor: renk.sahne,
    borderWidth: 2,
    borderColor: renk.cizgi,
    borderRadius: 14,
    overflow: 'hidden',
  },
  kutu: { borderRadius: 8, paddingHorizontal: 14, paddingVertical: 10 },
  kutuYazi: { color: renk.yazi, fontSize: 16, fontWeight: '700' },
});
