import { View, Text, Button } from "react-native";
import { router } from "expo-router";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          gap: 15,
        }}
      >
        <Text>Usuário não está logado.</Text>

        <Button
          title="Ir para Login"
          onPress={() => router.push("/login")}
        />
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 15,
      }}
    >
      <Text>{user.email}</Text>

      <Button
        title="Novo anúncio"
        onPress={() => router.push("/create-ad")}
      />

      <Button
        title="Meus anúncios"
        onPress={() => router.push("/my-ads")}
      />

      <Button
        title="Logout"
        onPress={logout}
      />
    </View>
  );
}