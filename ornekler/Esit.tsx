import { StyleSheet } from 'react-native';
import { Kutu, Sahne, renk } from './ortak';

export default function Esit() {
  return (
    <>
      <Sahne baslik="flex yok" yukseklik={90} style={stiller.satir}>
        <Kutu ad="Ev" zemin={renk.a} />
        <Kutu ad="Bildirimler" zemin={renk.b} />
        <Kutu ad="Ben" zemin={renk.c} />
      </Sahne>
      <Sahne baslik="üçünde de flex: 1" yukseklik={90} style={stiller.satir}>
        <Kutu ad="Ev" zemin={renk.a} style={stiller.esit} />
        <Kutu ad="Bildirimler" zemin={renk.b} style={stiller.esit} />
        <Kutu ad="Ben" zemin={renk.c} style={stiller.esit} />
      </Sahne>
    </>
  );
}

const stiller = StyleSheet.create({
  satir: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
  },
  esit: {
    flex: 1,
  },
});
