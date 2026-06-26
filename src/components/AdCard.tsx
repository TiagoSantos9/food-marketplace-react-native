import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { deleteDoc, doc } from "firebase/firestore";
import { router } from "expo-router";

import { auth, db } from "../services/firebase";

interface Props {
  anuncio: any;
  mostrarAcoes?: boolean;
}

export default function AdCard({
  anuncio,
  mostrarAcoes = false,
}: Props) {
  const ehDono = auth.currentUser?.uid === anuncio.usuarioId;

  async function excluir() {
    try {
      await deleteDoc(doc(db, "anuncios", anuncio.id));

      Alert.alert("Sucesso", "Anúncio excluído!");
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  }

  function editar() {
    router.push({
      pathname: "/edit-ad",
      params: {
        id: anuncio.id,
        titulo: anuncio.titulo,
        descricao: anuncio.descricao,
        preco: anuncio.preco.toString(),
      },
    });
  }

  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>
        {anuncio.titulo}
      </Text>

      <Text style={styles.preco}>
        R$ {Number(anuncio.preco).toFixed(2)}
      </Text>

      <Text>
        Publicado por {anuncio.usuarioEmail?.split("@")[0]}
      </Text>

      <Text style={styles.data}>
        {anuncio.dataCriacao
          ? anuncio.dataCriacao
              .toDate()
              .toLocaleString("pt-BR")
          : ""}
      </Text>

      <Text
        style={styles.descricao}
        numberOfLines={3}
      >
        {anuncio.descricao}
      </Text>

      <TouchableOpacity
        style={styles.comprar}
        onPress={() =>
          Alert.alert(
            "Comprar",
            "Tente novamente mais tarde"
          )
        }
      >
        <Text style={styles.botaoTexto}>
          Comprar
        </Text>
      </TouchableOpacity>

      {mostrarAcoes && ehDono && (
        <>
          <TouchableOpacity
            style={styles.editar}
            onPress={editar}
          >
            <Ionicons
              name="create"
              size={20}
              color="white"
            />

            <Text style={styles.botaoTexto}>
              Editar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.excluir}
            onPress={() =>
              Alert.alert(
                "Excluir anúncio",
                "Deseja realmente excluir?",
                [
                  {
                    text: "Cancelar",
                    style: "cancel",
                  },
                  {
                    text: "Excluir",
                    style: "destructive",
                    onPress: excluir,
                  },
                ]
              )
            }
          >
            <Ionicons
              name="trash"
              size={20}
              color="white"
            />

            <Text style={styles.botaoTexto}>
              Excluir
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },

  titulo: {
    fontSize: 20,
    fontWeight: "bold",
  },

  preco: {
    fontSize: 18,
    color: "green",
    marginVertical: 5,
  },

  data: {
    color: "#777",
    fontSize: 13,
    marginTop: 2,
    marginBottom: 8,
  },

  descricao: {
    marginVertical: 10,
  },

  comprar: {
    backgroundColor: "#ff6600",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  editar: {
    marginTop: 10,
    backgroundColor: "#1976D2",
    padding: 12,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  excluir: {
    marginTop: 10,
    backgroundColor: "#D32F2F",
    padding: 12,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  botaoTexto: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});