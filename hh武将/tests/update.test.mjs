import { test } from 'node:test';
import assert from 'node:assert/strict';
import { packs, managed, latest, download, blobId, sizeLimit } from '../remote.js';
import { createFiles, state, journal, pending, cache } from '../files.js';
import { recover, update, registerPacks } from '../update.js';

const bytes = data => new TextEncoder().encode(data);
const json = value => bytes(JSON.stringify(value));
const entry = 'hh_山/extension.js';
const photo = 'hh_sp/hero.jpg';
const older = bytes('old extension');
const commit = '9'.repeat(40);
const blob = bytes('new extension');
const id = await blobId(blob);
const entries = packs.map(name => [name + '/extension.js', blob]);

function storage() {
	const data = new Map(entries);
	return {
		data,
		exists: async path => data.has(path),
		async read(path) { assert.ok(data.has(path), path); return data.get(path); },
		async write(path, value) { data.set(path, value.slice()); },
		async remove(path) { data.delete(path); },
		async clean() { for (const path of data.keys()) if (path.startsWith(cache)) data.delete(path); },
	};
}

function server({ change = () => {}, get = () => new Response(blob) } = {}) {
	return async (url, options) => {
		assert.ok(url.includes('jinyan438/hhwujiang'));
		if (url.endsWith('/git/ref/heads/main')) return Response.json({ object: { sha: commit } });
		if (url.endsWith('/git/trees/' + commit + '?recursive=1')) {
			const tree = entries.map(([path]) => ({ path, size: blob.length, type: 'blob', mode: '100644', sha: id }));
			const body = { tree, truncated: false };
			change(body);
			return Response.json(body);
		}
		if (url.endsWith('/git/blobs/' + id)) return get(null, url, options);
		assert.ok(url.includes(commit + '/'));
		return get(decodeURIComponent(url.split(commit + '/')[1]), url);
	};
}

test('范围明确，忽略其他扩展和仓库文件', async () => {
	assert.equal(packs.length, 22);
	assert.ok(managed(entry));
	for (const path of ['HH优化/extension.js', 'hh武将/extension.js', 'hh_other/extension.js', 'hh_山/../other.js',
		'hh_山/..\\HH优化/b.js', 'hh_山/CON.js', 'hh_山/.git/config', 'hh_山/file.js:zone', 'hh_山/%2e%2e/a.jpg']) {
		assert.equal(managed(path), false);
	}
	const remote = await latest(server({ change: body => body.tree.push({ path: 'HH优化/extension.js' }, { path: 'hh武将/extension.js' }) }));
	assert.equal(remote.files.size, 22);
});

test('手机端下载按清单核对实际字节，兼容重复、未知和失真的长度头', async () => {
	const path = 'hh_阴/hfenchao1.mp3';
	const data = new Uint8Array(81386).fill(123);
	const remote = { commit, files: new Map([[path, { id: await blobId(data), size: data.length }]]) };
	for (const length of ['81386, 81386', '-1', 'unknown', '10485760', '100', null]) {
		let calls = 0;
		const bytes = await download(remote, path, async () => {
			calls++;
			return new Response(data, { headers: length ? { 'content-length': length } : {} });
		});
		assert.deepEqual(bytes, data);
		assert.equal(calls, 1);
	}
});

test('超出预期立即取消读取，短包及同长度损坏的数据都不能安装', async () => {
	const remote = await latest(server());
	let cancelled = 0;
	const oversized = () => new Response(new ReadableStream({
		start(controller) {
			controller.enqueue(blob);
			controller.enqueue(Uint8Array.of(1));
			controller.enqueue(Uint8Array.of(2));
			controller.close();
		},
		cancel() { cancelled++; },
	}));
	await assert.rejects(download(remote, entry, oversized), /超过预期/);
	assert.equal(cancelled, 3);
	await assert.rejects(download(remote, entry, async () => new Response(blob.slice(1))), /长度不符/);
	await assert.rejects(download(remote, entry, async () => new Response(older)), /校验失败/);
	remote.files.get(entry).size = sizeLimit;
	await assert.rejects(download(remote, entry, () => assert.fail('不应发送请求')), /10 MiB/);
});

test('两个下载地址都失败时按相同的 Git 对象取回，兼容没有流接口的响应', async () => {
	const fs = storage();
	fs.data.set(entry, older);
	const urls = [];
	const fetcher = server({ get(path, url, options) {
		urls.push(url);
		if (path) return new Response(null, { status: 503 });
		assert.equal(options.headers.Accept, 'application/vnd.github.raw+json');
		return { ok: true, blob: async () => new Blob([blob]) };
	} });
	assert.deepEqual(await update(fs, { fetcher }), { packs: 1, count: 1 });
	assert.equal(urls.length, 3);
	assert.equal(urls[2], 'https://api.github.com/repos/jinyan438/hhwujiang/git/blobs/' + id);
	assert.deepEqual(fs.data.get(entry), blob);
});

test('拒绝不完整清单、目录穿越、链接、大小写冲突和达到 10 MiB 的文件', async () => {
	for (const change of [
		body => body.truncated = true,
		body => body.tree.pop(),
		body => body.tree.push({ ...body.tree[0], path: 'hh_山/../extension.js' }),
		body => body.tree[0].mode = '120000',
		body => body.tree.push({ ...body.tree[0], path: 'hh_标/Extension.js' }),
		body => body.tree[0].size = sizeLimit,
	]) await assert.rejects(latest(server({ change })));
	await assert.rejects(blobId({ byteLength: sizeLimit }), /10 MiB/);
});

test('按固定提交下载改动，保留额外文件，重复检查不再下载，能修复缺失入口', async () => {
	const fs = storage(), requests = [];
	fs.data.set(entry, older);
	fs.data.set('HH优化/extension.js', older);
	fs.data.set('hh_山/local.jpg', older);
	const fetcher = server({ get(path) { requests.push(path); return new Response(blob); } });
	assert.deepEqual(await update(fs, { fetcher }), { packs: 1, count: 1 });
	assert.deepEqual(fs.data.get(entry), blob);
	assert.deepEqual(fs.data.get('HH优化/extension.js'), older);
	assert.deepEqual(fs.data.get('hh_山/local.jpg'), older);
	assert.equal((await update(fs, { fetcher })).count, 0);
	assert.deepEqual(requests, [entry]);
	fs.data.delete(entry);
	await update(fs, { fetcher });
	assert.deepEqual(requests, [entry, entry]);
});

test('只删除上次安装且仍未被修改的资源', async () => {
	const fs = storage();
	fs.data.set(state, json({ [photo]: id, 'hh_山/edit.jpg': id, 'HH优化/extension.js': id }));
	fs.data.set(photo, blob);
	fs.data.set('hh_山/edit.jpg', older);
	fs.data.set('HH优化/extension.js', blob);
	assert.equal((await update(fs, { fetcher: server() })).count, 1);
	assert.ok(!fs.data.has(photo));
	assert.ok(fs.data.has('hh_山/edit.jpg'));
	assert.ok(fs.data.has('HH优化/extension.js'));
});

test('网络失败、内容损坏、取消下载都不改动原文件', async () => {
	for (const kind of ['offline', 'bad', 'cancel']) {
		const fs = storage(), controller = new AbortController();
		fs.data.set(entry, older);
		const fetcher = server({ get() {
			if (kind === 'offline') throw new Error('offline');
			if (kind === 'cancel') controller.abort();
			return new Response(older);
		} });
		await assert.rejects(update(fs, { fetcher, signal: controller.signal }));
		assert.equal(fs.data.get(entry), older);
		assert.equal(fs.data.size, 22);
	}
});

test('写入损坏时恢复原入口和状态，删除本次新文件', async () => {
	const fs = storage();
	fs.data.set(entry, older);
	fs.data.delete('hh_sp/extension.js');
	const oldState = json({});
	fs.data.set(state, oldState);
	const write = fs.write;
	let fault = true;
	fs.write = async (path, data) => {
		if (path === state && fault) {
			fault = false;
			return write(path, bytes('truncated'));
		}
		await write(path, data);
	};
	await assert.rejects(update(fs, { fetcher: server() }), /写入校验失败/);
	assert.deepEqual(fs.data.get(entry), older);
	assert.deepEqual(fs.data.get(state), oldState);
	assert.ok(!fs.data.has('hh_sp/extension.js'));
	assert.ok(!fs.data.has(pending));
});

test('重启后先核对备份，恢复中断事务', async () => {
	const fs = storage();
	fs.data.set(pending, json(true));
	fs.data.set(journal, json([{ path: entry, id: await blobId(older) }, { path: state, id: null }]));
	fs.data.set(cache + 'backup/0', blob);
	await assert.rejects(recover(fs), /备份校验/);
	assert.deepEqual(fs.data.get(entry), blob);
	fs.data.set(cache + 'backup/0', older);
	assert.equal(await recover(fs), true);
	assert.deepEqual(fs.data.get(entry), older);
	assert.equal(await recover(fs), false);
});

test('写入同级扩展，尊重二进制视图边界和游戏回调', async () => {
	const calls = [];
	const game = {
		writeFile(data, folder, file, done) { calls.push([folder, file, ...new Uint8Array(data)]); done(null); },
		readFile() {}, removeFile() {}, removeDir() {}, checkFile() {}, checkDir() {},
	};
	const fs = createFiles(game, {}, {});
	await fs.write(photo, new Uint8Array([3, 2, 1]).subarray(1));
	assert.deepEqual(calls, [['extension/hh_sp', 'hero.jpg', 2, 1]]);
	await assert.rejects(fs.write('HH优化/extension.js', blob), /无效/);
});

test('保留原有开关，新导入的包默认关闭', async () => {
	const config = { extensions: ['HH优化', 'hh_山', 'hh_sp'], extension_hh_山_enable: true, extension_hh_sp_enable: false };
	const game = { promises: { saveConfig: async (key, value) => config[key] = value } };
	assert.equal(await registerPacks({ config }, game), 20);
	assert.equal(await registerPacks({ config }, game), 0);
	assert.equal(config.extensions.length, 23);
	assert.equal(config.extension_hh_山_enable, true);
	assert.equal(config.extension_hh_sp_enable, false);
	assert.equal(config.extension_hh_星_enable, false);
});
