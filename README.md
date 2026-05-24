# 🎵 Conversor de Áudio para MP3

Um aplicativo web simples e poderoso para converter qualquer arquivo de áudio para MP3 com opções de qualidade personalizáveis.

## 🚀 Recursos

- ✅ Suporta vários formatos: MP3, WAV, FLAC, M4A, OGG, etc.
- ✅ 3 opções de qualidade: 128kbps, 256kbps, 320kbps
- ✅ Interface moderna e responsiva
- ✅ Drag and drop para upload
- ✅ Conversão rápida usando FFmpeg
- ✅ Limpeza automática de arquivos temporários

## 📋 Requisitos

- Node.js (v14+)
- FFmpeg instalado no sistema

### Instalação do FFmpeg

**Windows:**
```bash
# Usando Chocolatey
choco install ffmpeg

# Ou baixe de: https://ffmpeg.org/download.html
```

**macOS:**
```bash
brew install ffmpeg
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install ffmpeg
```

## 🔧 Instalação

1. **Clone ou baixe o projeto**
```bash
cd audio-to-mp3-converter
```

2. **Instale as dependências**
```bash
npm install
```

3. **Inicie o servidor**
```bash
npm start
```

4. **Abra no navegador**
```
http://localhost:3000
```

## 💻 Como usar

1. Clique na área de upload ou arraste um arquivo de áudio
2. Selecione a qualidade desejada (128kbps, 256kbps ou 320kbps)
3. Clique em "Converter para MP3"
4. Aguarde a conversão
5. Clique em "Download MP3" para salvar o arquivo

## 🎯 Qualidade dos Bitrates

- **128 kbps**: Menor tamanho, qualidade aceitável
- **256 kbps**: Equilíbrio entre tamanho e qualidade (recomendado)
- **320 kbps**: Máxima qualidade, maior tamanho

## 🛡️ Segurança

- Os arquivos são processados localmente
- Limpeza automática de arquivos temporários a cada hora
- Nenhum arquivo é armazenado permanentemente

## 📦 Dependências

- **express**: Framework web
- **multer**: Gerenciamento de uploads
- **fluent-ffmpeg**: Interface Node.js para FFmpeg

## 📝 Licença

MIT

## 🤝 Suporte

Para reportar bugs ou sugerir melhorias, abra uma issue.
