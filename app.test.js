
const { test } = require('node:test');
const assert = require('node:assert');
const { getHealth } = require('./app');

test('Application health check', () => {
    const result = getHealth();

    assert.strictEqual(result.status, 'Healthy');
    assert.strictEqual(
        result.application,
        'DevOps CI/CD Demo'
    );
});
