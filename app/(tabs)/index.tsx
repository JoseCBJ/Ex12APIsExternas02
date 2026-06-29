import { useEffect, useState } from "react";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

export default function VerCotaaoDolar() {
  const [saida, setSaida] = useState("");
  const [verCotacao, setVerCotacao] = useState(false);
  useEffect(() => {
    mostraCotacaoDolar();
  }, []);
  const mostraCotacaoDolar = async () => {
    const resposta = await fetch(`https://economia.awesomeapi.com.br/last/USD-BRL`);
    const dados = await resposta.json();
    setSaida(dados.USDBRL.bid);
  };

  return (
    <View style={styles.default}>
      <Text>Cotação atual do dolar</Text>
      <TouchableOpacity onPress={() => {mostraCotacaoDolar();setVerCotacao(!verCotacao)}}>
        <Text>{verCotacao ? "Fechar visualização da cotação": "Abrir visualização da cotação"}</Text>
      </TouchableOpacity>
      {verCotacao ? (
        <View>
          <Text>{saida}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  default: {
    flex: 1,
    backgroundColor: 'blue',
    borderTopWidth: 30,
    padding: 15,
  },
});