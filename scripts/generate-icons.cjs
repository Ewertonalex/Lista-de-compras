#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// Função para criar um ícone PNG simples usando Buffer
function createIconPNG(size) {
  // PNG Header
  const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  
  // IHDR chunk - Image header
  const width = size;
  const height = size;
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr.writeUInt8(8, 8); // bit depth
  ihdr.writeUInt8(2, 9); // color type (RGB)
  ihdr.writeUInt8(0, 10); // compression
  ihdr.writeUInt8(0, 11); // filter
  ihdr.writeUInt8(0, 12); // interlace
  
  const ihdrChunk = createChunk('IHDR', ihdr);
  
  // Cada pixel: R, G, B (sem alpha pois color type = 2)
  const bytesPerPixel = 3;
  const stride = width * bytesPerPixel + 1; // +1 para filter byte
  const imageData = Buffer.alloc(height * stride);
  
  // Cor azul #2563EB
  const r = 0x25;
  const g = 0x63;
  const b = 0xEB;
  
  for (let y = 0; y < height; y++) {
    const rowStart = y * stride;
    imageData[rowStart] = 0; // Filter byte (0 = None)
    
    for (let x = 0; x < width; x++) {
      const pixelStart = rowStart + 1 + x * bytesPerPixel;
      imageData[pixelStart] = r;
      imageData[pixelStart + 1] = g;
      imageData[pixelStart + 2] = b;
    }
  }
  
  // Comprimir com zlib
  const compressed = zlib.deflateSync(imageData, { level: 9 });
  
  const idatChunk = createChunk('IDAT', compressed);
  
  // IEND chunk
  const iendChunk = createChunk('IEND', Buffer.alloc(0));
  
  // Juntar tudo
  return Buffer.concat([
    pngSignature,
    ihdrChunk,
    idatChunk,
    iendChunk
  ]);
}

function createChunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  
  const typeBuffer = Buffer.from(type, 'ascii');
  
  const crc = zlib.crc32(Buffer.concat([typeBuffer, data]));
  const crcBuffer = Buffer.alloc(4);
  crcBuffer.writeUInt32BE(crc, 0);
  
  return Buffer.concat([length, typeBuffer, data, crcBuffer]);
}

// Criar diretório public se não existir
const publicDir = path.join(__dirname, '..', 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// Gerar ícones
console.log('Gerando ícones...');

try {
  const icon192 = createIconPNG(192);
  fs.writeFileSync(path.join(publicDir, 'icon-192.png'), icon192);
  console.log('✅ icon-192.png gerado');
  
  const icon512 = createIconPNG(512);
  fs.writeFileSync(path.join(publicDir, 'icon-512.png'), icon512);
  console.log('✅ icon-512.png gerado');
  
  console.log('\n🎉 Ícones gerados com sucesso na pasta public/');
  console.log('   Nota: Estes são ícones simples de cor sólida.');
  console.log('   Para ícones customizados, use scripts/generate-icons.html no navegador.');
} catch (error) {
  console.error('❌ Erro ao gerar ícones:', error.message);
  process.exit(1);
}
