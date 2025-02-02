const express = require('express');
const fetch = require('node-fetch');
const app = express();
const cors = require('cors');
const port = 3001;

app.use(express.json());
app.use(cors());
app.post('/generate', async (req, res) => {
    try {
        // Configurar headers para streaming
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');

        const prompt = req.body.prompt;

        const response = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: "deepseek-r1:8b",
                prompt
            })
        });
        let responseText = "";
        // Manejar el stream de datos
        for await (const chunk of response.body) {
            const text = new TextDecoder().decode(chunk);
            try {
                const data = JSON.parse(text);
                // console.log(data);
                res.write(`${data.response}`);
                // responseText += data.response;
            } catch (e) {
                console.error('Error parsing chunk:', e);
            }
        }
        res.end();
    } catch (error) {
        console.error('Error:', error);
        res.status(500).send('Error en el servidor');
    }
});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
}); 