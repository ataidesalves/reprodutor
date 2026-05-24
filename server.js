const express = require('express');
const multer = require('multer');
const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('crypto');

const app = express();
const PORT = 3000;

// Criar pastas se não existirem
const uploadsDir = path.join(__dirname, 'uploads');
const outputDir = path.join(__dirname, 'output');
[uploadsDir, outputDir].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Configurar multer para upload
const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Servir arquivos estáticos
app.use(express.static('.'));
app.use(express.json());

// Rota para upload e conversão
app.post('/api/convert', upload.single('audio'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Nenhum arquivo foi enviado' });
  }

  const bitrate = req.body.bitrate || '192k';
  const inputPath = req.file.path;
  const outputName = `${Date.now()}.mp3`;
  const outputPath = path.join(outputDir, outputName);

  // Validar bitrate
  const validBitrates = ['128k', '256k', '320k'];
  if (!validBitrates.includes(bitrate)) {
    fs.unlinkSync(inputPath);
    return res.status(400).json({ error: 'Bitrate inválido' });
  }

  ffmpeg(inputPath)
    .audioBitrate(bitrate)
    .audioCodec('libmp3lame')
    .format('mp3')
    .on('error', (err) => {
      console.error('Erro na conversão:', err.message);
      fs.unlinkSync(inputPath);
      if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
      res.status(500).json({ error: 'Erro ao converter arquivo: ' + err.message });
    })
    .on('end', () => {
      fs.unlinkSync(inputPath);
      res.json({ 
        success: true, 
        filename: outputName,
        message: 'Arquivo convertido com sucesso!'
      });
    })
    .save(outputPath);
});

// Rota para download
app.get('/api/download/:filename', (req, res) => {
  const filename = req.params.filename;
  const filepath = path.join(outputDir, filename);

  if (!fs.existsSync(filepath)) {
    return res.status(404).json({ error: 'Arquivo não encontrado' });
  }

  res.download(filepath, `audio-${Date.now()}.mp3`, (err) => {
    if (err) console.error('Erro ao fazer download:', err);
    setTimeout(() => {
      if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
    }, 1000);
  });
});

// Limpar arquivos antigos periodicamente (a cada 1 hora)
setInterval(() => {
  const now = Date.now();
  const maxAge = 1 * 60 * 60 * 1000; // 1 hora

  [uploadsDir, outputDir].forEach(dir => {
    fs.readdirSync(dir).forEach(file => {
      const filepath = path.join(dir, file);
      const stats = fs.statSync(filepath);
      if (now - stats.mtimeMs > maxAge) {
        fs.unlinkSync(filepath);
      }
    });
  });
}, 60 * 60 * 1000);

app.listen(PORT, () => {
  console.log(`🎵 App rodando em http://localhost:${PORT}`);
});
