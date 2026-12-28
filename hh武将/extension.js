import { lib, game, _status } from 'noname';
import { createFiles } from './files.js';
import { recover, registerPacks, update } from './update.js';
import { packs } from './remote.js';

export const type = 'extension';

export default async function () {
	const info = await lib.init.promises.json(lib.assetURL + 'extension/hh武将/info.json');
	if (!_status.importingExtension && game.readFile) {
		try {
			if (await recover(createFiles(game, lib))) {
				alert('已恢复上次更新前的武将包，请重启游戏。');
				game.reload();
			}
		} catch (error) {
			console.error('[hh武将] 恢复失败', error);
			alert('hh武将自动恢复失败，请在扩展菜单中重试更新。\n' + describe(error));
		}
	}
	return {
		name: 'hh武将',
		editable: false,
		package: info,
		content() {},
		precontent() {},
		config: {
			update_packs: {
				name: '一键更新武将包',
				clear: true,
				onclick() { showUpdater(); },
			},
		},
	};
}

function describe(error) {
	const reason = error?.target?.error || error;
	if (reason?.message) return reason.message;
	if (reason?.code === 10) return '存储空间不足。';
	return '文件操作失败，请检查游戏目录的读写权限和可用空间。';
}

async function showUpdater() {
	if (document.getElementById('hhwj-update')) return;
	if (!document.getElementById('hhwj-style')) {
		const style = document.createElement('link');
		style.id = 'hhwj-style';
		style.rel = 'stylesheet';
		style.href = lib.assetURL + 'extension/hh武将/update.css';
		document.head.appendChild(style);
	}
	const panel = document.createElement('dialog');
	panel.id = 'hhwj-update';
	panel.setAttribute('aria-labelledby', 'hhwj-title');
	panel.innerHTML = '<h2 id="hhwj-title">hh武将</h2><p role="status"></p><progress></progress><footer></footer>';
	document.body.appendChild(panel);
	const status = panel.querySelector('p');
	const bar = panel.querySelector('progress');
	const actions = panel.querySelector('footer');
	const paused = _status.paused2;
	const controller = new AbortController();
	const button = (label, action) => {
		const node = document.createElement('button');
		node.type = 'button';
		node.textContent = label;
		node.onclick = action;
		actions.appendChild(node);
		return node;
	};
	const cancel = button('取消', () => {
		controller.abort();
		cancel.disabled = true;
		status.textContent = '正在取消…';
	});
	const close = () => panel.close();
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
	status.textContent = '正在检查武将包…';
	try {
		const result = await update(createFiles(game, lib), {
			signal: controller.signal,
			progress(phase, done, total, path) {
				if (phase === '安装') cancel.disabled = true;
				if (!total || controller.signal.aborted) return;
				bar.max = total;
				bar.value = done;
				status.textContent = '正在' + phase + ' ' + done + '/' + total + '\n' + path;
			},
		});
		actions.replaceChildren();
		const added = await registerPacks(lib, game);
		status.textContent = result.count ?
			'已更新 ' + result.packs + ' 个武将包，共 ' + result.count + ' 个文件。' :
			packs.length + ' 个武将包均为最新。';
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
