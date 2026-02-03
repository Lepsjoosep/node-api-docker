import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (request, response) => {
    response.send("Teretulemast TAK24 API rakendusse");
});

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});

