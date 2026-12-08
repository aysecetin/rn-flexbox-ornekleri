import { StyleSheet } from 'react-native';
import { Kutu, Sahne, renk } from './ortak';

function Uc() {
  return (
    <>
      <Kutu ad="1" zemin={renk.a} />
      <Kutu ad="2" zemin={renk.b} />
      <Kutu ad="3" zemin={renk.c} />
    </>
  );
}

export default function Yon() {
  return (
    <>
      <Sahne baslik="flexDirection yazmadan" yukseklik={170} style={stiller.varsayilan}>
        <Uc />
      </Sahne>
      <Sahne baslik="flexDirection: 'row'" yukseklik={170} style={stiller.satir}>
        <Uc />
      </Sahne>
    </>
  );
}

const stiller = StyleSheet.create({
  varsayilan: {
    padding: 12,
    gap: 8,
  },
  satir: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
  },
});
