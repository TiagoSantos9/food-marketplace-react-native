import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import {
  collection,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";

import { db } from "../services/firebase";
import AdCard from "../components/AdCard";
import UserFilter from "../components/UserFilter";

export default function Home() {
  const [anuncios, setAnuncios] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<string[]>([]);
  const [usuarioSelecionado, setUsuarioSelecionado] =
    useState("Todos");

  useEffect(() => {
    const anunciosQuery = query(
      collection(db, "anuncios"),
      orderBy("dataCriacao", "desc")
    );

    const unsubscribeAnuncios = onSnapshot(
      anunciosQuery,
      (snapshot) => {
        const lista: any[] = [];

        snapshot.forEach((doc) => {
          lista.push({
            id: doc.id,
            ...doc.data(),
          });
        });

        setAnuncios(lista);
      }
    );

    const unsubscribeUsuarios = onSnapshot(
      collection(db, "usuarios"),
      (snapshot) => {
        const listaUsuarios: string[] = [];

        snapshot.forEach((doc) => {
          const dados = doc.data();

          if (
            dados.email &&
            !listaUsuarios.includes(dados.email)
          ) {
            listaUsuarios.push(dados.email);
          }
        });

        setUsuarios(listaUsuarios);
      }
    );

    return () => {
      unsubscribeAnuncios();
      unsubscribeUsuarios();
    };
  }, []);

  const anunciosFiltrados =
    usuarioSelecionado === "Todos"
      ? anuncios
      : anuncios.filter(
          (item) =>
            item.usuarioEmail === usuarioSelecionado
        );

  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <View style={{ width: 35 }} />

        <Text style={styles.logo}>
          🍔 Food Marketplace
        </Text>

        <TouchableOpacity
          onPress={() => router.push("/profile")}
        >
          <Ionicons
            name="person-circle"
            size={36}
            color="#ff6600"
          />
        </TouchableOpacity>
      </View>

      {/* Filtro */}
      <UserFilter
        usuarios={usuarios}
        usuarioSelecionado={usuarioSelecionado}
        setUsuarioSelecionado={
          setUsuarioSelecionado
        }
      />

      {/* Lista de anúncios */}
      <FlatList
        data={anunciosFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AdCard
            anuncio={item}
            mostrarAcoes={false}
          />
        )}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhum anúncio encontrado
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
  },

  header: {
    marginTop: 50,
    marginBottom: 15,
    paddingHorizontal: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#ff6600",
  },

  lista: {
    padding: 15,
    paddingBottom: 30,
  },

  vazio: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#666",
  },
});