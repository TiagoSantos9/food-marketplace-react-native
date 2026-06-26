import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import { collection, onSnapshot, query, where } from "firebase/firestore";

import AdCard from "../components/AdCard";
import { auth, db } from "../services/firebase";

export default function MyAds() {
  const [anuncios, setAnuncios] = useState<any[]>([]);

  useEffect(() => {
    const user = auth.currentUser;

    if (!user) return;

    const q = query(
      collection(db, "anuncios"),
      where("usuarioId", "==", user.uid),
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista: any[] = [];

      snapshot.forEach((doc) => {
        lista.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setAnuncios(lista);
    });

    return unsubscribe;
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meus anúncios</Text>

      <FlatList
        data={anuncios}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AdCard anuncio={item} mostrarAcoes={true} />}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Você ainda não publicou nenhum anúncio.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 15,
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  vazio: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
  },
});
