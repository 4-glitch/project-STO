import { createServer } from 'node:http';
import { readFile } from 'node:fs';
import { extname, join } from 'node:path';

const PORT = 3010;

// Словник форматів, щоб браузер правильно розумів, що ми йому віддаємо
const MIME_TYPES = {
    '.html': 'text/html; charset=UTF-8',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

const server = createServer((req, res) => {
    // Відкидаємо GET-параметри (якщо вони є) і визначаємо шлях
    let urlPath = req.url.split('?')[0];
    let filePath = urlPath === '/' ? '/index.html' : urlPath;
    
    // Формуємо повний шлях до файлу в поточній директорії
    const absolutePath = join(process.cwd(), filePath);
    
    // Визначаємо тип контенту за розширенням файлу
    const ext = String(extname(absolutePath)).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // Читаємо файл і віддаємо його браузеру
    readFile(absolutePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                // Файл не знайдено
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
                res.end('404: Сторінку не знайдено');
            } else {
                // Інша помилка сервера
                res.writeHead(500, { 'Content-Type': 'text/plain; charset=UTF-8' });
                res.end(`500: Внутрішня помилка сервера (${err.code})`);
            }
        } else {
            // Успішно! Віддаємо контент з правильним заголовком
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`Сервер успішно запущено: http://127.0.0.1:${PORT}`);
});