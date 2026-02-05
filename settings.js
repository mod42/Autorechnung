/**
 * Node-RED settings for the invoice watcher.
 */
require('dotenv').config();

module.exports = {
    flowFile: 'flows/flows.json',
    flowFilePretty: true,
    credentialSecret: process.env.NR_CREDENTIAL_SECRET || 'change-this-secret',
    uiPort: process.env.PORT || 1880,
    httpNodeRoot: '/',
    httpAdminRoot: '/admin',
    editorTheme: {
        projects: {
            enabled: true
        }
    },
    logging: {
        console: {
            level: 'info',
            metrics: false,
            audit: false
        }
    },
    functionGlobalContext: {}
};
