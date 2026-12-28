game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_sp4",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
        "h_jiakui":["male","wei",3,["h_tongqu","h_zhongzuo","h_wanlan"],[]],
        
        "h_yangbiao":["male","qun",3,["hzhaohan","hrangjie","hyizheng"],[]],
        "h_mb_zhangfen":["male","wu",4,["hmbquchong","hmbxunjie"],[]],
        "h_mb_caomao":["male","wei",3,["hmbqianlong","hmbweitong"],[]],
        "h_caohua":["female","wei",3,["hcaiyi","hguili"],[]],
        "h_xushao":["male","qun",3,["hhpingjian"],[]],
        "hh_dingshangwan":["female","wei",3,["holfudao","holfengyan"],[]],
        "hh_liuhong":["male","qun",4,["holchaozheng","holshenchong","holjulian"],[]],
        "hh_sunhanhua":["female","wu",3,["hscls_chongxu","hscls_miaojian","hscls_lianhua"],[]],},
        translate:{
        "h_jiakui":"贾逵",
        "h_yangbiao":"杨彪",
        "h_mb_zhangfen":"张奋",
        "h_mb_caomao":"曹髦",
        "h_caohua":"曹华",
        "h_xushao":"许劭",
        "hh_dingshangwan":"丁尚涴",
        "hh_liuhong":"刘宏",
        "hh_sunhanhua":"孙寒华",},
    },
    card:{
        card:{},
        translate:{},
        list:[],
    },
    skill:{
        skill:{
        
	hzhaohan: {
		audio: 2,
		trigger: { player: "phaseZhunbeiBegin" },
		forced: true,
		filter(event, player) {
			return player.phaseNumber < 8;
		},
		check(event, player) {
			return player.phaseNumber < 3;
		},
		logAudio(event, player) {
			const num = player.phaseNumber < 5 ? 1 : 2;
			return `zhaohan${num}.mp3`;
		},
		async content(event, trigger, player) {
			if (player.phaseNumber < 5) {
				await player.gainMaxHp();
				await player.recover();
			} else {
				await player.loseMaxHp();
			}
		},
	},
	hrangjie: {
		audio: 2,
		trigger: { player: "damageEnd" },
		getIndex(event) {
			return event.num;
		},
		async cost(event, trigger, player) {
			let choiceList = ["获得一张指定类型的牌"];
			if (player.canMoveCard()) {
				choiceList.push("移动场上的一张牌");
			}
			const result = await player
				.chooseControl("cancel2")
				.set("choiceList", choiceList)
				.set("prompt", get.prompt(event.skill))
				.set("ai", function () {
					var player = _status.event.player;
					if (player.canMoveCard(true)) {
						return 1;
					}
					return 0;
				})
				.forResult();
			event.result = {
				bool: result.control != "cancel2",
				cost_data: result.index,
			};
		},
		async content(event, trigger, player) {
			if (event.cost_data) {
				player.moveCard(true);
			} else {
				const result = await player
					.chooseControl("basic", "trick", "equip")
					.set("prompt", "选择获得一种类型的牌")
					.set("ai", function () {
						var player = _status.event.player;
						if (player.hp <= 3 && !player.countCards("h", { name: ["shan", "tao"] })) {
							return "basic";
						}
						if (player.countCards("he", { type: "equip" }) < 2) {
							return "equip";
						}
						return "trick";
					})
					.forResult();
				const card = get.cardPile(function (card) {
					return get.type(card, "trick") == result.control;
				});
				if (card) {
					await player.gain(card, "gain2", "log");
				}
			}
			await player.draw();
		},
		ai: {
			maixie: true,
			maixie_hp: true,
			effect: {
				target(card, player, target) {
					if (get.tag(card, "damage")) {
						if (player.hasSkillTag("jueqing", false, target)) {
							return [1, -2];
						}
						if (!target.hasFriend()) {
							return;
						}
						var num = 1;
						if (get.attitude(player, target) > 0) {
							if (player.needsToDiscard()) {
								num = 0.7;
							} else {
								num = 0.5;
							}
						}
						if (target.hp >= 4) {
							return [1, num * 2];
						}
						if (target.hp == 3) {
							return [1, num * 1.5];
						}
						if (target.hp == 2) {
							return [1, num * 0.5];
						}
					}
				},
			},
		},
	},
	hyizheng: {
		audio: 2,
		enable: "phaseUse",
		usable: 1,
		filter(event, player) {
			return game.hasPlayer(current => get.info("hyizheng").filterTarget(null, player, current));
		},
		filterTarget(card, player, current) {
			return current.hp <= player.hp && player.canCompare(current);
		},
		async content(event, trigger, player) {
			const { target } = event;
			const result = await player.chooseToCompare(target).forResult();
			if (result?.bool) {
				target.skip("phaseDraw");
				target.addTempSkill(event.name + "_mark", { player: "phaseDrawSkipped" });
			} else {
				await player.loseMaxHp();
			}
		},
		ai: {
			order: 1,
			result: {
				player: (player, target) => {
					let hs = player.getCards("h").sort(function (a, b) {
						return get.number(b) - get.number(a);
					});
					if (!hs.length) {
						return 0;
					}
					let a = get.number(hs[0]),
						b = 4;
					if (player.getDamagedHp()) {
						b = 2;
					}
					return -b * (1 - Math.pow((a - 1) / 13, target.countCards("h")));
				},
				target: (player, target) => {
					if (target.skipList.includes("phaseDraw") || target.hasSkill("pingkou") || target.hasSkill("xinpingkou")) {
						return 0;
					}
					let hs = player.getCards("h").sort(function (a, b) {
						return get.number(b) - get.number(a);
					});
					if (!hs.length) {
						return 0;
					}
					return -Math.pow((get.number(hs[0]) - 1) / 13, target.countCards("h")) * 2;
				},
			},
		},
		subSkill: {
			mark: {
				charlotte: true,
				mark: true,
				intro: { content: "跳过下回合的摸牌阶段" },
			},
		},
	},
	hmbquchong: {
		audio: 2,
		trigger: { player: "phaseUseBegin" },
		filter(event, player) {
			if (
				!game.hasPlayer(target => {
					return target.hasCard(card => card.name.startsWith("dagongche_"), "e");
				})
			) {
				const num = player.getAllHistory("custom", evt => evt.name == "hmbquchong").length;
				const list = /*get.mode() == "identity" ? [0, 5, 10, 10] : */ [0, 2, 5, 5];
				return num < 4 && player.countMark("hmbquchong") >= list[num];
			}
			return player.canMoveCard(
				null,
				true,
				game.filterPlayer(target => {
					return target.hasCard(card => card.name.startsWith("dagongche_"), "e");
				}),
				(card, player) => {
					return card.name.startsWith("dagongche_");
				},
				"canReplace"
			);
		},
		mod: {
			aiValue(player, card, num) {
				if (!player.countCards(cardx => cardx.name.startsWith("dagongche_"), "e")) {
					return num;
				}
				if (card.name.startsWith("dagongche_")) {
					return num;
				}
				if (get.type(card) == "equip" && num > 0) {
					return 0.3;
				}
			},
		},
		locked: false,
		direct: true,
		logAudio: index => (typeof index === "number" ? "hmbquchong" + index + ".mp3" : 4),
		async content(event, trigger, player) {
			if (
				game.hasPlayer(target => {
					return target.hasCard(card => card.name.startsWith("dagongche_"), "e");
				})
			) {
				await player
					.moveCard(
						get.prompt("hmbquchong"),
						"移动场上的一张【大攻车】",
						(card, player) => {
							return card.name.startsWith("dagongche_");
						},
						game.filterPlayer(target => {
							return target.hasCard(card => card.name.startsWith("dagongche_"), "e");
						}),
						"canReplace"
					)
					.set("nojudge", true)
					.set("logSkill", ["hmbquchong", null, null, null, [4]]);
			} else {
				const numbers = Array.from({ length: 13 }).map((_, i) => get.strNumber(i + 1));
				const list = /*get.mode() == "identity" ? [0, 5, 10, 10] : */ [0, 2, 5, 5];
				const costMark = list[player.getAllHistory("custom", evt => evt.name == "hmbquchong").length];
				const result = await player
					.chooseButton(
						[
							"###" + get.prompt("hmbquchong") + '###<div class="text center">消耗' + parseFloat(costMark) + "点铸造值，制造任意花色和点数的【大攻车·攻】或【大攻车·守】</div>",
							[["dagongche_attack", "dagongche_defend"].map(i => [i, get.translation(i)]), "tdnodes"],
							[
								lib.suit
									.slice()
									.reverse()
									.map(i => [i, get.translation(i)]),
								"tdnodes",
							],
							[numbers, "tdnodes"],
						],
						3
					)
					.set("filterButton", button => {
						return !ui.selected.buttons.some(but => {
							return [["dagongche_attack", "dagongche_defend"], lib.suit, get.event().numbers].some(list => list.includes(but.link) && list.includes(button.link));
						});
					})
					.set("numbers", numbers)
					.set("ai", () => 1 + Math.random())
					.forResult(); //插眼，PZ157
				if (result.bool) {
					const equips = result.links.sort((a, b) => {
						return lib.suit.includes(a) + (numbers.includes(a) ? 2 : 0) - (lib.suit.includes(b) + (numbers.includes(b) ? 2 : 0));
					});
					const card = game.createCard(equips[0], equips[1], get.numString(equips[2]));
					if (!card.storage) {
						card.storage = {};
					}
					if (typeof card.storage.hmbquchong != "number") {
						card.storage.hmbquchong = card.name == "dagongche_attack" ? 2 : 3;
					}
					lib.skill.hmbquchong.broadcast(card);
					const resultx = await player
						.chooseTarget("令一名角色获得" + get.translation(card) + "并使用之", true)
						.set("ai", target => {
							const player = get.event().player,
								att = get.attitude(player, target);
							if (!target.canEquip(get.event().card)) {
								return att;
							}
							return att * (2.5 - target.countCards("e"));
						})
						.set("card", card)
						.forResult();
					if (resultx.bool) {
						const target = resultx.targets[0];
						player.logSkill("hmbquchong", target, null, null, [card.name == "dagongche_attack" ? 3 : 2]);
						if (costMark > 0) {
							player.removeMark("hmbquchong", costMark);
						}
						player.getHistory("custom").push({ name: "hmbquchong" });
						await target.gain(card, "gain2");
						if (get.position(card) == "h" && get.owner(card) == target && target.hasUseTarget(card)) {
							await target.chooseUseTarget(card, "nopopup", false, true);
						}
					}
				}
			}
		},
		broadcast(card) {
			game.broadcast(
				(card, storage) => {
					card.storage = storage;
				},
				card,
				card.storage
			);
		},
		marktext: "铸",
		intro: {
			name: "铸造点",
			content: "当前拥有#铸造点",
		},
		group: ["mbquchong_recast", "mbquchong_remove"],
		derivation: ["dagongche_attack", "dagongche_defend"],
		subSkill: {
			recast: {
				audio: 2,
				inherit: "drlt_huairou",
			},
			remove: {
				audio: 2,
				trigger: { global: "phaseEnd" },
				filter(event, player) {
					return get.discardPile(i => get.type(i, false) == "equip");
				},
				forced: true,
				locked: false,
				async content(event, trigger, player) {
					const cards = Array.from(ui.discardPile.childNodes).filter(i => get.type(i, false) == "equip");
					await game.cardsGotoSpecial(cards);
					await player.showCards(cards, get.translation(player) + "发动了【渠冲】");
					game.log(cards, "被移出了游戏");
					player.addMark("hmbquchong", cards.length);
				},
			},
			effect: {
				equipSkill: true,
				trigger: {
					player: ["loseBefore", "mbquchongOnRemove", "equipBefore", "equipAfter"],
				},
				filter(event, player, name) {
					if (name == "mbquchongOnRemove") {
						return player.hasCard(card => card.name.startsWith("dagongche_") && card.storage?.hmbquchong <= 0, "e");
					}
					if (event.name == "equip") {
						if (name == "equipBefore") {
							return true;
						}
						if (!event.card.name.startsWith("dagongche_")) {
							return false;
						}
						return player.hasCard(card => {
							return !event.cards.includes(card) && lib.filter.cardDiscardable(card, player);
						}, "e");
					}
					if (event.getParent(2).name == "disableEquip") {
						return false;
					}
					if (event.getParent(3).name == "hmbquchong" || event.getParent(3).name == "mbquchong_recast") {
						return false;
					}
					return player.hasCard(card => {
						if (!event.cards.includes(card)) {
							return false;
						}
						return card.name.startsWith("dagongche_") && card.storage?.hmbquchong > 0;
					}, "e");
				},
				forced: true,
				async content(event, trigger, player) {
					if (event.triggername == "mbquchongOnRemove") {
						const cards = player.getCards("e", card => card.name.startsWith("dagongche_") && card.storage?.hmbquchong <= 0);
						await player.lose(cards, ui.special);
						for (const card of cards) {
							card.fix();
							card.remove();
							card.destroyed = true;
						}
						game.log(cards, "被移出了游戏");
					} else if (trigger.name == "equip") {
						if (event.triggername == "equipBefore") {
							trigger.cancel();
						} else {
							await player.discard(
								player.getCards("e", card => {
									return !trigger.cards.includes(card) && lib.filter.cardDiscardable(card, player);
								})
							);
						}
					} else {
						const cards = player.getCards("e", card => {
							if (!trigger.cards.includes(card)) {
								return false;
							}
							return card.name.startsWith("dagongche_") && card.storage?.hmbquchong > 0;
						});
						trigger.cards.removeArray(cards);
						for (const card of cards) {
							card.storage.hmbquchong--;
							game.log(card, "减少了", "#y1点", "#g耐久值");
							lib.skill.hmbquchong.broadcast(card);
						}
						await event.trigger("mbquchongOnRemove");
					}
				},
				ai: {
					effect: {
						target(card, player, target) {
							if (!target.hasCard(card => card.name.startsWith("dagongche_"), "e")) {
								return;
							}
							if (player == target && get.type(card) == "equip") {
								return 0;
							}
						},
					},
				},
			},
		},
	},
	hmbxunjie: {
		audio: 2,
		trigger: { player: "damageBegin4" },
		filter(event, player) {
			if (!event.source || event.source.getHp() <= player.getHp()) {
				return false;
			}
			return !game.hasPlayer(target => {
				return target.hasCard(card => card.name.startsWith("dagongche_"), "e");
			});
		},
		forced: true,
		logTarget: "source",
		async content(event, trigger, player) {
			const result = await player
				.judge(card => {
					return get.color(card) == "red" ? 2 : -2;
				})
				.set("judge2", result => Boolean(result.bool))
				.forResult();
			if (result.color == "red") {
				trigger.num--;
			}
		},
		ai: {
			combo: "mbquchong",
			effect: {
				target(card, player, target) {
					if (
						player.getHp() <= target.getHp() ||
						game.hasPlayer(current => {
							return current.hasCard(card => card.name.startsWith("dagongche_"), "e");
						})
					) {
						return;
					}
					if (player.hasSkillTag("jueqing", false, target)) {
						return;
					}
					const num = get.tag(card, "damage");
					if (num) {
						if (num > 1) {
							return 0.55;
						}
						return 0.05;
					}
				},
			},
		},
	},
	hmbqianlong: {
		audio: 2,
		persevereSkill: true,
		trigger: {
			player: ["hmbqianlong_beginAfter", "hmbqianlong_addAfter", "hmbweitongAfter"],
		},
		filter(event, player) {
			let skills = [];
			let current = player.additionalSkills?.hmbqianlong?.length ?? 0;
			let target = player.countMark("hmbqianlong") == lib.skill.hmbqianlong.maxMarkCount ? lib.skill.hmbqianlong.derivation.length : Math.floor(player.countMark("hmbqianlong") / 25);
			return target > current;
		},
		forced: true,
		popup: false,
		locked: false,
		beginMarkCount: 20,
		maxMarkCount: 99,
		derivation: ["hmbcmqingzheng", "hmbcmjiushi", "hmbcmfangzhu", "hmbjuejin"],
		addMark(player, num) {
			num = Math.min(num, lib.skill.hmbqianlong.maxMarkCount - player.countMark("hmbqianlong"));
			player.addMark("hmbqianlong", num);
		},
		group: ["hmbqianlong_begin", "hmbqianlong_add", "hmbqianlong_die"],
		async content(event, trigger, player) {
			const derivation = lib.skill.hmbqianlong.derivation,
				skills = player.countMark("hmbqianlong") == lib.skill.hmbqianlong.maxMarkCount ? derivation : derivation.slice(0, Math.floor(player.countMark("hmbqianlong") / 25));
			player.addAdditionalSkill("hmbqianlong", skills);
		},
		marktext: "道",
		intro: {
			name: "道心(潜龙)",
			name2: "道心",
			content: "当前道心数为#",
		},
		subSkill: {
			begin: {
				audio: 2,
				persevereSkill: true,
				trigger: {
					global: "phaseBefore",
					player: "enterGame",
				},
				filter(event, player) {
					return event.name != "phase" || game.phaseNumber == 0;
				},
				forced: true,
				locked: false,
				async content(event, trigger, player) {
					const num = game.hasPlayer(current => {
						return current !== player && current.group === "wei" && player.hasZhuSkill("hmbweitong", current);
					})
						? 60
						: lib.skill.hmbqianlong.beginMarkCount;
					lib.skill.hmbqianlong.addMark(player, num);
				},
			},
			add: {
				audio: 2,
				persevereSkill: true,
				trigger: {
					player: ["gainAfter", "damageEnd"],
					source: "damageSource",
					global: "loseAsyncAfter",
				},
				filter(event, player) {
					if (player.countMark("hmbqianlong") >= lib.skill.hmbqianlong.maxMarkCount) {
						return false;
					}
					if (event.name === "damage") {
						return event.num > 0;
					}
					return event.getg(player).length > 0;
				},
				getIndex(event, player, triggername) {
					if (event.name === "damage") {
						return event.num;
					}
					return 1;
				},
				forced: true,
				locked: false,
				async content(event, trigger, player) {
					let toAdd = 5 * (1 + (trigger.name === "damage") + (event.triggername === "damageSource"));
					lib.skill.hmbqianlong.addMark(player, toAdd);
				},
			},
			die: {
				trigger: {
					player: "dieBefore",
				},
				charlotte: true,
				firstDo: true,
				forced: true,
				popup: false,
				forceDie: true,
				async content(event, trigger, player) {
					player.changeSkin({ characterName: "mb_caomao" }, "mb_caomao_dead");
				},
			},
		},
	},
	hmbweitong: {
		audio: 2,
		persevereSkill: true,
		zhuSkill: true,
		trigger: {
			player: "hmbqianlong_beginBegin",
		},
		forced: true,
		locked: false,
		content() {},
		ai: {
			combo: "hmbqianlong",
		},
	},
	hmbcmqingzheng: {
		audio: false,
		persevereSkill: true,
		trigger: { player: "phaseUseBegin" },
		filter(event, player) {
			return player.countCards("h") > 0 && game.hasPlayer(current => current != player && current.countCards("h") > 0);
		},
		direct: true,
		content() {
			"step 0";
			var prompt = "###" + get.prompt("hmbcmqingzheng") + "###弃置一种花色的所有手牌";
			var next = player.chooseButton([prompt, [lib.suit.map(i => ["", "", "lukai_" + i]), "vcard"]], [1, 1]);
			next.set("filterButton", button => {
				var player = _status.event.player;
				var suit = button.link[2].slice(6);
				var cards = player.getCards("h", { suit: suit });
				return cards.length > 0 && cards.every(card => lib.filter.cardDiscardable(card, player, "hmbcmqingzheng"));
			});
			next.set("ai", button => {
				var player = _status.event.player;
				var cards = player.getCards("h", { suit: button.link[2].slice(6) });
				return 15 - cards.map(i => get.value(i)).reduce((p, c) => p + c, 0);
			});
			"step 1";
			if (result.bool) {
				var suits = result.links.map(i => i[2].slice(6));
				var cards = player.getCards("h", card => suits.includes(get.suit(card, player)));
				event.cards = cards;
				if (!cards.length) {
					event.finish();
				} else {
					player.chooseTarget("清正：观看一名其他角色的手牌并弃置其中一种花色的所有牌", (card, player, target) => {
						return target != player && target.countCards("h");
					}).set("ai", target => {
						var player = _status.event.player,
							att = get.attitude(player, target);
						if (att >= 0) {
							return 0;
						}
						return 1 - att / 2 + Math.sqrt(target.countCards("h"));
					});
				}
			} else {
				event.finish();
			}
			"step 2";
			if (result.bool) {
				var target = result.targets[0];
				event.target = target;
				player.logSkill("hmbcmqingzheng", target);
				player.discard(cards);
				var list = lib.suit
					.slice()
					.reverse()
					.concat("none")
					.filter(i => target.hasCard({ suit: i }, "h"));
				event.videoId = lib.status.videoId++;
				function createDialog(target, id) {
					var dialog = ui.create.dialog("清正：弃置" + get.translation(target) + "一种花色的所有牌");
					dialog.addNewRow({ item: get.translation("heart"), retio: 1 }, { item: target.getCards("h", { suit: "heart" }), ratio: 3 }, { item: get.translation("diamond"), retio: 1 }, { item: target.getCards("h", { suit: "diamond" }), ratio: 3 });
					dialog.addNewRow({ item: get.translation("spade"), retio: 1 }, { item: target.getCards("h", { suit: "spade" }), ratio: 3 }, { item: get.translation("club"), retio: 1 }, { item: target.getCards("h", { suit: "club" }), ratio: 3 });
					if (target.hasCard({ suit: "none" }, "h")) {
						dialog.classList.add("fullheight");
						dialog.addNewRow({ item: get.translation("none"), retio: 1 }, { item: target.getCards("h", { suit: "none" }), ratio: 8 });
					}
					dialog.css({ height: "60%" });
					dialog.videoId = id;
				}
				if (event.isMine()) {
					createDialog(target, event.videoId);
				} else if (player.isOnline2()) {
					player.send(createDialog, target, event.videoId);
				}
				if (list.length) {
					player
						.chooseControl(list)
						.set("dialog", get.idDialog(event.videoId))
						.set("ai", () => {
							return _status.event.control;
						})
						.set(
							"control",
							(() => {
								var getv = cards => cards.map(i => get.value(i)).reduce((p, c) => p + c, 0);
								return list.sort((a, b) => {
									return getv(target.getCards("h", { suit: b })) - getv(target.getCards("h", { suit: a }));
								})[0];
							})()
						);
				}
			} else {
				event.finish();
			}
			"step 3";
			game.broadcastAll("closeDialog", event.videoId);
			var cards2 = target.getCards("h", { suit: result.control });
			event.cards2 = cards2;
			target.modedDiscard(cards2, player);
			"step 4";
			if (event.cards2.length < cards.length) {
				target.damage(player);
			}
		},
	},
	hmbcmjiushi: {
		audio: false,
		inherit: "rejiushi",
		persevereSkill: true,
		group: ["hmbcmjiushi_use", "hmbcmjiushi_turnback", "hmbcmjiushi_gain"],
		subSkill: {
			use: {
				hiddenCard(player, name) {
					if (name == "jiu") {
						return !player.isTurnedOver();
					}
					return false;
				},
				audio: false,
				enable: "chooseToUse",
				filter(event, player) {
					if (player.classList.contains("turnedover")) {
						return false;
					}
					return event.filterCard({ name: "jiu", isCard: true }, player, event);
				},
				async content(event, trigger, player) {
					if (_status.event.getParent(2).type == "dying") {
						event.dying = player;
						event.type = "dying";
					}
					await player.turnOver();
					await player.useCard({ name: "jiu", isCard: true }, player);
				},
				ai: {
					save: true,
					skillTagFilter(player, tag, arg) {
						return !player.isTurnedOver() && _status.event?.dying == player;
					},
					order: 5,
					result: {
						player(player) {
							if (_status.event.parent.name == "phaseUse") {
								if (player.countCards("h", "jiu") > 0) {
									return 0;
								}
								if (player.getEquip("zhuge") && player.countCards("h", "sha") > 1) {
									return 0;
								}
								if (!player.countCards("h", "sha")) {
									return 0;
								}
								var targets = [];
								var target;
								var players = game.filterPlayer();
								for (var i = 0; i < players.length; i++) {
									if (get.attitude(player, players[i]) < 0) {
										if (player.canUse("sha", players[i], true, true)) {
											targets.push(players[i]);
										}
									}
								}
								if (targets.length) {
									target = targets[0];
								} else {
									return 0;
								}
								var num = get.effect(target, { name: "sha" }, player, player);
								for (var i = 1; i < targets.length; i++) {
									var num2 = get.effect(targets[i], { name: "sha" }, player, player);
									if (num2 > num) {
										target = targets[i];
										num = num2;
									}
								}
								if (num <= 0) {
									return 0;
								}
								var e2 = target.getEquip(2);
								if (e2) {
									if (e2.name == "tengjia") {
										if (!player.countCards("h", { name: "sha", nature: "fire" }) && !player.getEquip("zhuque")) {
											return 0;
										}
									}
									if (e2.name == "renwang") {
										if (!player.countCards("h", { name: "sha", color: "red" })) {
											return 0;
										}
									}
									if (e2.name == "baiyin") {
										return 0;
									}
								}
								if (player.getEquip("guanshi") && player.countCards("he") > 2) {
									return 1;
								}
								return target.countCards("h") > 3 ? 0 : 1;
							}
							if (player == _status.event.dying || player.isTurnedOver()) {
								return 3;
							}
						},
					},
					effect: {
						target(card, player, target) {
							if (target.isTurnedOver()) {
								if (get.tag(card, "damage")) {
									if (player.hasSkillTag("jueqing", false, target)) {
										return [1, -2];
									}
									if (target.hp == 1) {
										return;
									}
									return [1, target.countCards("h") / 2];
								}
							}
						},
					},
				},
			},
			turnback: {
				audio: false,
				persevereSkill: true,
				trigger: { player: "damageEnd" },
				check(event, player) {
					return player.isTurnedOver();
				},
				filter(event, player) {
					if (
						player.hasHistory("useCard", evt => {
							if (evt.card.name != "jiu" || evt.getParent().name != "hmbcmjiushi_use") {
								return false;
							}
							return evt.getParent("damage", true) == event;
						})
					) {
						return false;
					}
					return player.isTurnedOver();
				},
				prompt(event, player) {
					return "是否发动【酒诗】，将武将牌翻面？";
				},
				content() {
					player.turnOver();
				},
			},
			gain: {
				audio: false,
				persevereSkill: true,
				trigger: { player: "turnOverAfter" },
				frequent: true,
				prompt: "是否发动【酒诗】，获得牌堆中的一张锦囊牌？",
				content() {
					var card = get.cardPile2(function (card) {
						return get.type2(card) == "trick";
					});
					if (card) {
						player.gain(card, "draw");
					}
				},
			},
		},
	},
	hmbcmfangzhu: {
		audio: false,
		persevereSkill: true,
		inherit: "sbfangzhu",
		filter(event, player) {
			const target = player.storage.hmbcmfangzhu;
			return game.hasPlayer(current => current !== player && (target ? target != current : true));
		},
		usable: 1,
		chooseButton: {
			dialog() {
				const dialog = ui.create.dialog("放逐：令一名其他角色...", "hidden");
				dialog.add([
					[
						[1, "不能使用手牌中的非锦囊牌直到其回合结束"],
						[2, "非Charlotte技能失效直到其回合结束"],
					],
					"textbutton",
				]);
				return dialog;
			},
			check(button) {
				const player = get.player();
				if (button.link === 2) {
					if (
						game.hasPlayer(target => {
							if (target.hasSkill("hmbcmfangzhu_ban") || target.hasSkill("fengyin") || target.hasSkill("baiban")) {
								return false;
							}
							return (
								get.attitude(player, target) < 0 &&
								["name", "name1", "name2"]
									.map(name => {
										if (target[name] && (name != "name1" || target.name != target.name1)) {
											if (get.character(target[name])) {
												return get.rank(target[name], true);
											}
										}
										return 0;
									})
									.reduce((p, c) => {
										return p + c;
									}, 0) > 5
							);
						})
					) {
						return 6;
					}
				}
				return button.link === 1 ? 1 : 0;
			},
			backup(links, player) {
				return {
					num: links[0],
					audio: false,
					filterCard: () => false,
					selectCard: -1,
					filterTarget(card, player, target) {
						if (target == player) {
							return false;
						}
						const num = lib.skill.hmbcmfangzhu_backup.num,
							storage = target.getStorage("hmbcmfangzhu_ban"),
							targetx = player.storage.hmbcmfangzhu;
						if (target == targetx) {
							return false;
						}
						return num != 1 || !storage.length;
					},
					async content(event, trigger, player) {
						const target = event.target;
						const num = lib.skill.hmbcmfangzhu_backup.num;
						player.storage.hmbcmfangzhu = target;
						let evt = event.getParent("phaseUse", true);
						if (evt) {
							evt.fangzhuUsed = true;
						}
						player
							.when("phaseUseEnd")
							.filter(evtx => !evtx.fangzhuUsed)
							.step(async () => {
								player.storage.hmbcmfangzhu = player;
							});
						switch (num) {
							case 1:
								target.addTempSkill("hmbcmfangzhu_ban", { player: "phaseEnd" });
								target.markAuto("hmbcmfangzhu_ban", ["trick"]);
								lib.skill.hmbcmfangzhu_ban.init(target, "hmbcmfangzhu_ban");
								break;
							case 2:
								target.addTempSkill("hmbcmfangzhu_baiban", { player: "phaseEnd" });
								break;
						}
					},
					ai: {
						result: {
							target(player, target) {
								switch (lib.skill.hmbcmfangzhu_backup.num) {
									case 1:
										return -target.countCards("h", card => get.type(card) != "trick") - 1;
									case 2:
										return -target.getSkills(null, null, false).reduce((sum, skill) => {
											return sum + Math.max(get.skillRank(skill, "out"), get.skillRank(skill, "in"));
										}, 0);
								}
							},
						},
					},
				};
			},
			prompt(links, player) {
				const str = "###放逐###";
				switch (links[0]) {
					case 1:
						return str + "令一名其他角色不能使用手牌中的非锦囊牌直到其回合结束";
					case 2:
						return str + "令一名其他角色的非Charlotte技能失效直到其回合结束";
				}
			},
		},
		ai: {
			order: 10,
			result: {
				player(player) {
					return game.hasPlayer(current => get.attitude(player, current) < 0) ? 1 : 0;
				},
			},
		},
		subSkill: {
			backup: {},
			baiban: {
				init(player, skill) {
					player.addSkillBlocker(skill);
					player.addTip(skill, "放逐 技能失效");
				},
				onremove(player, skill) {
					player.removeSkillBlocker(skill);
					player.removeTip(skill);
				},
				inherit: "baiban",
				marktext: "逐",
			},
			ban: {
				init(player, skill) {
					let storage = player.getStorage(skill);
					if (storage.length) {
						player.addTip(skill, "放逐 限" + (storage.length === 1 ? get.translation(storage[0])[0] : "手牌"));
					}
				},
				onremove(player, skill) {
					player.removeTip(skill);
					delete player.storage[skill];
				},
				charlotte: true,
				mark: true,
				marktext: "禁",
				intro: {
					markcount: () => 0,
					content(storage) {
						if (storage.length > 1) {
							return "不能使用手牌";
						}
						return "不能使用手牌中的非" + get.translation(storage[0]) + "牌";
					},
				},
				mod: {
					cardEnabled(card, player) {
						const storage = player.getStorage("hmbcmfangzhu_ban");
						const hs = player.getCards("h"),
							cards = [card];
						if (Array.isArray(card.cards)) {
							cards.addArray(card.cards);
						}
						if (cards.containsSome(...hs) && !storage.includes(get.type2(card))) {
							return false;
						}
					},
					cardSavable(card, player) {
						const storage = player.getStorage("hmbcmfangzhu_ban");
						const hs = player.getCards("h"),
							cards = [card];
						if (Array.isArray(card.cards)) {
							cards.addArray(card.cards);
						}
						if (cards.containsSome(...hs) && !storage.includes(get.type2(card))) {
							return false;
						}
					},
				},
			},
		},
	},
	hmbjuejin: {
		audio: false,
		persevereSkill: true,
		enable: "phaseUse",
		limited: true,
		skillAnimation: true,
		animationColor: "thunder",
		filterCard: () => false,
		selectCard: [-1, -2],
		filterTarget: true,
		selectTarget: -1,
		multiline: true,
		async contentBefore(event, trigger, player) {
			game.broadcastAll(() => {
				_status.tempMusic = "effect_caomaoBJM";
				game.playBackgroundMusic();
			});
			player.changeSkin({ characterName: "mb_caomao" }, "mb_caomao_shadow");
			player.awakenSkill(event.skill);
		},
		async content(event, trigger, player) {
			const target = event.target;
			let delt = target.getHp() - 1,
				num = Math.abs(delt);
			if (delt != 0) {
				if (delt > 0) {
					const next = target.changeHp(-delt);
					next._triggered = null;
					await next;
				} else {
					num = 1 - target.getHp(true);
					await target.recover(num);
				}
			}
			if (delt > 0) {
				await target.changeHujia(num + (player == target ? 2 : 0), null, true);
			} else if (player == target) {
				await target.changeHujia(2, null, true);
			}
		},
		async contentAfter(event, trigger, player) {
			game.addGlobalSkill("hmbjuejin_xiangsicunwei");
			player.$fullscreenpop("向死存魏！", "thunder");
			const cards = ["cardPile", "discardPile"].map(pos => Array.from(ui[pos].childNodes)).flat();
			const filter = card => ["shan", "tao", "jiu"].includes(card.name);
			const cardx = cards.filter(filter);
			if (cardx.length) {
				await game.cardsGotoSpecial(cardx);
				game.log(cardx, "被移出了游戏");
			}
			for (const target of game.filterPlayer()) {
				const sishis = target.getCards("hej", filter);
				if (sishis.length) {
					target.$throw(sishis);
					game.log(sishis, "被移出了游戏");
					await target.lose(sishis, ui.special);
				}
			}
		},
		ai: {
			order: 0.1,
			result: {
				player(player) {
					let eff = 1;
					game.countPlayer(current => {
						const att = get.attitude(player, current),
							num = Math.abs(current.getHp(true) - 1);
						const delt = Math.max(0, num + current.hujia - 5);
						eff -= att * delt;
					});
					return eff > 0 ? 1 : 0;
				},
			},
		},
		subSkill: {
			xiangsicunwei: {
				trigger: { global: ["loseAfter", "equipAfter", "loseAsyncAfter", "cardsDiscardAfter"] },
				forced: true,
				silent: true,
				firstDo: true,
				filter(event, player) {
					const nameList = ["shan", "tao", "jiu"];
					return event.getd().some(card => {
						return nameList.includes(get.name(card, false)) && get.position(card, true) === "d";
					});
				},
				async content(event, trigger, player) {
					const nameList = ["shan", "tao", "jiu"];
					const cards = trigger.getd().filter(card => {
						return nameList.includes(get.name(card, false)) && get.position(card, true) === "d";
					});
					await game.cardsGotoSpecial(cards);
					game.log(cards, "被移出了游戏");
				},
			},
		},
	},
	hcaiyi: {
        audio: 2,
        zhuanhuanji: true,
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        onremove: function (player) {
            delete player.storage.hcaiyi;
            delete player.storage.hcaiyi_info;
        },
        filter: function (event, player) {
            if (player.storage.hcaiyi_info) {
                if (player.storage.hcaiyi_info[player.storage.hcaiyi ? 1 : 0].length >= 4) return false;
            }
            return true;
        },
        choices: [
            ["回复X点体力", "摸X张牌", "复原武将牌", "随机执行一个已经移除过的选项"],
            ["受到X点伤害", "弃置X张牌", "翻面并横置", "随机执行一个已经移除过的选项"],
        ],
        filterx: [
            [player => player.isDamaged(), () => true, player => player.isTurnedOver() || player.isLinked(), () => true],
            [
                () => true,
                player =>
                    player.hasCard(function (card) {
                        return lib.filter.cardDiscardable(card, player, "hcaiyi");
                    }, "he"),
                player => !player.isTurnedOver() || !player.isLinked(),
                () => true,
            ],
        ],
        content: function () {
            "step 0";
            if (!player.storage.hcaiyi_info) player.storage.hcaiyi_info = [[], []];
            var index = player.storage.hcaiyi ? 1 : 0;
            event.index = index;
            var list = player.storage.hcaiyi_info[index],
                choices = lib.skill.hcaiyi.choices[index],
                numbers = ["⒈", "；⒉", "；⒊", "；⒋"];
            event.num = 4 - list.length;
            var str = "令一名角色选择执行其中一项：";
            for (var i = 0; i < 4; i++) {
                if (list.includes(i)) continue;
                if (i == 3 && !list.length) continue;
                str += numbers.shift();
                str += choices[i];
            }
            str += "。";
            str = str.replace(/X/g, get.cnNumber(event.num));
            player.chooseTarget(get.prompt("hcaiyi") + "（当前状态：" + (index ? "阳" : "阴") + "）", str).set("ai", function (target) {
                var player = _status.event.player;
                return (player.storage.hcaiyi ? -1 : 1) * get.attitude(player, target);
            });
            "step 1";
            if (result.bool) {
                var target = result.targets[0];
                event.target = target;
                player.logSkill("hcaiyi", target);
                player.changeZhuanhuanji("hcaiyi");
                event.goto(event.index == 1 ? 5 : 2);
            } else event.finish();
            "step 2";
            var list = [],
                str = get.cnNumber(num);
            var choiceList = ["回复" + str + "点体力。", "摸" + str + "张牌。", "将武将牌翻至正面且重置。", "随机执行一个已经被移除的选项。"];
            var storage = player.storage.hcaiyi_info[event.index];
            for (var i = 0; i < 4; i++) {
                if (storage.includes(i)) {
                    choiceList[i] = '<span style="text-decoration:line-through; opacity:0.5; ">' + choiceList[i] + "</span>";
                } else if (!lib.skill.hcaiyi.filterx[event.index][i](target) || (i == 3 && !storage.length)) {
                    choiceList[i] = '<span style="opacity:0.5;">' + choiceList[i] + "</span>";
                } else list.push("选项" + get.cnNumber(i + 1, true));
            }
            if (!list.length) {
                event.finish();
                return;
            }
            target
                .chooseControl(list)
                .set("choiceList", choiceList)
                .set("ai", function () {
                    var evt = _status.event,
                        player = evt.player;
                    var list = evt.controls.slice(0);
                    var gett = function (choice) {
                        if (choice == "cancel2") return 0.1;
                        var max = 0,
                            func = {
                                选项一: function (current) {
                                    max = get.recoverEffect(current, player, player) * Math.min(evt.getParent().num, player.getDamagedHp());
                                },
                                选项二: function (target) {
                                    max = get.effect(target, { name: "draw" }, player, player) * evt.getParent().num;
                                },
                                选项三: function (target) {
                                    if (player.isTurnedOver()) max += 25;
                                    if (player.isLinked()) max += get.effect(player, { name: "tiesuo" }, player, player);
                                },
                                选项四: function (target) {
                                    max = 3;
                                },
                            }[choice];
                        func(player);
                        return max;
                    };
                    return list.sort(function (a, b) {
                        return gett(b) - gett(a);
                    })[0];
                });
            "step 3";
            var index2 = ["选项一", "选项二", "选项三", "选项四"].indexOf(result.control);
            player.storage.hcaiyi_info[event.index].push(index2);
            if (index2 == 3) {
                var list = player.storage.hcaiyi_info[event.index].filter(function (i) {
                    return i != 3 && lib.skill.hcaiyi.filterx[event.index][i](target);
                });
                if (!list.length) {
                    event.finish();
                    return;
                }
                index2 = list.randomGet();
            }
            switch (index2) {
                case 0:
                    target.recover(num);
                    break;
                case 1:
                    target.draw(num);
                    break;
                case 2:
                    !target.isTurnedOver() || target.turnOver();
                    break;
            }
            if (index2 != 2) event.finish();
            "step 4";
            !target.isLinked() || target.link();
            event.finish();
            "step 5";
            var list = [],
                str = get.cnNumber(num);
            var choiceList = ["受到" + str + "点伤害。", "弃置" + str + "张牌。", "将武将牌翻至背面并横置。", "随机执行一个已经被移除的选项。"];
            var storage = player.storage.hcaiyi_info[event.index];
            for (var i = 0; i < 4; i++) {
                if (storage.includes(i)) {
                    choiceList[i] = '<span style="text-decoration:line-through; opacity:0.5; ">' + choiceList[i] + "</span>";
                } else if (!lib.skill.hcaiyi.filterx[event.index][i](target) || (i == 3 && !storage.length)) {
                    choiceList[i] = '<span style="opacity:0.5;">' + choiceList[i] + "</span>";
                } else list.push("选项" + get.cnNumber(i + 1, true));
            }
            if (!list.length) {
                event.finish();
                return;
            }
            target
                .chooseControl(list)
                .set("choiceList", choiceList)
                .set("ai", function () {
                    var evt = _status.event,
                        player = evt.player;
                    var list = evt.controls.slice(0);
                    var gett = function (choice) {
                        if (choice == "cancel2") return 0.1;
                        var max = 0,
                            func = {
                                选项一: function (current) {
                                    max = get.effect(current, { name: "damage" }, player, player) * evt.getParent().num;
                                },
                                选项二: function (target) {
                                    max = get.effect(target, { name: "guohe_copy2" }, player, player) * Math.min(player.countCards("he"), evt.getParent().num);
                                },
                                选项三: function (target) {
                                    if (!player.isTurnedOver()) max -= 5;
                                    if (!player.isLinked()) max += get.effect(player, { name: "tiesuo" }, player, player);
                                },
                                选项四: function (target) {
                                    max = -3;
                                },
                            }[choice];
                        func(player);
                        return max;
                    };
                    return list.sort(function (a, b) {
                        return gett(b) - gett(a);
                    })[0];
                });
            "step 6";
            var index2 = ["选项一", "选项二", "选项三", "选项四"].indexOf(result.control);
            player.storage.hcaiyi_info[event.index].push(index2);
            if (index2 == 3) {
                var list = player.storage.hcaiyi_info[event.index].filter(function (i) {
                    return i != 3 && lib.skill.hcaiyi.filterx[event.index][i](target);
                });
                if (!list.length) {
                    event.finish();
                    return;
                }
                index2 = list.randomGet();
            }
            switch (index2) {
                case 0:
                    target.damage(num);
                    break;
                case 1:
                    target.chooseToDiscard(num, true, "he");
                    break;
                case 2:
                    target.isTurnedOver() || target.turnOver();
                    break;
            }
            if (index2 != 2) event.finish();
            "step 7";
            target.isLinked() || target.link();
            event.finish();
        },
        mark: true,
        marktext: "☯",
        intro: {
            content: function (storage) {
                if (storage) return "转换技。结束阶段，你可令一名角色选择并执行一项，然后移除此选项：⒈受到X点伤害。⒉弃置X张牌。⒊翻面并横置。⒋随机执行一个已经移除过的阳选项。（X为该阴阳态剩余选项的数量）。";
                return "转换技。结束阶段，你可令一名角色选择并执行一项，然后移除此选项：⒈回复X点体力。⒉摸X张牌，⒊复原武将牌。⒋随机执行一个已经移除过的阴选项。⒋随机执行一个已经移除过的阳选项。（X为该阴阳态剩余选项的数量）。";
            },
        },
    },
    hguili: {
        audio: 2,
        trigger: { player: "phaseBegin" },
        forced: true,
        locked: false,
        filter: function (event, player) {
            return player.phaseNumber == 1 && game.hasPlayer(current => current != player);
        },
        content: function () {
            "step 0";
            player.chooseTarget(lib.filter.notMe, true, "请选择【归离】的目标", lib.translate.hguili_info).set("ai", function (target) {
                return -get.threaten(target);
            });
            "step 1";
            if (result.bool) {
                var target = result.targets[0];
                player.line(target, "green");
                game.log(player, "选择了", target);
                player.storage.hguili_insert = target;
                player.addSkill("hguili_insert");
                game.delayx();
            }
        },
        onremove: true,
        subSkill: {
            insert: {
                audio: "hguili",
                mark: true,
                intro: {
                    content: "players",
                },
                trigger: { global: "phaseAfter" },
                forced: true,
                charlotte: true,
                logTarget: "player",
                filter: function (event, player) {
                    if (event.player != player.storage.hguili_insert) return false;
                    if (event.player.getHistory("sourceDamage").length > 0) return false;
                    var history = event.player.actionHistory;
                    if (history[history.length - 1].isRound) return true;
                    for (var i = history.length - 2; i >= 0; i--) {
                        if (history[i].isMe) return false;
                        if (history[i].isRound) return true;
                    }
                    return false;
                },
                content: function () {
                    player.insertPhase();
                },
            },
        },
    },
    hhpingjian: {
                audio:"ext:hh_sp2:2",
                trigger:{
                    player:["damageEnd","phaseJieshuBegin"],
                },
                initList:function(){
                    var list=[];
                    if(_status.connectMode) var list=get.charactersOL();
                    else{
                        var list=[];
                        for(var i in lib.character){
                            if(lib.filter.characterDisabled2(i)||lib.filter.characterDisabled(i)) continue;
                            list.push(i);
                        }
                    }
                    game.countPlayer2(function(current){
                        list.remove(current.name);
                        list.remove(current.name1);
                        list.remove(current.name2);
                        if(current.storage.rehuashen&&current.storage.rehuashen.character) list.removeArray(current.storage.rehuashen.character)
                    });
                    _status.characterlist=list;
                },
                frequent:true,
                content:function(){
                    'step 0'
                    if(!player.storage.hhpingjian) player.storage.hhpingjian=[];
                    event._result={bool:true};
                    'step 1'
                    if(result.bool){
                        if(!_status.characterlist){
                            lib.skill.hhpingjian.initList();
                        }
                        var list=[];
                        var skills=[];
                        var map=[];
                        _status.characterlist.randomSort();
                        var name2=event.triggername;
                        for(var i=0;i<_status.characterlist.length;i++){
                            var name=_status.characterlist[i];
                            if(name.indexOf('zuoci')!=-1||name.indexOf('xushao')!=-1) continue;
                            var skills2=lib.character[name][3];
                            for(var j=0;j<skills2.length;j++){
                                if(player.storage.hhpingjian.contains(skills2[j])) continue;
                                if(skills.contains(skills2[j])){
                                    list.add(name);
                                    if(!map[name]) map[name]=[];
                                    map[name].push(skills2[j]);
                                    skills.add(skills2[j]);
                                    continue;
                                }
                                var list2=[skills2[j]];
                                game.expandSkills(list2);
                                for(var k=0;k<list2.length;k++){
                                    var info=lib.skill[list2[k]];
                                    if(!info||!info.trigger||!info.trigger.player||info.silent||info.limited||info.juexingji||info.zhuanhuanji||info.hiddenSkill||info.dutySkill) continue;
                                    if(info.trigger.player==name2||Array.isArray(info.trigger.player)&&info.trigger.player.contains(name2)){
                                        if(info.init||info.ai&&(info.ai.combo||info.ai.notemp||info.ai.neg)) continue;
                                        if(info.filter){
                                            try{
                                                var bool=info.filter(trigger,player,name2);
                                                if(!bool) continue;
                                            }
                                            catch(e){
                                                continue;
                                            }
                                        }
                                        list.add(name);
                                        if(!map[name]) map[name]=[];
                                        map[name].push(skills2[j]);
                                        skills.add(skills2[j]);
                                        break;
                                    }
                                }
                            }
                            if(list.length>0) break;
                        }
                        if(!skills.length){
                            //player.draw();
                            event.finish();
                        }
                        else{
                            //skills.unshift('摸一张牌');
                            player.chooseControl(skills).set('dialog',['请选择要发动的技能',[list,'character']]).set('ai',function(){return 0});
                        }
                    }
                    else event.finish();
                    'step 2'
                    if(result.control=='摸一张牌'){
                        player.draw();
                        return;
                    }
                    player.storage.hhpingjian.add(result.control);
                    player.addTempSkill(result.control,event.triggername=='damageEnd'?'damageAfter':'phaseJieshu');
                },
                group:"hhpingjian_use",
                "phaseUse_special":["xinfu_lingren"],
            },
            holfudao: {
		audio: 2,
		trigger: {
			global: "phaseBefore",
			player: "enterGame",
		},
		filter(event, player) {
			return event.name != "phase" || game.phaseNumber == 0;
		},
		forced: true,
		locked: false,
		content() {
			"step 0";
			player.draw(3);
			"step 1";
			var num = player.countCards("h");
			if (num > 0) {
				player.chooseCardTarget({
					prompt: "抚悼：将至多三张手张牌交给一名其他角色",
					selectCard: [1, 3],
					filterCard: true,
					filterTarget: lib.filter.notMe,
					position: "h",
					ai1(card) {
						if (card.name == "du") {
							return 10;
						} else if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
							return 0;
						}
						var player = _status.event.player;
						if (
							ui.selected.cards.length > 4 ||
							!game.hasPlayer(function (current) {
								return get.attitude(player, current) > 0 && !current.hasSkillTag("nogain");
							})
						) {
							return 0;
						}
						return 1 / Math.max(0.1, get.value(card));
					},
					ai2(target) {
						var player = _status.event.player,
							att = get.attitude(player, target);
						if (ui.selected.cards[0].name == "du") {
							return -att;
						}
						if (target.hasSkillTag("nogain")) {
							att /= 6;
						}
						return att;
					},
					allowChooseAll: true,
				});
			} else {
				event.goto(3);
			}
			"step 2";
			if (result.bool) {
				player.give(result.cards, result.targets[0]);
			}
			"step 3";
			var num = player.countCards("h");
			if (num > 0) {
				player.chooseToDiscard("h", [1, num], "抚悼：弃置任意张手牌，然后记录手牌数", "allowChooseAll");
			}
			"step 4";
			player.storage.holfudao = player.countCards("h");
			player.markSkill("holfudao");
		},
		intro: {
			content: "一名角色的回合结束时，若其手牌数等于#，你可以与其各摸一张牌。",
		},
		group: "holfudao_qiaoshi",
		subSkill: {
			qiaoshi: {
				audio: 2,
				trigger: { global: "phaseEnd" },
				filter(event, player) {
					if (typeof player.storage.holfudao != "number") {
						return false;
					}
					return event.player.countCards("h") == player.storage.holfudao && event.player.isIn();
				},
				check(event, player) {
					return get.attitude(player, event.player) >= 0;
				},
				logTarget: "player",
				prompt2(event, player) {
					return "与" + get.translation(event.player) + "各摸一张牌";
				},
				content() {
					game.asyncDraw([trigger.player, player]);
				},
			},
		},
	},
	holfengyan: {
		audio: 2,
		trigger: { player: ["damageEnd", "useCard", "respond"] },
		filter(event, player) {
			if (event.name == "damage") {
				return event.source && event.source.isIn() && event.source != player;
			}
			return Array.isArray(event.respondTo) && event.respondTo[0] != player;
		},
		logTarget(event, player) {
			if (event.name == "damage") {
				return event.source;
			}
			return event.respondTo[0];
		},
		forced: true,
		content() {
			"step 0";
			var target = lib.skill.holfengyan.logTarget(trigger, player);
			var str = get.translation(target);
			event.target = target;
			player
				.chooseControl()
				.set("choiceList", ["摸一张牌，然后交给" + str + "一张牌", "令" + str + "摸一张牌，然后" + str + "弃置两张牌"])
				.set("ai", () => (_status.event.att > 0 ? 0 : 1))
				.set("att", get.attitude(player, target));
			"step 1";
			if (result.index == 0) {
				player.draw();
				player.chooseToGive(target, "he", true);
			} else {
				target.draw();
				target.chooseToDiscard(2, "he", true);
			}
		},
	},
	holchaozheng: {
		audio: 2,
		logAudio: index => (typeof index === "number" ? "jsrgchaozheng" + index + ".mp3" : ["jsrgchaozheng1.mp3", "jsrgchaozheng2.mp3"]),
		inherit: "jsrgchaozheng",
		filter(event, player) {
			if (!player.countCards("h")) {
				return false;
			}
			return game.hasPlayer(i => i != player && i.countCards("h"));
		},
		logTarget(event, player) {
			return game.filterPlayer(i => i != player && i.countCards("h"));
		},
		prompt2() {
			return lib.translate["holchaozheng_info"].split("②")[0].slice(1);
		},
		content() {
			player.chooseToDebate(game.filterPlayer(current => current.countCards("h"))).set("callback", async (event, trigger, player) => {
				const { debateResult: result } = event;
				const { bool, opinion, targets, opinions } = result;
				if (bool && opinion) {
					if (opinion && ["red", "black"].includes(opinion)) {
						player.logSkill("holchaozheng", targets, null, null, [opinion == "red" ? 3 : 4]);
						for (const target of result.red
							.map(i => i[0])
							.unique()
							.sortBySeat()) {
							if (target === player && opinion !== "red") {
								continue;
							}
							await target[opinion == "red" ? "recover" : "loseHp"]();
						}
					}
				}
				const ops = opinions.filter(i => result[i].flat().includes(player));
				if (ops) {
					await player.draw(
						Math.min(
							2,
							ops.reduce((sum, op) => sum + result[op].map(i => i[0]).unique().length, 0)
						)
					);
				}
			});
		},
		group: "holchaozheng_debate",
		subSkill: {
			debate: {
				audio: 2,
				trigger: { global: "debateShowOpinion" },
				filter(event, player) {
					return event.targets.includes(player) && event.opinions.some(i => event[i].flat().includes(player));
				},
				forced: true,
				locked: false,
				content() {
					const ops = trigger.opinions.filter(i => trigger[i].flat().includes(player));
					for (const op of ops) {
						for (const list of trigger[op]) {
							if (list[0] === player) {
								const color = typeof list[1] == "string" ? list[1] : get.color(list[1], list[0]);
								trigger[op].push([player, color]);
								game.log(player, "的", "#g" + get.translation(color) + "意见+1");
								break;
							}
						}
					}
				},
			},
		},
	},
	holshenchong: {
		limited: true,
		audio: 2,
		trigger: { player: "phaseZhunbeiBegin" },
		filter(event, player) {
			return game.hasPlayer(target => {
				return target !== player && lib.skill.holshenchong.derivation.some(i => !target.hasSkill(i, null, false, false));
			});
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget(get.prompt2(event.skill), (card, player, target) => {
					return target !== player && lib.skill.holshenchong.derivation.some(i => !target.hasSkill(i, null, false, false));
				})
				.set("ai", target => {
					if (player.hasUnknown()) {
						return 0;
					}
					return get.effect(target, "jsrgshenchong", player, player);
				})
				.forResult();
		},
		skillAnimation: true,
		animationColor: "soil",
		async content(event, trigger, player) {
			const {
				targets: [target],
				name: skillName,
			} = event;
			player.awakenSkill(skillName);
			await target.addSkills(get.info(skillName).derivation);
			player.addSkill(skillName + "_die");
			player.markAuto(skillName + "_die", [target]);
		},
		derivation: ["holrefeiyang", "hjsrgbahu"],
		subSkill: {
			die: {
				charlotte: true,
				audio: 2,
				trigger: { player: "die" },
				filter(event, player) {
					return (event.source?.isIn() && event.source.countCards("h")) || player.getStorage("holshenchong_die").some(current => current.isIn());
				},
				forced: true,
				forceDie: true,
				async content(event, trigger, player) {
					const source = trigger.source;
					if (source?.isIn() && source.countCards("h")) {
						player.line(source);
						await source.chooseToDiscard(source.countCards("h"), "h", true);
						await game.delayx();
					}
					const targets = player
						.getStorage("holshenchong_die")
						.filter(current => current.isIn())
						.sortBySeat();
					if (targets.length > 0) {
						player.line(targets);
						for (const current of targets) {
							await current.removeSkills(current.getSkills(null, false, false));
						}
						await game.delayx();
					}
				},
			},
		},
	},
	holjulian: {
		audio: 2,
		inherit: "jsrgjulian",
		filter(event, player) {
			const { player: source } = event;
			const skill = "holjulian";
			if (source == player || source.group != "qun" || source.countMark(`${skill}_count`) >= lib.skill[skill].maxNum) {
				return false;
			}
			const evt = event.getParent("phaseDraw");
			return (!evt || evt.player != source) && event.getParent().name == "draw" && event.getParent(2).name != skill && player.hasZhuSkill(skill, event.player);
		},
		maxNum: 1,
		group: "holjulian_gain",
		subSkill: {
			gain: {
				audio: ["jsrgjulian3.mp3", "jsrgjulian4.mp3"],
				trigger: { player: "phaseJieshuBegin" },
				filter(event, player) {
					return lib.skill["holjulian_gain"].logTarget(null, player).length;
				},
				prompt: "是否发动【聚敛】？",
				prompt2: "获得其他所有群势力角色的各一张牌",
				logTarget(event, player) {
					return game
						.filterPlayer(current => {
							return current.group == "qun" && current.countGainableCards(player, "he") > 0 && current != player;
						})
						.sortBySeat();
				},
				async content(event, trigger, player) {
					for (const target of event.targets) {
						await player.gainPlayerCard(target, "he", true);
					}
				},
			},
			count: {
				charlotte: true,
				onremove: true,
			},
		},
	},
	holrefeiyang: {
		audio: 2,
		trigger: { player: "phaseJudgeBegin" },
		filter(event, player) {
			return (
				player.countCards("j") &&
				player.countCards("he", card => {
					if (get.position(card) === "h" && _status.connectMode) {
						return false;
					}
					return lib.filter.cardDiscardable(card, player);
				}) > 1
			);
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseToDiscard("he", 2, get.prompt(event.skill), "弃置两张牌，然后弃置判定区里的所有牌")
				.set("logSkill", event.skill)
				.set("ai", card => {
					return _status.event.goon ? 7 - get.value(card) : 0;
				})
				.set(
					"goon",
					(() => {
						if (player.hasSkillTag("rejudge") && player.countCards("j") < 2) {
							return false;
						}
						return player.hasCard(function (card) {
							if (get.tag(card, "damage") && get.damageEffect(player, player, _status.event.player, get.natureList(card)) >= 0) {
								return false;
							}
							return (
								get.effect(
									player,
									{
										name: card.viewAs || card.name,
										cards: [card],
									},
									player,
									player
								) < 0
							);
						}, "j");
					})()
				)
				.forResult();
			event.result.skill_popup = false;
		},
		async content(event, trigger, player) {
			await player.discardPlayerCard(player, "j", true, player.countCards("j"));
		},
	},
	hjsrgbahu: {
		audio: 2,
		trigger: { player: "phaseZhunbeiBegin" },
		forced: true,
		async content(event, trigger, player) {
			await player.draw();
		},
		mod: {
			cardUsable(card, player, num) {
				if (card.name == "sha") {
					return num + 1;
				}
			},
		},
	},
	hscls_chongxu: {
		audio: 2,
		enable: "phaseUse",
		usable: 1,
		async content(event, trigger, player) {
			let cards = get.cards(3, true);
			await player.showCards(cards, get.translation(player) + "发动了【冲虚】");
			const {
				bool,
				links: [card],
			} = await player
				.chooseCardButton("冲虚：选择要获得的牌", true, cards)
				.set("ai", button => {
					let color = get.color(button.link),
						need = get.event().color;
					if (need && color !== need) {
						return 0.1;
					}
					return get.buttonValue(button);
				})
				.set(
					"color",
					(function () {
						if (!player.hasSkill("hscls_chongxu_lianhua")) {
							if (
								player.hp < 2 ||
								(player.hp + player.hujia < 3 &&
									!player.hasCard(i => {
										let name = get.name(i, player);
										return name === "shan" || name === "tao";
									})) ||
								get.threaten(player) > 2
							) {
								return "red";
							}
						}
						if (!player.hasSkill("hscls_chongxu_miaojian")) {
							if (player.canUse({ name: "wuzhong" }, player)) {
								return "black";
							}
						}
						return false;
					})()
				)
				.forResult();
			if (!bool) {
				return;
			}
			let skill = get.color(card) === "red" ? "hscls_lianhua" : "hscls_miaojian";
			await player.gain(card, "gain2");
			if (!player.hasMark(skill)) {
				player.addMark(skill, 1, false);
			}
			if (skill === "hscls_miaojian") {
				player.addTempSkill("hscls_chongxu_miaojian");
			}
			player.addTempSkill("hscls_chongxu_lianhua", { player: "phaseBegin" });
			game.log(player, "修改了技能", "#g【" + get.translation(skill) + "】");
		},
		ai: {
			order: 10,
			result: {
				player: 1,
			},
		},
		subSkill: {
			miaojian: {
				charlotte: true,
				onremove(player) {
					player.removeMark("hscls_miaojian", player.countMark("hscls_miaojian"), false);
				},
			},
			lianhua: {
				charlotte: true,
				onremove(player) {
					player.removeMark("hscls_lianhua", player.countMark("hscls_lianhua"), false);
				},
			},
		},
	},
	hscls_miaojian: {
		audio: 2,
		enable: "phaseUse",
		usable: 1,
		filter(event, player) {
			let level = player.hasMark("hscls_miaojian");
			if (event.filterCard({ name: "sha", nature: "stab" }, player, event)) {
				if (level) {
					return true;
				}
				return player.hasCard(card => {
					return get.type2(card) === "basic";
				}, "hs");
			}
			if (event.filterCard({ name: "wuzhong" }, player, event)) {
				if (level) {
					return true;
				}
				return player.hasCard(card => {
					return get.type2(card) !== "basic";
				}, "hes");
			}
			return false;
		},
		chooseButton: {
			dialog() {
				return ui.create.dialog("妙剑", [
					[
						["基本", "", "sha", "stab"],
						["锦囊", "", "wuzhong"],
					],
					"vcard",
				]);
			},
			filter(button, player) {
				let event = _status.event.getParent(),
					level = player.hasMark("hscls_miaojian");
				if (button.link[2] === "sha") {
					if (!event.filterCard({ name: "sha", nature: "stab" }, player, event)) {
						return false;
					}
					if (level) {
						return true;
					}
					return player.hasCard(card => {
						return get.type2(card) === "basic";
					}, "hs");
				}
				if (button.link[2] === "wuzhong") {
					if (!event.filterCard({ name: "wuzhong" }, player, event)) {
						return false;
					}
					if (level) {
						return true;
					}
					return player.hasCard(card => {
						return get.type2(card) !== "basic";
					}, "hes");
				}
			},
			check(button) {
				let card = { name: button.link[2], nature: button.link[3] },
					player = _status.event.player;
				return get.value(card, player) * get.sgn(player.getUseValue(card));
			},
			backup(links, player) {
				let index = links[0][2] === "sha" ? 0 : 1,
					level = player.countMark("hscls_miaojian");
				let next = {
					audio: "ext:hh_sp4:2",
					filterCard: [
						[
							card => {
								return get.type(card) === "basic";
							},
							() => false,
						],
						[
							card => {
								return get.type(card) !== "basic";
							},
							() => false,
						],
					][index][level],
					position: "hes",
					check(card) {
						if (card) {
							return 6.5 - get.value(card);
						}
						return 1;
					},
					viewAs: [
						{
							name: "sha",
							nature: "stab",
						},
						{
							name: "wuzhong",
						},
					][index],
				};
				if (level) {
					next.selectCard = -1;
					next.viewAs.isCard = true;
				}
				return next;
			},
			prompt(links, player) {
				let index = links[0][2] === "sha" ? 0 : 1,
					level = player.countMark("hscls_miaojian");
				return [
					["将一张基本牌当做刺【杀】使用", "请选择刺【杀】的目标"],
					["将一张非基本牌当做【无中生有】使用", "请选择【无中生有】的目标"],
				][index][level];
			},
		},
		ai: {
			order: 7,
			result: { player: 1 },
		},
		onremove: true,
		derivation: ["miaojian2"],
		subSkill: { backup: { audio: "ext:hh_sp4:2" } },
	},
	hscls_lianhua: {
		audio: 2,
		trigger: {
			target: "useCardToTargeted",
		},
		filter: event => event.card.name === "sha",
		forced: true,
		locked: false,
		derivation: ["shhlianhua2"],
		async content(event, trigger, player) {
			await player.draw();
			if (!player.hasMark("hscls_lianhua")) {
				return;
			}
			const result = await trigger.player
				.chooseToDiscard("he", "弃置一张牌，或令" + get.translation(trigger.card) + "对" + get.translation(player) + "无效")
				.set("ai", card => {
					if (_status.event.eff > 0) {
						return 9 - get.value(card);
					}
					return 0;
				})
				.set("eff", get.effect(player, trigger.card, trigger.player, trigger.player))
				.forResult();
			if (result.bool === false) {
				trigger.getParent().excluded.add(player);
			}
		},
		ai: {
			effect: {
				target_use(card, player, target, current) {
					if (card.name === "sha" && current < 0) {
						return [target.hasMark("hscls_lianhua") ? 0.7 : 1, 1, 1, 0];
					}
				},
			},
		},
	},},
        translate:{
			hzhaohan: "昭汉",
			hzhaohan_info: "锁定技，你的第1-4个准备阶段开始时，你加1点体力上限并回复1点体力，你的第5-7个准备阶段开始时，你减1点体力上限。",
			hrangjie: "让节",
			hrangjie_info: "当你受到1点伤害后，你可以选择一项并摸一张牌：获得牌堆或弃牌堆里你选择的类型的一张牌，或移动场上的一张牌。",
			hyizheng: "义争",
			hyizheng_info: "出牌阶段限一次，你可以和一名体力值不大于你的其他角色拼点。若你赢，其跳过下个摸牌阶段。若你没赢，你减1点体力上限。",
			hmbquchong: "渠冲",
			hmbquchong_info: "①出牌阶段，你可以重铸装备牌。②一名角色的回合结束时，你将弃牌堆中的所有装备移出游戏，然后获得等量的铸造值。③出牌阶段开始时，若场上：没有【大攻车】，则你可以依次消耗0、2、5、5点铸造值，从【大攻车·攻】和【大攻车·守】中选择一个令一名角色获得（你任选此牌花色和点数）并令其使用此牌；有【大攻车】，则你可以移动场上的一张【大攻车】（可替换原装备）。",
			hmbxunjie: "逊节",
			hmbxunjie_info: "锁定技，当你受到有来源的伤害时，若其体力值大于你且场上没有【大攻车】，则你进行一次判定，若结果为红色，则此伤害-1。",
			hmbqianlong: "潜龙",
			hmbqianlong_info: "持恒技。①游戏开始时，你获得20枚“道心”标记。②当你得到牌后/受到1点伤害后/造成1点伤害后，你获得5/10/15枚“道心”（上限为99枚）。③若你的“道心”数不小于25/50/75/99，你视为拥有【清正】/【酒诗】/【放逐】/【决进】。",
			hmbweitong: "卫统",
			hmbweitong_info: "持恒技，主公技。游戏开始时，若你有〖潜龙〗且场上有其他魏势力角色，你因“潜龙”于游戏开始时获得的“道心”标记数修改为60枚。",
			hmbcmqingzheng: "清正",
			hmbcmqingzheng_info: "持恒技。出牌阶段开始时，你可以弃置一种花色的所有手牌，并观看一名有手牌的其他角色的手牌，你弃置其中一种花色的所有牌。若其被弃置的牌数小于你以此法弃置的牌数，你对其造成1点伤害。",
			hmbcmjiushi: "酒诗",
			hmbcmjiushi_info: "持恒技。①当你需要使用【酒】时，若你的武将牌正面向上，你可以翻面，视为使用一张【酒】。②当你受到伤害后，若你武将牌背面朝上且未因此次伤害发动过〖酒诗〗，你可以翻面。③当你翻面后，你获得牌堆里的一张锦囊牌。",
			hmbcmfangzhu: "放逐",
			hmbcmfangzhu_info: "持恒技。出牌阶段限一次，你可以选择一名不为你上个出牌阶段发动〖放逐〗的目标的其他角色，选择一项：⒈令其不能使用手牌中的非锦囊牌直到其回合结束；⒉令其所有非Charlotte技能失效直到其回合结束。",
			hmbjuejin: "决进",
			hmbjuejin_info: "持恒技，限定技。出牌阶段，你可以令所有角色依次将体力值调整至1并获得X点护甲（X为一名角色以此法减少的体力值且你以此法获得的护甲数额外+2）。然后你将牌堆、弃牌堆、场上及所有角色手牌中的【闪】、【桃】和【酒】移出游戏且增加全局技能“向死存魏”。",
			hmbjuejin_xiangsicunwei: "向死存魏",
			hmbjuejin_xiangsicunwei_info: "当有牌进入弃牌堆后，系统将这些牌中的【闪】、【桃】和【酒】移出游戏。",
			hcaiyi: "彩翼",
			hcaiyi_info: "转换技。结束阶段，你可令一名角色选择并执行一项，然后移除此选项。阴：⒈回复X点体力。⒉摸X张牌，⒊复原武将牌。⒋随机执行一个已经移除过的阴选项；阳：⒈受到X点伤害。⒉弃置X张牌。⒊翻面并横置。⒋随机执行一个已经移除过的阳选项。（X为该阴阳态剩余选项的数量）。",
			hguili: "归离",
			hguili_info: "你的第一个回合开始时，你须选择一名其他角色。该角色每轮的第一个回合结束后，若其本回合内未造成过伤害，则你执行一个额外的回合。",
			hhpingjian: "评荐",
			hhpingjian_info: "结束阶段开始时/当你受到伤害后/出牌阶段限一次，你可以令系统随机从剩余武将牌堆中检索出一张拥有发动时机为结束阶段开始时/当你受到伤害后/出牌阶段的技能的武将牌。然后你可以发动其中这个技能。每个技能每局只能选择一次。",
			holfudao: "抚悼",
			holfudao_info: "①游戏开始时，你摸三张牌，然后可以将至多三张手牌交给一名其他角色，然后可以弃置任意张手牌，最后记录你的手牌数。②一名角色的回合结束时，若其手牌数和你发动〖抚悼①〗记录的数值相同，则你可以与其各摸一张牌。",
			holfengyan: "讽言",
			holfengyan_info: "锁定技。当你受到其他角色造成的伤害后或响应其他角色使用的牌时，你选择一项：①摸一张牌，然后交给其一张牌。②令其摸一张牌，然后其弃置两张牌。",
			holchaozheng: "朝争",
			holchaozheng_info: "①准备阶段，你可以与所有其他角色议事。若结果为：红色，意见为红色的角色各回复1点体力；黑色，意见为红色的其他角色各失去1点体力。然后你摸X张牌（X为此次议事意见与你相同的角色数且至多为2）。②当你参与的议事展示意见时，你的意见权重+1。",
			holshenchong: "甚宠",
			holshenchong_info: "限定技。准备阶段，你可以令一名其他角色获得【飞扬】和【跋扈】。若如此做，当你死亡时，杀死你的角色弃置所有手牌，其失去所有技能。",
			holjulian: "聚敛",
			holjulian_info: "主公技。①其他群势力角色每回合限一次。当其不于摸牌阶段且不因〖聚敛〗摸牌后，其可以摸一张牌。②结束阶段，你可以获得所有其他群势力角色各一张牌。",
			holrefeiyang: "飞扬",
			holrefeiyang_info: "判定阶段开始时，若你的判定区有牌，则你可以弃置两张牌，然后弃置你判定区的所有牌。",
			hjsrgbahu: "跋扈",
			hjsrgbahu_info: "锁定技。①准备阶段，你摸一张牌。②你使用【杀】的次数上限+1。",
			hscls_chongxu: "冲虚",
			hscls_chongxu_info: "出牌阶段限一次，你可以展示牌堆顶三张牌，然后获得其中一张，若此牌为：黑色，本回合你修改〖妙剑〗；红色，直到你下回合开始前，你修改〖莲华〗。",
			hscls_miaojian: "妙剑",
			hscls_miaojian_info: "出牌阶段限一次，你可将一张基本牌当做刺【杀】使用，或将一张非基本牌当做【无中生有】使用。若你修改〖妙剑〗，改为你可视为使用一张刺【杀】或【无中生有】。",
			hscls_lianhua: "莲华",
			hscls_lianhua_info: "当你成为【杀】的目标后，你摸一张牌，然后若你修改〖莲华〗，使用者需弃置一张牌，否则此【杀】对你无效。",},
    },
    intro:"",
    author:"",
    diskURL:"",
    forumURL:"",
    version:"1.0",
    files:{"character":["h_caomao.jpg","h_zhangfen.jpg","h_yangbiao.jpg","h_mb_zhangfen.jpg","h_mb_caomao.jpg","hh_dingshangwan.jpg","hh_liuhong.jpg","hh_sunhanhua.jpg"],"card":[],"skill":[]}
}}})
