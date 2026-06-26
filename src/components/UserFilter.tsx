import { Picker } from "@react-native-picker/picker";

interface Props {
  usuarios: string[];
  usuarioSelecionado: string;
  setUsuarioSelecionado: (value: string) => void;
}

export default function UserFilter({
  usuarios,
  usuarioSelecionado,
  setUsuarioSelecionado,
}: Props) {
  return (
    <Picker
      selectedValue={usuarioSelecionado}
      onValueChange={(value) => setUsuarioSelecionado(value)}
    >
      <Picker.Item label="Todos" value="Todos" />

      {usuarios.map((usuario) => (
        <Picker.Item
          key={usuario}
          label={usuario}
          value={usuario}
        />
      ))}
    </Picker>
  );
}