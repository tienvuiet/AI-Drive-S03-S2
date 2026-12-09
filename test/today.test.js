const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

const app = path.join(__dirname, '..', 'src', 'app.js');
const run = date => execFileSync(process.execPath, [app, date, '--today'], { encoding: 'utf8' });

test('--today: liệt kê đúng việc còn mở đến hạn, kể cả việc chưa giao', () => {
  assert.strictEqual(run('2026-12-10'), [
    'Việc đến hạn ngày 10/12/2026',
    '- Sửa lỗi đăng nhập · Nam · 10/12',
    '- Cập nhật thư viện · Chưa giao · 10/12',
    '',
  ].join('\n'));
});

test('--today: có thông báo khi không có việc đến hạn', () => {
  assert.strictEqual(run('2026-12-11'), 'Việc đến hạn ngày 11/12/2026\n- Không có việc nào\n');
});

test('--today: bỏ qua việc đã xong dù đến hạn đúng ngày', () => {
  assert.strictEqual(run('2026-12-07'), 'Việc đến hạn ngày 7/12/2026\n- Không có việc nào\n');
});
