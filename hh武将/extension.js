import { lib, game, _status } from 'noname';
import createExtension from './ui.js';

export const type = 'extension';

export default function () {
	return createExtension(lib, game, _status);
}
