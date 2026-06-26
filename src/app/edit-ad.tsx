import { useLocalSearchParams, router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { db } from "../services/firebase";
import { doc, updateDoc } from "firebase/firestore";

export default function EditAd() {
  const params = useLocalSearchParams();

  const [titulo, setTitulo] = useState(
    String(params.titulo || "")
  );

  const [descricao, setDescricao] = useState(
    String(params.descricao || "")
  );

  const [preco, setPreco] = useState(
    String(params.preco || "")
  );

  async function salvarEdicao() {
    if (!titulo || !descricao || !preco) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }

    try {
      await updateDoc(doc(db, "anuncios", String(params.id)), {
        titulo,
        descricao,
        preco: Number(preco),
      });

      Alert.alert("Sucesso", "Anúncio atualizado!");

      router.back();
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Editar anúncio
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={[styles.input, { height: 120 }]}
        multiline
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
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
        onPress={salvarEdicao}
      >
        <Text style={styles.botaoTexto}>
          Salvar alterações
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    padding:20
  },

  titulo:{
    fontSize:28,
    fontWeight:"bold",
    textAlign:"center",
    marginBottom:25
  },

  input:{
    borderWidth:1,
    borderColor:"#DDD",
    borderRadius:8,
    padding:12,
    marginBottom:15
  },

  botao:{
    backgroundColor:"#ff6600",
    padding:15,
    borderRadius:8,
    alignItems:"center"
  },

  botaoTexto:{
    color:"#FFF",
    fontWeight:"bold",
    fontSize:17
  }

});