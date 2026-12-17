import { defineConfig } from 'astro/config';

// 部署到 GitHub Pages（用户名.github.io）时，只改这一行：
//   site: 'https://<你的用户名>.github.io'
// 以后绑了自有域名，改成 'https://your-domain.com' 即可，其它地方不用动。
export default defineConfig({
  site: 'https://liuuyang.github.io',
  output: 'static',
  build: {
    format: 'directory',
  },
});
