import { blobId, checkSize, download, latest, latestSelf, managed, selectedPacks, selfFiles } from './remote.js';
import { cache, state, journal, pending } from './files.js';

const stage = path => cache + 'stage/' + path;
const backup = index => cache + 'backup/' + index;
const encode = value => new TextEncoder().encode(JSON.stringify(value));
const decode = data => JSON.parse(new TextDecoder().decode(data));

async function checkedWrite(fs, path, data) {
	checkSize(data.length, path);
	await fs.write(path, data);
	const saved = await fs.read(path);
	if (saved.length !== data.length || saved.some((byte, i) => byte !== data[i])) {
		throw new Error('写入校验失败：' + path);
	}
}

async function cleanup(fs) {
	try { await fs.clean(); }
	catch (error) { console.warn('[hh武将] 清理更新缓存失败', error); }
}

// 记录写好并验证后才创建 pending。移除 pending 是提交点，之后清理缓存可安全重试。
export async function recover(fs) {
	if (!await fs.exists(pending)) return false;
	const entries = decode(await fs.read(journal));
	if (!Array.isArray(entries) || !entries.length || new Set(entries.map(item => item?.path)).size !== entries.length) {
		throw new Error('更新恢复记录损坏。');
	}
	const isSelf = entries.at(-1)?.path !== state;
	for (const [i, { path, id }] of entries.entries()) {
		if (isSelf ? !selfFiles.includes(path) : path !== state && !managed(path)) throw new Error('无效的恢复路径：' + path);
		if (id !== null && await blobId(await fs.read(backup(i))) !== id) throw new Error('备份校验失败：' + path);
	}
	for (const [i, { path, id }] of entries.entries()) {
		if (id !== null) await checkedWrite(fs, path, await fs.read(backup(i)));
		else if (await fs.exists(path)) await fs.remove(path);
	}
	await fs.remove(pending);
	await cleanup(fs);
	return true;
}

function checkCancel(signal) {
	if (signal?.aborted) throw new Error('已取消更新。');
}

// 失败时等其他下载停止再清理，避免仍在写入暂存文件。
async function runBatch(items, signal, action) {
	let next = 0, failure;
	async function worker() {
		while (!failure && next < items.length) {
			try {
				checkCancel(signal);
				await action(items[next++]);
			} catch (error) {
				failure = error || new Error('文件操作失败。');
			}
		}
	}
	await Promise.all([worker(), worker(), worker()]);
	if (failure) throw failure;
}

async function plan(fs, remote, progress, signal, pack, isSelf) {
	const previous = !isSelf && await fs.exists(state) ? decode(await fs.read(state)) : {};
	const changed = [], removed = [];
	let done = 0;
	await runBatch([...remote.files], signal, async ([path, { id }]) => {
		// 首次运行比对已有武将包。以后复用已验证的素材记录，仍逐一检查缺失文件和脚本。
		const exists = await fs.exists(path);
		if (!exists || ((isSelf || previous[path] !== id || path.endsWith('.js')) && await blobId(await fs.read(path)) !== id)) {
			changed.push(path);
		}
		progress('检查', ++done, remote.files.size, path);
	});
	const current = new Set([...remote.files.keys()].map(path => path.toLowerCase()));
	const files = {};
	let unchanged = true;
	for (const [path, id] of Object.entries(previous)) {
		checkCancel(signal);
		if (!managed(path)) continue;
		if (pack && !path.startsWith(pack + '/')) {
			files[path] = id;
			continue;
		}
		if (!remote.files.has(path)) unchanged = false;
		if (current.has(path.toLowerCase())) continue;
		// 只清理上次安装且内容未被玩家改动的旧文件。
		if (await fs.exists(path) && await blobId(await fs.read(path)) === id) removed.push(path);
	}
	for (const [path, { id }] of remote.files) {
		files[path] = id;
		if (previous[path] !== id) unchanged = false;
	}
	return { changed, removed, files, current: isSelf || unchanged };
}

export async function update(fs, options = {}) {
	selectedPacks(options.pack);
	return install(fs, options, false);
}

export function updateSelf(fs, options = {}) {
	return install(fs, options, true);
}

async function install(fs, { fetcher = fetch, progress = () => {}, signal, pack, mobile }, isSelf) {
	await recover(fs);
	progress('连接', 0, 0, '');
	const remote = isSelf ? await latestSelf(fetcher, signal, mobile) : await latest(fetcher, signal, pack);
	const { changed, removed, files, current } = await plan(fs, remote, progress, signal, pack, isSelf);
	checkCancel(signal);
	const paths = [...changed, ...removed];
	if (!paths.length && current) return { count: 0, packs: 0 };
	await fs.clean();
	let done = 0;
	try {
		await runBatch(changed, signal, async path => {
			progress('下载', done, changed.length, path);
			const bytes = await download(remote, path, fetcher, signal);
			await checkedWrite(fs, stage(path), bytes);
			progress('下载', ++done, changed.length, path);
		});

		if (isSelf) {
			const infoPath = 'hh武将/info.json';
			const info = decode(await fs.read(changed.includes(infoPath) ? stage(infoPath) : infoPath));
			if (info.name !== 'hh武将' || !info.version) throw new Error('更新器版本信息无效。');
		}
		const entries = [];
		const targets = isSelf ? paths : [...paths, state];
		for (const path of targets) {
			checkCancel(signal);
			progress('备份', entries.length, targets.length, path);
			let id = null;
			if (await fs.exists(path)) {
				const bytes = await fs.read(path);
				id = await blobId(bytes);
				await checkedWrite(fs, backup(entries.length), bytes);
			}
			entries.push({ path, id });
		}
		await checkedWrite(fs, journal, encode(entries));
		checkCancel(signal);
		progress('安装', 0, paths.length, '');
		await checkedWrite(fs, pending, encode(true));
		done = 0;
		// 先装素材，再替换各包入口。
		changed.sort((a, b) => Number(a.endsWith('/extension.js')) - Number(b.endsWith('/extension.js')));
		for (const path of changed) {
			const bytes = await fs.read(stage(path));
			if (await blobId(bytes) !== files[path]) throw new Error('暂存校验失败：' + path);
			await checkedWrite(fs, path, bytes);
			progress('安装', ++done, paths.length, path);
		}
		for (const path of removed) {
			await fs.remove(path);
			progress('安装', ++done, paths.length, path);
		}
		if (!isSelf) await checkedWrite(fs, state, encode(files));
		await fs.remove(pending);
	} catch (error) {
		try {
			if (!await recover(fs)) await cleanup(fs);
		} catch (recoveryError) {
			throw new Error('恢复未完成，请重新打开更新器重试。' + (recoveryError.message || recoveryError));
		}
		throw error;
	}
	await cleanup(fs);
	return { count: paths.length, packs: isSelf ? 0 : new Set(paths.map(path => path.split('/')[0])).size };
}

export async function registerPacks(lib, game, pack) {
	const installed = lib.config.extensions;
	const added = selectedPacks(pack).filter(name => !installed.includes(name));
	if (added.length) {
		for (const name of added) {
			const key = 'extension_' + name + '_enable';
			if (typeof lib.config[key] !== 'boolean') await game.promises.saveConfig(key, false);
		}
		await game.promises.saveConfig('extensions', installed.concat(added));
	}
	return added.length;
}
