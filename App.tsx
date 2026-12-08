import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Esit from './ornekler/Esit';
import Etiketler from './ornekler/Etiketler';
import Kartlar from './ornekler/Kartlar';
import Menu from './ornekler/Menu';
import Ortala from './ornekler/Ortala';
import Satirlar from './ornekler/Satirlar';
import Sigmayan from './ornekler/Sigmayan';
import Yon from './ornekler/Yon';
import { renk } from './ornekler/ortak';

const ORNEKLER = {
  yon: { ad: 'Yön', Bilesen: Yon },
  ortala: { ad: 'Ortala', Bilesen: Ortala },
  menu: { ad: 'Menü', Bilesen: Menu },
  esit: { ad: 'flex: 1', Bilesen: Esit },
  sigmayan: { ad: 'Sığmayan', Bilesen: Sigmayan },
  etiketler: { ad: 'Etiketler', Bilesen: Etiketler },
  satirlar: { ad: 'Satırlar', Bilesen: Satirlar },
  kartlar: { ad: 'Kartlar', Bilesen: Kartlar },
};

type Anahtar = keyof typeof ORNEKLER;

export default function App() {
  const [secili, setSecili] = useState<Anahtar>('yon');

  // exp://.../--/menu gibi bir bağlantı ilgili örneği açar.
  useEffect(() => {
    const ac = (url: string | null | undefined) => {
      const ad = url?.split('/--/')[1];
      if (ad && ad in ORNEKLER) setSecili(ad as Anahtar);
    };
    Linking.getInitialURL().then(ac);
    const dinleyici = Linking.addEventListener('url', (olay) => ac(olay.url));
    return () => dinleyici.remove();
  }, []);

  const { Bilesen } = ORNEKLER[secili];

  return (
    <View style={stiller.ekran}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={stiller.icerik} contentInsetAdjustmentBehavior="never">
        <Bilesen key={secili} />
      </ScrollView>
      <View style={stiller.sekmeler}>
        {(Object.keys(ORNEKLER) as Anahtar[]).map((anahtar) => (
          <Pressable
            key={anahtar}
            onPress={() => setSecili(anahtar)}
            style={[stiller.sekme, anahtar === secili && stiller.etkin]}
          >
            <Text style={stiller.sekmeYazi}>{ORNEKLER[anahtar].ad}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const stiller = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: renk.zemin },
  icerik: { paddingTop: 80, paddingHorizontal: 16 },
  sekmeler: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, padding: 16, paddingBottom: 36 },
  sekme: { borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: renk.sahne },
  etkin: { backgroundColor: renk.a },
  sekmeYazi: { color: renk.yazi, fontWeight: '700' },
});
