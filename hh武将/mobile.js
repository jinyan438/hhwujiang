// 此文件由 scripts/pack-hhwujiang.mjs 生成，请修改 ui.js 等源码。
(() => {
  // apps/core/extension/hh武将/remote.js
  var packs = Object.freeze([
    "hh_标",
    "hh_风",
    "hh_火",
    "hh_林",
    "hh_山",
    "hh_阴",
    "hh_雷",
    "hh_国",
    "hh_晋",
    "hh_星",
    "hh_扩",
    "hh_将1",
    "hh_将2",
    "hh_将3",
    "hh_将4",
    "hh_将5",
    "hh_将6",
    "hh_将7",
    "hh_sp",
    "hh_sp2",
    "hh_sp3",
    "hh_sp4"
  ]);
  var repo = "jinyan438/hhwujiang";
  var selfFiles = Object.freeze(["info.json", "extension.js", "files.js", "remote.js", "update.js", "ui.js", "update.css"].map((name) => "hh武将/" + name));
  var mobileScript = "hh武将/mobile.js";
  function selectedPacks(pack) {
    if (pack === void 0) return packs;
    if (!packs.includes(pack)) throw new Error("未知武将包。");
    return [pack];
  }
  var api = "https://api.github.com/repos/" + repo;
  var sha = /^[0-9a-f]{40}$/;
  var sizeLimit = 10 * 1024 * 1024;
  function checkSize(size, path) {
    if (!Number.isSafeInteger(size) || size < 0) throw new Error("无法识别文件大小：" + path);
    if (size >= sizeLimit) throw new Error("文件达到 10 MiB，已停止更新：" + path);
  }
  function managed(path) {
    if (typeof path !== "string") return false;
    const [pack, ...parts] = path.split("/");
    return packs.includes(pack) && parts.length > 0 && parts.every(
      (part) => /^[\w\u3400-\u9fff-][\w\u3400-\u9fff .-]*$/.test(part) && !/[. ]$/.test(part) && !/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(part)
    ) && /^(?:LICENSE|.+\.(?:js|json|css|jpg|jpeg|png|webp|gif|mp3|ogg|wav))$/i.test(parts.at(-1));
  }
  async function blobId(bytes) {
    checkSize(bytes.byteLength, "校验数据");
    if (!globalThis.crypto?.subtle) throw new Error("当前环境无法校验文件，请使用客户端或本机 localhost 地址。");
    const prefix = new TextEncoder().encode("blob " + bytes.byteLength + "\0");
    const data = new Uint8Array(prefix.length + bytes.byteLength);
    data.set(prefix);
    data.set(bytes, prefix.length);
    const digest = await crypto.subtle.digest("SHA-1", data);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  async function request(fetcher, url, signal, read, headers) {
    const controller = new AbortController();
    const abort = () => controller.abort();
    if (signal?.aborted) throw new Error("已取消更新。");
    signal?.addEventListener("abort", abort, { once: true });
    const timer = setTimeout(abort, 45e3);
    try {
      const response = await fetcher(url, { signal: controller.signal, cache: "no-store", headers });
      if (!response.ok) {
        if ([403, 429].includes(response.status)) throw new Error("GitHub 请求受限，请稍后重试。");
        throw new Error("GitHub 返回 HTTP " + response.status);
      }
      return await read(response);
    } catch (error) {
      if (signal?.aborted) throw new Error("已取消更新。");
      if (controller.signal.aborted) throw new Error("访问 GitHub 超时。");
      throw error;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
    }
  }
  async function snapshot(fetcher, signal, folder) {
    const json = (url) => request(fetcher, api + url, signal, (response) => response.json());
    const commit = (await json("/git/ref/heads/main?t=" + Date.now())).object?.sha;
    if (!sha.test(commit)) throw new Error("无法识别 main 分支的提交。");
    async function tree(id, recursive) {
      const data = await json("/git/trees/" + id + (recursive ? "?recursive=1" : ""));
      if (data.truncated !== false || !Array.isArray(data.tree)) throw new Error("远程文件清单不完整。");
      return data.tree;
    }
    if (!folder) return { commit, items: await tree(commit, true) };
    const dir = (await tree(commit, false)).find((item) => item.path === folder);
    if (dir?.type !== "tree" || !sha.test(dir.sha)) throw new Error("找不到远程目录：" + folder);
    const entries = await tree(dir.sha, folder !== "hh武将");
    return { commit, items: entries.map((item) => ({ ...item, path: folder + "/" + item.path })) };
  }
  function fileInfo(item) {
    if (item.type !== "blob" || !["100644", "100755"].includes(item.mode) || !sha.test(item.sha)) {
      throw new Error("不支持的仓库文件：" + item.path);
    }
    checkSize(item.size, item.path);
    return { id: item.sha, size: item.size };
  }
  async function latest(fetcher = fetch, signal, pack) {
    const selected = selectedPacks(pack);
    const { commit, items } = await snapshot(fetcher, signal, pack);
    const files = /* @__PURE__ */ new Map();
    const seen = /* @__PURE__ */ new Set();
    for (const item of items) {
      if (item.type === "tree" || !selected.includes(item.path?.split("/")[0])) continue;
      if (!managed(item.path) || seen.has(item.path.toLowerCase())) {
        throw new Error("不支持的仓库文件：" + item.path);
      }
      seen.add(item.path.toLowerCase());
      files.set(item.path, fileInfo(item));
    }
    for (const name of selected) {
      if (!files.get(name + "/extension.js")?.size) throw new Error("远程缺少扩展入口：" + name);
    }
    return { commit, files };
  }
  async function latestSelf(fetcher = fetch, signal, mobile = false) {
    const { commit, items } = await snapshot(fetcher, signal, "hh武将");
    const files = /* @__PURE__ */ new Map();
    for (const path of mobile ? ["hh武将/info.json", "hh武将/extension.js"] : selfFiles) {
      const source = mobile && path.endsWith("/extension.js") ? mobileScript : path;
      const matches = items.filter((item) => item.path === source);
      if (matches.length !== 1 || !matches[0].size) throw new Error("更新器文件缺失或异常：" + source);
      files.set(path, { ...fileInfo(matches[0]), source });
    }
    return { commit, files };
  }
  async function readFileBytes(response, size) {
    const mismatch = (actual) => new Error("文件长度不符，预期 " + size + " 字节，收到 " + actual + " 字节");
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
          await reader.cancel().catch(() => {
          });
          throw new Error("下载内容超过预期的 " + size + " 字节");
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
  async function download(remote, path, fetcher, signal) {
    const { id, size, source = path } = remote.files.get(path);
    checkSize(size, path);
    const suffix = remote.commit + "/" + source.split("/").map(encodeURIComponent).join("/");
    const sources = [
      ["GitHub", "https://raw.githubusercontent.com/" + repo + "/" + suffix],
      ["jsDelivr", "https://cdn.jsdelivr.net/gh/" + repo + "@" + suffix],
      ["GitHub API", api + "/git/blobs/" + id, { Accept: "application/vnd.github.raw+json" }]
    ];
    const reasons = [];
    for (const [name, url, headers] of sources) {
      try {
        const data = await request(fetcher, url, signal, (response) => readFileBytes(response, size), headers);
        if (data.length !== size || await blobId(data) !== id) throw new Error("文件校验失败");
        return data;
      } catch (error) {
        if (signal?.aborted) throw error;
        reasons.push(name + "：" + error.message);
      }
    }
    throw new Error("下载失败：" + path + "\n" + reasons.join("\n"));
  }

  // apps/core/extension/hh武将/files.js
  var state = "hh武将/.installed.json";
  var cache = "hh武将/.update/";
  var journal = cache + "transaction.json";
  var pending = cache + "pending";
  var updatable = (path) => managed(path) || selfFiles.includes(path);
  function target(path) {
    if (path !== state && path !== journal && path !== pending && !updatable(path) && !(path.startsWith(cache + "stage/") && updatable(path.slice((cache + "stage/").length))) && !/^hh武将\/\.update\/backup\/\d+$/.test(path)) {
      throw new Error("无效的更新路径：" + path);
    }
    return "extension/" + path;
  }
  function createFiles(game2, lib, env = globalThis) {
    const root = env.localStorage?.getItem("noname_inited");
    if (root && typeof env.resolveLocalFileSystemURL === "function") return cordovaFiles(env, root);
    if (!["checkFile", "readFile", "writeFile", "removeFile", "checkDir", "removeDir"].every((key) => typeof game2[key] === "function")) {
      throw new Error("当前游戏没有文件读写权限。请使用支持文件读写的无名杀客户端。");
    }
    const call = (key, path) => new Promise((resolve, reject) => game2[key](path, resolve, reject));
    const node = lib.node?.fs?.promises;
    return {
      async exists(path) {
        const type = await call("checkFile", target(path));
        if (type === 0) throw new Error("目标路径不是文件：" + path);
        return type === 1;
      },
      async read(path) {
        const file = target(path);
        if (node && env.__dirname) {
          const stat = await node.lstat(env.__dirname + "/" + file);
          if (!stat.isFile()) throw new Error("拒绝读取链接或目录：" + path);
          checkSize(stat.size, path);
        }
        const data = await call("readFile", file);
        checkSize(data.byteLength, path);
        return data instanceof Uint8Array ? data : new Uint8Array(data);
      },
      async write(path, data) {
        const file = target(path);
        const split = file.lastIndexOf("/");
        const buffer = data.byteLength === data.buffer.byteLength ? data.buffer : data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
        await new Promise((resolve, reject) => game2.writeFile(
          buffer,
          file.slice(0, split),
          file.slice(split + 1),
          (error) => error ? reject(error) : resolve()
        ));
      },
      remove: (path) => new Promise((resolve, reject) => game2.removeFile(target(path), (error) => error ? reject(error) : resolve(), reject)),
      async clean() {
        const dir = "extension/" + cache.slice(0, -1);
        if (await call("checkDir", dir) === 1) await call("removeDir", dir);
      }
    };
  }
  function cordovaFiles(env, root) {
    const call = (object, key, ...args) => new Promise((resolve, reject) => object[key](...args, resolve, reject));
    const base = call(env, "resolveLocalFileSystemURL", root);
    async function entry(path, create = false) {
      let dir = await base;
      const file = target(path);
      if (!create) return call(dir, "getFile", file, { create });
      const parts = file.split("/");
      const name = parts.pop();
      for (const part of parts) dir = await call(dir, "getDirectory", part, { create });
      return call(dir, "getFile", name, { create });
    }
    return {
      async exists(path) {
        try {
          await entry(path);
          return true;
        } catch (error) {
          if (Number(error.code) === 1) return false;
          throw error;
        }
      },
      async read(path) {
        const file = await call(await entry(path), "file");
        checkSize(file.size, path);
        return new Promise((resolve, reject) => {
          const reader = new env.FileReader();
          reader.onload = () => resolve(new Uint8Array(reader.result));
          reader.onerror = reader.onabort = () => reject(reader.error || new Error("读取失败：" + path));
          reader.readAsArrayBuffer(file);
        });
      },
      async write(path, data) {
        const writer = await call(await entry(path, true), "createWriter");
        const run = (action) => new Promise((resolve, reject) => {
          writer.onerror = writer.onabort = () => reject(writer.error || new Error("写入失败：" + path));
          writer.onwriteend = () => writer.error ? reject(writer.error) : resolve();
          action();
        });
        await run(() => writer.write(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength)));
        await run(() => writer.truncate(data.byteLength));
      },
      remove: async (path) => call(await entry(path), "remove"),
      async clean() {
        let dir;
        try {
          dir = await call(await base, "getDirectory", "extension/" + cache.slice(0, -1), { create: false });
        } catch (error) {
          if (Number(error.code) === 1) return;
          throw error;
        }
        await call(dir, "removeRecursively");
      }
    };
  }

  // apps/core/extension/hh武将/update.js
  var stage = (path) => cache + "stage/" + path;
  var backup = (index) => cache + "backup/" + index;
  var encode = (value) => new TextEncoder().encode(JSON.stringify(value));
  var decode = (data) => JSON.parse(new TextDecoder().decode(data));
  async function checkedWrite(fs, path, data) {
    checkSize(data.length, path);
    await fs.write(path, data);
    const saved = await fs.read(path);
    if (saved.length !== data.length || saved.some((byte, i) => byte !== data[i])) {
      throw new Error("写入校验失败：" + path);
    }
  }
  async function cleanup(fs) {
    try {
      await fs.clean();
    } catch (error) {
      console.warn("[hh武将] 清理更新缓存失败", error);
    }
  }
  async function recover(fs) {
    if (!await fs.exists(pending)) return false;
    const entries = decode(await fs.read(journal));
    if (!Array.isArray(entries) || !entries.length || new Set(entries.map((item) => item?.path)).size !== entries.length) {
      throw new Error("更新恢复记录损坏。");
    }
    const isSelf = entries.at(-1)?.path !== state;
    for (const [i, { path, id }] of entries.entries()) {
      if (isSelf ? !selfFiles.includes(path) : path !== state && !managed(path)) throw new Error("无效的恢复路径：" + path);
      if (id !== null && await blobId(await fs.read(backup(i))) !== id) throw new Error("备份校验失败：" + path);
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
    if (signal?.aborted) throw new Error("已取消更新。");
  }
  async function runBatch(items, signal, action) {
    let next = 0, failure;
    async function worker() {
      while (!failure && next < items.length) {
        try {
          checkCancel(signal);
          await action(items[next++]);
        } catch (error) {
          failure = error || new Error("文件操作失败。");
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
      const exists = await fs.exists(path);
      if (!exists || (isSelf || previous[path] !== id || path.endsWith(".js")) && await blobId(await fs.read(path)) !== id) {
        changed.push(path);
      }
      progress("检查", ++done, remote.files.size, path);
    });
    const current = new Set([...remote.files.keys()].map((path) => path.toLowerCase()));
    const files = {};
    let unchanged = true;
    for (const [path, id] of Object.entries(previous)) {
      checkCancel(signal);
      if (!managed(path)) continue;
      if (pack && !path.startsWith(pack + "/")) {
        files[path] = id;
        continue;
      }
      if (!remote.files.has(path)) unchanged = false;
      if (current.has(path.toLowerCase())) continue;
      if (await fs.exists(path) && await blobId(await fs.read(path)) === id) removed.push(path);
    }
    for (const [path, { id }] of remote.files) {
      files[path] = id;
      if (previous[path] !== id) unchanged = false;
    }
    return { changed, removed, files, current: isSelf || unchanged };
  }
  async function update(fs, options = {}) {
    selectedPacks(options.pack);
    return install(fs, options, false);
  }
  function updateSelf(fs, options = {}) {
    return install(fs, options, true);
  }
  async function install(fs, { fetcher = fetch, progress = () => {
  }, signal, pack, mobile }, isSelf) {
    await recover(fs);
    progress("连接", 0, 0, "");
    const remote = isSelf ? await latestSelf(fetcher, signal, mobile) : await latest(fetcher, signal, pack);
    const { changed, removed, files, current } = await plan(fs, remote, progress, signal, pack, isSelf);
    checkCancel(signal);
    const paths = [...changed, ...removed];
    if (!paths.length && current) return { count: 0, packs: 0 };
    await fs.clean();
    let done = 0;
    try {
      await runBatch(changed, signal, async (path) => {
        progress("下载", done, changed.length, path);
        const bytes = await download(remote, path, fetcher, signal);
        await checkedWrite(fs, stage(path), bytes);
        progress("下载", ++done, changed.length, path);
      });
      if (isSelf) {
        const infoPath = "hh武将/info.json";
        const info = decode(await fs.read(changed.includes(infoPath) ? stage(infoPath) : infoPath));
        if (info.name !== "hh武将" || !info.version) throw new Error("更新器版本信息无效。");
      }
      const entries = [];
      const targets = isSelf ? paths : [...paths, state];
      for (const path of targets) {
        checkCancel(signal);
        progress("备份", entries.length, targets.length, path);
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
      progress("安装", 0, paths.length, "");
      await checkedWrite(fs, pending, encode(true));
      done = 0;
      changed.sort((a, b) => Number(a.endsWith("/extension.js")) - Number(b.endsWith("/extension.js")));
      for (const path of changed) {
        const bytes = await fs.read(stage(path));
        if (await blobId(bytes) !== files[path]) throw new Error("暂存校验失败：" + path);
        await checkedWrite(fs, path, bytes);
        progress("安装", ++done, paths.length, path);
      }
      for (const path of removed) {
        await fs.remove(path);
        progress("安装", ++done, paths.length, path);
      }
      if (!isSelf) await checkedWrite(fs, state, encode(files));
      await fs.remove(pending);
    } catch (error) {
      try {
        if (!await recover(fs)) await cleanup(fs);
      } catch (recoveryError) {
        throw new Error("恢复未完成，请重新打开更新器重试。" + (recoveryError.message || recoveryError));
      }
      throw error;
    }
    await cleanup(fs);
    return { count: paths.length, packs: isSelf ? 0 : new Set(paths.map((path) => path.split("/")[0])).size };
  }
  async function registerPacks(lib, game2, pack) {
    const installed = lib.config.extensions;
    const added = selectedPacks(pack).filter((name) => !installed.includes(name));
    if (added.length) {
      for (const name of added) {
        const key = "extension_" + name + "_enable";
        if (typeof lib.config[key] !== "boolean") await game2.promises.saveConfig(key, false);
      }
      await game2.promises.saveConfig("extensions", installed.concat(added));
    }
    return added.length;
  }

  // apps/core/extension/hh武将/ui.js
  async function createExtension(lib, game2, _status, mobile) {
    const info = mobile?.info || await lib.init.promises.json(lib.assetURL + "extension/hh武将/info.json");
    if (!_status.importingExtension && game2.readFile) {
      try {
        if (await recover(createFiles(game2, lib))) {
          alert("已恢复上次更新前的文件，请重启游戏。");
          game2.reload();
        }
      } catch (error) {
        console.error("[hh武将] 恢复失败", error);
        alert("hh武将自动恢复失败，请在扩展菜单中重试更新。\n" + describe(error));
      }
    }
    let running = false;
    const action = (name, mode, pack) => ({
      name,
      clear: true,
      onclick() {
        if (running || document.getElementById("hhwj-update")) return false;
        running = true;
        showUpdater(lib, game2, _status, mobile, info.version, mode, pack, this).finally(() => {
          running = false;
        });
        return false;
      }
    });
    const config = {
      update_self: action("一键更新自身", "self"),
      update_packs: action("全部检查更新", "all"),
      pack_heading: { name: "<b>分包检查更新</b>", clear: true, nopointer: true, onclick() {
        return false;
      } }
    };
    for (const pack of packs) config["update_" + pack] = action(pack, "single", pack);
    return {
      name: "hh武将",
      editable: false,
      package: info,
      content() {
      },
      precontent() {
      },
      config
    };
  }
  function describe(error) {
    const reason = error?.target?.error || error;
    if (reason?.message) return reason.message;
    if (reason?.code === 10) return "存储空间不足。";
    return "文件操作失败，请检查游戏目录的读写权限和可用空间。";
  }
  function ensureStyle(lib, mobile) {
    if (document.getElementById("hhwj-style")) return;
    const style = document.createElement(mobile ? "style" : "link");
    style.id = "hhwj-style";
    if (mobile) style.textContent = mobile.css;
    else {
      style.rel = "stylesheet";
      style.href = lib.assetURL + "extension/hh武将/update.css";
    }
    document.head.appendChild(style);
  }
  async function showUpdater(lib, game2, _status, mobile, version, mode, pack, row) {
    ensureStyle(lib, mobile);
    const self = mode === "self";
    const label = self ? "hh武将" : pack || packs.length + " 个武将包";
    const controller = new AbortController();
    const panel = document.createElement(pack ? "span" : "dialog");
    const status = document.createElement(pack ? "span" : "p");
    status.setAttribute("role", "status");
    const actions = document.createElement(pack ? "span" : "footer");
    const bar = document.createElement("progress");
    bar.hidden = true;
    const button = (text, action) => {
      const node = document.createElement("button");
      node.type = "button";
      node.textContent = text;
      let pressed = false;
      node.onpointerdown = () => {
        pressed = true;
      };
      node.onpointercancel = () => {
        pressed = false;
      };
      node.onclick = (event) => {
        if (event.detail && !pressed) return;
        pressed = false;
        action();
      };
      actions.appendChild(node);
      return node;
    };
    const close = () => pack ? panel.remove() : panel.close();
    const cancel = button("取消", () => {
      controller.abort();
      cancel.disabled = true;
      status.textContent = "正在取消…";
    });
    status.textContent = "正在检查更新…";
    if (pack) {
      row.querySelector(".hhwj-inline")?.remove();
      panel.className = "hhwj-inline";
      panel.addEventListener("touchend", (event) => event.stopPropagation());
      panel.addEventListener("click", (event) => event.stopPropagation());
      panel.append(status, actions);
      row.appendChild(panel);
    } else {
      const paused = _status.paused2;
      panel.id = "hhwj-update";
      const title = document.createElement("h2");
      title.id = "hhwj-title";
      title.textContent = self ? "hh武将 · " + version : label;
      panel.setAttribute("aria-labelledby", title.id);
      panel.append(title, status, bar, actions);
      document.body.appendChild(panel);
      panel.addEventListener("cancel", (event) => {
        if (cancel.isConnected) {
          event.preventDefault();
          if (!cancel.disabled) cancel.click();
        }
      });
      panel.addEventListener("close", () => {
        panel.remove();
        if (!paused) game2.resume2?.();
      });
      panel.showModal();
      if (!paused) game2.pause2?.();
    }
    try {
      const install2 = self ? updateSelf : update;
      const result = await install2(createFiles(game2, lib), {
        pack,
        mobile: !!mobile,
        signal: controller.signal,
        progress(phase, done, total, path) {
          if (phase === "安装") cancel.disabled = true;
          if (!total || controller.signal.aborted) return;
          const count = "正在" + phase + " " + done + "/" + total;
          if (pack) {
            status.textContent = count;
            return;
          }
          bar.hidden = false;
          bar.max = total;
          bar.value = done;
          status.textContent = count + "\n" + path;
        }
      });
      const added = self ? 0 : await registerPacks(lib, game2, pack);
      actions.replaceChildren();
      if (pack) {
        status.textContent = result.count ? "已更新 " + result.count + " 个文件" : "已是最新";
        if (added) status.textContent += "，已导入";
      } else {
        status.textContent = result.count ? "已更新 " + (self ? label : result.packs + " 个武将包") + "，共 " + result.count + " 个文件。" : label + "已是最新版本。";
        if (added) status.textContent += "\n新导入 " + added + " 个包，可在扩展菜单中开启。";
      }
      if (result.count || added) {
        if (!pack) status.textContent += "\n重启游戏后生效。";
        button("重启游戏", () => game2.reload());
        button("稍后", close);
      } else if (!pack) button("关闭", close);
    } catch (error) {
      actions.replaceChildren();
      status.textContent = describe(error);
      button("关闭", close);
    } finally {
      bar.hidden = true;
    }
  }

  // apps/core/extension/hh武将/mobile-entry.js
  game.import("extension", async function(lib, game2, ui, get, ai, _status) {
    return createExtension(lib, game2, _status, { "info": { "name": "hh武将", "version": "1.1.1", "author": "jinyan438", "diskURL": "https://github.com/jinyan438/hhwujiang", "intro": "可更新 hh武将 自身，或按单包、全部更新 22 个武将包，保留各包开关。", "nopack": true }, "css": '#hhwj-update {\n	position: fixed;\n	inset: 0;\n	margin: auto;\n	width: min(23rem, 86vw);\n	max-height: 90vh;\n	overflow: auto;\n	padding: 1.5rem;\n	box-sizing: border-box;\n	border: 1px solid #b49763;\n	border-radius: 10px;\n	color: #fff4db;\n	background: #29241f;\n	text-align: center;\n	font: 16px/1.55 system-ui, sans-serif;\n	text-shadow: none;\n	box-shadow: 0 12px 50px #0009;\n}\n#hhwj-update::backdrop { background: #09070699; }\n#hhwj-update h2 { margin: 0; font-size: 22px; color: #fad999; }\n#hhwj-update p { white-space: pre-line; overflow-wrap: anywhere; margin: 1rem 0; }\n#hhwj-update progress { width: 100%; accent-color: #efc275; }\n#hhwj-update footer { display: flex; gap: 12px; justify-content: center; margin-top: 1.1rem; }\n#hhwj-update button,\n.hhwj-inline button {\n	padding: 0.4em 1.3em;\n	border: 1px solid #bc995c;\n	border-radius: 6px;\n	background: #604528;\n	cursor: pointer;\n	color: inherit;\n	font: inherit;\n}\n#hhwj-update button:enabled:hover, .hhwj-inline button:enabled:hover { background: #805a30; }\n#hhwj-update button:disabled, .hhwj-inline button:disabled { opacity: 0.55; cursor: wait; }\n#hhwj-update [hidden] { display: none; }\n.config > .hhwj-inline {\n	display: inline-flex;\n	flex-wrap: wrap;\n	align-items: center;\n	vertical-align: middle;\n	gap: 0.5em;\n	margin-left: 0.8em;\n	max-width: calc(100% - 1em);\n	font-size: 0.9em;\n	color: #fad999;\n}\n.hhwj-inline [role="status"] {\n	white-space: pre-line;\n	overflow-wrap: anywhere;\n	min-width: 0;\n}\n.hhwj-inline button { padding: 0.1em 0.6em; margin-right: 0.35em; line-height: 1.45; }\n#hhwj-update button:focus-visible, .hhwj-inline button:focus-visible { outline: 2px solid #ffe0a1; outline-offset: -3px; }\n@media (max-height: 440px) {\n	#hhwj-update { padding: 0.75rem 1rem; }\n	#hhwj-update footer { margin-top: 0.65rem; }\n}\n' });
  });
})();
