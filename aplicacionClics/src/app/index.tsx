import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ContadorLikesScreen() {
  const [contador, setContador] = useState<number>(0);

  const incrementarContador = () => {
    setContador((prev) => prev + 1);
  };

  return (
    <SafeAreaView style={estilos.pantalla}>
      <View style={estilos.tarjeta}>
        <Text style={estilos.titulo}>Contador de Likes</Text>
        <Text style={estilos.subtitulo}>
          Presiona el botón para sumar un like y registrar la hora exacta.
        </Text>

        <View style={estilos.panelContador}>
          <Text style={estilos.etiquetaContador}>TOTAL DE LIKES</Text>
          <Text style={estilos.numeroContador}>{contador}</Text>
        </View>

        <TouchableOpacity
          style={estilos.btnPrimario}
          onPress={incrementarContador}
          activeOpacity={0.8}
        >
          <Text style={estilos.btnPrimarioTexto}>+ Dar Like</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: '#eef2f7',
    justifyContent: 'center',
    padding: 20,
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
  },
  panelContador: {
    marginVertical: 20,
    paddingVertical: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  etiquetaContador: {
    fontSize: 12,
    color: '#64748b',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  numeroContador: {
    fontSize: 48,
    fontWeight: '800',
    color: '#4f46e5',
  },
  btnPrimario: {
    backgroundColor: '#4f46e5',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnPrimarioTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
