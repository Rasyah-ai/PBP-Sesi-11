const express = require('express');
const executionTime = require('./middleware/logger');
const timeAccess = require('./middleware/timeAccess');
const dosenRoutes = require('./routes/dosenRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(executionTime);
app.use(timeAccess);

app.use('/api/dosen', dosenRoutes);

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
