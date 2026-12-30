import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const catalog = JSON.parse(readFileSync(join(ROOT, 'src/data/catalog.json'), 'utf8'));

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

test('静态构建产出完整：首页、404、14 篇手册与辅助文件齐全', () => {
  assert.ok(existsSync(join(DIST, 'index.html')), '缺少首页');
  assert.ok(existsSync(join(DIST, '404.html')), '缺少 404 页');
  assert.ok(existsSync(join(DIST, '.nojekyll')), '缺少 .nojekyll');
  assert.ok(existsSync(join(DIST, 'fde-mark.svg')), '缺少站点图标');
  assert.ok(existsSync(join(DIST, 'tabler-license.txt')), '缺少图标许可');
  assert.ok(existsSync(join(DIST, 'search-index.json')), '缺少搜索索引');

  const groupSlugs = catalog.groups.flatMap(g => g.slugs);
  assert.equal(groupSlugs.length, 14);
  assert.deepEqual([...groupSlugs].sort(), catalog.pages.map(p => p.slug).sort());

  for (const page of catalog.pages) {
    const htmlPath = join(DIST, 'read', page.slug, 'index.html');
    assert.ok(existsSync(htmlPath), `缺少章节页 ${page.slug}`);
    const html = readFileSync(htmlPath, 'utf8');
    assert.ok(html.includes(page.title), `章节 ${page.slug} 缺少标题 ${page.title}`);
  }
});

test('全文索引有效且覆盖核心关键词', () => {
  const index = JSON.parse(readFileSync(join(DIST, 'search-index.json'), 'utf8'));
  assert.ok(Array.isArray(index) && index.length >= 40, `索引条数过少: ${index.length}`);
  const coveredSlugs = new Set(index.map(x => x.href.split('/read/')[1]?.split('/')[0]).filter(Boolean));
  assert.equal(coveredSlugs.size, 14, '搜索索引未覆盖全部 14 篇章节');

  const blob = index.map(x => `${x.chapter} ${x.title} ${x.body}`).join('\n');
  for (const kw of ['四仓', '一源多端', '确定性脚本', '核对单', '反模式', '20 亿', '一控多灯', '甜点档', '自我进化', '大局观']) {
    assert.ok(blob.includes(kw), `搜索索引缺少核心词: ${kw}`);
  }
});

test('/fde/ 子路径站内链接与锚点全部有效', () => {
  const htmlFiles = walk(DIST).filter(f => f.endsWith('.html'));
  const anchorsByPath = new Map();

  for (const file of htmlFiles) {
    const rel = '/' + file.slice(DIST.length + 1).replace(/index\.html$/, '');
    const html = readFileSync(file, 'utf8');
    const ids = new Set();
    for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
      ids.add(decodeURIComponent(m[1]));
    }
    anchorsByPath.set('/fde' + rel, ids);
  }

  for (const file of htmlFiles) {
    const html = readFileSync(file, 'utf8');
    for (const m of html.matchAll(/\bhref="(\/fde\/[^"]*)"/g)) {
      const href = m[1];
      const [rawPath, rawHash] = href.split('#');
      if (/\.(svg|txt|json|css|js|png|webp|ico)$/.test(rawPath)) {
        const asset = join(DIST, rawPath.slice('/fde/'.length));
        assert.ok(existsSync(asset), `${file} 引用不存在资源 ${href}`);
        continue;
      }
      assert.ok(anchorsByPath.has(rawPath), `${file} 存在失效站内链接 ${href}`);
      if (rawHash) {
        const id = decodeURIComponent(rawHash);
        assert.ok(anchorsByPath.get(rawPath).has(id), `${file} 存在失效锚点 ${href}`);
      }
    }
  }
});

test('公开脱敏红线：零敏感地名、客户名、内网地址、真实库表类名与禁用词', () => {
  const forbidden = [
    '泰华', '贺州', '桂城', '佛山', '八步', '平桂', '钟山', '昭平', '富川',
    '郑启荣', '小羲', '羲和', 'QueenBee', 'NotifyBee', 'telchina',
    '10.10.', '192.168.', ':5178', ':18434', ':18431', '51.8', '33.203', '70.200',
    'sl.view_', 'sl.l_', 'sl.r_', 'BEnergySavingService', 'PhotosensorJobHandler',
    'lightinghezhou', 'htch0', 'hive-knowledge', 'hive-workspaces', 'hive-skills', 'hive-panels',
    '团队',
  ];
  const files = walk(DIST).filter(f => f.endsWith('.html') || f.endsWith('.json'));
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    for (const word of forbidden) {
      assert.ok(!text.includes(word), `脱敏红线命中 "${word}" 于 ${file}`);
    }
  }
});

test('页脚与四部曲互链合规，长章速览与三级目录完整，内联 SVG 正常', () => {
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  assert.ok(home.includes('鲁ICP备18050487号-1'), '缺少备案号');
  assert.ok(home.includes('https://www.bluexiii.com/acdl/'), '缺少 ACDL 互链');
  assert.ok(home.includes('https://www.bluexiii.com/flow/'), '缺少 HiveFlow 互链');
  assert.ok(home.includes('https://www.bluexiii.com/launch/'), '缺少 HiveLaunch 互链');
  assert.ok(home.includes('蜂巢工程方法论'), '首页缺少方法论系列标题');
  assert.ok(!home.includes('三部曲') && !home.includes('四部曲'), '首页不应绑死“三部曲/四部曲”数量称呼');
  assert.ok(home.includes('Apache-2.0'), '缺少 Apache-2.0 说明');
  assert.ok(home.includes("location.hostname === 'www.bluexiii.com'"), '不蒜子脚本未限制生产域名');

  for (const slug of ['four-repos', 'single-source', 'tuning-discipline-and-rsi']) {
    const html = readFileSync(join(DIST, 'read', slug, 'index.html'), 'utf8');
    assert.ok(!html.includes('&lt;rect'), `${slug} 内联 SVG 被误解析成代码块`);
    assert.ok(html.includes('<figure class="fde-figure">') && html.includes('</svg>'), `${slug} 缺少有效内联 SVG`);
  }

  for (const slug of ['four-repos', 'single-source', 'benchmark-and-tuning', 'tuning-discipline-and-rsi']) {
    const html = readFileSync(join(DIST, 'read', slug, 'index.html'), 'utf8');
    assert.ok(html.includes('本页 1 分钟速览'), `${slug} 缺少本页 1 分钟速览`);
  }

  const rsi = readFileSync(join(DIST, 'read', 'tuning-discipline-and-rsi', 'index.html'), 'utf8');
  assert.ok(rsi.includes('class="toc-sub"'), 'tuning-discipline-and-rsi 缺少三级目录项');
});
