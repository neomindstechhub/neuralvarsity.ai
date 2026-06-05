/** PM2 config – run with: pm2 start ecosystem.config.cjs */
module.exports = {
  apps: [
    {
      name: 'neuralvarsity',
      script: 'server.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      env: {
        NODE_ENV: 'production',
      },
      env_file: '.env',
    },
  ],
};
