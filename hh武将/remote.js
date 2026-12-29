export const packs = Object.freeze([
	'hh_标', 'hh_风', 'hh_火', 'hh_林', 'hh_山', 'hh_阴', 'hh_雷', 'hh_国', 'hh_晋', 'hh_星', 'hh_扩',
	'hh_将1', 'hh_将2', 'hh_将3', 'hh_将4', 'hh_将5', 'hh_将6', 'hh_将7', 'hh_sp', 'hh_sp2', 'hh_sp3', 'hh_sp4',
]);

const repo = 'jinyan438/hhwujiang';
const api = 'https://api.github.com/repos/' + repo;
const sha = /^[0-9a-f]{40}$/;
export const sizeLimit = 10 * 1024 * 1024;

export function checkSize(size, path) {
	if (!Number.isSafeInteger(size) || size < 0) throw new Error('无法识别文件大小：' + path);
	if (size >= sizeLimit) throw new Error('文件达到 10 MiB，已停止更新：' + path);
}

export function managed(path) {
	if (typeof path !== 'string') return false;
	const [pack, ...parts] = path.split('/');
	return packs.includes(pack) && parts.length > 0 && parts.every(part =>
		/^[\w\u3400-\u9fff-][\w\u3400-\u9fff .-]*$/.test(part) && !/[. ]$/.test(part) &&
		!/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(part)
	) && /^(?:LICENSE|.+\.(?:js|json|css|jpg|jpeg|png|webp|gif|mp3|ogg|wav))$/i.test(parts.at(-1));
}

export async function blobId(bytes) {
	checkSize(bytes.byteLength, '校验数据');
	if (!globalThis.crypto?.subtle) throw new Error('当前环境无法校验文件，请使用客户端或本机 localhost 地址。');
	const prefix = new TextEncoder().encode('blob ' + bytes.byteLength + '\0');
	const data = new Uint8Array(prefix.length + bytes.byteLength);
	data.set(prefix);
	data.set(bytes, prefix.length);
	const digest = await crypto.subtle.digest('SHA-1', data);
	return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}

async function request(fetcher, url, signal, read, headers) {
	const controller = new AbortController();
	const abort = () => controller.abort();
	if (signal?.aborted) throw new Error('已取消更新。');
	signal?.addEventListener('abort', abort, { once: true });
	const timer = setTimeout(abort, 45000);
	try {
		const response = await fetcher(url, { signal: controller.signal, cache: 'no-store', headers });
		if (!response.ok) {
			if ([403, 429].includes(response.status)) throw new Error('GitHub 请求受限，请稍后重试。');
			throw new Error('GitHub 返回 HTTP ' + response.status);
		}
		return await read(response);
	} catch (error) {
		if (signal?.aborted) throw new Error('已取消更新。');
		if (controller.signal.aborted) throw new Error('访问 GitHub 超时。');
		throw error;
	} finally {
		clearTimeout(timer);
		signal?.removeEventListener('abort', abort);
	}
}

export async function latest(fetcher = fetch, signal) {
	const json = url => request(fetcher, api + url, signal, response => response.json());
	const commit = (await json('/git/ref/heads/main')).object?.sha;
	if (!sha.test(commit)) throw new Error('无法识别 main 分支的提交。');
	const tree = await json('/git/trees/' + commit + '?recursive=1');
	if (tree.truncated !== false || !Array.isArray(tree.tree)) throw new Error('远程文件清单不完整。');
	const files = new Map();
	const seen = new Set();
	for (const item of tree.tree) {
		if (item.type === 'tree' || !packs.includes(item.path?.split('/')[0])) continue;
		if (!managed(item.path) || item.type !== 'blob' || !['100644', '100755'].includes(item.mode) ||
			!sha.test(item.sha) || seen.has(item.path.toLowerCase())) {
			throw new Error('不支持的仓库文件：' + item.path);
		}
		checkSize(item.size, item.path);
		seen.add(item.path.toLowerCase());
		files.set(item.path, { id: item.sha, size: item.size });
	}
	for (const name of packs) {
		if (!files.get(name + '/extension.js')?.size) throw new Error('远程缺少扩展入口：' + name);
	}
	return { commit, files };
}

// Content-Length 可能重复、缺失或表示压缩后的长度。以同一提交的文件清单为准。
async function readFileBytes(response, size) {
	const mismatch = actual => new Error('文件长度不符，预期 ' + size + ' 字节，收到 ' + actual + ' 字节');
	const reader = response.body?.getReader?.();
	if (!reader) {
		const file = await response.blob();
		if (file.size !== size) throw mismatch(file.size);
		return new Uint8Array(await file.arrayBuffer());
	}
	const data = new Uint8Array(size);
	let offset = 0;
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			if (value.byteLength > size - offset) {
				await reader.cancel().catch(() => {});
				throw new Error('下载内容超过预期的 ' + size + ' 字节');
			}
			data.set(value, offset);
			offset += value.byteLength;
		}
	} finally {
		reader.releaseLock();
	}
	if (offset !== size) throw mismatch(offset);
	return data;
}

export async function download(remote, path, fetcher, signal) {
	const { id, size } = remote.files.get(path);
	checkSize(size, path);
	const suffix = remote.commit + '/' + path.split('/').map(encodeURIComponent).join('/');
	const sources = [
		['GitHub', 'https://raw.githubusercontent.com/' + repo + '/' + suffix],
		['jsDelivr', 'https://cdn.jsdelivr.net/gh/' + repo + '@' + suffix],
		['GitHub API', api + '/git/blobs/' + id, { Accept: 'application/vnd.github.raw+json' }],
	];
	const reasons = [];
	for (const [name, url, headers] of sources) {
		try {
			const data = await request(fetcher, url, signal, response => readFileBytes(response, size), headers);
			if (data.length !== size || await blobId(data) !== id) throw new Error('文件校验失败');
			return data;
		} catch (error) {
			if (signal?.aborted) throw error;
			reasons.push(name + '：' + error.message);
		}
	}
	throw new Error('下载失败：' + path + '\n' + reasons.join('\n'));
}
