// Added a comment
const http = require('http');

const PORT = process.env.PORT || 3000;

function getHealth() {
    return {
        application: 'DevOps CI/CD Demo',
        status: 'Healthy',
        message: 'Application running successfully'
    };
}

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify(getHealth()));
});

if (require.main === module) {
    server.listen(PORT, () => {
        console.log(`Application running on port ${PORT}`);
    });
}

module.exports = { server, getHealth };
