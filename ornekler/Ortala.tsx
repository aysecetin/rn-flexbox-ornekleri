import { StyleSheet } from 'react-native';
import { Kutu, Sahne, renk } from './ortak';

export default function Ortala() {
  return (
    <>
      <Sahne baslik="flex: 1 yok" yukseklik={170} style={stiller.yuksekliksiz}>
        <Kutu ad="ortada mı?" zemin={renk.a} />
      </Sahne>
      <Sahne baslik="flex: 1 var" yukseklik={170} style={stiller.ortala}>
        <Kutu ad="ortada" zemin={renk.a} />
      </Sahne>
    </>
  );
}

const stiller = StyleSheet.create({
  yuksekliksiz: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ortala: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
