const express = require('express');
const client = require('prom-client');

const app = express();
const PORT = 3000;

app.use(express.json());

// Collect default Prometheus metrics
client.collectDefaultMetrics();

// Health endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'running' });
});

// Prometheus metrics endpoint
app.get('/metrics', async (req, res) => {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
});

// Stock calculation endpoint
app.post('/stock', (req, res) => {
    const { quantity, sold } = req.body || {};

    if (!Number.isInteger(quantity) ||
        !Number.isInteger(sold) ||
        quantity < 0 ||
        sold < 0 ||
        sold > quantity) {
        return res.status(400).json({
            error: 'Invalid input'
        });
    }

    res.status(200).json({
        remaining: quantity - sold
    });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;