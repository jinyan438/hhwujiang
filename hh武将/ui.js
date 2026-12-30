import { createFiles } from './files.js';
import { recover, registerPacks, update, updateSelf } from './update.js';
import { packs } from './remote.js';

export default async function createExtension(lib, game, _status, mobile) {
	const info = mobile?.info || await lib.init.promises.json(lib.assetURL + 'extension/hh武将/info.json');
	if (!_status.importingExtension && game.readFile) {
		try {
			if (await recover(createFiles(game, lib))) {
				alert('已恢复上次更新前的文件，请重启游戏。');
				game.reload();
			}
		} catch (error) {
			console.error('[hh武将] 恢复失败', error);
			alert('hh武将自动恢复失败，请在扩展菜单中重试更新。\n' + describe(error));
		}
	}
	// 三种更新共用暂存目录。切换菜单时原来的行可能暂时离开 DOM。
	let running = false;
	const action = (name, mode, pack) => ({
		name, clear: true,
		onclick() {
			if (running || document.getElementById('hhwj-update')) return false;
			running = true;
			showUpdater(lib, game, _status, mobile, info.version, mode, pack, this)
				.finally(() => { running = false; });
			return false;
		},
	});
	const config = {
		update_self: action('一键更新自身', 'self'),
		update_packs: action('全部检查更新', 'all'),
		pack_heading: { name: '<b>分包检查更新</b>', clear: true, nopointer: true, onclick() { return false; } },
	};
	for (const pack of packs) config['update_' + pack] = action(pack, 'single', pack);
	return {
		name: 'hh武将',
		editable: false,
		package: info,
		content() {},
		precontent() {},
		config,
	};
}

function describe(error) {
	const reason = error?.target?.error || error;
	if (reason?.message) return reason.message;
	if (reason?.code === 10) return '存储空间不足。';
	return '文件操作失败，请检查游戏目录的读写权限和可用空间。';
}

function ensureStyle(lib, mobile) {
	if (document.getElementById('hhwj-style')) return;
	const style = document.createElement(mobile ? 'style' : 'link');
	style.id = 'hhwj-style';
	if (mobile) style.textContent = mobile.css;
	else {
		style.rel = 'stylesheet';
		style.href = lib.assetURL + 'extension/hh武将/update.css';
	}
	document.head.appendChild(style);
}

async function showUpdater(lib, game, _status, mobile, version, mode, pack, row) {
	ensureStyle(lib, mobile);
	const self = mode === 'self';
	const label = self ? 'hh武将' : pack || packs.length + ' 个武将包';
	const controller = new AbortController();
	const panel = document.createElement(pack ? 'span' : 'dialog');
	const status = document.createElement(pack ? 'span' : 'p');
	status.setAttribute('role', 'status');
	const actions = document.createElement(pack ? 'span' : 'footer');
	const bar = document.createElement('progress');
	bar.hidden = true;
	const button = (text, action) => {
		const node = document.createElement('button');
		node.type = 'button';
		node.textContent = text;
		// 菜单在 touchend 时创建按钮，随后合成的 click 可能正好落在新按钮上。
		let pressed = false;
		node.onpointerdown = () => { pressed = true; };
		node.onpointercancel = () => { pressed = false; };
		node.onclick = event => {
			if (event.detail && !pressed) return;
			pressed = false;
			action();
		};
		actions.appendChild(node);
		return node;
	};
	const close = () => pack ? panel.remove() : panel.close();
	const cancel = button('取消', () => {
		controller.abort();
		cancel.disabled = true;
		status.textContent = '正在取消…';
	});
	status.textContent = '正在检查更新…';
	if (pack) {
		// 在游戏原生菜单行内显示状态。按钮操作不能再次触发这一行的检查。
		row.querySelector('.hhwj-inline')?.remove();
		panel.className = 'hhwj-inline';
		panel.addEventListener('touchend', event => event.stopPropagation());
		panel.addEventListener('click', event => event.stopPropagation());
		panel.append(status, actions);
		row.appendChild(panel);
	} else {
		const paused = _status.paused2;
		panel.id = 'hhwj-update';
		const title = document.createElement('h2');
		title.id = 'hhwj-title';
		title.textContent = self ? 'hh武将 · ' + version : label;
		panel.setAttribute('aria-labelledby', title.id);
		panel.append(title, status, bar, actions);
		document.body.appendChild(panel);
		panel.addEventListener('cancel', event => {
			if (cancel.isConnected) {
				event.preventDefault();
				if (!cancel.disabled) cancel.click();
			}
		});
		panel.addEventListener('close', () => {
			panel.remove();
			if (!paused) game.resume2?.();
		});
		panel.showModal();
		if (!paused) game.pause2?.();
	}
	try {
		const install = self ? updateSelf : update;
		const result = await install(createFiles(game, lib), {
			pack, mobile: !!mobile, signal: controller.signal,
			progress(phase, done, total, path) {
				if (phase === '安装') cancel.disabled = true;
				if (!total || controller.signal.aborted) return;
				const count = '正在' + phase + ' ' + done + '/' + total;
				if (pack) {
					status.textContent = count;
					return;
				}
				bar.hidden = false;
				bar.max = total;
				bar.value = done;
				status.textContent = count + '\n' + path;
			},
		});
		const added = self ? 0 : await registerPacks(lib, game, pack);
		actions.replaceChildren();
		if (pack) {
			status.textContent = result.count ? '已更新 ' + result.count + ' 个文件' : '已是最新';
			if (added) status.textContent += '，已导入';
		} else {
			status.textContent = result.count
				? '已更新 ' + (self ? label : result.packs + ' 个武将包') + '，共 ' + result.count + ' 个文件。'
				: label + '已是最新版本。';
			if (added) status.textContent += '\n新导入 ' + added + ' 个包，可在扩展菜单中开启。';
		}
		if (result.count || added) {
			if (!pack) status.textContent += '\n重启游戏后生效。';
			button('重启游戏', () => game.reload());
			button('稍后', close);
		} else if (!pack) button('关闭', close);
	} catch (error) {
		actions.replaceChildren();
		status.textContent = describe(error);
		button('关闭', close);
	} finally {
		bar.hidden = true;
	}
}
