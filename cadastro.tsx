import React, { useState } from "react";
import {
    Text,
    View,
    TextInput,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';

import { style } from "./style";

export default function Cadastrar() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [datanascimento, setDatanascimento] = useState("");
    const [loading, setLoading] = useState(false);

    function getCadastrar() {
        if (!nome || !email || !telefone || !datanascimento) {
            return Alert.alert('Atenção', 'Digite os campos obrigatórios');
        }

        setLoading(true);

        setTimeout(() => {
            
            const dados = true;

            if (dados) {
                Alert.alert('Sucesso', 'Cadastrado com sucesso');
            } else {
                Alert.alert('Erro', 'Não cadastrado');
            }

            setLoading(false);
        }, 3000);
    }

    return (
        <View style={style.container}>
            <View style={style.boxTop}>
                <Text style={style.text}>Cadastro de Clientes</Text>
            </View>

            <View style={style.boxMid}>

                <Text style={style.titleInput}>NOME:</Text>
                <View style={style.boxInput}>
                    <TextInput
                        style={style.input}
                        value={nome}
                        onChangeText={setNome}
                        placeholder="Digite seu nome"
                    />
                </View>

                <Text style={style.titleInput}>EMAIL:</Text>
                <View style={style.boxInput}>
                    <TextInput
                        style={style.input}
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Digite seu e-mail"
                        keyboardType="email-address"
                    />
                </View>

                <Text style={style.titleInput}>TELEFONE:</Text>
                <View style={style.boxInput}>
                    <TextInput
                        style={style.input}
                        value={telefone}
                        onChangeText={setTelefone}
                        placeholder="(xx) xxxxx-xxxx"
                    />
                </View>

                <Text style={style.titleInput}>DATA DE NASCIMENTO:</Text>
                <View style={style.boxInput}>
                    <TextInput
                        style={style.input}
                        value={datanascimento}
                        onChangeText={setDatanascimento}
                        placeholder="DD/MM/AAAA"
                    />
                </View>

            </View>

            <View style={style.boxBottom}>
                <TouchableOpacity style={style.button} onPress={getCadastrar}>
                    {loading ? (
                        <ActivityIndicator color={'#fff'} size='small' />
                    ) : (
                        <Text style={style.textButton}>Cadastrar</Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}