import { useState } from "react";
import {
  View,
 Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../services/firebase";
import { router } from "expo-router";

export default function CreateAd() {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");

  async function salvarAnuncio() {
    if (!titulo || !descricao || !preco) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }

    try {
      const user = auth.currentUser;

      if (!user) {
        Alert.alert("Erro", "Usuário não autenticado.");
        return;
      }

      await addDoc(collection(db, "anuncios"), {
        titulo,
        descricao,
        preco: Number(preco),
        usuarioId: user.uid,
        usuarioEmail: user.email,
        dataCriacao: serverTimestamp(),
      });

      Alert.alert("Sucesso", "Anúncio publicado!");

      router.back();
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Novo anúncio</Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={[styles.input, { height: 120 }]}
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
        multiline
      />

      <TextInput
        style={styles.input}
        placeholder="Preço"
        keyboardType="numeric"
        value={preco}
        onChangeText={setPreco}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={salvarAnuncio}
      >
        <Text style={styles.botaoTexto}>
          Publicar anúncio
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },

  botao: {
    backgroundColor: "#ff6600",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },

  botaoTexto: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 17,
  },

});