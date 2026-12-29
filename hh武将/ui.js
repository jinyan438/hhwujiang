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
	const action = (name, mode) => ({
		name, clear: true,
		onclick() { showUpdater(lib, game, _status, mobile, info.version, mode); },
	});
	return {
		name: 'hh武将',
		editable: false,
		package: info,
		content() {},
		precontent() {},
		config: {
			update_self: action('一键更新自身', 'self'),
			update_pack: action('分包检查更新', 'single'),
			update_packs: action('全部检查更新', 'all'),
		},
	};
}

function describe(error) {
	const reason = error?.target?.error || error;
	if (reason?.message) return reason.message;
	if (reason?.code === 10) return '存储空间不足。';
	return '文件操作失败，请检查游戏目录的读写权限和可用空间。';
}

function showUpdater(lib, game, _status, mobile, version, mode) {
	if (document.getElementById('hhwj-update')) return;
	if (!document.getElementById('hhwj-style')) {
		const style = document.createElement(mobile ? 'style' : 'link');
		style.id = 'hhwj-style';
		if (mobile) style.textContent = mobile.css;
		else {
			style.rel = 'stylesheet';
			style.href = lib.assetURL + 'extension/hh武将/update.css';
		}
		document.head.appendChild(style);
	}
	const panel = document.createElement('dialog');
	panel.id = 'hhwj-update';
	panel.setAttribute('aria-labelledby', 'hhwj-title');
	panel.innerHTML = '<h2 id="hhwj-title"></h2><div class="hhwj-packs" hidden></div><p role="status"></p><progress hidden></progress><footer></footer>';
	document.body.appendChild(panel);
	const title = panel.querySelector('h2');
	const choices = panel.querySelector('.hhwj-packs');
	const status = panel.querySelector('p');
	const bar = panel.querySelector('progress');
	const actions = panel.querySelector('footer');
	const paused = _status.paused2;
	const controller = new AbortController();
	const button = (label, action, parent = actions) => {
		const node = document.createElement('button');
		node.type = 'button';
		node.textContent = label;
		node.onclick = action;
		parent.appendChild(node);
		return node;
	};
	const close = () => panel.close();
	let cancel;
	panel.addEventListener('cancel', event => {
		if (cancel?.isConnected) {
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
	if (mode === 'single') {
		title.textContent = '选择要更新的武将包';
		status.hidden = true;
		choices.hidden = false;
		for (const pack of packs) button(pack, () => run(pack), choices);
		button('取消', close);
	} else run();

	async function run(pack) {
		if (cancel) return;
		const self = mode === 'self';
		const label = self ? 'hh武将' : pack || packs.length + ' 个武将包';
		title.textContent = self ? 'hh武将 · ' + version : label;
		choices.hidden = true;
		status.hidden = false;
		status.textContent = '正在检查更新…';
		actions.replaceChildren();
		cancel = button('取消', () => {
			controller.abort();
			cancel.disabled = true;
			status.textContent = '正在取消…';
		});
		try {
			const install = self ? updateSelf : update;
			const result = await install(createFiles(game, lib), {
				pack, mobile: !!mobile, signal: controller.signal,
				progress(phase, done, total, path) {
					if (phase === '安装') cancel.disabled = true;
					if (!total || controller.signal.aborted) return;
					bar.hidden = false;
					bar.max = total;
					bar.value = done;
					status.textContent = '正在' + phase + ' ' + done + '/' + total + '\n' + path;
				},
			});
			const added = self ? 0 : await registerPacks(lib, game, pack);
			actions.replaceChildren();
			if (result.count) {
				status.textContent = '已更新 ' + (self || pack ? label : result.packs + ' 个武将包') + '，共 ' + result.count + ' 个文件。';
			} else status.textContent = label + '已是最新版本。';
			if (added) status.textContent += '\n新导入 ' + added + ' 个包，可在扩展菜单中开启。';
			if (result.count || added) {
				status.textContent += '\n重启游戏后生效。';
				button('重启游戏', () => game.reload());
				button('稍后', close);
			} else button('关闭', close);
		} catch (error) {
			actions.replaceChildren();
			status.textContent = describe(error);
			button('关闭', close);
		} finally {
			bar.hidden = true;
		}
	}
}
