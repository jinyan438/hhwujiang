import { checkSize, managed, selfFiles } from './remote.js';

export const state = 'hh武将/.installed.json';
export const cache = 'hh武将/.update/';
export const journal = cache + 'transaction.json';
export const pending = cache + 'pending';

const updatable = path => managed(path) || selfFiles.includes(path);

function target(path) {
	if (path !== state && path !== journal && path !== pending &&
		!updatable(path) && !(path.startsWith(cache + 'stage/') && updatable(path.slice((cache + 'stage/').length))) &&
		!/^hh武将\/\.update\/backup\/\d+$/.test(path)) {
		throw new Error('无效的更新路径：' + path);
	}
	return 'extension/' + path;
}

export function createFiles(game, lib, env = globalThis) {
	const root = env.localStorage?.getItem('noname_inited');
	if (root && typeof env.resolveLocalFileSystemURL === 'function') return cordovaFiles(env, root);
	if (!['checkFile', 'readFile', 'writeFile', 'removeFile', 'checkDir', 'removeDir'].every(key => typeof game[key] === 'function')) {
		throw new Error('当前游戏没有文件读写权限。请使用支持文件读写的无名杀客户端。');
	}
	const call = (key, path) => new Promise((resolve, reject) => game[key](path, resolve, reject));
	const node = lib.node?.fs?.promises;
	return {
		async exists(path) {
			const type = await call('checkFile', target(path));
			if (type === 0) throw new Error('目标路径不是文件：' + path);
			return type === 1;
		},
		async read(path) {
			const file = target(path);
			if (node && env.__dirname) {
				const stat = await node.lstat(env.__dirname + '/' + file);
				if (!stat.isFile()) throw new Error('拒绝读取链接或目录：' + path);
				checkSize(stat.size, path);
			}
			const data = await call('readFile', file);
			checkSize(data.byteLength, path);
			return data instanceof Uint8Array ? data : new Uint8Array(data);
		},
		async write(path, data) {
			const file = target(path);
			const split = file.lastIndexOf('/');
			const buffer = data.byteLength === data.buffer.byteLength ? data.buffer :
				data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
			await new Promise((resolve, reject) => game.writeFile(buffer, file.slice(0, split), file.slice(split + 1),
				error => error ? reject(error) : resolve()));
		},
		remove: path => new Promise((resolve, reject) => game.removeFile(target(path), error => error ? reject(error) : resolve(), reject)),
		async clean() {
			const dir = 'extension/' + cache.slice(0, -1);
			if (await call('checkDir', dir) === 1) await call('removeDir', dir);
		},
	};
}

// 旧版 Cordova 的覆盖写入会保留旧文件的尾部，需要等待截断操作完成。
function cordovaFiles(env, root) {
	const call = (object, key, ...args) => new Promise((resolve, reject) => object[key](...args, resolve, reject));
	const base = call(env, 'resolveLocalFileSystemURL', root);
	async function entry(path, create = false) {
		let dir = await base;
		const file = target(path);
		if (!create) return call(dir, 'getFile', file, { create });
		const parts = file.split('/');
		const name = parts.pop();
		for (const part of parts) dir = await call(dir, 'getDirectory', part, { create });
		return call(dir, 'getFile', name, { create });
	}
	return {
		async exists(path) {
			try { await entry(path); return true; }
			catch (error) { if (Number(error.code) === 1) return false; throw error; }
		},
		async read(path) {
			const file = await call(await entry(path), 'file');
			checkSize(file.size, path);
			return new Promise((resolve, reject) => {
				const reader = new env.FileReader();
				reader.onload = () => resolve(new Uint8Array(reader.result));
				reader.onerror = reader.onabort = () => reject(reader.error || new Error('读取失败：' + path));
				reader.readAsArrayBuffer(file);
			});
		},
		async write(path, data) {
			const writer = await call(await entry(path, true), 'createWriter');
			const run = action => new Promise((resolve, reject) => {
				writer.onerror = writer.onabort = () => reject(writer.error || new Error('写入失败：' + path));
				writer.onwriteend = () => writer.error ? reject(writer.error) : resolve();
				action();
			});
			await run(() => writer.write(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength)));
			await run(() => writer.truncate(data.byteLength));
		},
		remove: async path => call(await entry(path), 'remove'),
		async clean() {
			let dir;
			try { dir = await call(await base, 'getDirectory', 'extension/' + cache.slice(0, -1), { create: false }); }
			catch (error) { if (Number(error.code) === 1) return; throw error; }
			await call(dir, 'removeRecursively');
		},
	};
}
