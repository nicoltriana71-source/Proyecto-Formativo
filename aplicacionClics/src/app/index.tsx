import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface RegistroLike {
  id: string;
  numero: number;
  hora: string;
}

function obtenerHoraActual(): string {
  const ahora = new Date();
  const horas = String(ahora.getHours()).padStart(2, '0');
  const minutos = String(ahora.getMinutes()).padStart(2, '0');
  const segundos = String(ahora.getSeconds()).padStart(2, '0');
  return `${horas}:${minutos}:${segundos}`;
}

export default function ContadorLikesScreen() {
  const [contador, setContador] = useState<number>(0);
  const [registros, setRegistros] = useState<RegistroLike[]>([]);

  const incrementarContador = () => {
    const nuevoValor = contador + 1;
    const nuevoRegistro: RegistroLike = {
      id: `${nuevoValor}-${Date.now()}`,
      numero: nuevoValor,
      hora: obtenerHoraActual(),
    };

    setContador(nuevoValor);
    setRegistros((prev) => [nuevoRegistro, ...prev]);
  };

  const reiniciarContador = () => {
    setContador(0);
    setRegistros([]);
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

        <View style={estilos.acciones}>
          <TouchableOpacity
            style={[estilos.btn, estilos.btnPrimario]}
            onPress={incrementarContador}
            activeOpacity={0.8}
          >
            <Text style={estilos.btnPrimarioTexto}>+ Dar Like</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[estilos.btn, estilos.btnSecundario]}
            onPress={reiniciarContador}
            activeOpacity={0.8}
          >
            <Text style={estilos.btnSecundarioTexto}>Reiniciar</Text>
          </TouchableOpacity>
        </View>

        <View style={estilos.contenedorTabla}>
          <View style={estilos.encabezadoTabla}>
            <Text style={[estilos.th, estilos.colNumero]}>N° Like</Text>
            <Text style={[estilos.th, estilos.colHora]}>Hora</Text>
          </View>

          <ScrollView style={estilos.cuerpoTabla}>
            {registros.length === 0 ? (
              <Text style={estilos.mensajeVacio}>Aún no hay clics registrados.</Text>
            ) : (
              registros.map((item, index) => (
                <View
                  key={item.id}
                  style={[estilos.filaTabla, index % 2 === 1 && estilos.filaAlterna]}
                >
                  <Text style={[estilos.td, estilos.colNumero]}>{item.numero}</Text>
                  <Text style={[estilos.td, estilos.colHora]}>{item.hora}</Text>
                </View>
              ))
            )}
          </ScrollView>
        </View>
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
  acciones: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  btn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnPrimario: {
    backgroundColor: '#4f46e5',
  },
  btnPrimarioTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  btnSecundario: {
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  btnSecundarioTexto: {
    color: '#334155',
    fontSize: 16,
    fontWeight: '600',
  },
  contenedorTabla: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    overflow: 'hidden',
  },
  encabezadoTabla: {
    flexDirection: 'row',
    backgroundColor: '#f8fafc',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  cuerpoTabla: {
    maxHeight: 200,
  },
  filaTabla: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  filaAlterna: {
    backgroundColor: '#f8fafc',
  },
  th: {
    paddingVertical: 10,
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    textAlign: 'center',
  },
  td: {
    paddingVertical: 10,
    fontSize: 14,
    color: '#334155',
    textAlign: 'center',
  },
  colNumero: {
    flex: 1,
  },
  colHora: {
    flex: 1.4,
  },
  mensajeVacio: {
    padding: 14,
    textAlign: 'center',
    color: '#94a3b8',
    fontStyle: 'italic',
    fontSize: 13,
  },
});
