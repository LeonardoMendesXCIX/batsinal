# Projeto Bat Sinal - React Native

Este é um projeto de aplicativo mobile para simular o "Desafio do Bat Sinal", desenvolvido com React Native e Expo, baseado no tema do Batman.

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn
- Expo CLI (instalar globalmente: `npm install -g @expo/cli`)

## 🚀 Instalação

1. Clone o repositório ou baixe os arquivos
2. Instale as dependências:
```bash
npm install
```

## 📖 Como usar

### Modo de desenvolvimento:
```bash
npm start
# ou
expo start
```

Escaneie o QR Code com o app Expo Go no seu dispositivo móvel ou use um emulador.

## 🎯 Funcionalidades

- ✅ Tela inicial com logo do Batman e botão "Ativar Bat Sinal"
- ✅ Formulário de contato com campos: Nome, Telefone, Localização, Observação
- ✅ Validação básica dos campos obrigatórios
- ✅ Confirmação de envio simulada
- ✅ Interface responsiva e tema escuro inspirado no Batman
- ✅ Suporte para iOS e Android

## 📁 Estrutura do projeto

```
batsinal/
├── assets/
│   ├── bat-logo.png
│   ├── adaptive-icon.png
│   ├── favicon.png
│   ├── icon.png
│   └── splash-icon.png
├── src/
│   ├── components/
│   │   └── Logo.tsx
│   └── screens/
│       ├── TelaInicial.tsx
│       └── TelaFormulario.tsx
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

## 🛠️ Tecnologias utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma para React Native
- **TypeScript** - Superset JavaScript com tipagem
- **React Hooks** - Gerenciamento de estado

## 🎨 Exemplos de uso

1. Abra o app no dispositivo
2. Visualize a tela inicial com o logo do Batman
3. Clique em "Ativar Bat Sinal"
4. Preencha o formulário de contato
5. Clique em "Enviar" para simular o envio

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para abrir uma issue ou pull request.

## 📄 Licença

Este projeto está sob a licença MIT.
