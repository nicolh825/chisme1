import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, Alert } from 'react-native';


const API = 'http://192.168.101.29:3000';


export default function App() {
  const [lista, setLista] = useState([]);
  const [texto, setTexto] = useState('');
  const [catId, setCatId] = useState(1);

 const categorias = [
    { id: 1, nombre: 'Estudio' },
    { id: 2, nombre: 'Random' },
  ];


  const cargar = async () => {
    try {
      const res = await fetch(`${API}/chismes`);
      setLista(await res.json());
    } catch (e) {
      Alert.alert('Error', 'No conecta con el servidor');
    }
  };

const crear = async () => {
  if (!texto.trim()) return;
  try {
    await fetch('${API}/chismes', {
      method: 'POST', headers: {'Content- Type': 'aplication/json'},
      body:
      JSON.stringify({ contenido: texto, categoria_id: catId}),
    });
    setTexto('');
    cargar();
  } catch (e) {
    Alert.alert('Error', 'No se pudo publicar');
  }
};

 const reaccionar = async (id) => {
    await fetch(`${API}/chismes/${id}/reaccionar`, { method: 'PUT' });
    cargar();
  };


  const borrar = async (id) => {
    await fetch(`${API}/chismes/${id}`, { method: 'DELETE' });
    cargar();
  };


  useEffect(() => {
    cargar();
  }, []);


  return (
    <View style={{ flex: 1, padding: 20, paddingTop: 50 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Muro de Chismes</Text>

<TextInput
    placeholder="Escribe un chisme..."

    value={texto}

    onChangeText={setTexto}

    style={{ borderWidth: 1,
      padding: 8,
      marginVertical: 10
    }}
    />

<View style={{ flexDirection: 'row', gap: 10, marginBottom: 10 }}>
        {categorias.map((c) => (
          <TouchableOpacity
            key={c.id}
            onPress={() => setCatId(c.id)}
            style={{
              padding: 8,
              borderWidth: 1,
              backgroundColor: catId === c.id ? '#ddd' : '#fff',
            }}
          >
            <Text>{c.nombre}</Text>
          </TouchableOpacity>
        ))}
      </View>


<Button title="Publicar" onPress={crear} />
      <FlatList
        data={lista}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={{ paddingVertical: 10, borderBottomWidth: 1 }}>
            <Text>{item.contenido}</Text>
            <Text style={{ fontSize: 12 }}>{item.categoria}</Text>
            <View style={{ flexDirection: 'row', gap: 12, marginTop: 6, alignItems: 'center' }}>
  <TouchableOpacity onPress={() => reaccionar(item.id)}>
    <Text>🔥</Text>
  </TouchableOpacity>
  <TouchableOpacity onPress={() => reaccionar(item.id)}>
    <Text>😂</Text>
  </TouchableOpacity>
  <TouchableOpacity onPress={() => reaccionar(item.id)}>
    <Text>😮</Text>
  </TouchableOpacity>
  <Text>{item.reacciones}</Text>
  <TouchableOpacity onPress={() => borrar(item.id)}>
    <Text>Eliminar</Text>
  </TouchableOpacity>
</View>
          </View>
        )}
      />
    </View>
  );
}
