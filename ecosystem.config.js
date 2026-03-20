module.exports = {
  apps: [
    {
      name: "social-autopost-web",
      script: "npm",
      args: "run start",
      cwd: "/root/.openclaw/workspace/social-autopost",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
    {
      name: "social-autopost-engine",
      script: "python3",
      args: "main.py",
      cwd: "/root/.openclaw/workspace/social-autopost/engine",
      env: {
        ENGINE_PORT: 8001,
      },
    },
  ],
};
