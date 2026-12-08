import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Sahne, renk } from './ortak';

const KARTLAR = ['Kart 1', 'Kart 2', 'Kart 3', 'Kart 4', 'Kart 5'];
const ARALIK = 10;
const EN_AZ = 150;

export default function Kartlar() {
  const [genislik, setGenislik] = useState(0);

  // Kaç sütun sığıyor, her kart ne kadar olmalı?
  const sutun = Math.max(1, Math.floor((genislik + ARALIK) / (EN_AZ + ARALIK)));
  const kartGenisligi = (genislik - ARALIK * (sutun - 1)) / sutun;

  return (
    <>
      <Sahne baslik="flexGrow: 1 ve flexBasis: 150" yukseklik={230} style={stiller.dis}>
        <View style={stiller.dizi}>
          {KARTLAR.map((ad) => (
            <View key={ad} style={[stiller.kart, stiller.buyuyen]}>
              <Text style={stiller.yazi}>{ad}</Text>
            </View>
          ))}
        </View>
      </Sahne>
      <Sahne baslik="genişliği hesaplayınca" yukseklik={230} style={stiller.dis}>
        <View style={stiller.dizi} onLayout={(e) => setGenislik(e.nativeEvent.layout.width)}>
          {genislik > 0 &&
            KARTLAR.map((ad) => (
              <View key={ad} style={[stiller.kart, { width: kartGenisligi }]}>
                <Text style={stiller.yazi}>{ad}</Text>
              </View>
            ))}
        </View>
      </Sahne>
    </>
  );
}

const stiller = StyleSheet.create({
  dis: { padding: 12 },
  dizi: { flexDirection: 'row', flexWrap: 'wrap', gap: ARALIK },
  kart: { height: 60, borderRadius: 10, backgroundColor: renk.c, padding: 10 },
  buyuyen: { flexGrow: 1, flexBasis: EN_AZ },
  yazi: { color: renk.yazi, fontSize: 16, fontWeight: '700' },
});
