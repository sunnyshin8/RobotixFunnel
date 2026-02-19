module.exports = {
  apps: [
    {
      name: 'robotixfunnel-admin',
      cwd: '/var/www/robotixfunnel/current/Admin01',
      script: '/www/server/nvm/versions/node/v24.13.0/bin/npm',
      args: 'start',
      interpreter: '/www/server/nvm/versions/node/v24.13.0/bin/node',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
        PATH: '/www/server/nvm/versions/node/v24.13.0/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin',
      },
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      error_file: '/var/www/robotixfunnel/logs/admin-error.log',
      out_file: '/var/www/robotixfunnel/logs/admin-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    },
  ],
};
