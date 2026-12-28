game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_sp",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_zhugeguo":["female","shu",3,["h_qirang","h_yuhua"],[]],
            "h_maliang":["male","shu",3,["h_zishu","h_yingyuan"],[]],
            "h_mayunlu":["female","shu",4,["h_fengpo","mashu","c_mayunlu"],[]],
            "h_guanyinping":["female","shu",3,["h_huxiao","h_gypwuji","h_xueji","c_guanyinpin"],[]],
            "h_fuwan":["male","qun",4,["h_moukui"],[]],
            "h_yanbaihu":["male","qun",4,["h_zhidao","h_jili"],[]],
            "h_zhangbao":["male","qun",3,["h_zhoufu","h_yingbin"],[]],
            "h_caohong":["male","wei",4,["h_yuanhu","feiying"],[]],
            "h_simalang":["male","wei",3,["h_quji","h_junbing"],[]],
            "h_mazhong":["male","shu",4,["h_fuman"],[]],
            "h_cangang":["male","wei",4,["h_kaikang"],[]],
            "h_dongbai":["female","qun",3,["h_lianzhu","h_xiehui","h_heishang"],[]],
            "hh_caoshuang":["male","wei",4,["h_tuogu","h_shanzhuan"],[]],
            "h_zhugejin":["male","wu",3,["h_hongyuan","h_huanshi","h_mingzhe"],[]],
            "h_panfeng":["male","qun",4,["h_kuangfu"],[]],
            "h_yuantanyuanshang":["male","qun",4,["h_neifa"],[]],
            "h_wluzhi":["male","wei",3,["h_qingzhongx","h_weijing"],[]],
            "h_mizhu":["male","shu",3,["h_ziyuan","h_jugu"],[]],
            "h_niujin":["male","wei",4,["h_cuirui","h_liewei"],[]],
            "h_zhangxingcai":["female","shu",3,["h_shenxian","h_qiangwu"],[]],
            "h_hejin":["male","qun",4,["h_mouzhu","h_yanhuo"],[]],
            "h_liuxie": ["male", "qun", 3, ["h_tianming", "h_mizhao", "h_twzhuiting"], ["zhu"]],
            h_sunhao: ["male", "wu", 5, ["h_canshi", "h_chouhai", "h_guiming"], ["zhu"]],
            h_chengyu: ["male", "wei", 3, ["h_shefu", "h_benyu"]],
            h_yangyi:["male", "shu", 3, ["hjuanxia", "hdingcuo"]],
            h_xuncai:["female", "qun", 3, ["hlieshi", "hdianzhan", "hhuanyin","hzhenjie"]],
            h_xizhicai: ["male", "wei", 3, ["h_tiandu", "hxianfu", "hchouce"]],
            "hh_peixiu":["male","wei",4,["holremaozhu","holrejinlan","holcaifeng"],["border:jin"]],
            "hh_caojinyu":["female","wei",3,["holchunhui","holxiasheng","holqiumu"],[]],
            "hh_dongguiren":["female","qun",3,["holhexu","holzeguang","holchengen"],["name:董|null"]],
            "hh_baoxin":["male","qun",4,["hmutao","hyimou"],[]],
            "hh_zhangmancheng":["male","qun",4,["holkuangxin","holleishi"],[]],
            "hh_liubian":["male","qun",3,["hshiyuan","hdushi","hyuwei"],["zhu"]],
            "hh_caosong":["male","wei",4,["hcslilu","hcsyizheng"],[]],
            "hh_dufuren":["female","wei",3,["hyise","hshunshi"],["name:杜|null"]],
            "hh_tangji":["female","qun",3,["hkangge","hjielie"],["name:唐|null"]],
            "hh_tangtang":["female","qun",3,["hzexing","htt_zhiyi"],["img:extension/hh_sp/hh_tangtang.png"]],
            "hh_liuye":["male","wei",3,["holpingyuan","holliaoyi"],[]],
            "hh_pangji":["male","qun",3,["holbiguo","holdouyu"],[]],
            "hh_lifeng":["male","shu",3,["holjiyun","holshuliang"],[]],
            "hh_cuiyan":["male","wei",3,["holshutong","holzhijie"],[]],
            "hh_sunyuan":["female","wu",4,["holsaying","holtongxin"],[]],
            "hh_taoqian":["male","qun",3,["holzongluan","holwenren","holzhaohuo"],[]],
            "hh_hanfu":["male","qun",4,["holshuzi","holkuangshou"],["clan:颍川韩氏"]],
            "hh_kongshu":["female","qun",3,["hleiluan","hfuchao"],[]],
            "hh_caimao":["male","wei",4,["holzuolian","holjingzhou"],[]],
            "hh_yuanji":["female","wu",3,["holjieyan","holjinghua","holshuiyue"],["name:袁|null"]],
            "hh_yuanhuan":["male","qun",3,["holderu","hollinjie"],[]],
            "hh_luyusheng":["female","wu",3,["holcangxin","holrunwei"],["clan:吴郡陆氏"]],
        },
        translate:{
            h_xizhicai: "戏志才",
            "h_xuncai":"荀采",
            "h_zhugeguo":"诸葛果",
            "h_maliang":"马良",
            "h_mayunlu":"马云禄",
            "h_guanyinping":"关银屏",
            "h_fuwan":"伏完",
            "h_yanbaihu":"严白虎",
            "h_zhangbao":"张宝",
            "h_caohong":"曹洪",
            "h_simalang":"司马朗",
            "h_mazhong":"马忠",
            "h_cangang":"曹昂",
            "h_dongbai":"董白",
            "hh_caoshuang":"曹爽",
            "h_zhugejin":"诸葛瑾",
            "h_panfeng":"潘凤",
            "h_yuantanyuanshang":"袁谭袁尚",
            "h_wluzhi":"鲁芝",
            "h_mizhu":"糜竺",
            "h_niujin":"牛金",
            "h_zhangxingcai":"张星彩",
            "h_hejin":"何进",
            "h_liuxie":"刘协",
            "h_sunhao":"孙皓",
            "h_chengyu":"程昱",
            "h_yangyi":"杨仪",
            "hh_peixiu":"裴秀",
            "hh_caojinyu":"OL曹金玉",
            "hh_dongguiren":"董予安",
            "hh_baoxin":"鲍信",
            "hh_zhangmancheng":"张曼成",
            "hh_liubian":"刘辩",
            "hh_caosong":"曹嵩",
            "hh_dufuren":"杜夫人",
            "hh_tangji":"唐姬",
            "hh_tangtang":"唐棠",
            "hh_liuye":"OL刘晔",
            "hh_pangji":"逢纪",
            "hh_lifeng":"OL李丰",
            "hh_cuiyan":"OL崔琰",
            "hh_sunyuan":"孙鸢",
            "hh_taoqian":"OL陶谦",
            "hh_hanfu":"OL韩馥",
            "hh_kongshu":"孔淑",
            "hh_caimao":"蔡瑁",
            "hh_yuanji":"OL袁姬",
            "hh_yuanhuan":"OL袁涣",
            "hh_luyusheng":"OL陆郁生",
        },
    
            dynamicTranslate:{
            holchunhui(player, skill) {
		const bool = player.storage[`${skill}_rewrite`];
		return `准备阶段或当你受到伤害后，令一名其他角色交给你一张手牌。若此牌为黑色，本回合你或其下一次成为${bool ? "黑色" : "红色"}牌的目标时，各弃置一张手牌。`;
	},
            holxiasheng(player, skill) {
		const bool = player.storage[`${skill}_rewrite`];
		return `锁定技，若你手牌中：${bool ? "黑色" : "红色"}牌较多，你使用黑色牌时摸一张牌；黑色牌较多，你使用${bool ? "黑色" : "红色"}牌可多指定一个目标（无距离限制）。`;
	},
            holqiumu(player, skill) {
		const bool = player.storage[`${skill}_rewrite`];
		return `锁定技，本回合成为过你的${bool ? "黑色" : "红色"}牌目标的角色进入濒死状态时，你将${get.poptip("holchunhui")}、${get.poptip("holxiasheng")}或〖秋暮〗描述中的“红色”改为“黑色”，若描述变化，你获得其所有黑色手牌。`;
	},
        },
        },
    card:{
        card:{
        
            "hxuwangzhimian":{
		derivation: "ol_puyuan",
		bingzhu: ["司马懿"],
		cardcolor: "club",
		type: "equip",
		fullskin: true,
		subtype: "equip5",
		modeimage: "boss",
		skills: ["hxuwangzhimian"],
		ai: {
			equipValue: 7,
		},
	
            "image":"ext:hh_sp/hxuwangzhimian.png",
        },
            "hchiwenyupei":{
		fullskin: false,
		cardcolor: "diamond",
		type: "equip",
		subtype: "equip5",
		skills: ["hchiwenyupei"],
		ai: {
			equipValue: 5,
			basic: { equipValue: 5 },
		},
	
            "fullimage":false,
        
            "image":false,
        },
            "hpiliche":{
		fullskin: false,
		derivation: "hh_liuye",
		cardcolor: "diamond",
		type: "equip",
		subtype: "equip1",
		distance: {
			attackFrom: -8,
		},
		async onLose(event, trigger, player) {
			const { cards } = event;
			if ((!event.getParent(2) || event.getParent(2).name != "swapEquip") && (event.getParent().type != "equip" || event.getParent().swapEquip)) {
				cards.forEach(card => {
					card.fix();
					card.remove();
					card.destroyed = true;
					game.log(card, "被销毁了");
				});
			}
		},
		skills: ["hpiliche"],
		ai: {
			equipValue: 5,
			basic: {
				equipValue: 5,
			},
		},
            "fullimage":false,
            "image":false,
        },
        },
        translate:{
        },
        list:[],
    },
    skill:{
      skill:{
        hxianfu: {
        trigger: {
            global: "phaseBefore",
            player: "enterGame",
        },
        locked: true,
        filter: function (event, player) {
            return game.hasPlayer(current => current != player) && (event.name != "phase" || game.phaseNumber == 0);
        },
        audio: 6,
        async cost(event, trigger, player) {
            const result = await player
                .chooseTarget("请选择【先辅】的目标", lib.translate.hxianfu_info, true, function (card, player, target) {
                    return target != player && (!player.storage.hxianfu2 || !player.storage.hxianfu2.includes(target));
                })
                .set("ai", function (target) {
                    let att = get.attitude(_status.event.player, target);
                    if (att > 0) return att + 1;
                    if (att == 0) return Math.random();
                    return att;
                })
                .set("animate", false)
                .forResult();
            event.result = {
                bool: true,
                cost_data: result.targets[0],
            };
        },
        logAudio: () => 2,
        async content(event, trigger, player) {
            let target = event.cost_data;
            if (!player.storage.hxianfu2) player.storage.hxianfu2 = [];
            player.storage.hxianfu2.push(target);
            player.addSkill("hxianfu2");
        },
    },
    hxianfu_mark: {
        marktext: "辅",
        intro: {
            name: "先辅",
            content: "当你受到伤害后，$受到等量的伤害，当你回复体力后，$回复等量的体力",
        },
    },
    hxianfu2: {
        audio: "hxianfu",
        charlotte: true,
        trigger: { global: ["damageEnd", "recoverEnd"] },
        forced: true,
        filter: function (event, player) {
            if (event.player.isDead() || !player.storage.hxianfu2 || !player.storage.hxianfu2.includes(event.player) || event.num <= 0) return false;
            if (event.name == "damage") return true;
            return player.isDamaged();
        },
        logAudio(event, player) {
            if (event.name == "damage") return ["hxianfu5.mp3", "hxianfu6.mp3"];
            return ["hxianfu3.mp3", "hxianfu4.mp3"];
        },
        logTarget: "player",
        content: function () {
            "step 0";
            var target = trigger.player;
            if (!target.storage.hxianfu_mark) target.storage.hxianfu_mark = [];
            target.storage.hxianfu_mark.add(player);
            target.storage.hxianfu_mark.sortBySeat();
            target.markSkill("hxianfu_mark");
            game.delayx();
            "step 1";
            player[trigger.name](trigger.num, "nosource");
        },
        onremove: function (player) {
            if (!player.storage.hxianfu2) return;
            game.countPlayer(function (current) {
                if (player.storage.hxianfu2.includes(current) && current.storage.hxianfu_mark) {
                    current.storage.hxianfu_mark.remove(player);
                    if (!current.storage.hxianfu_mark.length) current.unmarkSkill("hxianfu_mark");
                    else current.markSkill("hxianfu_mark");
                }
            });
            delete player.storage.hxianfu2;
        },
        group: "hxianfu3",
    },
    hxianfu3: {
        trigger: { global: "dieBegin" },
        silent: true,
        filter: function (event, player) {
            return event.player == player || (player.storage.hxianfu2 && player.storage.hxianfu2.includes(player));
        },
        content: function () {
            if (player == trigger.player) lib.skill.hxianfu2.onremove(player);
            else player.storage.hxianfu2.remove(event.player);
        },
    },
    hchouce: {
        audio: 2,
        trigger: { player: "damageEnd" },
        content: function () {
            "step 0";
            event.num = trigger.num;
            "step 1";
            player.judge();
            "step 2";
            event.color = result.color;
            if (event.color == "black") {
                if (
                    game.hasPlayer(function (current) {
                        return current.countDiscardableCards(player, "hej") > 0;
                    })
                )
                    player
                        .chooseTarget(
                            "弃置一名角色区域内的一张牌",
                            function (card, player, target) {
                                return target.countDiscardableCards(player, "hej");
                            },
                            true
                        )
                        .set("ai", function (target) {
                            var player = _status.event.player;
                            var att = get.attitude(player, target);
                            if (att < 0) {
                                att = -Math.sqrt(-att);
                            } else {
                                att = Math.sqrt(att);
                            }
                            return att * lib.card.guohe.ai.result.target(player, target);
                        });
                else event.finish();
            } else {
                var next = player.chooseTarget("令一名角色摸一张牌");
                if (player.storage.hxianfu2 && player.storage.hxianfu2.length) {
                    next.set("prompt2", "（若目标为" + get.translation(player.storage.hxianfu2) + "则改为摸两张牌）");
                }
                next.set("ai", function (target) {
                    var player = _status.event.player;
                    var att = get.attitude(player, target) / Math.sqrt(1 + target.countCards("h"));
                    if (target.hasSkillTag("nogain")) att /= 10;
                    if (player.storage.hxianfu2 && player.storage.hxianfu2.includes(target)) return att * 2;
                    return att;
                });
            }
            "step 3";
            if (result.bool) {
                var target = result.targets[0];
                player.line(target, "green");
                if (event.color == "black") {
                    player.discardPlayerCard(target, "hej", true);
                } else {
                    if (player.storage.hxianfu2 && player.storage.hxianfu2.includes(target)) {
                        if (!target.storage.hxianfu_mark) target.storage.hxianfu_mark = [];
                        target.storage.hxianfu_mark.add(player);
                        target.storage.hxianfu_mark.sortBySeat();
                        target.markSkill("hxianfu_mark");
                        target.draw(2);
                    } else {
                        target.draw();
                    }
                }
            }
            "step 4";
            if (--event.num > 0 && player.hasSkill("hchouce")) {
                player.chooseBool(get.prompt2("hchouce"));
            } else {
                event.finish();
            }
            "step 5";
            if (result.bool) {
                player.logSkill("hchouce");
                event.goto(1);
            }
        },
        ai: {
            maixie: true,
            maixie_hp: true,
            effect: {
                target: function (card, player, target) {
                    if (get.tag(card, "damage")) {
                        if (player.hasSkillTag("jueqing", false, target)) return [1, -2];
                        if (!target.hasFriend()) return;
                        if (target.hp >= 4) return [1, get.tag(card, "damage") * 1.5];
                        if (target.hp == 3) return [1, get.tag(card, "damage") * 1];
                        if (target.hp == 2) return [1, get.tag(card, "damage") * 0.5];
                    }
                },
            },
        },
    },
        hlieshi: {
                audio: 2,
                enable: "phaseUse",
                filter(event, player) {
                    return !player.isDisabledJudge() || player.countCards("h", card => ["sha", "shan"].includes(get.name(card))) > 0;
                },
                chooseButton: {
                    dialog(event, player) {
                        var dialog = ui.create.dialog("烈誓：选择一项", "hidden");
                        dialog.add([lib.skill.hlieshi.choices.slice(), "textbutton"]);
                        return dialog;
                    },
                    filter(button, player) {
                        var link = button.link;
                        if (link == "damage") return !player.isDisabledJudge();
                        var num = player.countCards("h", link);
                        return num > 0 && num == player.getDiscardableCards(player, "h").filter(i => get.name(i) == link).length;
                    },
                    check(button) {
                        var player = _status.event.player;
                        switch (button.link) {
                            case "damage":
                                if (get.damageEffect(player, player, player, "fire") >= 0) return 10;
                                if (player.hp >= Math.max(2, 3 - player.getFriends().length) && game.countPlayer(current => get.attitude(player, current) < 0 && current.countCards("h", card => ["sha", "shan"].includes(get.name(card))))) return 0.8 + Math.random();
                                return 0;
                            case "shan":
                                if (player.countCards("h", "shan") == 1) return 8 + Math.random();
                                return 1 + Math.random();
                            case "sha":
                                if (player.countCards("h", "sha") == 1) return 8 + Math.random();
                                return 0.9 + Math.random();
                        }
                    },
                    backup(links) {
                        var next = get.copy(lib.skill["hlieshi_backupx"]);
                        next.choice = links[0];
                        return next;
                    },
                    prompt(links) {
                        if (links[0] == "damage") return "废除判定区并受到1点火焰伤害";
                        return "弃置所有【" + get.translation(links[0]) + "】";
                    },
                },
                choices: [
                    ["damage", "废除判定区并受到1点火焰伤害"],
                    ["shan", "弃置所有【闪】"],
                    ["sha", "弃置所有【杀】"],
                ],
                ai: {
                    order(item, player) {
                        if (!player) return;
                        var eff = get.damageEffect(player, player, player, "fire"),
                            disabled = !player.isDisabledJudge();
                        if ((player.countCards("h", "sha") == 1 || player.countCards("h", "shan") == 1) && eff < 0 && !disabled) return 8;
                        else if (eff >= 0 && !disabled) return 5.8;
                        if (!disabled && !player.countCards("h", card => ["sha", "shan"].includes(get.name(card)))) {
                            if ((!player.hasSkill("hhuanyin") || !player.canSave(player)) && player.hp <= 1) return 0;
                            if (player.canSave(player) && player.hp == 1 && player.countCards("h") <= 1) return 2.6;
                            if (player.hp < Math.max(2, 3 - player.getFriends().length) || !game.countPlayer(current => get.attitude(player, current) < 0 && current.countCards("h", card => ["sha", "shan"].includes(get.name(card))))) return 0;
                        }
                        return 2.5;
                    },
                    expose: 0.2,
                    result: { player: 1 },
                },
                subSkill: {
                    backup: {},
                    backupx: {
                        audio: "hlieshi",
                        selectCard: -1,
                        selectTarget: -1,
                        filterCard: () => false,
                        filterTarget: () => false,
                        multitarget: true,
                        content() {
                            "step 0";
                            var choice = lib.skill.hlieshi_backup.choice;
                            event.choice = choice;
                            if (choice == "damage") {
                                player.damage("fire");
                                if (!player.isDisabledJudge()) player.disableJudge();
                            } else {
                                var cards = player.getCards("h", choice);
                                if (cards.length) player.discard(cards);
                            }
                            "step 1";
                            if (!player.isIn() || !game.hasPlayer(current => current != player)) event.finish();
                            else
                                player.chooseTarget("烈誓：令一名其他角色选择另一项", lib.filter.notMe, true).set("ai", target => {
                                    var player = _status.event.player,
                                        chosen = _status.event.getParent().choice,
                                        att = get.attitude(player, target);
                                    if (chosen == "damage") {
                                        if (att > 0) return 0;
                                        return -att / 2 + target.countCards("h", card => ["sha", "shan"].includes(get.name(card)));
                                    }
                                    return get.damageEffect(target, player, player, "fire");
                                });
                            "step 2";
                            if (result.bool) {
                                var target = result.targets[0];
                                event.target = target;
                                player.line(target, "fire");
                                var list = [],
                                    choice = event.choice;
                                var choiceList = lib.skill.hlieshi.choices.slice();
                                choiceList = choiceList.map((link, ind, arr) => {
                                    link = link[1];
                                    var ok = true;
                                    if (arr[ind][0] == choice) {
                                        link += "（" + get.translation(player) + "已选）";
                                        ok = false;
                                    }
                                    if (ind == 0) {
                                        if (target.isDisabledJudge()) ok = false;
                                    } else if (ind > 0) {
                                        var name = ind == 1 ? "shan" : "sha";
                                        if (!target.countCards("h", name)) ok = false;
                                    }
                                    if (!ok) link = '<span style="opacity:0.5">' + link + "</span>";
                                    else list.push("选项" + get.cnNumber(ind + 1, true));
                                    return link;
                                });
                                if (!list.length) {
                                    game.log(target, "没有能执行的选项");
                                    event.finish();
                                    return;
                                }
                                target
                                    .chooseControl(list)
                                    .set("choiceList", choiceList)
                                    .set("ai", () => {
                                        var controls = _status.event.controls.slice(),
                                            player = _status.event.player,
                                            user = _status.event.getParent().player;
                                        if (controls.length == 1) return controls[0];
                                        if (controls.includes("选项一") && get.damageEffect(player, user, player, "fire") >= 0) return "选项一";
                                        if (controls.includes("选项一") && player.hp <= 2 && player.countCards("h", card => ["sha", "shan"].includes(get.name(card))) <= 3) controls.remove("选项一");
                                        if (controls.length == 1) return controls[0];
                                        if (player.getCards("h", "sha").reduce((p, c) => p + get.value(c, player), 0) > player.getCards("h", "sha").reduce((p, c) => p + get.value(c, player), 0)) {
                                            if (controls.includes("选项三")) return "选项三";
                                        } else if (controls.includes("选项二")) return "选项二";
                                        return controls.randomGet();
                                    });
                            } else event.finish();
                            "step 3";
                            if (result.control == "选项一") {
                                if (!target.isDisabledJudge()) target.disableJudge();
                                target.damage("fire");
                            } else {
                                var cards = target.getCards("h", result.control == "选项二" ? "shan" : "sha");
                                if (cards.length) target.discard(cards);
                            }
                        },
                    },
                },
            },
            hdianzhan: {
                audio: 2,
                intro: {
                    content: "已使用过的花色：$",
                    onunmark: true,
                },
                trigger: { player: "useCardAfter" },
                forced: true,
                filter(event, player) {
                    if (!lib.suit.includes(get.suit(event.card))) return false;
                    const suit = get.suit(event.card);
                    if (player.getRoundHistory("useCard", evt => get.suit(evt.card) == suit).indexOf(event) != 0) return false;
                    return (event.targets && event.targets.length == 1 && !event.targets[0].isLinked()) || player.hasCard(card => get.suit(card) == get.suit(event.card) && player.canRecast(card), "h");
                },
                content() {
                    "step 0";
                    if (trigger.targets && trigger.targets.length == 1 && !trigger.targets[0].isLinked()) {
                        trigger.targets[0].link(true);
                        event.link = true;
                    }
                    var cards = player.getCards("h", card => get.suit(card) == get.suit(trigger.card) && player.canRecast(card));
                    if (cards.length > 0) {
                        player.recast(cards);
                        event.recast = true;
                    }
                    "step 1";
                    if (event.link && event.recast) player.draw();
                },
                group: "hdianzhan_count",
                subSkill: {
                    count: {
                        charlotte: true,
                        trigger: { player: "useCardAfter" },
                        filter(event, player) {
                            let suit = get.suit(event.card);
                            return lib.suits.includes(suit) && !player.getStorage("hdianzhan").includes(suit);
                        },
                        forced: true,
                        silent: true,
                        content() {
                            let suits = player
                                .getRoundHistory("useCard", evt => {
                                    return lib.suits.includes(get.suit(evt.card));
                                })
                                .reduce((list, evt) => {
                                    return list.add(get.suit(evt.card));
                                }, [])
                                .sort((a, b) => lib.suits.indexOf(a) - lib.suits.indexOf(b));
                            if (!player.storage.hdianzhan) {
                                player.when({ global: "roundStart" }).then(() => {
                                    delete player.storage.hdianzhan;
                                    player.unmarkSkill("hdianzhan");
                                });
                            }
                            player.storage.hdianzhan = suits;
                            player.markSkill("hdianzhan");
                        },
                    },
                },
                init(player) {
                    let suits = player
                        .getRoundHistory("useCard", evt => {
                            return lib.suits.includes(get.suit(evt.card));
                        })
                        .reduce((list, evt) => {
                            return list.add(get.suit(evt.card));
                        }, [])
                        .sort((a, b) => lib.suits.indexOf(a) - lib.suits.indexOf(b));
                    if (suits.length) {
                        if (!player.storage.hdianzhan) {
                            player.when({ global: "roundStart" }).then(() => {
                                delete player.storage.hdianzhan;
                                player.unmarkSkill("hdianzhan");
                            });
                        }
                        player.storage.hdianzhan = suits;
                        player.markSkill("hdianzhan");
                    }
                },
            },
            hhuanyin: {
                audio: 2,
                trigger: { player: "dying" },
                forced: true,
                check: () => true,
                filter(event) {
                    return event.player.countCards("h")>=0;
                },
                content() {
   "step 0";
                    player.draw(4);
   "step 1";
                   					var num = event.player.countCards("h") - (4);
					if (num > 0) player.chooseToDiscard("h", true, num);
      
                },
            },
        hzhenjie: {
                audio: 2,
                filter: function (event, player) {
                    return event.player != player && event.card && (event.card.name == "sha" || (get.type(event.card) == "trick" && get.tag(event.card, "damage") > 0));
                },
                logTarget: "player",
                   logTarget:function () {
        return _status.currentPhase;
    },
                check: function (event, player) {
                    if (event.getParent().excluded.includes(player)) return false;
                    if (get.attitude(player, event.player) > 0 || (player.hp < 2 && !get.tag(event.card, "damage"))) return false;
                    let evt = event.getParent(),
                        directHit = (evt.nowuxie && get.type(event.card, "trick") === "trick") || (evt.directHit && evt.directHit.includes(player)) || (evt.customArgs && evt.customArgs.default && evt.customArgs.default.directHit2);
                    if (get.tag(event.card, "respondSha")) {
                        if (directHit || player.countCards("h", { name: "sha" }) === 0) return true;
                    } else if (get.tag(event.card, "respondShan")) {
                        if (directHit || player.countCards("h", { name: "shan" }) === 0) return true;
                    } else if (get.tag(event.card, "damage")) {
                        if (event.card.name === "huogong") return event.player.countCards("h") > 4 - player.hp - player.hujia;
                        if (event.card.name === "shuiyanqijunx") return player.countCards("e") === 0;
                        return true;
                    } else if (player.hp > 2) {
                        if (event.card.name === "shunshou" || (event.card.name === "zhujinqiyuan" && (event.card.yingbian || get.distance(event.player, player) < 0))) return true;
                    }
                    return false;
                },
                trigger: { target: "useCardToTargeted" },
                content: function (card, player, target) {
                    "step 0";
                    if (get.attitude(player, trigger.player) < 0 && trigger.player.countDiscardableCards(player, "he")) player.addTempSkill("hzhenjie_lose");
                    player.loseHp();
                    player.removeSkill("hzhenjie_lose");
                    trigger.getParent().excluded.add(player);
                    if (!player.getEquip(2)){
       var card = game.createCard(get.inpile("equip2").randomGet());
        player.equip(card);
        player.$draw(card);
        game.delay();
}

                    
                },
                subSkill: {
                    lose: {
                        charlotte: true,
                    },
                },
                ai: {
                    filterDamage: true,
                    skillTagFilter: (player, tag, arg) => {
                        return arg && arg.jiu == true;
                    },
                    effect: {
                        target: (card, player, target) => {
                            if (target.hp <= 0 && target.hasSkill("hzhenjie_lose") && get.tag(card, "recover")) return [1, 1.2];
                        },
                    },
                },
            },
       hjuanxia: {
        audio: 2,
                trigger: { player: "phaseJieshuBegin" },
                direct: true,
                content: function () {
                    "step 0";
                    player.chooseTarget(get.prompt2("hjuanxia"), lib.filter.notMe).set("ai", function (target) {
                        var player = _status.event.player,
                            list = [];
                        for (var name of lib.inpile) {
                            var info = lib.card[name];
                            if (!info || info.type != "trick" || info.notarget || (info.selectTarget && info.selectTarget != 1)) continue;
                            if (!player.canUse(name, target, false)) continue;
                            var eff = get.effect(target, { name: name }, player, player);
                            if (eff > 0) list.push(eff);
                        }
                        list.sort().reverse();
                        if (!list.length) return 0;
                        return list[0] + (list[1] || 0) + (list[2] || 0);
                    });
                    "step 1";
                    if (result.bool) {
                        var target = result.targets[0];
                        event.target = target;
                        player.logSkill("hjuanxia", target);
                    } else event.finish();
                    "step 2";
                    var list = [];
                    for (var name of lib.inpile) {
                        var info = lib.card[name];
                        if (!info || info.type != "trick" || info.notarget || (info.selectTarget && info.selectTarget != 1)) continue;
                        list.push(name);
                    }
                    if (!list.length) event.finish();
                    else {
                        event.list = list;
                        event.count = 0;
                    }
                    "step 3";
                    var list = event.list.filter(function (name) {
                        return player.canUse(name, target, false);
                    });
                    if (list.length) {
                        var next = player.chooseButton(["视为对" + get.translation(target) + "使用一张牌", [list, "vcard"]]).set("ai", function (button) {
                            var evt = _status.event.getParent();
                            return get.effect(evt.target, { name: button.link[2] }, evt.player, evt.player);
                        });
                        if (event.count == 0) next.set("forced", true);
                    } else {
                        event.stopped = true;
                        event.goto(5);
                    }
                    "step 4";
                    if (result.bool) {
                        event.count++;
                        var name = result.links[0][2];
                        event.list.remove(name);
                        player.useCard({ name: name, isCard: true }, target, false);
                    } else event.stopped = true;
                    "step 5";
                    if (target.isIn() && event.count > 0) {
                        if (event.count < 3 && !event.stopped && event.list.length > 0) event.goto(3);
                        else {
                            target.addTempSkill("hjuanxia_counter", { player: "phaseAfter" });
                            if (!target.storage.hjuanxia_counter) target.storage.hjuanxia_counter = {};
                            if (!target.storage.hjuanxia_counter[player.playerid]) target.storage.hjuanxia_counter[player.playerid] = 0;
                            target.storage.hjuanxia_counter[player.playerid] += event.count;
                        }
                    }
                },
                subSkill: {
                    counter: {
                        trigger: { player: "phaseEnd" },
                        forced: true,
                        charlotte: true,
                        onremove: true,
                        filter: function (event, player) {
                            var map1 = _status.connectMode ? lib.playerOL : game.playerMap,
                                map2 = player.storage.hjuanxia_counter;
                            if (!map2) return false;
                            for (var i in map2) {
                                if (map1[i] && map1[i].isIn() && player.canUse("sha", map1[i], false)) return true;
                            }
                            return false;
                        },
                        logTarget: function (event, player) {
                            var list = [];
                            var map1 = _status.connectMode ? lib.playerOL : game.playerMap,
                                map2 = player.storage.hjuanxia_counter;
                            if (!map2) return false;
                            for (var i in map2) {
                                if (map1[i] && map1[i].isIn()) list.push(map1[i]);
                            }
                            return list;
                        },
                        content: function () {
                            "step 0";
                            var list = [];
                            var map1 = _status.connectMode ? lib.playerOL : game.playerMap,
                                map2 = player.storage.hjuanxia_counter;
                            if (!map2) return false;
                            for (var i in map2) {
                                if (map1[i] && map1[i].isIn()) list.push(map1[i]);
                            }
                            list.sortBySeat();
                            event.num = 0;
                            event.targets = list;
                            "step 1";
                            var target = targets[num];
                            event.target = target;
                            if (target.isIn() && player.canUse("sha", target, false))
                                player
                                    .chooseBool("狷狭：是否视为对" + get.translation(target) + "依次使用" + get.cnNumber(player.storage.hjuanxia_counter[target.playerid]) + "张【杀】？")
                                    .set("goon", get.effect(target, { name: "sha" }, player, player) > 0)
                                    .set("ai", () => _status.event.goon);
                            "step 2";
                            event.num++;
                            if (result.bool) event.count = player.storage.hjuanxia_counter[target.playerid];
                            else if (event.num < targets.length) event.goto(1);
                            else event.finish();
                            "step 3";
                            event.count--;
                            if (target.isIn() && player.canUse("sha", target, false)) player.useCard({ name: "sha", isCard: true }, target, false);
                            if (event.count > 0) event.redo();
                            else if (event.num < targets.length) event.goto(1);
                        },
                    },
                },
            },
    hdingcuo: {
        audio: 2,
        trigger: {
            player: "damageEnd",
            source: "damageSource",
        },
        usable: 1,
        content: function () {
            "step 0";
            player.draw(2);
            "step 1";
            if (Array.isArray(result) && result.length > 1) {
                var color = get.color(result[0], player);
                for (var i = 1; i < result.length; i++) {
                    if (get.color(result[i], player) != color) {
                        if (player.countCards("h")) player.chooseToDiscard("h", true);
                        break;
                    }
                }
            }
        },
    },
        h_shefu: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        audio: 2,
        init: function (player) {
            if (!player.storage.h_shefu) player.storage.h_shefu = [];
            if (!player.storage.h_shefu2) player.storage.h_shefu2 = [];
        },
        filter: function (event, player) {
            return player.countCards("he") > 0;
        },
        onremove: function (player, skill) {
            var cards = player.getExpansions(skill);
            if (cards.length) player.loseToDiscardpile(cards);
        },
        intro: {
            content: "cards",
            onunmark: function (storage, player) {
                player.storage.h_shefu = [];
                player.storage.h_shefu2 = [];
            },
            mark: function (dialog, content, player) {
                if (content && content.length) {
                    dialog.addAuto(content);
                    if (player.isUnderControl(true)) {
                        var str = "";
                        for (var i = 0; i < player.storage.h_shefu2.length; i++) {
                            str += get.translation(player.storage.h_shefu2[i]);
                            if (i < player.storage.h_shefu2.length - 1) {
                                str += "、";
                            }
                        }
                        dialog.add('<div class="text center">' + str + "</div>");
                    }
                }
            },
        },
        content: function () {
            "step 0";
            var list1 = [],
                list2 = [],
                list3 = [];
            for (var i = 0; i < lib.inpile.length; i++) {
                var type = get.type(lib.inpile[i]);
                if (type == "basic") {
                    list1.push(["基本", "", lib.inpile[i]]);
                } else if (type == "trick") {
                    list2.push(["锦囊", "", lib.inpile[i]]);
                } else if (type == "delay") {
                    list3.push(["锦囊", "", lib.inpile[i]]);
                }
            }
            player
                .chooseButton([get.prompt("h_shefu"), [list1.concat(list2).concat(list3), "vcard"]])
                .set("filterButton", function (button) {
                    var player = _status.event.player;
                    if (player.storage.h_shefu2 && player.storage.h_shefu2.includes(button.link[2])) return false;
                    return true;
                })
                .set("ai", function (button) {
                    var rand = _status.event.rand;
                    switch (button.link[2]) {
                        case "sha":
                            return 5 + rand[1];
                        case "tao":
                            return 4 + rand[2];
                        case "lebu":
                            return 3 + rand[3];
                        case "shan":
                            return 4.5 + rand[4];
                        case "wuzhong":
                            return 4 + rand[5];
                        case "shunshou":
                            return 3 + rand[6];
                        case "nanman":
                            return 2 + rand[7];
                        case "wanjian":
                            return 2 + rand[8];
                        default:
                            return rand[0];
                    }
                })
                .set("rand", [Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random()]);
            "step 1";
            if (result.bool) {
                event.cardname = result.links[0][2];
                player.logSkill("h_shefu");
                player.chooseCard("he", "选择一张牌作为“伏兵”", true);
            } else {
                event.finish();
            }
            "step 2";
            if (result.bool) {
                var card = result.cards[0];
                event.card = card;
                player.addToExpansion(card, player, "give").gaintag.add("h_shefu");
            }
            "step 3";
            if (player.getExpansions("h_shefu").includes(event.card)) {
                player.storage.h_shefu.push(card);
                player.storage.h_shefu2.push(event.cardname);
                if (player.isOnline2()) {
                    player.send(function (storage) {
                        game.me.storage.h_shefu2 = storage;
                    }, player.storage.h_shefu2);
                }
                player.syncStorage("h_shefu");
                player.markSkill("h_shefu");
            }
        },
        group: ["h_shefu2"],
    },
    h_shefu2: {
        trigger: { global: ["useCard"] },
        //priority:15,
        audio: "h_shefu",
        filter: function (event, player) {
            if (_status.currentPhase == player || event.player == player) return false;
            return (
                player.storage.h_shefu2 &&
                player.storage.h_shefu2.includes(event.card.name) &&
                event.player.getHistory("lose", function (evt) {
                    return evt.getParent() == event && evt.hs && evt.hs.length == event.cards.length;
                }).length
            );
        },
        direct: true,
        content: function () {
            "step 0";
            var effect = 0;
            if (trigger.card.name == "wuxie" || trigger.card.name == "shan") {
                if (get.attitude(player, trigger.player) < -1) {
                    effect = -1;
                }
            } else if (trigger.targets && trigger.targets.length) {
                for (var i = 0; i < trigger.targets.length; i++) {
                    effect += get.effect(trigger.targets[i], trigger.card, trigger.player, player);
                }
            }
            var str = "设伏：是否令" + get.translation(trigger.player);
            if (trigger.targets && trigger.targets.length) {
                str += "对" + get.translation(trigger.targets);
            }
            str += "使用的" + get.translation(trigger.card) + "失效？";
            var next = player.chooseBool(str, function () {
                var player = _status.event.player;
                var trigger = _status.event.getTrigger();
                if (_status.event.effect < 0) {
                    if (trigger.card.name == "sha") {
                        var target = trigger.targets[0];
                        if (target == player) {
                            return !player.countCards("h", "shan");
                        } else {
                            return target.hp == 1 || (target.countCards("h") <= 2 && target.hp <= 2);
                        }
                    } else {
                        return true;
                    }
                }
                return false;
            });
            next.set("effect", effect);
            "step 1";
            if (result.bool) {
                player.logSkill("h_shefu", trigger.player);
                var index = player.storage.h_shefu2.indexOf(trigger.card.name);
                if (index != -1) {
                    var card = player.storage.h_shefu[index];
                    player.loseToDiscardpile(card);
                    player.storage.h_shefu.splice(index, 1);
                    player.storage.h_shefu2.splice(index, 1);
                    if (player.storage.h_shefu.length == 0) {
                        player.unmarkSkill("h_shefu");
                    } else {
                        player.syncStorage("h_shefu");
                        player.markSkill("h_shefu");
                        if (player.isOnline2()) {
                            player.send(function (storage) {
                                game.me.storage.h_shefu2 = storage;
                            }, player.storage.h_shefu2);
                        }
                    }
                }
                trigger.targets.length = 0;
                trigger.all_excluded = true;
                if (trigger.player == _status.currentPhase) trigger.player.addTempSkill("baiban");
            }
        },
        ai: {
            threaten: 1.8,
            expose: 0.3,
        },
    },
    h_benyu: {
        audio: 2,
        trigger: { player: "damageEnd" },
        filter: function (event, player) {
            if (!event.source) return false;
            var nh1 = player.countCards("h");
            var nh2 = event.source.countCards("h");
            var eh = player.countCards("e");
            if (nh1 + eh > nh2 && event.source.isIn()) return true;
            if (nh1 < Math.min(10, nh2)) return true;
        },
        direct: true,
        content: function () {
            "step 0";
            var num1 = player.countCards("h");
            var num2 = trigger.source.countCards("h");
            var eh = player.countCards("he", function (card) {
                return lib.filter.cardDiscardable(card, player, "h_benyu");
            });
            var bool1 = false,
                bool2 = false;
            if (num1 < Math.min(num2, 10)) bool1 = true;
            if (eh > num2 && trigger.source.isIn()) bool2 = true;
            if (bool1 && bool2) {
                event.chosen = true;
                player
                    .chooseControl("cancel2")
                    .set("prompt", get.prompt("h_benyu", trigger.source))
                    .set("choiceList", ["将手牌摸至" + get.cnNumber(Math.min(num2, 10)) + "张", "弃置至少" + get.cnNumber(num2 + 1) + "张牌并对其造成1点伤害"]);
            } else if (bool2) event.goto(3);
            "step 1";
            if (event.chosen) {
                if (result.control == "cancel2") event.finish();
                else if (result.index == 1) event.goto(3);
                else event._result = { bool: true };
            } else player.chooseBool(get.prompt("h_benyu", trigger.source), "将手牌摸至" + get.cnNumber(Math.min(trigger.source.countCards("h"), 10)) + "张");
            "step 2";
            if (result.bool) {
                player.logSkill("h_benyu", trigger.source);
                player.drawTo(Math.min(trigger.source.countCards("h"), 10));
            }
            event.finish();
            "step 3";
            var num = trigger.source.countCards("h") + 1;
            var args = [[num, player.countCards("he")], "he"];
            if (event.chosen) {
                player.logSkill("h_benyu", trigger.source);
                args.push(true);
            } else {
                args.push(get.prompt("h_benyu", trigger.source));
                args.push("弃置" + get.cnNumber(num) + "张牌并对其造成1点伤害");
            }
            var next = player.chooseToDiscard.apply(player, args);
            if (!event.chosen) next.logSkill = ["h_benyu", trigger.source];
            next.set("ai", function (card) {
                var trigger = _status.event.getTrigger();
                var player = _status.event.player;
                if (ui.selected.cards.length >= _status.event.num) {
                    return -1;
                }
                if (get.damageEffect(trigger.source, player, player) > 0 && (get.value(card, player) < 0 || _status.event.num <= 2)) {
                    return 8 - get.value(card);
                }
                return -1;
            });
            next.set("num", num);
            "step 4";
            if (result.bool) trigger.source.damage();
        },
    },
        h_canshi: {
        audio: 2,
        trigger: { player: "phaseDrawBegin2" },
        check: function (event, player) {
            if (
                player.skipList.includes("phaseUse") ||
                !player.countCards("h", function (card) {
                    return get.type(card, "trick") == "trick" && player.hasUseTarget(card);
                })
            )
                return true;
            var num = game.countPlayer(function (current) {
                if (player.hasZhuSkill("h_guiming") && current.group == "wu") return true;
                return current.isDamaged();
            });
            return num > 1;
        },
        prompt: function (event, player) {
            var num = game.countPlayer(function (current) {
                if (player.hasZhuSkill("h_guiming") && current.group == "wu" && current != player) return true;
                return current.isDamaged();
            });
            return "残蚀：是否多摸" + get.cnNumber(num) + "张牌？";
        },
        filter: function (event, player) {
            return (
                !event.numFixed &&
                game.hasPlayer(function (current) {
                    if (player.hasZhuSkill("h_guiming") && current.group == "wu" && current != player) return true;
                    return current.isDamaged();
                })
            );
        },
        content: function () {
            var num = game.countPlayer(function (current) {
                if (player.hasZhuSkill("h_guiming") && current.group == "wu" && current != player) return true;
                return current.isDamaged();
            });
            if (num > 0) {
                trigger.num += num;
            }
            player.addTempSkill("h_canshi2");
        },
    },
    h_canshi2: {
        trigger: { player: "useCard" },
        forced: true,
        filter: function (event, player) {
            if (player.countCards("he") == 0) return false;
            if (event.card.name == "sha") return true;
            return get.type(event.card) == "trick";
        },
        autodelay: true,
        content: function () {
            player.chooseToDiscard(true, "he");
        },
    },
    h_chouhai: {
        audio: 2,
        trigger: { player: "damageBegin3" },
        forced: true,
        check: function () {
            return false;
        },
        filter: function (event, player) {
            return event.card && event.card.name == "sha" && player.countCards("h") == 0;
        },
        content: function () {
            trigger.num++;
        },
        ai: {
            neg: true,
            effect: {
                target: function (card, player, target, current) {
                    if (card.name == "sha" && target.countCards("h") == 0) return [1, -2];
                },
            },
        },
    },
    h_guiming: {
        unique: true,
        zhuSkill: true,
        locked: true,
        ai: {
            combo: "h_canshi",
        },
    },
        h_twzhuiting: {
        unique: true,
        zhuSkill: true,
        audio: 2,
        global: "h_twzhuiting_global",
        subSkill: {
            global: {
                hiddenWuxie: function (player, info) {
                    if (player.group != "wei" && player.group != "qun") return false;
                    const target = info.target,
                        card = info.card;
                    if (!target || target == player || !target.hasZhuSkill("h_twzhuiting")) return false;
                    if (_status.connectMode && player.countCards("hs") > 0) return true;
                    const color = get.color(card, false);
                    if (color == "none") return false;
                    return player.hasCard(card => get.color(card) == color, "hes");
                },
                audio: "h_twzhuiting",
                forceaudio: true,
                enable: "chooseToUse",
                filter: function (event, player) {
                    if (event.type != "wuxie" || (player.group != "wei" && player.group != "qun")) return false;
                    const info = event.info_map,
                        target = info.target,
                        card = info.card;
                    if (!target || target == player || !target.hasZhuSkill("h_twzhuiting")) return false;
                    const color = get.color(card, false);
                    if (color == "none") return false;
                    return player.hasCard(card => get.color(card) == color, "hes");
                },
                filterCard: function (card) {
                    const info = _status.event.info_map;
                    return info && get.color(card) == get.color(info.card, false);
                },
                viewAs: { name: "wuxie" },
                position: "hes",
                prompt: function () {
                    const info = _status.event.info_map;
                    return "将一张" + get.translation(get.color(info.card)) + "牌当作【无懈可击】对" + get.translation(info.target) + "使用";
                },
                check: function (card) {
                    return 8 - get.value(card);
                },
            },
        },
    },
                "h_tianming": {
        audio: 2,
        trigger: { target: "useCardToTargeted" },
        check: function (event, player) {
            var cards = player.getCards("h");
            if (cards.length <= 2) {
                for (var i = 0; i < cards.length; i++) {
                    if (cards[i].name == "shan" || cards[i].name == "tao") return false;
                }
            }
            return true;
        },
        filter: function (event, player) {
            return event.card.name == "sha";
        },
        content: function () {
            "step 0";
            player.chooseToDiscard(player.maxHp, true, "he");
            player.draw(player.maxHp);
            var players = game.filterPlayer();
            players.sort(function (a, b) {
                return b.hp - a.hp;
            });
            if (players[0].hp > players[1].hp && players[0] != player) {
                players[0].chooseBool(get.prompt2("h_tianming"));
                event.player = players[0];
            } else {
                event.finish();
            }
            "step 1";
            if (result.bool) {
                player.chooseToDiscard(player.maxHp, true, "he");
                player.draw(player.maxHp);
            }
        },
        ai: {
            effect: {
                target_use(card, player, target, current) {
                    if (card.name == "sha") return [1, 0.5];
                },
            },
        },
    },
    h_mizhao: {
        enable: "phaseUse",
        usable: 1,
        audio: 2,
        filter: function (event, player) {
            return player.countCards("h") > 0;
        },
        filterCard: true,
        selectCard: -1,
        filterTarget: function (card, player, target) {
            return player != target;
        },
        discard: false,
        lose: false,
        delay: false,
        ai: {
            order: 1,
            result: {
                player: 0,
                target: function (player, target) {
                    if (target.hasSkillTag("nogain")) return 0;
                    if (player.countCards("h") > 1) {
                        return 1;
                    }
                    var players = game.filterPlayer();
                    for (var i = 0; i < players.length; i++) {
                        if (players[i].countCards("h") && players[i] != target && players[i] != player && get.attitude(player, players[i]) < 0) {
                            break;
                        }
                    }
                    if (i == players.length) {
                        return 1;
                    }
                    return -2 / (target.countCards("h") + 1);
                },
            },
        },
        content: function () {
            "step 0";
            event.target1 = targets[0];
            player.give(cards, targets[0], "giveAuto");
            "step 1";
            if (!targets[0].countCards("h")) {
                event.finish();
                return;
            }
            var players = game.filterPlayer();
            for (var i = 0; i < players.length; i++) {
                if (players[i] != event.target1 && players[i] != player && event.target1.canCompare(players[i])) {
                    break;
                }
            }
            if (i == players.length) {
                event.finish();
            }
            "step 2";
            player
                .chooseTarget(true, "选择拼点目标", function (card, player, target) {
                    return _status.event.target1.canCompare(target) && target != player;
                })
                .set("ai", function (target) {
                    var player = _status.event.player;
                    var eff = get.effect(target, { name: "sha" }, _status.event.target1, player);
                    var att = get.attitude(player, target);
                    if (att > 0) {
                        return eff - 10;
                    }
                    return eff;
                })
                .set("target1", event.target1)
                .set("forceDie", true);
            "step 3";
            if (result.targets.length) {
                event.target2 = result.targets[0];
                event.target1.line(event.target2);
                event.target1.chooseToCompare(event.target2);
            } else {
                event.finish();
            }
            "step 4";
            if (!result.tie) {
                if (result.bool) {
                    if (event.target1.canUse({ name: "sha", isCard: true }, event.target2, false)) event.target1.useCard({ name: "sha", isCard: true }, event.target2);
                } else if (event.target2.canUse({ name: "sha", isCard: true }, event.target1, false)) {
                    event.target2.useCard({ name: "sha", isCard: true }, event.target1);
                }
            }
        },
    },
            "h_qirang":{
                audio:"ext:hh_sp:2",
                trigger:{
                    player:"equipAfter",
                },
                frequent:true,
                filter:function(event,player){
                    return player.getVCards('e').includes(event.card);
                },
                content:async function(event,trigger,player){
                    var card=Array.from(ui.cardPile.childNodes).filter(function(card){
                        return get.type(card,null,false)=='trick';
                    }).randomGet();
                    if(card) await player.gain(card,'gain2');
                },
                ai:{
                    effect:{
                        target:function(card,player,target,current){
                            if(get.type(card)=='equip'&&!get.cardtag(card,'gifts')) return [1,3];
                        },
                    },
                    threaten:1.3,
                },
                group:"h_qirang2",
            },
            "h_qirang2":{
                audio:"h_qirang",
                frequent:true,
                trigger:{
                    player:"loseAfter",
                    global:["equipAfter","addJudgeAfter","gainAfter","loseAsyncAfter","addToExpansionAfter"],
                },
                filter:function(event,player){
                    var evt=event.getl?.(player);
                    return evt?.player===player&&evt.es?.length>0;
                },
                content:async function(event,trigger,player){
                    await lib.skill.h_qirang.content(event,trigger,player);
                },
            },
            "h_yuhua":{
                audio:"ext:hh_sp:2",
                trigger:{
                    player:"damageBegin4",
                },
                forced:true,
                filter:function (event,player){
                    if(event.hasNature()) return false;
                    return !event.card||get.type(event.card,'trick')!='trick';
                },
                content:async function(event,trigger,player){
                    trigger.cancel();
                    var filter=function(card){
                        return get.subtypes(card[card.cardSymbol]||card).includes('equip2');
                    };
                    if(player.hasCard(filter,'e')) await player.chooseToDiscard('e',1,true,filter);
                },
                ai:{
                    effect:{
                        target:function (card,player,target,current){
                            if(get.tag(card,'damage')&&!get.tag(card,'natureDamage')&&get.type(card,'trick')!='trick') return 'zerotarget';
                        },
                    },
                },
                group:["h_yuhua2"],
            },
            "h_yuhua2":{
                audio:"h_yuhua",
                trigger:{
                    player:["loseHpBefore","loseMaxHpBefore"],
                },
                forced:true,
                unique:true,
                filter:function(event,player){
                    return event.num>0;
                },
                content:async function(event,trigger,player){
                    trigger.cancel();
                },
            },
            "h_zishu":{
                locked:true,
                audio:"ext:hh_sp:2",
                subSkill:{
                    discard:{
                        trigger:{
                            global:"phaseEnd",
                        },
                        audio:"h_zishu",
                        forced:true,
                        filter:function(event,player){
                            if(_status.currentPhase!=player){
                                var he=player.getCards('h');
                                var bool=false;
                                player.getHistory('gain',function(evt){
                                    if(!bool&&evt&&evt.cards){
                                        for(var i=0;i<evt.cards.length;i++){
                                            if(he.contains(evt.cards[i])) bool=true;break;
                                        }
                                    }
                                });
                                return bool;
                            }
                            return false;
                        },
                        content:function(){
                                                        player.logSkill('h_zishu_discard');
                            var he=player.getCards('h');
                            var list=[];
                            player.getHistory('gain',function(evt){
                                if(evt&&evt.cards){
                                    for(var i=0;i<evt.cards.length;i++){
                                        if(he.contains(evt.cards[i])) list.add(evt.cards[i]);
                                    }
                                }
                            });
                            player.$throw(list);
                            player.lose(list,ui.discardPile,'visible');
                            game.log(player,'将',list,'置入弃牌堆');
                        },
                        sub:true,
                    },
                    draw:{
                        trigger:{
                            player:"gainAfter",
                        },
                        audio:"h_zishu",
                        forced:true,
                        filter:function(event,player){
                            if(_status.currentPhase!=player) return false;
                            return event.getParent(2).name!='h_zishu_draw';
                        },
                        content:function(){
                            player.draw('nodelay');
                        },
                        sub:true,
                    },
                },
                ai:{
                    threaten:1.2,
                    nogain:1,
                },
                group:["h_zishu_draw","h_zishu_discard"],
            },
            "h_yingyuan":{
                audio:"ext:hh_sp:2",
                trigger:{
                    player:"useCardAfter",
                },
                direct:true,
                filter:function(event,player){
                    if(_status.currentPhase!=player) return false;
                    if(player.getHistory('custom',function(evt){
                        return evt.h_yingyuan_name==event.card.name;
                    }).length>0) return false;
                    return event.cards.filterInD().length>0
                },
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt('h_yingyuan'),'将'+get.translation(trigger.cards)+'交给一名其他角色',function(card,player,target){
                        return target!=player;
                    }).set('ai',function(target){
                        if(target.hasJudge('lebu')) return 0;
                        var att=get.attitude(_status.event.player,target);
                        if(att<3) return 0;
                        if(target.hasSha()&&_status.event.sha){
                            att/=5;
                        }
                        if(event.wuxie&&target.needsToDiscard(1)){
                            att/=5;
                        }
                        return att/(1+get.distance(player,target,'absolute'));
                    }).set('sha',trigger.cards[0].name=='sha').set('wuxie',trigger.cards[0].name=='wuxie');
                    'step 1'
                    if(result.bool){
                        player.logSkill('h_yingyuan',result.targets[0]);
                        result.targets[0].gain(trigger.cards.filterInD(),'gain2');
                        player.getHistory('custom').push({h_yingyuan_name:trigger.card.name});
                    }
                },
            },
            "h_fengpo":{
                usable:1,
                audio:"ext:hh_sp:4",
                trigger:{
                    player:"useCardToPlayered",
                },
                filter:function (event,player){
        if(!player.isPhaseUsing()) return false;
        if(!['basic','trick'].contains(get.type(event.card))) return false;
        if(get.tag(event.card,'damage')) return true;
        return false;
    },
                direct:true,
                content:function(){
                    'step 0'
                    player.chooseControl('摸牌并增加伤害','获得目标的牌','cancel2').set('prompt',get.prompt2('h_fengpo'));
                    'step 1'
                    if(result.control&&result.control!='cancel2'){
                        player.logSkill('h_fengpo',trigger.target);
                        var nd=trigger.target.countCards('h',{suit:'diamond'});
                        if(result.control=='摸牌并增加伤害'){
                            player.draw(nd);
trigger.target.addTempSkill('h_fengpo2');
                        }
                        else{
player.line(trigger.target);
player.gain(trigger.target.getCards('h',{suit:'diamond'}));
                        }
                    }
                },
            },
            "h_fengpo2":{
                silent:true,
                popup:false,
                forced:true,
                trigger:{
                    player:"damageBegin1",
                },
                audio:"ext:hh_sp:false",
                content:function(){
                            var nd=player.countCards('h',{suit:'diamond'});
                    trigger.num+=nd;
player.removeSkill('h_fengpo2');
                },
            },
            "h_fengpo3":{
            },
            "c_mayunlu":{
                audio:"ext:hh_sp:true",
                trigger:{
                    global:"gameDrawBefore",
                },
                forced:true,
                content:function (){
    },
            },
            "h_huxiao":{
                trigger:{
                    source:"damageSource",
                },
                forced:true,
                filter:function(event,player){
                    if(event._notrigger.contains(event.player)) return false;
                    return event.nature=='fire';
                },
                content:function(){
                    if(!player.storage.h_huxiao3){
                        player.storage.h_huxiao3=[];
                    }
                    player.storage.h_huxiao3.add(trigger.player);
                    game.asyncDraw([trigger.player,player]);
                    player.addTempSkill('h_huxiao3');
                },
                subSkill:{
                    clear:{
                        trigger:{
                            source:"damageSource",
                        },
                        priority:-7,
                        silent:true,
                        content:function(){
                            delete player.storage.h_huxiao;
                        },
                        sub:true,
                        forced:true,
                        popup:false,
                    },
                },
            },
            "h_huxiao3":{
                onremove:true,
                mark:true,
                intro:{
                    content:"players",
                },
                mod:{
                    cardUsable:function(card,player,num){
                        if(typeof num=='number') return num+100;
                    },
                    playerEnabled:function(card,player,target){
                        var bool=false;
                        if(player.storage.h_huxiao3&&ui.selected.targets.length){
                            for(var i=0;i<player.storage.h_huxiao3.length;i++){
                                if(ui.selected.targets.contains(player.storage.h_huxiao3[i])){bool=true;break}
                            }
                        }
                        if(!bool&&(!player.storage.h_huxiao3||!player.storage.h_huxiao3.contains(target))){
                            var num=player.getCardUsable(card)-100;
                            if(num<=0) return false;
                        }
                    },
                },
            },
            "h_gypwuji":{
                skillAnimation:true,
                animationColor:"orange",
                audio:"ext:hh_sp:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                forced:true,
                unique:true,
                juexingji:true,
                filter:function(event,player){
                    return player.getStat('damage')>=3&&!player.storage.h_gypwuji;
                },
                content:function(){
                    "step 0"
                    player.gainMaxHp();
                    "step 1"
                    player.recover();
                    player.awakenSkill('h_gypwuji');
                    player.storage.h_gypwuji=true;

                    var card=get.cardPile('qinglong','field');
                    if(card){
                        player.gain(card,'gain2','log');
                    }
                },
            },
            "h_xueji":{
                audio:"ext:hh_sp:4",
                enable:"phaseUse",
                usable:1,
                filter:function(event,player){
                    return player.countCards('he',{color:'red'})>0;
                },
                filterTarget:true,
                selectTarget:function(){
                    var player=_status.event.player
                    return [1,Math.max(1,player.getDamagedHp())];
                },
                position:"he",
                filterCard:{
                    color:"red",
                },
                check:function(card){
                    return 8-get.value(card);
                },
                multitarget:true,
                multiline:true,
                line:"fire",
                content:function(){
                    'step 0'
                    event.delay=false;
                    for(var i=0;i<targets.length;i++){
                        if(!targets[i].isLinked()){
                            targets[i].link(true);
                            event.delay=true;
                        }
                    }
                    'step 1'
                    if(event.delay){
                        game.delay();
                    }
                    'step 2'
                    targets[0].damage('fire','nocard');
                },
                ai:{
                    damage:true,
                    threaten:1.5,
                    order:7,
                    result:{
                        target:function(player,target){
                            var eff=get.damageEffect(target,player,target,'fire');
                            if(target.isLinked()){
                                return eff/10;
                            }
                            else{
                                return eff;
                            }
                        },
                    },
                },
            },
            "c_guanyinpin":{
                audio:"ext:hh_sp:true",
                trigger:{
                    global:"gameDrawBefore",
                },
                forced:true,
                content:function (){
    },
            },
            "h_moukui":{
                trigger:{
                    player:"useCardToPlayered",
                },
                direct:true,
                filter:function(event,player){
                    return event.card.name=='sha';
                },
                audio:"ext:hh_sp:2",
                content:function(){
                    "step 0"
                    var controls=['draw_card'];
                    if(trigger.target.countCards('he')){
                        controls.push('discard_card');
                    }
                    controls.push('cancel');
                    player.chooseControl(controls).set('ai',function(){
                        var trigger=_status.event.getTrigger();
                        if(trigger.target.countCards('he')&&get.attitude(_status.event.player,trigger.target)<0){
                            return 'discard_card';
                        }
                        else{
                            return 'draw_card';
                        }
                    }).set('prompt',get.prompt2('h_moukui'));
                    "step 1"
                    if(result.control=='draw_card'){
                        player.draw();
                                                player.recover();
                        player.logSkill('h_moukui');
                    }
                    else if(result.control=='discard_card'&&trigger.target.countCards('he')){
                        player.discardPlayerCard(trigger.target,'he',true).logSkill=['h_moukui',trigger.target];
                                                trigger.target.loseHp();
                    }
                    else event.finish();
                    "step 2"
                    player.addTempSkill('h_moukui2','shaEnd')
                },
                ai:{
                    expose:0.1,
                },
            },
            "h_moukui2":{
                audio:"ext:hh_sp:false",
                trigger:{
                    player:"shaMiss",
                },
                forced:true,
                filter:function(event,player){
                    return player.countCards('he')>0;
                },
                content:function(){
                    trigger.target.discardPlayerCard(player,true);
                                        player.loseHp();
                },
            },
            "h_jili":{
                audio:"ext:hh_sp:2",
                trigger:{
                    global:"useCardToTarget",
                },
                forced:true,
                check:function(event,player){
                    return get.effect(player,event.card,event.player,player)>0;
                },
                filter:function(event,player){
                    if(get.color(event.card)!='red') return false;
                    if(!event.targets) return false;
                    if(event.player==player) return false;
                    if(event.targets.contains(player)) return false;
                    if(get.info(event.card).multitarget) return false;
                    var type=get.type(event.card);
                    if(type!='basic'&&type!='trick') return false;
                    if(lib.filter.targetEnabled2(event.card,event.player,player)){
                        for(var i=0;i<event.targets.length;i++){
                            if(get.distance(event.targets[i],player)<=1) return true;
                        }
                    }
                    return false;
                },
                autodelay:true,
                content:function(){
                    trigger.getParent().targets.add(player);
                    trigger.player.line(player,'green');
                },
            },
            "h_zhidao":{
                audio:"ext:hh_sp:2",
                trigger:{
                    source:"damageSource",
                },
                filter:function(event,player){
                    if(event._notrigger.contains(event.player)) return false;
                    return _status.currentPhase==player&&event.player.isAlive()&&
                    event.player.countCards('hej')>0&&event.player!=player;
                },
                forced:true,
                content:function(){
                    var num=0;
                    if(trigger.player.countCards('h')) num++;
                    if(trigger.player.countCards('e')) num++;
                    if(trigger.player.countCards('j')) num++;
                    if(num){
                        player.gainPlayerCard(trigger.player,num,'hej',true).set('filterButton',function(button){
                            for(var i=0;i<ui.selected.buttons.length;i++){
                                if(get.position(button.link)==get.position(ui.selected.buttons[i].link)) return false;
                            }
                            return true;
                        });
                    }
                    trigger.player.addTempSkill('qianxing');
                },
            },
            "h_zhidao2":{
                mod:{
                    playerEnabled:function(card,player,target){
                        if(player!=target) return false;
                    },
                },
            },
            "h_zhoufu":{
                audio:"ext:hh_sp:2",
                enable:"phaseUse",
                usable:1,
                filterCard:true,
                filterTarget:function(card,player,target){
                    return player!=target&&!target.hasSkill('h_zhoufu2');
                },
                prepare:"throw",
                discard:false,
                visible:true,
                toStorage:true,
                content:function(){
                    //player.lose(cards,ui.special,'toStorage');
                    target.$gain2(cards);
                    target.storage.h_zhoufu2=cards[0];
                    target.addSkill('h_zhoufu2');
                    target.storage.h_zhoufu3=player;
                    //ui.special.appendChild(cards[0]);
                    target.syncStorage('h_zhoufu2');
                },
                check:function(card){
                    return 6-get.value(card)
                },
                ai:{
                    expose:0.1,
                    order:1,
                    result:{
                        target:-1,
                    },
                },
            },
            "h_zhoufu2":{
                trigger:{
                    player:"judgeBefore",
                },
                forced:true,
                mark:"card",
                filter:function(event){
                 return !event.directresult;
                },
                content:function(){
                    "step 0"
                    trigger.directresult=player.storage.h_zhoufu2;
                    delete player.storage.h_zhoufu2;
                    player.removeSkill('h_zhoufu2');
                    delete player.storage.h_zhoufu2_markcount;
                    if(player.storage.h_zhoufu3.isIn()){
                        player.storage.h_zhoufu3.line(player,'green');
                    }
                    "step 1"
                    player.addTempSkill('h_zhoufu3');
                },
                intro:{
                    content:"card",
                    onunmark:function(storage,player){
                        if(storage){
                            player.$throw(storage,1000);
                            game.cardsDiscard(storage);
                            game.log(storage,'被置入了弃牌堆');
                        }
                        delete player.storage.h_zhoufu2;
                    },
                },
            },
            "h_zhoufu3":{
                trigger:{
                    global:"phaseEnd",
                },
                silent:true,
                content:function(){
                    if(player.storage.h_zhoufu3.isIn()){
                        player.storage.h_zhoufu3.logSkill('h_zhoufu',player);
                        player.loseHp();
                    }
                    delete player.storage.h_zhoufu3;
                },
                onremove:true,
                forced:true,
                popup:false,
            },
            "h_yingbin":{
                audio:"ext:hh_sp:2",
                trigger:{
                    global:"useCard",
                },
                filter:function(event,player){
                    return event.player.hasSkill('h_zhoufu2')&&event.player.storage.h_zhoufu3==player&&
                        get.suit(event.player.storage.h_zhoufu2)==get.suit(event.card);
                },
                forced:true,
                autodelay:true,
                content:function(){
                                        trigger.player.loseHp();
                    player.draw();
                    if(trigger.player.storage.h_zhoufu2_markcount==1){
                        trigger.player.removeSkill('h_zhoufu2');
                        delete trigger.player.storage.h_zhoufu2;
                        delete trigger.player.storage.h_zhoufu2_markcount;
                        delete trigger.player.storage.h_zhoufu3;
                    }
                    else{
                        trigger.player.storage.h_zhoufu2_markcount=1;
                        trigger.player.updateMarks();
                    }
                },
            },
            "h_yuanhu":{
                audio:"ext:hh_sp:3",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                direct:true,
                filter:function(event,player){
                    return player.countCards('he',{type:'equip'})>0;
                },
                content:function(){
                    "step 0"
                    player.chooseCardTarget({
                        filterCard:function(card){
                            return get.type(card)=='equip';
                        },
                        position:'he',
                        filterTarget:function(card,player,target){
                            return target.isEmpty(get.subtype(card));
                        },
                        ai1:function(card){
                            return 6-get.value(card);
                        },
                        ai2:function(target){
                            return get.attitude(_status.event.player,target)-3;
                        },
                        prompt:get.prompt2('h_yuanhu')
                    });
                    "step 1"
                    if(result.bool){
                        player.logSkill('h_yuanhu',result.targets);
                        var thisTarget=result.targets[0];
                        var thisCard=result.cards[0];
                        thisTarget.equip(thisCard);
                        event.target=thisTarget;
                        if(thisTarget!=player){
                            player.$give(thisCard,thisTarget,false);
                        }
                        switch(get.subtype(thisCard)){
                            case 'equip1':{
                                if(!game.hasPlayer(function(current){
                                    return get.distance(thisTarget,current)<=1;
                                })){
                                    event.finish();
                                    return;
                                }
                                game.delay();
                                player.chooseTarget(true,function(card,player,target){
                                    return get.distance(_status.event.thisTarget,target)<=1&&target.countCards('hej');
                                }).set('ai',function(target){
                                    var attitude=get.attitude(_status.event.player,target);
                                    if(attitude>0&&target.countCards('j')){
                                        return attitude*1.5;
                                    }
                                    return -attitude;
                                }).set('thisTarget',thisTarget);
                                return;
                            }
                            case 'equip2':{
                                thisTarget.draw(2);event.finish();
                                return;
                            }
                            case 'equip5':{
                                thisTarget.insertPhase();
                                event.finish();
                                return;
                            }
                            default:{
                                thisTarget.recover();
                                event.finish();
                                return;
                            }
                        }
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    if(result.targets.length){
                        player.discardPlayerCard(2,true,result.targets[0],'hej');
                    }
                },
            },
            "h_quji":{
                audio:"ext:hh_sp:2",
                enable:"phaseUse",
                usable:1,
                position:"he",
                filterCard:true,
                selectCard:function(){
                    var player=_status.event.player;
                    return player.getDamagedHp();
                },
                filterTarget:function(card,player,target){
                    return target.hp<target.maxHp;
                },
                filter:function(event,player){
                    return player.hp<player.maxHp;
                },
                selectTarget:function(){
                    return [1,ui.selected.cards.length];
                },
                complexSelect:true,
                check:function(card){
                    if(get.color(card)=='black') return -1;
                    return 9-get.value(card);
                },
                content:function(){
                    "step 0"
                                        target.draw(player.getDamagedHp());
                    target.recover();
                    "step 1"
                    if(target==targets[targets.length-1]){
                        for(var i=0;i<cards.length;i++){
                            if(get.color(cards[i],player)=='black'){
                                player.loseHp();
                                break;
                            }
                        }
                    }
                },
                ai:{
                    result:{
                        target:1,
                    },
                    order:6,
                },
            },
            "h_junbing":{
                audio:"ext:hh_sp:2",
                trigger:{
                    global:"phaseJieshuBegin",
                },
                filter:function(event,player){
                    return event.player.countCards('h')<=1;
                },
                direct:true,
                checkx:function(target,player){
                    if(target){
                        var num=target.countCards('h');
                        var att=get.attitude(player,target);
                        if(num==0) return true;
                        if(num==1) return att>-1;
                        if(num==2) return att>0;
                        return att>1;
                    }
                    return false;
                },
                content:function(){
                    "step 0"
                    event.target=player;
                    event.player=trigger.player;
                    event.player.chooseBool('是否对'+get.translation(event.target)+'发动【郡兵】？',event.player==event.target?'摸两张牌':'摸两张牌，将所有手牌交给该角色，然后该角色交给你最多等量的手牌').set('choice',lib.skill.h_junbing.checkx(event.target,event.player));
                    "step 1"
                    if(!result.bool){event.finish();return}
                    target.logSkill('h_junbing',player);
                    if(player==target) event.finish();
                    player.draw(2);
                    "step 2"
                    var cards=player.getCards('h');
                    target.gain(cards,player,'giveAuto');
                    event.num=cards.length;
                    game.delay();
                    "step 3"
                    target.chooseCard('选择还给'+get.translation(player)+'的牌',true,[0,event.num]);
                    game.delay(0.2);
                    "step 4"
                    player.gain(result.cards,target,'giveAuto');
                    game.delay();
                },
            },
            "h_fuman":{
                audio:"ext:hh_sp:2",
                enable:"phaseUse",
                filterTarget:function(card,player,target){
                    return !target.hasSkill('h_fuman2')&&target!=player;
                },
                filter:function(event,player){
                    return player.countCards('h');
                },
                discard:false,
                lose:false,
                delay:false,
                filterCard:{
                },
                content:function(){
                    target.gain(cards,player,'giveAuto');
                    target.storage.h_fuman3=cards[0];
                    target.storage.h_fuman2=player;
                    target.addTempSkill('h_fuman2',{player:'phaseAfter'});
                },
                check:function(card){
                    return 6-get.value(card);
                },
                ai:{
                    order:2,
                    result:{
                        target:function(player,target){
                            if(!target.hasSha()) return 1.2;
                            return 1;
                        },
                    },
                },
            },
            "h_fuman2":{
                mod:{
                    aiOrder:function(player,card,num){
                        if(card==player.storage.h_fuman3&&player.storage.h_fuman2.isIn()) return num+get.sgn(get.attitude(player,player.storage.h_fuman2));
                    },
                },
                trigger:{
                    player:"useCard",
                },
                forced:true,
                filter:function(event,player){
                    return event.cards.contains(player.storage.h_fuman3)&&player.storage.h_fuman2.isIn();
                },
                mark:true,
                intro:{
                    content:"下个回合结束之前使用“抚蛮”牌时，令$一张牌",
                },
                content:function(){
                    'step 0'
                    game.delayx();
                    'step 1'
                    player.line(player.storage.h_fuman2,'green');
                    player.storage.h_fuman2.draw();
                },
                onremove:function(player){
                    delete player.storage.h_fuman2;
                    delete player.storage.h_fuman3;
                },
            },
            "h_kaikang":{
                audio:"ext:hh_sp:2",
                trigger:{
                    global:"useCardToTargeted",
                },
                filter:function(event,player){
                    return (event.card.name=='sha'||event.card.name=='juedou')&&get.distance(player,event.target)<=2;
                                        
                },
                check:function(event,player){
                    return get.attitude(player,event.target)>=0;
                },
                content:function(){
                    "step 0"
                    player.draw();
                    if(trigger.target!=player){
                        player.chooseCard(true,'he','交给'+get.translation(trigger.target)+'一张牌').set('ai',function(card){
                            if(get.position(card)=='e') return -1;
                            if(card.name=='shan') return 1;
                            if(get.type(card)=='equip') return 0.5;
                            return 0;
                        });
                    }
                    else{
                        event.finish();
                    }
                    "step 1"
                    trigger.target.gain(result.cards,player,'give');
                    game.delay();
                    event.card=result.cards[0];
                    "step 2"
                    if(trigger.target.getCards('h').contains(card)&&get.type(card)=='equip'){
                        trigger.target.chooseUseTarget(card);
                    }
                },
                ai:{
                    threaten:1.1,
                },
            },
            "h_heishang":{
                audio:"ext:hh_sp:2",
                forced:true,
                trigger:{
                    player:"loseAfter",
                },
                filter:function(event,player){ 
        if(event.type!='discard') return; 
        for(var i=0;i<event.cards2.length;i++){ 
            if(get.color(event.cards2[i],event.hs.contains(event.cards2[i])?event.player:false)=='black'){ 
                return true; 
            } 
        } 
        return false; 
    },
                check:function(event,player){ 
        return get.attitude(player,event.target)<=0; 
    },
                content:function(){
        "step 0" 
        player.chooseTarget(get.prompt2('h_heishang'),function(card,player,target){ 
            return player!=target&&_status.event.sourcex!=target; 
        }).set('ai',function(target){ 
            var num=get.attitude(_status.event.player,target); 
        }).set('sourcex',trigger.source); 
        "step 1" 
        if(result.bool){ 
            var target=result.targets[0]; 
            target.useCard({name:'shunshou',isCard:true},player);
            player.draw(3); 
        } 
    },
            },
            "h_lianzhu":{
                audio:"ext:hh_sp:2",
                enable:"phaseUse",
                usable:1,
                filterCard:true,
                position:"he",
                filterTarget:function(card,player,target){
                    return target!=player;
                },
                check:function(card){
                    var num=get.value(card);
                    if(get.color(card)=='black'){
                        if(num>=6) return 0;
                        return 20-num;
                    }
                    else{
                        if(_status.event.player.needsToDiscard()){
                            return 7-num;
                        }
                    }
                    return 0;
                },
                discard:false,
                lose:false,
                delay:false,
                content:function(){
                    'step 0'
                    target.gain(cards,player,'giveAuto');
                    if(get.color(cards[0])=='black'){
                        target.chooseToDiscard(2,'he','弃置两张牌，或令'+get.translation(player)+'摸两张牌').set('ai',function(card){
                            if(_status.event.goon) return 7-get.value(card);
                            return 0;
                        }).set('goon',get.attitude(target,player)<0);
                    }
                    else{
                        event.finish();
                    }
                    'step 1'
                    if(!result.bool){
                        player.draw(2);
                    }
                },
                ai:{
                    order:8,
                    expose:0.2,
                    result:{
                        target:function(player,target){
                            if(ui.selected.cards.length&&get.color(ui.selected.cards[0])=='red'){
                                if(target.countCards('h')<player.countCards('h')) return 1;
                                return 0.5;
                            }
                            return -1;
                        },
                    },
                },
            },
            "h_xiehui":{
                mod:{
                    ignoredHandcard:function(card,player){
                        if(get.color(card)=='black'){
                            return true;
                        }
                    },
                    cardDiscardable:function(card,player,name){
                        if(name=='phaseDiscard'&&get.color(card)=='black') return false;
                    },
                },
                trigger:{
                    global:"gainAfter",
                },
                forced:true,
                popup:false,
                filter:function(event,player){
                    if(event.player!=player){
                        var hs=event.player.getCards('h');
                        var evt=event.getl(player);
                        return evt&&evt.cards2&&evt.cards2.filter(function(card){
                            return hs.contains(card)&&get.color(card,event.player)=='black';
                        }).length>0;
                    }
                    return false;
                },
                content:function(){
                    trigger.player.addSkill('h_xiehui2');
                    var hs=trigger.player.getCards('h');
                    var cards=trigger.getl(player).cards2.filter(function(card){
                        return hs.contains(card)&&get.color(card,trigger.player)=='black';
                    });
                    trigger.player.addGaintag(cards,'h_xiehui');
                },
            },
            "h_xiehui2":{
                mark:true,
                intro:{
                    content:"不能使用、打出或弃置获得的黑色牌",
                },
                mod:{
                    cardDiscardable:function(card,player){
                        if(card.hasGaintag('h_xiehui')) return false;
                    },
                    "cardEnabled2":function(card,player){
                        if(get.itemtype(card)=='card'&&card.hasGaintag('h_xiehui')) return false;
                    },
                },
                trigger:{
                    player:"changeHp",
                },
                forced:true,
                popup:false,
                charlotte:true,
                filter:function(event){
                    return event.num<0;
                },
                content:function(){
                    player.removeSkill('h_xiehui2');
                },
                onremove:function(player){
                    player.removeGaintag('h_xiehui');
                },
            },
            "h_tuogu":{
                audio:"ext:hh_sp:2",
                trigger:{
                    global:"die",
                },
                filter:function(event,player){
                    return event.player.getStockSkills('仲村由理','天下第一').filter(function(skill){
                        var info=get.info(skill);
                        return info&&!info.juexingji&&!info.hiddenSkill&&!info.zhuSkill&&!info.charlotte&&!info.limited;
                    }).length>0;
                },
                logTarget:"player",
                content:function(){
                    'step 0'
                    var list=trigger.player.getStockSkills('仲村由理','天下第一').filter(function(skill){
                        var info=get.info(skill);
                        return info&&!info.juexingji&&!info.hiddenSkill&&!info.zhuSkill&&!info.charlotte&&!info.limited;
                    });
                    if(list.length==1) event._result={control:list[0]};
                    else trigger.player.chooseControl(list).set('prompt','选择令'+get.translation(player)+'获得一个技能').set('forceDie',true).set('ai',function(){
                        return list.randomGet();
                    });
                    'step 1'
                    if(player.storage.h_tuogu) player.removeSkill(player.storage.h_tuogu);
                    player.storage.h_tuogu=result.control;
                    player.markSkill('h_tuogu');
                    player.addSkillLog(result.control);
                    game.broadcastAll(function(skill){
                        var list=[skill];
                        game.expandSkills(list);
                        for(var i of list){
                            var info=lib.skill[i];
                            if(!info) continue;
                            if(!info.audioname2) info.audioname2={};
                            info.audioname2.caoshuang='h_tuogu';
                        }
                    },result.control);
                },
                mark:true,
                intro:{
                    content:"当前托孤技能：$",
                },
            },
            "h_shanzhuan":{
                trigger:{
                    source:"damageSource",
                },
                audio:"ext:hh_sp:2",
                direct:true,
                filter:function(event,player){
                    return player!=event.player&&!event.player.storage._disableJudge&&event.player.countCards('he')&&!event.player.countCards('j');
                },
                content:function(){
                    'step 0'
                    player.choosePlayerCard(trigger.player,'he',get.prompt('h_shanzhuan',trigger.player)).set('ai',function(card){
                        if(get.attitude(_status.event.player,_status.event.target)>=0) return 0;
                        return get.buttonValue(card);
                    });
                    'step 1'
                    if(result.bool){
                        player.logSkill('h_shanzhuan',trigger.player);
                        var card=result.cards[0];
                        trigger.player.$throw(card);
                        game.delayx();
                        if(get.type(card,false)=='delay') trigger.player.addJudge(card);
                        else trigger.player.addJudge({name:get.color(card,false)=='red'?'lebu':'bingliang'},result.cards);
                    }
                },
                group:"h_shanzhuan_draw",
                subfrequent:["draw"],
                subSkill:{
                    draw:{
                        audio:"h_shanzhuan",
                        trigger:{
                            player:"phaseEnd",
                        },
                        frequent:true,
                        prompt:"是否发动【擅专】摸一张牌？",
                        filter:function(event,player){
                            return !player.getHistory('sourceDamage').length;
                        },
                        content:function(){
                            player.draw();
                        },
                        sub:true,
                    },
                },
            },
            "h_hongyuan":{
                trigger:{
                    player:"phaseDrawBegin2",
                },
                direct:true,
                audio:"ext:hh_sp:2",
                filter:function(event,player){
                    return !event.numFixed&&event.num>0;
                },
                content:function(){
                    "step 0"
                    var check;
                    if(player.countCards('h')==0){
                        check=false;
                    }
                    else{
                        check=(game.countPlayer(function(current){
                            return player!=current&&get.attitude(player,current)>1;
                        })>=2);
                    }
                    if(get.is.versus()){
                        event.versus=true;
                        player.chooseBool(get.prompt2('h_hongyuan')).ai=function(){
                            return game.countPlayer(function(current){
                                return player.side==current.side;
                            })>2;
                        };
                    }
                    else{
                        player.chooseTarget(get.prompt2('h_hongyuan'),[1,3],function(card,player,target){
                            return true;
                        },function(target){
                            if(!_status.event.check) return 0;
                            return get.attitude(_status.event.player,target);
                        }).set('check',check);
                    }
                    "step 1"
                    if(result.bool){
                        var targets;
                        if(event.versus){
                            targets=game.filterPlayer(function(current){
                                return current!=player&&current.side==player.side;
                            });
                        }
                        else{
                            targets=result.targets;
                        }
                        player.logSkill('h_hongyuan',targets);
                        game.asyncDraw(targets);
                        trigger.num--;
                    }
                },
            },
            "h_huanshi":{
                audio:"ext:hh_sp:2",
                trigger:{
                    global:"judge",
                },
                filter:function(event,player){
                    return player.countCards('he')>0;
                },
                logTarget:"player",
                check:function(event,player){
                    if(get.attitude(player,event.player)<=0) return false;
                    var cards=player.getCards('he');
                    var judge=event.judge(event.player.judging[0]);
                    for(var i=0;i<cards.length;i++){
                        var judge2=event.judge(cards[i]);
                        if(judge2>judge) return true;
                        if(_status.currentPhase!=player&&judge2==judge&&get.color(cards[i])=='red'&&get.useful(cards[i])<5) return true;
                    }
                    return false;
                },
                content:function(){
                    "step 0"
                    var target=trigger.player;
                    var judge=trigger.judge(target.judging[0]);
                    var attitude=get.attitude(target,player);
                    target.choosePlayerCard('请选择代替判定的牌','he','visible',true,player).set('ai',function(button){
                        var card=button.link;
                        var judge=_status.event.judge;
                        var attitude=_status.event.attitude;
                        var result=trigger.judge(card)-judge;
                        var player=_status.event.player;
                        if(result>0){
                            return 20+result;
                        }
                        if(result==0){
                            if(_status.currentPhase==player) return 0;
                            if(attitude>=0){
                                return get.color(card)=='red'?7:0-get.value(card);
                            }
                            else{
                                return get.color(card)=='black'?10:0+get.value(card);
                            }
                        }
                        if(attitude>=0){
                            return get.color(card)=='red'?0:-10+result;
                        }
                        else{
                            return get.color(card)=='black'?0:-10+result;
                        }
                    }).set('filterButton',function(button){
                        var player=_status.event.target;
                        var card=button.link;
                        var mod2=game.checkMod(card,player,'unchanged','cardEnabled2',player);
                        if(mod2!='unchanged') return mod2;
                        var mod=game.checkMod(card,player,'unchanged','cardRespondable',player);
                        if(mod!='unchanged') return mod;
                        return true;
                    }).set('judge',judge).set('attitude',attitude);
                    "step 1"
                    if(result.bool){
                        event.card=result.links[0];
                        player.respond(event.card,'highlight').nopopup=true;
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    if(result.bool){
                        if(trigger.player.judging[0].clone){
                            trigger.player.judging[0].clone.classList.remove('thrownhighlight');
                            game.broadcast(function(card){
                                if(card.clone){
                                    card.clone.classList.remove('thrownhighlight');
                                }
                            },trigger.player.judging[0]);
                            game.addVideo('deletenode',player,get.cardsInfo([trigger.player.judging[0].clone]));
                        }
                        game.cardsDiscard(trigger.player.judging[0]);
                        trigger.player.judging[0]=event.card;
                        trigger.orderingCards.add(event.card);
                        game.log(trigger.player,'的判定牌改为',event.card);
                        game.delay(2);
                    }
                },
                ai:{
                    rejudge:true,
                    tag:{
                        rejudge:1,
                    },
                },
            },
            "h_mingzhe":{
                audio:"ext:hh_sp:2",
                trigger:{
                    player:["useCard","respond","loseAfter"],
                },
                frequent:true,
                filter:function(event,player){
                    if(player==_status.currentPhase) return false;
                    if(event.name!='lose') return get.color(event.card)=='red';
                    if(event.type!='discard') return false;
                    if(event.cards2){
                        for(var i=0;i<event.cards2.length;i++){
                            if(get.color(event.cards2[i],player)=='red') return true;
                        }
                    }
                    return false;
                },
                content:function(){
                    "step 0"
                    event.count=1;
                    if(trigger.name=='lose'){
                        event.count=0;
                        for(var i=0;i<trigger.cards2.length;i++){
                            if(get.color(trigger.cards2[i],player)=='red') event.count++;
                        }
                    }
                    "step 1"
                    player.draw();
                    event.count--;
                    "step 2"
                    if(event.count){
                        player.chooseBool(get.prompt2('h_mingzhe')).set('frequentSkill','h_mingzhe');
                    }
                    else event.finish();
                    "step 3"
                    if(result.bool){
                        player.logSkill('h_mingzhe');
                        event.goto(1);
                    }
                },
                ai:{
                    threaten:0.7,
                },
            },
            "h_kuangfu":{
                trigger:{
                    source:"damageSource",
                },
                direct:true,
                audio:"ext:hh_sp:2",
                filter:function(event){
                    if(event._notrigger.contains(event.player)) return false;
                    return event.player.countCards('e');
                },
                content:function(){
                    "step 0"
                    var neg=get.attitude(player,trigger.player)<=0;
                    player.logSkill('h_kuangfu');
                    var cards=trigger.player.getCards('e');
        if(cards.length){
            player.gain(cards,trigger.player);
            trigger.player.$giveAuto(cards,player);
        }
                },
            },
            "h_neifa":{
                audio:"ext:hh_sp:2",
                trigger:{
                    player:"phaseUseBegin",
                },
                direct:true,
                content:function(){
                    'step 0'
                    _status.noclearcountdown=true;
                    if(game.hasPlayer(function(current){
                        return current.countGainableCards(player,'ej')>0;
                    })){
                        player.chooseControl('cancel2').set('choiceList',[
                            '摸两张牌，然后弃置一张牌',
                            '获得场上的一张牌，然后弃置一张牌',
                        ]).set('prompt',get.prompt('h_neifa')).set('ai',function(){
                            if(game.hasPlayer(function(current){
                                var att=get.attitude(player,current);
                                if(att==0) return false;
                                if(att<0) return current.countCards('e',function(card){
                                    return get.value(card,current)>5;
                                })>0;
                                return current.countCards('ej',function(card){
                                    return get.position(card)=='j'||get.value(card,current)<=0;
                                })>0;
                            })) return 1;
                            return 0;
                        });
                    }
                    else{
                        player.chooseControl('ok','cancel2').set('prompt',get.prompt2('h_neifa'));
                    }
                    'step 1'
                    if(result.control=='cancel2'){
                        delete _status.noclearcountdown;
                        if(!_status.noclearcountdown){
                            game.stopCountChoose();
                        }
                        event.finish();
                        return;
                    }
                    else if(result.index==1){
                        player.chooseTarget('请选择一名角色，获得其装备区或判定区内的一张牌',true,function(card,player,target){
                            return target.countGainableCards(player,'ej')>0;
                        }).set('ai',function(target){
                            var player=_status.event.player;
                            var att=get.attitude(player,target);
                            if(att>0&&target.countCards('ej',function(card){
                                return get.position(card)=='j'||get.value(card,target)<=0;
                            })) return 2*att;
                            else if(att<0&&target.countCards('e',function(card){
                                return get.value(card,target)>5;
                            })) return -att;
                            return -1;
                        });
                    }
                    else{
                        delete _status.noclearcountdown;
                        if(!_status.noclearcountdown){
                            game.stopCountChoose();
                        }
                        player.logSkill('h_neifa');
                        player.draw(2);
                        event.goto(3)
                    }
                    'step 2'
                    delete _status.noclearcountdown;
                    if(!_status.noclearcountdown){
                        game.stopCountChoose();
                    }
                    if(result.bool){
                        var target=result.targets[0];
                        player.logSkill('h_neifa',target);
                        player.gainPlayerCard(target,'ej',true);
                    }
                    'step 3'
                    player.chooseToDiscard(true,'he').set('ai',function(cardx){
                        var player=_status.event.player;
                        var num=0;
                        var hs=player.getCards('h');
                        var muniu=player.getEquip('muniu');
                        var subs=[];
                        if(muniu&&muniu.cards) hs=hs.concat(muniu.cards);
                        if(get.type(cardx)=='basic'){
                            var shas=hs.filter(function(card){
                                return card!=cardx&&get.name(card,player)=='sha'&&player.hasValueTarget(card);
                            });
                            var numx=player.countCards('h',function(card){
                                return get.type(card,player)!='basic';
                            });
                            num+=Math.min(numx,Math.max(0,shas.length-player.getCardUsable('sha')))*0.7;
                            num+=Math.min(player.getCardUsable('sha')+numx,shas.filter(function(card){
                                return game.countPlayer(function(current){
                                    return player.canUse(card,current)&&get.effect(current,card,player,player)>0;
                                })>1;
                            }).length)*1.1;
                            var taos=Math.min(player.maxHp-player.hp,hs.filter(function(card){
                                return cardx!=card&&get.name(card,player)=='tao';
                            }).length);
                            num+=taos*player.getDamagedHp()*1.2;
                        }
                        else{
                            var numx=Math.sqrt(Math.min(5,player.countCards('h',function(card){
                                return get.type(card,player)=='basic';
                            })));
                            if(numx) num+=numx*Math.min(2,hs.filter(function(card){
                                if(card==cardx||get.type(card)!='equip'||!player.hasUseTarget(card)) return false;
                                subs.add(get.subtype(card));
                                return true;
                            }).length)*(2.5+player.countCards('e'))/2.5;
                            num+=hs.filter(function(card){
                                return card!=cardx&&get.type2(card)=='trick'&&player.hasValueTarget(card);
                            }).length*0.65;
                        }
                        if(get.position(cardx)=='e'&&cardx.name!='muniu'&&subs.contains(get.subtype(card))) num+=3;
                        return num*1.5-get.value(cardx);
                    });
                    'step 4'
                    if(result.bool&&result.cards&&result.cards.length){
                        var name=get.type(result.cards[0])=='basic'?'h_neifa_basic':'h_neifa_nobasic';
                        player.addTempSkill(name);
                        var num=Math.min(5,player.countCards('h',function(cardx){
                            return (name=='h_neifa_basic')!=(get.type(cardx,player)=='basic')
                        }));
                        if(num>0) player.addMark(name,num,false);
                    }
                },
                ai:{
                    threaten:3,
                },
            },
            "h_neifa_basic":{
                mark:true,
                marktext:"伐",
                onremove:true,
                intro:{
                    name:"内伐 - 基本牌",
                    content:"本回合内不能使用锦囊牌和装备牌，且使用【杀】选择目标时可以多选择1个目标，且使用【杀】的目标次数上限+#。",
                },
                mod:{
                    cardEnabled:function(card,player){
                        if(['trick','equip'].contains(get.type(card,'trick'))) return false;
                    },
                    cardSavable:function(card,player){
                        if(['trick','equip'].contains(get.type(card,'trick'))) return false;
                    },
                    cardUsable:function(card,player,num){
                        if(card.name=='sha'){
                            return num+player.countMark('h_neifa_basic');
                        }
                    },
                },
                trigger:{
                    player:"useCard2",
                },
                filter:function(event,player){
                    if(event.card.name!='sha') return false;
                    return game.hasPlayer(function(current){
                        return !event.targets.contains(current)&&player.canUse(event.card,current);
                    });
                },
                direct:true,
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt('h_neifa'),'为'+get.translation(trigger.card)+'额外指定一个目标',function(card,player,target){
                        return !_status.event.sourcex.contains(target)&&player.canUse(_status.event.card,target);
                    }).set('sourcex',trigger.targets).set('ai',function(target){
                        var player=_status.event.player;
                        return get.effect(target,_status.event.card,player,player);
                    }).set('card',trigger.card);
                    'step 1'
                    if(result.bool){
                        if(!event.isMine()&&!event.isOnline()) game.delayx();
                        event.targets=result.targets;
                    }
                    else{
                        event.finish();
                    }
                    'step 2'
                    player.logSkill('h_neifa',event.targets);
                    trigger.targets.addArray(event.targets);
                },
            },
            "h_neifa_nobasic":{
                trigger:{
                    player:"useCard2",
                },
                direct:true,
                mark:true,
                marktext:"伐",
                onremove:true,
                mod:{
                    cardEnabled:function(card,player){
                        if(get.type(card)=='basic') return false;
                    },
                    cardSavable:function(card,player){
                        if(get.type(card)=='basic') return false;
                    },
                },
                intro:{
                    name:"内伐 - 非基本牌",
                    content:"本回合内不能使用基本牌，且使用普通锦囊牌选择目标时可以多选择1个目标，且本回合的出牌阶段内前两次使用装备牌时摸#张牌。",
                },
                filter:function(event,player){
                    if(get.type(event.card)!='trick') return false;
                    if(event.targets&&event.targets.length>0) return true;
                    var info=get.info(event.card);
                    if(info.allowMultiple==false) return false;
                    if(event.targets&&!info.multitarget){
                        if(game.hasPlayer(function(current){
                            return !event.targets.contains(current)&&lib.filter.targetEnabled2(event.card,player,current)&&lib.filter.targetInRange(event.card,player,current);
                        })){
                            return true;
                        }
                    }
                    return false;
                },
                content:function(){
                    'step 0'
                    var prompt2='为'+get.translation(trigger.card)+'增加或减少一个目标'
                    player.chooseTarget(get.prompt('h_neifa'),function(card,player,target){
                        var player=_status.event.player;
                        if(_status.event.targets.contains(target)) return true;
                        return lib.filter.targetEnabled2(_status.event.card,player,target)&&lib.filter.targetInRange(_status.event.card,player,target);
                    }).set('prompt2',prompt2).set('ai',function(target){
                        var trigger=_status.event.getTrigger();
                        var player=_status.event.player;
                        return get.effect(target,trigger.card,player,player)*(_status.event.targets.contains(target)?-1:1);
                    }).set('targets',trigger.targets).set('card',trigger.card);
                    'step 1'
                    if(result.bool){
                        if(!event.isMine()&&!event.isOnline()) game.delayx();
                        event.targets=result.targets;
                    }
                    else{
                        event.finish();
                    }
                    'step 2'
                    if(event.targets){
                        player.logSkill('h_neifa',event.targets);
                        if(trigger.targets.contains(event.targets[0])) trigger.targets.removeArray(event.targets);
                        else trigger.targets.addArray(event.targets);
                    }
                },
                group:"h_neifa_use",
                ai:{
                    reverseOrder:true,
                    skillTagFilter:function(player){
                        if(player.storage.counttrigger&&player.storage.counttrigger.h_neifa_use>=2) return false;
                    },
                    effect:{
                        target:function(card,player,target){
                            if((!player.storage.counttrigger||!player.storage.counttrigger.h_neifa_use||player.storage.counttrigger.h_neifa_use<2)&&player==target&&get.type(card)=='equip') return [1,3];
                        },
                    },
                },
            },
            "h_neifa_use":{
                audio:"h_neifa",
                usable:2,
                trigger:{
                    player:"useCard",
                },
                forced:true,
                filter:function(event,player){
                    return get.type(event.card)=='equip'&&player.countMark('h_neifa_nobasic')>0;
                },
                content:function(){
                    player.draw(player.countMark('h_neifa_nobasic'));
                },
            },
            "h_qingzhong":{
                audio:"ext:hh_sp:2",
            },
            "h_qingzhongx":{
                audio:"h_qingzhong",
                trigger:{
                    player:"phaseUseBegin",
                },
                check:function(event,player){
                    if(game.hasPlayer(function(current){
                        return current!=player&&current.isMinHandcard()&&get.attitude(player,current)>0;
                    })){
                        return true;
                    }
                    if(player.countCards('h')<=2) return true;
                    // if(player.countCards('h')<=3&&!player.countCards('h','shan')) return true;
                    //if(player.countCards('h',{type:'basic'})<=1) return true;
                    return false;
                },
                content:function(){
                    player.draw(2);
                    player.addTempSkill('h_qingzhongx_give');
                },
                subSkill:{
                    give:{
                        trigger:{
                            player:"phaseUseEnd",
                        },
                        filter:function(event,player){
                            return !player.isMinHandcard(true);
                        },
                        audio:"h_qingzhong",
                        forced:true,
                        content:function(){
                            'step 0'
                            var list=game.filterPlayer(function(current){
                                return current.isMinHandcard();
                            });
                            if(list.length==1){
                                if(list[0]!=player){
                                    player.line(list[0],'green');
                                    player.swapHandcards(list[0]);
                                }
                                event.finish();
                            }
                            else{
                                player.chooseTarget(true,'清忠：选择一名手牌最少的角色与其交换手牌',function(card,player,target){
                                    return target.isMinHandcard();
                                }).set('ai',function(target){
                                    return get.attitude(_status.event.player,target);
                                });
                            }
                            'step 1'
                            if(result.bool){
                                var target=result.targets[0];
                                if(target!=player){
                                    player.line(target,'green');
                                    player.swapHandcards(target);
                                }
                            }
                        },
                        sub:true,
                    },
                },
            },
            "h_weijing":{
                audio:"ext:hh_sp:2",
                group:["h_weijing_sha","h_weijing_shan"],
                subSkill:{
                    sha:{
                        audio:"h_weijing",
                        enable:["chooseToRespond","chooseToUse"],
                        round:1,
                        viewAs:{
                            name:"sha",
                            isCard:true,
                        },
                        filterCard:function(){return false},
                        viewAsFilter:function(player){
                            if(player.hasSkill('h_weijing_disable')) return false;
                        },
                        selectCard:-1,
                        mark:false,
                        prompt:"视为使用一张杀",
                        ai:{
                            order:function(){
                                var player=_status.event.player;
                                if(!player.hasShan()&&!game.hasPlayer(function(current){
                                    return player.canUse('sha',current)&&current.hp==1&&get.effect(current,{name:'sha'},player,player)>0;
                                })){
                                    return 0;
                                }
                                return 2.95;
                            },
                            skillTagFilter:function(player,tag,arg){
                                if(player.hasSkill('h_weijing_disable')) return false;
                                if(arg!='use') return false;
                            },
                            respondSha:true,
                            yingbian:function(card,player,targets,viewer){
                        if(get.attitude(viewer,player)<=0) return 0;
                        var base=0,hit=false;
                        if(get.cardtag(card,'yingbian_hit')){
                            hit=true;
                            if(targets.filter(function(target){
                                return target.hasShan()&&get.attitude(viewer,target)<0&&get.damageEffect(target,player,viewer,get.nature(card))>0;
                            })) base+=5;
                        }
                        if(get.cardtag(card,'yingbian_all')){
                            if(game.hasPlayer(function(current){
                                return !targets.contains(current)&&lib.filter.targetEnabled2(card,player,current)&&get.effect(current,card,player,player)>0;
                            })) base+=5;
                        }
                        if(get.cardtag(card,'yingbian_damage')){
                            if(targets.filter(function(target){
                                return get.attitude(player,target)<0&&(hit||!target.mayHaveShan()||player.hasSkillTag('directHit_ai',true,{
                                target:target,
                                card:card,
                                },true))&&!target.hasSkillTag('filterDamage',null,{
                                    player:player,
                                    card:card,
                                    jiu:true,
                                })
                            })) base+=5;
                        }
                        return base;
                    },
                            canLink:function(player,target,card){
                        if(!target.isLinked()&&!player.hasSkill('wutiesuolian_skill')) return false;
                        if(target.mayHaveShan()&&!player.hasSkillTag('directHit_ai',true,{
                            target:target,
                            card:card,
                        },true)) return false;
                        if(player.hasSkill('jueqing')||target.hasSkill('gangzhi')||target.hasSkill('gangzhi')) return false;
                        return true;
                    },
                            basic:{
                                useful:[5,1],
                                value:[5,1],
                            },
                            result:{
                                target:function(player,target,card,isLink){
                            var eff=function(){
                                if(!isLink&&player.hasSkill('jiu')){
                                    if(!target.hasSkillTag('filterDamage',null,{
                                        player:player,
                                        card:card,
                                        jiu:true,
                                    })){
                                        if(get.attitude(player,target)>0){
                                            return -7;
                                        }
                                        else{
                                            return -4;
                                        }
                                    }
                                    return -0.5;
                                }
                                return -1.5;
                            }();
                            if(!isLink&&target.mayHaveShan()&&!player.hasSkillTag('directHit_ai',true,{
                                target:target,
                                card:card,
                            },true)) return eff/1.2;
                            return eff;
                        },
                            },
                            tag:{
                                respond:1,
                                respondShan:1,
                                damage:function(card){
                            if(card.nature=='poison') return;
                            return 1;
                        },
                                natureDamage:function(card){
                            if(card.nature) return 1;
                        },
                                fireDamage:function(card,nature){
                            if(card.nature=='fire') return 1;
                        },
                                thunderDamage:function(card,nature){
                            if(card.nature=='thunder') return 1;
                        },
                                poisonDamage:function(card,nature){
                            if(card.nature=='poison') return 1;
                        },
                            },
                        },
                        sub:true,
                        group:["h_weijing_sha_roundcount"],
                    },
                    shan:{
                        audio:"h_weijing",
                        enable:["chooseToRespond","chooseToUse"],
                        round:1,
                        viewAs:{
                            name:"shan",
                            isCard:true,
                        },
                        mark:false,
                        filterCard:function(){return false},
                        viewAsFilter:function(player){
                            if(player.hasSkill('h_weijing_disable')) return false;
                            return true;
                        },
                        selectCard:-1,
                        prompt:"视为使用一张闪",
                        ai:{
                            order:function(){
                                var player=_status.event.player;
                                if(player.hasSkill('h_qingzhongx_give')) return 2.95;
                                return 3.15;
                            },
                            skillTagFilter:function(player){
                                if(player.hasSkill('h_weijing_disable')) return false;
                            },
                            respondShan:true,
                            basic:{
                                useful:[7,2],
                                value:[7,2],
                            },
                            result:{
                                player:1,
                            },
                        },
                        sub:true,
                        group:["h_weijing_shan_roundcount"],
                    },
                    disable:{
                        mark:true,
                        intro:{
                            content:"本轮已发动",
                        },
                        sub:true,
                    },
                },
            },
            "h_ziyuan":{
                audio:"ext:hh_sp:2",
                enable:"phaseUse",
                usable:1,
                filterCard:function(card){
                    var num=0;
                    for(var i=0;i<ui.selected.cards.length;i++){
                        num+=get.number(ui.selected.cards[i]);
                    }
                    return get.number(card)+num>0;
                },
                complexCard:true,
                selectCard:function(){
                    var num=0;
                    for(var i=0;i<ui.selected.cards.length;i++){
                        num+=get.number(ui.selected.cards[i]);
                    }
                    if(num>=13) return ui.selected.cards.length;
                    return ui.selected.cards.length+2;
                },
                discard:false,
                lose:false,
                delay:false,
                filterTarget:function(card,player,target){
                    return player!=target;
                },
                check:function(card){
                    var num=0;
                    for(var i=0;i<ui.selected.cards.length;i++){
                        num+=get.number(ui.selected.cards[i]);
                    }
                    if(num+get.number(card)>=13) return 9-get.value(card);
                    if(ui.selected.cards.length==0){
                        var cards=_status.event.player.getCards('h');
                        for(var i=0;i<cards.length;i++){
                            for(var j=i+1;j<cards.length;j++){
                                if(cards[i].number+cards[j].number>=13){
                                    if(cards[i]==card||cards[j]==card) return 8.5-get.value(card);
                                }
                            }
                        }
                    }
                    return 0;
                },
                content:function(){
                    target.gain(cards,player,'giveAuto');
                    target.recover();
                },
                ai:{
                    order:function(skill,player){
                        if(game.hasPlayer(function(current){
                            return (current.hp<current.maxHp&&current!=player&&
                                get.recoverEffect(current,player,player)>0);
                        })){
                            return 10;
                        }
                        return 1;
                    },
                    result:{
                        player:function(player,target){
                            if(get.attitude(player,target)<0) return -1;
                            var eff=get.recoverEffect(target,player,player);
                            if(eff<0) return 0;
                            if(eff>0){
                                if(target.hp==1) return 3;
                                return 2;
                            }
                            if(player.needsToDiscard()) return 1;
                            return 0;
                        },
                    },
                    threaten:1.3,
                },
            },
            "h_jugu":{
                audio:"ext:hh_sp:2",
                mod:{
                    maxHandcard:function(player,num){
                        return num+player.maxHp;
                    },
                },
                trigger:{
                    global:"gameDrawAfter",
                    player:"enterGame",
                },
                forced:true,
                content:function(){
                    player.draw(player.maxHp);
                },
                group:"h_jugu_draw",
                subfrequent:["draw"],
                subSkill:{
                    draw:{
                        audio:"h_jugu",
                        trigger:{
                            player:"gainAfter",
                        },
                        forced:true,
                        filter:function (event,player){ 
        if(_status.currentPhase==player) return false; 
        return event.getParent(2).name!='h_jugu_draw'; 
    },
                        content:function (){ 
        player.draw('nodelay'); 
    },
                        sub:true,
                    },
                },
            },
            "h_cuirui":{
                trigger:{
                    player:"phaseJudgeBefore",
                },
                forced:true,
                unique:true,
                limited:true,
                init:function (player){
        player.storage.h_cuirui=false;
    },
                filter:function(event,player){
                    return !player.storage.h_cuirui;
                },
                skillAnimation:true,
                marktext:"摧",
                mark:true,
                intro:{
                    content:"limited",
                },
                audio:"ext:hh_sp:2",
                content:function(){
                    player.awakenSkill('h_cuirui');
                    player.storage.h_cuirui=true;
                    trigger.cancel();
                    game.log(player,'跳过了','#g判定阶段');
                    player.draw(Math.min(5,player.maxHp),false);
                },
            },
            "h_liewei":{
                audio:"ext:hh_sp:2",
                trigger:{
                    global:"dying",
                },
                frequent:true,
                filter:function(event,player){
                    var evt=event.getParent();
                    return evt&&evt.name=='damage'&&evt.source==player&&player.getHistory('custom',function(evt){
                        return evt&&evt.h_liewei==true;
                    }).length<player.hp;
                },
                content:function(){
                    player.getHistory('custom').push({h_liewei:true});
                    player.draw(2);
                },
            },
            "h_shenxian":{
                audio:"ext:hh_sp:2",
                trigger:{
                    global:"loseAfter",
                },
                filter:function(event,player){
                    if(event.type!='discard'||event.player==player||_status.currentPhase==player) return false;
                    if(player.hasSkill('h_shenxian2')) return false;
                    for(var i=0;i<event.cards2.length;i++){
                        if(get.type(event.cards2[i],null,event.hs.contains(event.cards2[i])?event.player:false)=='basic'){
                            return true;
                        }
                    }
                    return false;
                },
                frequent:true,
                content:function(){
                    "step 0"
                    if(trigger.delay==false) game.delay();
                    "step 1"
                    player.draw();
                    if(event.name=='h_shenxian') player.addTempSkill('h_shenxian2');
                },
                ai:{
                    threaten:1.5,
                },
            },
            "h_shenxian2":{
            },
            "h_qiangwu":{
                audio:"ext:hh_sp:2",
                enable:"phaseUse",
                usable:1,
                content:function(){
                    "step 0"
                    player.judge();
                    "step 1"
                    player.storage.h_qiangwu=result.number;
                    player.addTempSkill('h_qiangwu3','phaseUseEnd');
                },
                ai:{
                    result:{
                        player:1,
                    },
                    order:11,
                },
            },
            "h_qiangwu3":{
                mod:{
                    aiOrder:function(player,card,num){
                        if(card.name=='sha'&&get.number(card)>player.storage.h_qiangwu) return num+2;
                    },
                    targetInRange:function(card,player){
                        if(_status.currentPhase==player&&card.name=='sha'&&get.number(card)<player.storage.h_qiangwu) return true;
                    },
                    cardUsable:function(card,player){
                        if(_status.currentPhase==player&&card.name=='sha'&&get.number(card)>player.storage.h_qiangwu) return Infinity;
                    },
                },
                trigger:{
                    player:"useCard1",
                },
                filter:function(event,player){
                    if(_status.currentPhase==player&&event.card.name=='sha'&&
                    get.number(event.card)>player.storage.h_qiangwu&&event.addCount!==false) return true;
                    return false;
                },
                forced:true,
                popup:false,
                firstDo:true,
                content:function(){
                    trigger.addCount=false;
                    if(player.stat[player.stat.length-1].card.sha>0){
                        player.stat[player.stat.length-1].card.sha--;
                    }
                },
            },
            "h_mouzhu":{
                audio:"ext:hh_sp:2",
                enable:"phaseUse",
                usable:1,
                filterTarget:function(card,player,target){
                    return target!=player&&target.countCards('he')>0;
                },
                content:function(){
                    'step 0'
                    target.chooseCard('he','交给'+get.translation(player)+'一张牌',true);
                    'step 1'
                    player.gain(result.cards,target,'giveAuto');
                    'step 2'
                    player.chooseToCompare(target);
                    'step 3'
                    if(result.bool){
                        player.useCard({name:'sha',isCard:true},target);                   
                    }
                    else{target.useCard({name:'sha',isCard:true},player);
                }
                },
                ai:{
                    order:7,
                    result:{
                        target:function(player,target){
                            if(get.attitude(player,target)<0&&player.hasCard(function(card){
                                return (card.number>=9&&get.value(card)<=5)||get.value(card)<=3;
                            })){
                                return get.effect(target,{name:'sha'},player,target);
                            }
                            else{
                                return 0;
                            }
                        },
                    },
                },
            },
            "h_yanhuo":{
                audio:"ext:hh_sp:2",
                forbid:["boss"],
                trigger:{
                    player:"die",
                },
                forced:true,
                forceDie:true,
                skillAnimation:true,
                animationColor:"gray",
                filter:function(event){
                    return event.source&&event.source.isIn();
                },
                content:function(){
                    trigger.source.turnOver();
                },
                logTarget:"source",
                ai:{
                    threaten:function(player,target){
                        if(target.hp==1) return 0.5;
                        return 1.5;
                    },
                    effect:{
                        target:function(card,player,target,current){
                            if(!target.hasFriend()) return;
                            if(target.hp<=1&&get.tag(card,'damage')) return [1,0,0,-2];
                        },
                    },
                },
            },
        
            "holremaozhu":{
		audio: 2,
		trigger: { player: ["phaseBegin", "maozhuSuccess"] },
		forced: true,
		async content(event, trigger, player) {
			let cards = [],
				suits = player
					.getCards("h")
					.map(card => get.suit(card))
					.unique();
			while (suits.length < 4) {
				const card = get.cardPile(card => !cards.includes(card) && !suits.includes(get.suit(card)), "random");
				if (card) {
					cards.push(card);
					suits.push(get.suit(card));
				} else {
					break;
				}
			}
			if (cards.length) {
				await player.gain(cards, "draw");
			}
			player.addTempSkill("holremaozhu_effect");
			const last = player.getStorage("holremaozhu_effect")[0];
			const { mapData } = get.info("holremaozhu");
			let [map, city] = [...mapData.entries()].filter(item => item[1] && item[0] !== last).randomGet();
			if (!map || !city) {
				return;
			}
			player.setStorage("holremaozhu_effect", [map]);
			event.maozhu_map = map;
			lib.skill.holremaozhu.updateReconnect(player.playerid, get.translation(map), city);
			game.broadcastAll(lib.skill.holremaozhu.createDialog, player.playerid, get.translation(map), city);
			player.addTempSkill("holrejinlan_map");
			player.markAuto("holrejinlan_map", [map]);
		},
		ai: { combo: "holrejinlan" },
		derivation: "holremaozhu_faq",
		group: "holremaozhu_gain",
		subSkill: {
			faq: {},
			effect: {
				charlotte: true,
				init(player, skill) {
					player.storage[skill] ??= [];
				},
				onremove(player, skill) {
					const fun = playerid => {
						if (ui[`holremaozhuMap_${playerid}`]) {
							ui[`holremaozhuMap_${playerid}`].style.display = "none";
						}
						if (ui[`holremaozhuControl_${playerid}`]) {
							ui[`holremaozhuControl_${playerid}`].style.display = "none";
						}
					};
					game.broadcastAll(
						(func, playerid) => {
							func(playerid);
						},
						fun,
						player.playerid
					);
					delete player.storage[skill];
				},
			},
			gain: {
				audio: "holremaozhu",
				trigger: { player: "phaseEnd" },
				filter(event, player) {
					return player.getStorage("holrejinlan_map").length;
				},
				async cost(event, trigger, player) {
					const list = player.getStorage("holrejinlan_map").slice();
					const mapSkill = get.info("holremaozhu").mapSkill;
					for (const map of Array.from(mapSkill.keys())) {
						if (mapSkill.get(map).some(city => list.includes(city))) {
							list.add(map);
						}
					}
					const skills = list.randomGets(3);
					if (!skills.length) {
						return;
					}
					const result = await player
						.chooseButton({
							createDialog: [
								"茂著：获得一个技能直到你的下回合结束",
								[
									skills,
									(item, type, position, noclick, node) => {
										node = ui.create.buttonPresets.skill(item, type, position, noclick);
										node.setBackground("hh_peixiu", "character");
										return node;
									},
								],
							],
							forced: true,
						})
						.forResult();
					event.result = {
						bool: result.bool,
						cost_data: result.links,
					};
				},
				async content(event, trigger, player) {
					await player.addTempSkills(event.cost_data, { player: "phaseEnd" });
				},
			},
		},
		// 最短路线
		bestLine: {"并州":[[{"start":"3,1","suit":"diamond"},{"start":"3,3","suit":"heart"},{"start":"1,3","suit":"club"},{"start":"1,2","suit":"spade"}]],"冀州":[[{"start":"3,3","suit":"spade"},{"start":"4,3","suit":"diamond"},{"start":"4,4","suit":"club"},{"start":"4,2","suit":"heart"},{"start":"2,3","suit":"heart"}],[{"start":"3,3","suit":"heart"},{"start":"1,3","suit":"spade"},{"start":"4,3","suit":"diamond"},{"start":"4,4","suit":"club"},{"start":"4,2","suit":"heart"}],[{"start":"3,3","suit":"club"},{"start":"3,1","suit":"diamond"},{"start":"3,4","suit":"spade"},{"start":"4,4","suit":"club"},{"start":"4,2","suit":"heart"},{"start":"2,3","suit":"heart"}],[{"start":"3,3","suit":"diamond"},{"start":"3,4","suit":"spade"},{"start":"4,4","suit":"club"},{"start":"4,2","suit":"heart"},{"start":"2,3","suit":"heart"}]],"荆州":[[{"start":"3,2","suit":"spade"},{"start":"4,2","suit":"diamond"},{"start":"4,3","suit":"club"},{"start":"4,1","suit":"spade"},{"start":"5,1","suit":"heart"},{"start":"2,2","suit":"heart"}],[{"start":"3,2","suit":"heart"},{"start":"1,2","suit":"spade"},{"start":"4,2","suit":"diamond"},{"start":"4,3","suit":"club"},{"start":"4,1","suit":"spade"},{"start":"5,1","suit":"heart"}],[{"start":"3,2","suit":"club"},{"start":"3,1","suit":"spade"},{"start":"5,1","suit":"heart"},{"start":"2,2","suit":"heart"},{"start":"1,2","suit":"spade"},{"start":"4,2","suit":"diamond"}],[{"start":"3,2","suit":"diamond"},{"start":"3,3","suit":"spade"},{"start":"4,3","suit":"club"},{"start":"4,1","suit":"spade"},{"start":"5,1","suit":"heart"},{"start":"2,2","suit":"heart"}]],"凉州":[[{"start":"5,1","suit":"diamond"},{"start":"5,2","suit":"heart"},{"start":"4,2","suit":"diamond"},{"start":"4,3","suit":"heart"},{"start":"2,5","suit":"spade"},{"start":"2,5","suit":"heart"},{"start":"1,5","suit":"club"}]],"梁州":[[{"start":"2,3","suit":"spade"},{"start":"3,3","suit":"heart"},{"start":"1,3","suit":"diamond"},{"start":"1,4","suit":"spade"},{"start":"3,4","suit":"diamond"},{"start":"3,2","suit":"spade"}],[{"start":"2,3","suit":"heart"},{"start":"1,3","suit":"diamond"},{"start":"1,4","suit":"spade"},{"start":"3,4","suit":"diamond"},{"start":"3,2","suit":"spade"}]],"宁州":[[{"start":"1,4","suit":"club"},{"start":"1,2","suit":"spade"},{"start":"3,2","suit":"diamond"},{"start":"3,3","suit":"club"},{"start":"3,1","suit":"heart"}]],"秦州":[[{"start":"2,3","suit":"spade"},{"start":"4,3","suit":"club"},{"start":"4,2","suit":"diamond"},{"start":"4,3","suit":"heart"},{"start":"2,3","suit":"club"},{"start":"2,1","suit":"heart"}],[{"start":"2,3","suit":"heart"},{"start":"2,3","suit":"spade"},{"start":"4,3","suit":"club"},{"start":"4,2","suit":"heart"},{"start":"2,2","suit":"club"},{"start":"2,1","suit":"heart"}],[{"start":"2,3","suit":"club"},{"start":"2,1","suit":"heart"},{"start":"1,1","suit":"spade"},{"start":"2,1","suit":"diamond"},{"start":"2,4","suit":"heart"},{"start":"1,4","suit":"club"},{"start":"2,3","suit":"spade"},{"start":"4,3","suit":"club"}],[{"start":"2,3","suit":"diamond"},{"start":"2,4","suit":"heart"},{"start":"1,4","suit":"club"},{"start":"2,3","suit":"spade"},{"start":"4,3","suit":"club"},{"start":"4,2","suit":"heart"},{"start":"2,2","suit":"club"},{"start":"2,1","suit":"heart"}]],"青州":[[{"start":"2,2","suit":"spade"},{"start":"3,3","suit":"spade"},{"start":"4,3","suit":"diamond"},{"start":"4,5","suit":"club"},{"start":"4,3","suit":"heart"},{"start":"1,3","suit":"diamond"}]],"司州":[[{"start":"3,3","suit":"spade"},{"start":"4,3","suit":"heart"},{"start":"2,3","suit":"club"},{"start":"2,1","suit":"spade"},{"start":"2,1","suit":"diamond"},{"start":"2,3","suit":"spade"},{"start":"4,3","suit":"diamond"},{"start":"4,4","suit":"spade"}],[{"start":"3,3","suit":"heart"},{"start":"2,3","suit":"club"},{"start":"2,1","suit":"spade"},{"start":"2,1","suit":"diamond"},{"start":"2,3","suit":"spade"},{"start":"4,3","suit":"diamond"},{"start":"4,4","suit":"spade"}],[{"start":"3,3","suit":"club"},{"start":"2,1","suit":"diamond"},{"start":"2,3","suit":"spade"},{"start":"4,3","suit":"diamond"},{"start":"4,4","suit":"spade"}]],"徐州":[[{"start":"3,3","suit":"heart"},{"start":"1,3","suit":"spade"},{"start":"3,3","suit":"diamond"},{"start":"3,5","suit":"club"},{"start":"4,1","suit":"diamond"}],[{"start":"3,3","suit":"club"},{"start":"4,1","suit":"diamond"},{"start":"4,2","suit":"heart"},{"start":"2,2","suit":"diamond"},{"start":"2,3","suit":"heart"},{"start":"1,3","suit":"spade"},{"start":"3,3","suit":"diamond"}],[{"start":"3,3","suit":"diamond"},{"start":"3,5","suit":"club"},{"start":"4,1","suit":"diamond"},{"start":"4,2","suit":"heart"},{"start":"2,2","suit":"diamond"},{"start":"2,3","suit":"heart"}]],"兖州":[[{"start":"3,2","suit":"spade"},{"start":"4,2","suit":"diamond"},{"start":"4,1","suit":"heart"},{"start":"2,1","suit":"diamond"}],[{"start":"3,2","suit":"heart"},{"start":"1,2","suit":"spade"},{"start":"4,2","suit":"diamond"},{"start":"4,1","suit":"heart"},{"start":"2,1","suit":"diamond"}],[{"start":"3,2","suit":"club"},{"start":"3,1","suit":"spade"},{"start":"4,1","suit":"diamond"},{"start":"4,1","suit":"heart"},{"start":"2,1","suit":"diamond"}],[{"start":"3,2","suit":"diamond"},{"start":"3,3","suit":"spade"},{"start":"4,3","suit":"diamond"},{"start":"4,1","suit":"heart"},{"start":"2,1","suit":"diamond"}]],"扬州":[[{"start":"3,3","suit":"spade"},{"start":"4,3","suit":"heart"},{"start":"1,3","suit":"club"},{"start":"1,2","suit":"spade"},{"start":"3,2","suit":"diamond"},{"start":"3,4","suit":"heart"}],[{"start":"3,3","suit":"heart"},{"start":"1,3","suit":"club"},{"start":"1,2","suit":"spade"},{"start":"3,2","suit":"diamond"},{"start":"3,4","suit":"heart"}],[{"start":"3,3","suit":"club"},{"start":"3,2","suit":"spade"},{"start":"3,2","suit":"diamond"},{"start":"3,4","suit":"heart"},{"start":"2,4","suit":"club"},{"start":"2,1","suit":"heart"}],[{"start":"3,3","suit":"diamond"},{"start":"3,4","suit":"heart"},{"start":"2,4","suit":"club"},{"start":"2,1","suit":"heart"},{"start":"1,2","suit":"spade"}]],"益州":[[{"start":"3,3","suit":"heart"},{"start":"1,3","suit":"club"},{"start":"1,2","suit":"spade"},{"start":"4,2","suit":"club"},{"start":"4,1","suit":"heart"},{"start":"2,1","suit":"diamond"}],[{"start":"3,3","suit":"club"},{"start":"3,1","suit":"heart"},{"start":"2,1","suit":"diamond"},{"start":"2,3","suit":"heart"},{"start":"1,3","suit":"club"},{"start":"1,2","suit":"spade"}]],"雍州":[[{"start":"3,2","suit":"spade"},{"start":"4,2","suit":"diamond"},{"start":"4,3","suit":"spade"},{"start":"5,3","suit":"heart"},{"start":"4,3","suit":"club"},{"start":"2,1","suit":"diamond"}],[{"start":"3,2","suit":"heart"},{"start":"2,2","suit":"spade"},{"start":"4,2","suit":"diamond"},{"start":"4,3","suit":"spade"},{"start":"5,3","suit":"heart"},{"start":"4,3","suit":"club"},{"start":"2,1","suit":"diamond"}],[{"start":"3,2","suit":"club"},{"start":"3,1","suit":"spade"},{"start":"2,1","suit":"diamond"},{"start":"2,4","suit":"club"},{"start":"2,1","suit":"spade"},{"start":"4,1","suit":"diamond"},{"start":"4,3","suit":"spade"}]],"幽州":[[{"start":"1,1","suit":"spade"},{"start":"2,1","suit":"diamond"},{"start":"2,3","suit":"spade"},{"start":"4,3","suit":"diamond"},{"start":"4,5","suit":"club"},{"start":"4,2","suit":"spade"},{"start":"5,2","suit":"club"}],[{"start":"1,1","suit":"diamond"},{"start":"1,2","suit":"spade"},{"start":"2,2","suit":"club"},{"start":"2,1","suit":"diamond"},{"start":"2,3","suit":"spade"},{"start":"4,3","suit":"diamond"},{"start":"4,5","suit":"club"},{"start":"4,2","suit":"spade"},{"start":"5,2","suit":"club"}]],"豫州":[[{"start":"3,3","suit":"spade"},{"start":"5,3","suit":"heart"},{"start":"1,3","suit":"diamond"},{"start":"2,4","suit":"club"},{"start":"2,4","suit":"spade"}],[{"start":"3,3","suit":"heart"},{"start":"1,3","suit":"diamond"},{"start":"2,4","suit":"club"},{"start":"2,4","suit":"spade"},{"start":"4,4","suit":"club"}],[{"start":"3,3","suit":"club"},{"start":"3,2","suit":"heart"},{"start":"2,4","suit":"heart"},{"start":"2,4","suit":"spade"},{"start":"4,4","suit":"club"}],[{"start":"3,3","suit":"diamond"},{"start":"3,4","suit":"heart"},{"start":"2,4","suit":"club"},{"start":"2,4","suit":"spade"},{"start":"4,4","suit":"club"}]]},
		mapData: new Map([
			// 并州
			["hpxbingzhou", "xx(down,2,hpxyanmen)x;xooo;o(draw,1,hpxjiuyuan)ox;(draw,1,hpxqixian)oo(draw,1,hpxwuxiang);xxpx"],
			// 冀州
			["hpxjizhou", "xoo(draw,2,hpxbohai)x;(draw,1,hpxchangshan)opox;x(up,1,hpxjulu)o(recover,1,hpxpingyuan)o;xxoxx"],
			// 荆州
			["hpxjingzhou", "ooo(recover,1,hpxnanyang)x;(draw,2,hpxshangyong)opox;x(up,1,hpxxiangyang)oo(draw,1,hpxjiangxia)"],
			// 凉州
			["hpxliangzhou", "oo(left,1,hpxjuyan)xx;(draw,3,hpxdunhuang)oxxx;x(up,2,hpxyumen)o(draw,2,hpxwuwei)x;xoxoo;xoxxp"],
			// 梁州
			["hpxliangzhoux", "xo(down,3,hpxhanzhong)x;o(draw,1,hpxbaxi)ox;(recover,1,hpxmianzhu)pox;xoo(draw,2,hpxfuling);xxox"],
			// 宁州
			["hpxningzhou", "pxxxx;oo(recover,1,hpxdianchi)xx;(draw,3,hpxailao)oo(left,2,hpxquting)o;x(recover,1,hpxnanfu)oox"],
			// 秦州
			["hpxqinzhou", "oxxx;ooxx;(right,1,hpxlongxi)p(draw,1,hpxtianshui)o;xoo(recover,1,hpxwudu);(draw,2,hpxyinping)oxx"],
			// 青州
			["hpxqingzhou", "xxxox;(draw,2,hpxlean)ox(draw,2,hpxdonglai)o;o(draw,1,hpxlinzi)oox;xp(up,1,hpxbeihai)xx;xoxxx"],
			// 司州
			["hpxsizhou", "x(down,1,hpxwenxi)xo(draw,2,hpxhandan);xopox;o(draw,1,hpxhongnong)oxx;oo(left,1,hpxwenxian)xx"],
			// 中原第一雄关AKA徐州
			["hpxxuzhou", "xxoxx;xx(draw,1,hpxlangya)xx;(draw,2,hpxpengcheng)opxx;xoo(recover,1,hpxdonghai)x;xo(right,1,hpxguangling)oo"],
			// 偷袭我的兖州
			["hpxyanzhou", "xxx(down,3,hpxtaishan);x(draw,2,hpxjuancheng)oo;oopo;(right,1,hpxchenliu)o(recover,1,hpxrencheng)o"],
			// 扬州
			["hpxyangzhou", "x(recover,1,hpxshouchun)ox;oopo;o(draw,4,hpxhefei)o(left,1,hpxjuchao);(up,1,hpxlujiang)oxx"],
			// 益州
			["hpxyizhou", "xoxx;x(down,2,hpxchengdu)xx;oopx;(recover,2,hpxlinqiong)oo(draw,1,hpxzangke);x(draw,1,hpxzhuti)oo"],
			// 雍州
			["hpxyongzhou", "oxxxx;o(recover,1,hpxanding)xxx;xoxo(draw,2,hpxfengyi);x(draw,1,hpxfufeng)pox;xoo(left,2,hpxjingzhao)x"],
			// 幽州
			["hpxyouzhou", "xxx(draw,1,hpxxuantu)x;xxxox;x(draw,1,hpxbeiping)oox;ooxoo;p(draw,1,hpxfanyang)xx(draw,2,hpxdaifang)"],
			// 豫州
			["hpxyuzhou", "(right,1,hpxxuchang)o(draw,1,hpxpeixian)ox;oop(draw,2,hpxqiaoxian)o;x(up,3,hpxrunan)oxx;xoxxx"],
		]),
		mapSkill: new Map([
			["hpxbingzhou", ["hpxqixian", "hpxyanmen", "hpxjiuyuan", "hpxwuxiang"]],
			["hpxjizhou", ["hpxbohai", "hpxchangshan", "hpxjulu", "hpxpingyuan"]],
			["hpxjingzhou", ["hpxnanyang", "hpxshangyong", "hpxxiangyang", "hpxjiangxia"]],
			["hpxliangzhou", ["hpxjuyan", "hpxdunhuang", "hpxyumen", "hpxwuwei"]],
			["hpxliangzhoux", ["hpxhanzhong", "hpxbaxi", "hpxmianzhu", "hpxfuling"]],
			["hpxningzhou", ["hpxdianchi", "hpxailao", "hpxquting", "hpxnanfu"]],
			["hpxqinzhou", ["hpxlongxi", "hpxtianshui", "hpxwudu", "hpxyinping"]],
			["hpxqingzhou", ["hpxlean", "hpxdonglai", "hpxlinzi", "hpxbeihai"]],
			["hpxsizhou", ["hpxwenxi", "hpxhandan", "hpxhongnong", "hpxwenxian"]],
			["hpxxuzhou", ["hpxlangya", "hpxpengcheng", "hpxdonghai", "hpxguangling"]],
			["hpxyanzhou", ["hpxtaishan", "hpxjuancheng", "hpxchenliu", "hpxrencheng"]],
			["hpxyangzhou", ["hpxshouchun", "hpxhefei", "hpxjuchao", "hpxlujiang"]],
			["hpxyizhou", ["hpxchengdu", "hpxlinqiong", "hpxzangke", "hpxzhuti"]],
			["hpxyongzhou", ["hpxanding", "hpxfengyi", "hpxfufeng", "hpxjingzhao"]],
			["hpxyouzhou", ["hpxxuantu", "hpxbeiping", "hpxfanyang", "hpxdaifang"]],
			["hpxyuzhou", ["hpxxuchang", "hpxpeixian", "hpxqiaoxian", "hpxrunan"]],
		]),
		createDialog(playerid, map, city) {
			let dialog = ui[`holremaozhuMap_${playerid}`];
			if (!dialog) {
				dialog = ui[`holremaozhuMap_${playerid}`] = ui.create.div(".holremaozhuMap.dialog", ui.window);
				dialog.style.position = "absolute";
				dialog.style.width = "fit-content";
				dialog.style.height = "fit-content";
				dialog.style.display = "flex";
				dialog.style.flexDirection = "column";
				dialog.style.background = "rgba(0,0,0,0.72)";
				dialog.style.gap = "2.5px";
				Object.setPrototypeOf(dialog, lib.element.dialog);
				dialog.ontouchstart = ui.click.dragtouchdialog;
			} else {
				dialog.style.display = "flex";
				dialog.querySelector(".holremaozhuTitle")?.remove();
				dialog.querySelectorAll(".holremaozhuRow")?.forEach(node => node.remove());
			}
			const title = ui.create.div(".holremaozhuTitle", dialog);
			title.style.position = "relative";
			title.style.textAlign = "center";
			title.innerHTML = map;
			city.split(";").forEach((item, y) => {
				//每一行
				const row = ui.create.div(".holremaozhuRow", dialog);
				row.style.position = "relative";
				row.style.display = "flex";
				row.style.gap = "2.5px";
				let x = 0;
				for (let i = 0; i < item.length; i++) {
					const cell = ui.create.div(".holremaozhuCell", row);
					cell.style.position = "relative";
					//设置大小
					cell.dataset.x = x;
					cell.dataset.y = y;
					cell.style.width = "40px";
					cell.style.height = "40px";
					//让内容居中
					cell.style.display = "flex";
					cell.style.alignItems = "center";
					cell.style.justifyContent = "center";
					cell.style.gap = "2.5px";
					switch (item[i]) {
						//可走格
						case "o":
							cell.style.background = "rgba(255,255,255,0.15)";
							break;
						//不可走格
						case "x":
							cell.style.visibility = "hidden";
							break;
						//特殊事件格
						case "(":
							const j = item.indexOf(")", i);
							const [eventName, score, cityName] = item
								.slice(i + 1, j)
								.split(",")
								.map(str => str.trim());
							cell.style.background = "rgba(255,200,0,0.25)";
							cell.dataset.event = eventName;
							cell.dataset.score = score;
							cell.dataset.cityName = cityName;
							switch (eventName) {
								case "draw":
									cell.setBackgroundImage("image/card/handcard.png");
									cell.style.backgroundRepeat = "no-repeat";
									cell.style.backgroundSize = "contain";
									cell.style.backgroundPosition = "center";
									cell.innerHTML = score;
									break;
								case "recover":
									cell.setBackgroundImage("theme/style/hp/image/glass1.png");
									cell.style.backgroundRepeat = "no-repeat";
									cell.style.backgroundSize = "contain";
									cell.style.backgroundPosition = "center";
									cell.innerHTML = score;
									break;
								default:
									cell.innerHTML = `${{ up: "上", down: "下", left: "左", right: "右" }[eventName] || eventName}${score}`;
									break;
							}
							if (cityName) {
								const cityNode = ui.create.div(".holremaozhuCity", cell);
								cityNode.innerHTML = get.translation(cityName);
								cityNode.style.position = "absolute";
								cityNode.style.right = "0px";
								cityNode.style.bottom = "0px";
								cityNode.style.fontSize = "10px";
								cityNode.style.lineHeight = "1";
								cityNode.style.color = "white";
								cityNode.style.textShadow = "0 0 2px black";
								cityNode.style.pointerEvents = "none";
							}
							i = j;
							break;
						//玩家出生点
						case "p":
							cell.setBackground("hh_peixiu", "character");
							lib.skill.holremaozhu.createArrow(cell);
							dialog.playerPosition = cell;
							break;
						default:
							throw new Error(`请检查棍母地图数据: ${item[i]}`);
					}
					x++;
				}
			});
			// 按牌桌比例放在左侧，保留引擎用 transform 实现的拖动位移。
			const width = dialog.offsetWidth;
			const height = dialog.offsetHeight;
			dialog.style.left = `clamp(8px, calc(24% - ${width / 2}px), calc(100% - ${width + 8}px))`;
			dialog.style.top = `clamp(8px, calc(50% - ${height / 2}px), calc(100% - ${height + 8}px))`;
			if (!ui[`holremaozhuControl_${playerid}`]) {
				const control = ui.create.control(["隐藏地图", "stayleft"]);
				control.custom = function () {
					dialog.classList.toggle("hidden");
					this.classList.toggle("glow");
				};
				ui[`holremaozhuControl_${playerid}`] = control;
			} else {
				ui[`holremaozhuControl_${playerid}`].style.display = "";
			}
		},
		createArrow(cell) {
			const config = [
				["东", "♠", "calc(100% - 8px)", "50%", "translateY(-50%)"],
				["西", "♥", "-8px", "50%", "translateY(-50%)"],
				["南", "♣", "50%", "calc(100% - 8px)", "translateX(-50%)"],
				["北", "♦", "50%", "-8px", "translateX(-50%)"],
			];
			for (const [dir, suit, x, y, transform] of config) {
				const arrow = ui.create.div(".holremaozhuArrow", cell);
				arrow.dataset.dir = dir;
				arrow.innerHTML = suit;
				arrow.style.position = "absolute";
				arrow.style.left = x;
				arrow.style.top = y;
				arrow.style.transform = transform;
				arrow.style.width = "16px";
				arrow.style.height = "16px";
				arrow.style.display = "flex";
				arrow.style.alignItems = "center";
				arrow.style.justifyContent = "center";
				arrow.style.color = "white";
				arrow.style.textShadow = "0 0 2px black";
				arrow.style.pointerEvents = "none";
			}
		},
		updateReconnect(playerid, map, city) {
			// 重连
			_status.onreconnect = [lib.skill.holremaozhu.createDialog, playerid, map, city];
		},
		updateCityString(dialog) {
			const rows = dialog.querySelectorAll(".holremaozhuRow");
			let str = "";
			rows.forEach((row, y) => {
				let rowStr = "";
				const cells = row.querySelectorAll(".holremaozhuCell");
				cells.forEach((cell, x) => {
					// 玩家当前位置
					if (cell === dialog.playerPosition) {
						rowStr += "p";
					}
					// 尚未触发的事件格
					else if (cell.dataset.event) {
						const evt = cell.dataset.event;
						const score = cell.dataset.score;
						const cityName = cell.dataset.cityName;
						rowStr += `(${evt},${score},${cityName})`;
					}
					// 不可走格
					else if (cell.style.visibility === "hidden") {
						rowStr += "x";
					}
					// 普通可走格、触发过的事件格
					else {
						rowStr += "o";
					}
				});
				str += (y > 0 ? ";" : "") + rowStr;
			});
			return str;
		},
	},
            "holrejinlan":{
		getCoordinate(player) {
			const dialog = ui[`holremaozhuMap_${player.playerid}`];
			const cell = dialog?.playerPosition;
			if (!dialog || !cell) {
				return null;
			}
			const absX = Number(cell.dataset.x);
			const absY = Number(cell.dataset.y);
			const height = dialog.querySelectorAll(".holremaozhuRow").length;
			const newX = absX + 1;
			const newY = height - absY;
			return `${newX},${newY}`;
		},
		canJinlan(card, player) {
			const dialog = ui[`holremaozhuMap_${player.playerid}`];
			if (!dialog) {
				return false;
			}
			const suit = get.suit(card);
			const pos = lib.skill.holrejinlan.getCoordinate(player);
			const map = dialog?.querySelector(".holremaozhuTitle")?.innerHTML;
			const canUse = (lib.skill.holremaozhu.bestLine[map] || []).some(route => {
				return route.some(step => {
					if (step.start !== pos) {
						return false;
					}
					if (step.suit !== suit) {
						return false;
					}
					if (step.filter && !step.filter(dialog)) {
						return false;
					}
					return true;
				});
			});
			return canUse;
		},
		mod: {
			aiOrder(player, card, num) {
				if (typeof card == "object") {
					if (lib.skill.holrejinlan.canJinlan(card, player) && player === _status.currentPhase) {
						return num + 10;
					}
				}
			},
		},
		locked: false,
		audio: 2,
		trigger: { player: "useCardAfter" },
		filter(event, player) {
			if (player !== _status.currentPhase) return false;
			const dialog = ui[`holremaozhuMap_${player.playerid}`];
			const suit = get.suit(event.card);
			if (!lib.suit.includes(suit) || !dialog?.playerPosition) {
				return false;
			}
			// 黑桃东、红心西、梅花南、方块北
			const list = { spade: [1, 0], heart: [-1, 0], club: [0, 1], diamond: [0, -1] }[suit];
			// 定位
			const cell = dialog.querySelector(`[data-x='${Number(dialog.playerPosition.dataset.x) + list[0]}'][data-y='${Number(dialog.playerPosition.dataset.y) + list[1]}']`);
			return cell && cell.style.visibility !== "hidden";
		},
		prompt2(event, player) {
			const suit = get.suit(event.card);
			const dialog = ui[`holremaozhuMap_${player.playerid}`];
			const map = dialog?.querySelector(".holremaozhuTitle")?.innerHTML || "滚木";
			return `向${{ spade: "东", heart: "西", club: "南", diamond: "北" }[suit]}探索${map}的所有地图`;
		},
		check(event, player) {
			return lib.skill.holrejinlan.canJinlan(event.card, player);
		},
		async content(event, trigger, player) {
			const suit = get.suit(trigger.card);
			const list = { spade: [1, 0], heart: [-1, 0], club: [0, 1], diamond: [0, -1] }[suit];
			const dialog = ui[`holremaozhuMap_${player.playerid}`];
			if (!dialog) {
				return;
			}
			function moveCell(playerid, targetCellX, targetCellY) {
				const dialog = ui[`holremaozhuMap_${playerid}`];
				if (!dialog?.playerPosition) {
					return;
				}
				const old = dialog.playerPosition;
				const targetCell = dialog.querySelector(`[data-x='${targetCellX}'][data-y='${targetCellY}']`);
				if (!targetCell) {
					return;
				}
				// 清除旧格子
				old.innerHTML = "";
				old.style.backgroundImage = "";
				old.style.background = "rgba(255,255,255,0.15)";
				old.querySelectorAll(".holremaozhuArrow").forEach(node => node.remove());
				// 清除新格子的事件标记
				if (targetCell.dataset.event) {
					delete targetCell.dataset.event;
					delete targetCell.dataset.score;
					delete targetCell.dataset.cityName;
				}
				// 更新新格子
				targetCell.innerHTML = "";
				targetCell.style.backgroundImage = "";
				targetCell.setBackground("hh_peixiu", "character");
				lib.skill.holremaozhu.createArrow(targetCell);
				// 更新当前位置记录
				dialog.playerPosition = targetCell;
				const map = dialog.querySelector(".holremaozhuTitle").innerHTML;
				const city = lib.skill.holremaozhu.updateCityString(dialog);
				lib.skill.holremaozhu.updateReconnect(playerid, map, city);
			}
			let effect = [];
			while (true) {
				const oldCell = dialog.playerPosition;
				if (!oldCell) {
					break;
				}
				const cell = dialog.querySelector(`[data-x='${Number(oldCell.dataset.x) + list[0]}'][data-y='${Number(oldCell.dataset.y) + list[1]}']`);
				if (cell && cell.style.visibility !== "hidden") {
					if (cell.dataset.event) {
						effect.push([cell.dataset.event, cell.dataset.score, cell.dataset.cityName]);
						game.log(player, "已绘制", `#g${get.translation(cell.dataset.cityName)}`);
					}
					game.broadcastAll(moveCell, player.playerid, cell.dataset.x, cell.dataset.y);
					await game.delay(0.25);
				} else {
					break;
				}
			}
			let num = 0;
			while (effect[num]) {
				let [eventName, score, cityName] = effect[num];
				player.addTempSkill(event.name + "_map");
				player.markAuto(event.name + "_map", [cityName]);
				num++;
				score = Number(score);
				if (["draw", "recover"].includes(eventName)) {
					await player[eventName](score);
				} else {
					for (let count = 0; count < score; count++) {
						const dialog = ui[`holremaozhuMap_${player.playerid}`];
						if (!dialog) {
							return;
						}
						const oldCell = dialog.playerPosition;
						const list2 = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[eventName];
						const cell = dialog.querySelector(`[data-x='${Number(oldCell.dataset.x) + list2[0]}'][data-y='${Number(oldCell.dataset.y) + list2[1]}']`);
						if (cell && cell.style.visibility !== "hidden") {
							if (cell.dataset.event) {
								effect.push([cell.dataset.event, cell.dataset.score, cell.dataset.cityName]);
								game.log(player, "已绘制", `#g${get.translation(cell.dataset.cityName)}`);
							}
							game.broadcastAll(moveCell, player.playerid, cell.dataset.x, cell.dataset.y);
							await game.delay(0.25);
						} else {
							break;
						}
					}
				}
			}
			if (!ui[`holremaozhuMap_${player.playerid}`]?.querySelector("[data-event]")) {
				await event.trigger("maozhuSuccess");
			}
		},
		ai: {
			combo: "holremaozhu",
			effect: {
				player_use(card, player, target) {
					if (typeof card !== "object" || !lib.skill.holrejinlan.canJinlan(card, player) || player !== _status.currentPhase) {
						return;
					}
					return [1, 0.8];
				},
			},
		},
		subSkill: {
			map: {
				charlotte: true,
				onremove: true,
				intro: {
					content(storage = [], player) {
						if (!storage?.length) {
							return "当前暂未游览任何城市";
						}
						let str = `<li>本回合已触发效果城市：${storage.map(city => get.translation(city)).join("、")}`;
						const list = [];
						const mapSkill = get.info("holremaozhu").mapSkill;
						for (const map of Array.from(mapSkill.keys())) {
							if (mapSkill.get(map).every(city => storage.slice().includes(city))) {
								list.add(map);
							}
						}
						if (list.length) {
							str += `<br><li>本回合已绘制地图：${list.map(map => get.translation(map)).join("、")}`;
						}
						return str;
					},
				},
			},
		},
	},
            "holcaifeng":{
		onChooseToUse(event) {
			if (!game.online && !event.holcaifeng) {
				event.set(
					"holcaifeng",
					["cardPile", "discardPile"].flatMap(pos => Array.from(ui[pos].childNodes))
				);
			}
		},
		audio: 2,
		enable: "phaseUse",
		filter(event, player) {
			const dialog = ui[`holremaozhuMap_${player.playerid}`];
			if (!dialog) {
				return false;
			}
			const map = dialog.querySelector(".holremaozhuTitle").innerHTML;
			if (player.getStorage("holcaifeng_used").includes(map)) {
				return false;
			}
			return player.countDiscardableCards(player, "he") > 0;
		},
		filterCard: lib.filter.cardDiscardable,
		selectCard: [1, Infinity],
		position: "he",
		check(card) {
			const player = get.player();
			const list = get.event().holcaifeng || [];
			if (lib.skill.holrejinlan.canJinlan(card, player) && player.getUseValue(card) > 0) {
				return 0;
			}
			const suits = ui.selected.cards.map(card => get.suit(card, player)).toUniqued();
			if (suits.length >= 3) {
				return 0;
			}
			if (ui.selected.cards.length > list.filter(card => !suits.includes(get.suit(card))).length) {
				return 0;
			}
			return 10 - get.useful(card);
		},
		allowChooseAll: true,
		async content(event, trigger, player) {
			const dialog = ui[`holremaozhuMap_${player.playerid}`];
			if (dialog) {
				const map = dialog.querySelector(".holremaozhuTitle").innerHTML;
				player.addTempSkill(event.name + "_used", "phaseUseAfter");
				player.markAuto(event.name + "_used", [map]);
			}
			const { cards } = event;
			const suits = cards.map(card => get.suit(card, player)).toUniqued();
			const list = [];
			while (list.length < cards.length) {
				const card = get.cardPile(cardx => !suits.includes(get.suit(cardx)) && !list.includes(cardx));
				if (card) {
					list.push(card);
				} else {
					break;
				}
			}
			if (list.length) {
				await player.gain({
					cards: list,
					animate: "gain2",
				});
			}
		},
		ai: {
			combo: "holremaozhu",
			order: 6,
			result: { player: 1 },
		},
		subSkill: {
			used: {
				onremove: true,
				charlotte: true,
				intro: { content: "本阶段已采风地图：$" },
			},
		},
	},
            "hpxbingzhou":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxbingzhou") && player.hasUseTarget({ name: "juedou", isCard: true });
		},
		direct: true,
		async content(event, trigger, player) {
			await player.chooseUseTarget(get.prompt2(event.name), { name: "juedou", isCard: true }).set("logSkill", event.name);
		},
	},
            "hpxjizhou":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxjizhou");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const card = get.cardPile2("wanjian");
			if (card) {
				await player.gain({ cards: [card], animate: "draw" });
			}
		},
	},
            "hpxjingzhou":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxjingzhou") && player.hasCards("h") && game.hasPlayer(current => current != player);
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseCardTarget({
					prompt: get.prompt2(event.skill),
					filterCard: true,
					position: "h",
					selectCard: [1, Infinity],
					allowChooseAll: true,
					filterTarget: lib.filter.notMe,
					ai1(card) {
						return 6 - get.value(card);
					},
					ai2(target) {
						const player = get.player();
						return get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const {
				targets: [target],
				cards,
			} = event;
			await player.give(cards, target);
		},
	},
            "hpxliangzhou":{
		audio: 2,
		enable: "chooseToUse",
		viewAsFilter(player) {
			return player.hasCards("hes", card => get.color(card) === "black");
		},
		filterCard(card, player) {
			return get.color(card) === "black";
		},
		viewAs: { name: "sha" },
		position: "hes",
		prompt: "你可以将一张黑色牌当【杀】使用。",
		ai: {
			respondSha: true,
			skillTagFilter(player, tag, arg) {
				if (arg == "respond") {
					return false;
				}
				if (
					!player.hasCards("hes", card => {
						return get.color(card) === "black";
					})
				) {
					return false;
				}
			},
			order: 10,
			result: { player: 1 },
		},
	},
            "hpxliangzhoux":{
		audio: 2,
		trigger: { target: "useCardToTargeted" },
		filter(event, player) {
			return event.card?.name == "sha" && event.player.hasCards("he") && event.player.isIn();
		},
		forced: true,
		locked: false,
		logTarget: "player",
		async content(event, trigger, player) {
			await event.targets[0].chooseToDiscard({ position: "he", forced: true });
		},
	},
            "hpxningzhou":{
		audio: 2,
		trigger: {
			player: "useCard",
			source: "damageBefore",
		},
		filter(event, player) {
			return event.card?.name == "sha";
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			if (trigger.name == "useCard") {
				trigger.customArgs.default.directHit2 = true;
				game.log(trigger.card, "不能被抵消");
			} else {
				trigger.cancel();
				await trigger.player.loseHp(trigger.num);
			}
		},
		ai: { jueqing: true },
	},
            "hpxqinzhou":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxqinzhou") && game.hasPlayer(current => current != player);
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget: lib.filter.notMe,
					ai(target) {
						const player = get.player();
						return (1 + target.countCards("h")) * -get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			target.addSkill(event.name + "_effect");
			target.markAuto(event.name + "_effect", [player]);
		},
		subSkill: {
			effect: {
				charlotte: true,
				onremove: true,
				intro: { content: "使用的下一张牌对$无效" },
				trigger: { player: "useCard1" },
				forced: true,
				popup: false,
				async content(event, trigger, player) {
					trigger.excluded.addArray(player.getStorage(event.name));
					player.removeSkill(event.name);
				},
			},
		},
	},
            "hpxqingzhou":{
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			if (!event.addSkill.includes("hpxqingzhou")) {
				return false;
			}
			const hs = player.getCards("h");
			if (!hs.length) {
				return false;
			}
			return hs.every(card => lib.filter.cardDiscardable(card, player, "hpxqingzhou"));
		},
		prompt2(event, player) {
			const cards = player.getCards("h");
			return `弃置${get.translation(cards)}摸${get.cnNumber(cards.length)}张牌`;
		},
		async content(event, trigger, player) {
			const cards = player.getCards("h");
			await player.discard(cards);
			await player.draw(cards.length);
		},
	},
            "hpxsizhou":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxsizhou") && game.hasPlayer(current => current != player && current.hasGainableCards(player, "h"));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget(card, player, target) {
						return target != player && target.hasGainableCards(player, "h");
					},
					ai(target) {
						const player = get.player();
						return get.effect(target, { name: "shunshou_copy", position: "h" }, player, player);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			await player.gainPlayerCard({
				target,
				position: "h",
				forced: true,
			});
		},
	},
            "hpxxuzhou":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxxuzhou") && game.hasPlayer(current => current != player);
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget: lib.filter.notMe,
					ai(target) {
						const player = get.player();
						return get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			target.addSkill(event.name + "_effect");
		},
		subSkill: {
			effect: {
				charlotte: true,
				mark: true,
				intro: { content: "你于回合外使用牌后，摸一张牌" },
				trigger: { player: "useCardAfter" },
				filter(event, player) {
					return player != _status.currentPhase;
				},
				forced: true,
				async content(event, trigger, player) {
					await player.draw();
				},
			},
		},
	},
            "hpxyanzhou":{
		audio: 2,
		trigger: { player: "recoverAfter" },
		usable: 1,
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			await player.draw();
		},
	},
            "hpxyangzhou":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxyangzhou") && game.hasPlayer(current => current != player && current.isDamaged());
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget(card, player, target) {
						return target != player && target.isDamaged();
					},
					ai(target) {
						const player = get.player();
						return get.recoverEffect(target, player, player);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			await event.targets[0].recover();
		},
	},
            "hpxyizhou":{
		mod: {
			targetEnabled(card, player, target, result) {
				if (get.type(card, null, player) == "delay") {
					return false;
				}
			},
		},
		locked: false,
	},
            "hpxyongzhou":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxyongzhou");
		},
		prompt2(event, player) {
			let str = "摸两张牌";
			const num = player.countCards("h") + 2 - player.getHandcardLimit();
			if (num > 0) {
				str += `，然后弃置${get.cnNumber(num)}张牌`;
			}
			str += "。";
			return str;
		},
		check(event, player) {
			const num = player.countCards("h") + 2 - player.getHandcardLimit();
			return num <= 0;
		},
		async content(event, trigger, player) {
			await player.draw({ num: 2 });
			const num = player.countCards("h") - player.getHandcardLimit();
			const disnum = num > 0 ? Math.min(num, player.countDiscardableCards(player, "h")) : 0;
			if (disnum > 0) {
				await player.chooseToDiscard({
					prompt: "将手牌弃至手牌上限",
					selectCard: disnum,
					forced: true,
					allowChooseAll: true,
				});
			}
		},
	},
            "hpxyouzhou":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxyouzhou");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			await player.gainMaxHp();
		},
	},
            "hpxyuzhou":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxyuzhou") && !player.isLinked() && game.hasPlayer(current => current.getHp() < player.getHp() && current.isDamaged());
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget(card, player, target) {
						return target.getHp() < player.getHp() && target.isDamaged();
					},
					ai(target) {
						const player = get.player();
						return get.recoverEffect(target, player, player);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const {
				targets: [target],
			} = event;
			await player.link(true);
			await target.recover();
		},
	},
            "hpxqixian":{
		audio: 2,
		enable: "chooseToUse",
		filter(event, player) {
			if (["sha", "guohe"].every(name => !event.filterCard(get.autoViewAs({ name }, "unsure"), player, event))) {
				return false;
			}
			return player.hasCards("he", card => {
				return get.type(card) == "equip" && player.canRecast(card);
			});
		},
		usable: 1,
		chooseButton: {
			dialog(event, player) {
				var list = [];
				if (event.filterCard(get.autoViewAs({ name: "sha" }, "unsure"), player, event)) {
					list.push(["基本", "", "sha"]);
				}
				if (event.filterCard(get.autoViewAs({ name: "guohe" }, "unsure"), player, event)) {
					list.push(["锦囊", "", "guohe"]);
				}
				const dialog = ui.create.dialog("祁县", [list, "vcard"]);
				dialog.direct = true;
				return dialog;
			},
			check(button) {
				const player = get.player();
				return _status.event.getParent().type == "phase" ? player.getUseValue({ name: button.link[2] }) : 1;
			},
			backup(links, player) {
				return {
					filterCard(card, player) {
						if (get.type(card) != "equip") {
							return false;
						}
						return lib.filter.cardRecastable.apply(this, arguments);
					},
					log: false,
					popname: true,
					viewAs: {
						name: links[0][2],
						suit: "none",
						number: null,
						isCard: true,
						cards: [],
					},
					position: "he",
					ignoreMod: true,
					ai1(card) {
						const player = get.player();
						return 10 - get.value(card);
					},
					async precontent(event, trigger, player) {
						player.logSkill("hpxqixian");
						const cards = event.result.cards;
						await player.recast(cards);
						event.result.card = {
							name: event.result.card.name,
							nature: event.result.card.nature,
							isCard: true,
						};
						event.result.cards = [];
					},
				};
			},
			prompt(links) {
				return "重铸一张装备牌，视为使用【" + get.translation(links[0][2]) + "】";
			},
		},
		hiddenCard(player, name) {
			if (name == "guohe") {
				return player.hasCards("he", card => {
					return (get.type(card) == "equip" && player.canRecast(card)) || _status.connectMode;
				});
			}
		},
		ai: {
			respondSha: true,
			skillTagFilter(player, tag, arg) {
				if (arg == "respond") {
					return false;
				}
				if (
					!player.hasCards("he", card => {
						return (get.type(card) == "equip" && player.canRecast(card)) || _status.connectMode;
					})
				) {
					return false;
				}
			},
			order: 10,
			result: { player: 1 },
		},
	},
            "hpxyanmen":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxyanmen");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const cards = [];
			const card = get.cardPile2(card => get.subtypes(card).includes("equip4"));
			if (card) {
				cards.push(card);
			}
			const card2 = get.cardPile2(card => get.subtypes(card).includes("equip1"));
			if (card2) {
				cards.push(card2);
			}
			if (cards.length) {
				await player.gain({ cards, animate: "draw" });
			}
		},
	},
            "hpxjiuyuan":{
		audio: 2,
		trigger: { player: "useCard2" },
		filter(event, player) {
			return (
				event.card?.name == "sha" &&
				game.hasPlayer(target => {
					return target != player && !event.targets.includes(target) && lib.filter.targetEnabled2(event.card, player, target) && lib.filter.targetInRange(event.card, player, target);
				})
			);
		},
		async cost(event, trigger, player) {
			const targets = game.filterPlayer(target => {
				return target != player && !trigger.targets.includes(target) && lib.filter.targetEnabled2(trigger.card, player, target) && lib.filter.targetInRange(trigger.card, player, target);
			});
			event.result = await player
				.chooseTarget({
					prompt: get.prompt(event.skill),
					prompt2: `为${get.translation(trigger.card)}添加任意个目标`,
					selectTarget: [1, Infinity],
					filterTarget(card, player, target) {
						return get.event().targets.includes(target);
					},
					targets,
					ai(target) {
						const player = get.player();
						return get.effect(target, _status.event.getTrigger().card, player);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const { targets } = event;
			trigger.targets.addArray(targets);
			game.log(targets, "成为了", trigger.card, "的额外目标");
		},
	},
            "hpxwuxiang":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxwuxiang");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const card = get.cardPile2("huogong");
			if (card) {
				await player.gain({ cards: [card], animate: "draw" });
			}
		},
	},
            "hpxbohai":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxbohai") && player.hasCards("he", card => get.subtypes(card).includes("equip1"));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseToDiscard({
					prompt: get.prompt2(event.skill),
					filterCard(card, player) {
						return get.subtypes(card).includes("equip1") && lib.filter.cardDiscardable(card, player);
					},
					position: "he",
					chooseonly: true,
					ai(card) {
						const player = get.player();
						let val = get.value(card);
						if (get.position(card) == "e" && val > 0) {
							val--;
						}
						return 10 - val;
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			await player.discard(event.cards);
			await player.draw(2);
		},
	},
            "hpxchangshan":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxchangshan");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const cards = [];
			while (cards.length < 2) {
				const card = get.cardPile2(card => !cards.includes(card) && get.name(card) == "shan");
				if (card) {
					cards.push(card);
				} else {
					break;
				}
			}
			if (cards.length) {
				await player.gain({ cards, animate: "draw" });
			}
		},
	},
            "hpxjulu":{
		audio: 2,
		trigger: {
			player: "loseAfter",
			global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
		},
		usable: 1,
		filter(event, player) {
			const evt = event.getl(player);
			return (
				evt?.player === player &&
				evt.cards2?.some(card => {
					if (get.suit(card) != "spade") {
						return false;
					}
					const number = get.number(card);
					return typeof number == "number" && number >= 2 && number <= 9;
				})
			);
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			await player.draw();
		},
	},
            "hpxpingyuan":{
		audio: 2,
		trigger: {
			player: "loseAfter",
			global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
		},
		usable: 1,
		filter(event, player) {
			if (player.hasCards("h")) {
				return false;
			}
			const evt = event.getl(player);
			return evt?.player === player && evt.hs?.length > 0;
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			await player.draw();
		},
		ai: {
			threaten: 0.8,
			effect: {
				player_use(card, player, target) {
					if (player.countCards("h") === 1 && !player.getStat().triggerSkill.hpxpingyuan) {
						return [1, 0.8];
					}
				},
				target(card, player, target) {
					if (get.tag(card, "loseCard") && target.countCards("h") === 1 && !target.getStat().triggerSkill.hpxpingyuan) {
						return 0.5;
					}
				},
			},
			noh: true,
			freeSha: true,
			freeShan: true,
			skillTagFilter(player, tag) {
				if (player.countCards("h") !== 1 || player.getStat().triggerSkill.hpxpingyuan) {
					return false;
				}
			},
		},
	},
            "hpxnanyang":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxnanyang") && player.hasCards("he", card => get.type2(card) == "trick") && game.hasPlayer(current => current != player);
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseCardTarget({
					prompt: get.prompt2(event.skill),
					position: "he",
					filterCard(card, player) {
						return get.type2(card) == "trick" && lib.filter.cardRecastable(card, player);
					},
					filterTarget: lib.filter.notMe,
					ai1(card) {
						return 6 - get.value(card);
					},
					ai2(target) {
						const player = get.player();
						return get.recoverEffect(player, player, player) + get.recoverEffect(target, player, player);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const {
				targets: [target],
				cards,
			} = event;
			await player.recast(cards);
			await player.recover();
			await target.recover();
		},
	},
            "hpxshangyong":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxshangyong") && game.hasPlayer(current => current != player);
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget: lib.filter.notMe,
					ai(target) {
						const player = get.player();
						return get.effect(player, { name: "draw" }, player, player) + get.effect(target, { name: "draw" }, player, player);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const {
				targets: [target],
			} = event;
			await game.asyncDraw([player, target]);
		},
	},
            "hpxxiangyang":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxxiangyang") && player.canMoveCard();
		},
		direct: true,
		async content(event, trigger, player) {
			await player.moveCard(get.prompt2(event.name)).set("logSkill", event.name);
		},
	},
            "hpxjiangxia":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxjiangxia") && game.hasPlayer(current => current != player);
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget: lib.filter.notMe,
					ai(target) {
						const player = get.player();
						return get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const {
				targets: [target],
			} = event;
			await target.draw(2);
			await target.chooseToGive({
				target: player,
				position: "he",
				forced: true,
			});
		},
	},
            "hpxjuyan":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxjuyan");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const cards = [];
			const list = [];
			while (cards.length < 3) {
				const card = get.cardPile2(cardx => get.subtype(cardx, player) == "equip1" && !cards.includes(cardx) && !list.includes(1 - (get.info(cardx).distance?.attackFrom || 0)));
				if (card) {
					cards.push(card);
					list.push(1 - (get.info(card).distance?.attackFrom || 0));
				} else {
					break;
				}
			}
			if (cards.length) {
				await player.gain({ cards, animate: "gain2" });
			}
		},
	},
            "hpxdunhuang":{
		audio: 2,
		trigger: { player: "shaMiss" },
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			await player.draw();
		},
	},
            "hpxyumen":{
		targetprompt2: target => {
			const player = get.player(),
				card = get.card();
			if (get.type(card) == "trick" || (get.type(card) == "basic" && !["shan", "tao", "jiu", "du"].includes(card.name))) {
				if (target !== player && target.isLinked()) {
					return "不可响应";
				}
			}
		},
		onChooseToUse(event) {
			event.targetprompt2.add(lib.skill.hpxyumen.targetprompt2);
		},
		onChooseTarget(event) {
			event.targetprompt2.add(lib.skill.hpxyumen.targetprompt2);
		},
		audio: 2,
		trigger: { player: "useCard" },
		filter(event, player) {
			return game.hasPlayer(current => current.isLinked());
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			trigger.directHit.addArray(game.filterPlayer(current => current.isLinked()));
		},
		ai: {
			directHit_ai: true,
			skillTagFilter(player, tag, arg) {
				return arg?.target?.isLinked();
			},
		},
	},
            "hpxwuwei":{
		audio: 2,
		trigger: { player: "useCard2" },
		filter(event, player) {
			return (
				get.is.damageCard(event.card) &&
				game.hasPlayer(target => {
					return !event.targets.includes(target) && lib.filter.targetEnabled2(event.card, player, target) && lib.filter.targetInRange(event.card, player, target);
				})
			);
		},
		usable: 1,
		async cost(event, trigger, player) {
			const targets = game.filterPlayer(target => {
				return !trigger.targets.includes(target) && lib.filter.targetEnabled2(trigger.card, player, target) && lib.filter.targetInRange(trigger.card, player, target);
			});
			event.result = await player
				.chooseTarget({
					prompt: get.prompt(event.skill),
					prompt2: `为${get.translation(trigger.card)}额外指定一个目标`,
					filterTarget(card, player, target) {
						return get.event().targets.includes(target);
					},
					targets,
					ai(target) {
						const player = get.player();
						return get.effect(target, _status.event.getTrigger().card, player);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const { targets } = event;
			trigger.targets.addArray(targets);
			game.log(targets, "成为了", trigger.card, "的额外目标");
		},
	},
            "hpxhanzhong":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxhanzhong") && game.hasPlayer(current => current != player && current.countCards("h") + player.countCards("h") > 0);
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget(card, player, target) {
						return target != player && target.countCards("h") + player.countCards("h") > 0;
					},
					ai(target) {
						const player = get.player();
						return (target.countCards("h") - player.countCards("h")) * -get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			await player.swapHandcards(event.targets[0]);
		},
	},
            "hpxbaxi":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxbaxi") && game.hasPlayer(current => current != player && current.hasCards("h"));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget(card, player, target) {
						return target != player && target.hasCards("h");
					},
					ai(target) {
						const player = get.player();
						return get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			target.addSkill(`${event.name}_effect`);
			target.addGaintag(target.getCards("h"), `${event.name}_effect`);
		},
		subSkill: {
			effect: {
				charlotte: true,
				onremove(player, skill) {
					player.removeGaintag(skill);
				},
				mod: {
					cardUsable(card, player) {
						if ([card].concat(card.cards || []).some(cardx => get.itemtype(cardx) === "card" && cardx.hasGaintag("hpxbaxi_effect"))) {
							return Infinity;
						}
					},
				},
			},
		},
	},
            "hpxmianzhu":{
		audio: 2,
		trigger: { player: "phaseJieshuBegin" },
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const cards = get.cards(3, true);
			const result = await player
				.chooseButton({
					createDialog: ["绵竹：你可以获得其中类型不同的牌各一张", cards],
					selectButton: [1, 3],
					filterButton(button) {
						const card = button.link;
						const type = get.type2(card, false);
						const types = ui.selected.buttons.map(btn => get.type2(btn.link, false));
						return !types.includes(type);
					},
				})
				.forResult();
			if (result?.bool) {
				await player.gain({ cards: result.links, animate: "gain2" });
			}
		},
	},
            "hpxfuling":{
		mod: {
			canBeDiscarded(card, player, target) {
				if (get.position(card) == "e" && player != target) {
					return false;
				}
			},
		},
		locked: false,
		audio: 2,
	},
            "hpxdianchi":{
		audio: 2,
		trigger: { source: "damageEnd" },
		filter(event, player) {
			return event.player.isIn() && event.hasNature("fire");
		},
		usable: 1,
		check(event, player) {
			return get.effect(event.player, { name: "losehp" }, player, player) > 0;
		},
		logTarget: "player",
		prompt2(event, player) {
			return `令${get.translation(event.player)}失去1点体力`;
		},
		async content(event, trigger, player) {
			await event.targets[0].loseHp();
		},
	},
            "hpxailao":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxailao");
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					ai(target) {
						const player = get.player();
						return -get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			const result =
				target.countCards("he") < 2
					? { bool: false }
					: await target
							.chooseToDiscard({
								prompt: `${get.translation(player)}对你发动了【哀牢】`,
								prompt2: `是否弃置两张牌？或者点击“取消”失去1点体力`,
								selectCard: 2,
								ai(card) {
									if (get.event().goon) {
										return 0;
									}
									return 6.5 - get.value(card);
								},
								goon: get.effect(target, { name: "losehp" }, target, target) > 0,
							})
							.forResult();
			if (!result?.bool) {
				await target.loseHp();
			}
		},
	},
            "hpxquting":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxquting");
		},
		check(event, player) {
			return get.effect(event.player, { name: "losehp" }, player, player) > 0 || player.hp >= 2;
		},
		prompt2: "失去1点体力，然后摸三张牌",
		async content(event, trigger, player) {
			await player.loseHp();
			await player.draw(3, "nodelay");
		},
	},
            "hpxnanfu":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxnanfu");
		},
		check(event, player) {
			if (get.effect(event.player, { name: "losehp" }, player, player) > 0) {
				return true;
			}
			return player.hp >= 2 && player.hasValueTarget({ name: "sha" }, false);
		},
		prompt2: "失去1点体力，然后视为使用一张【杀】",
		async content(event, trigger, player) {
			await player.loseHp();
			await player.chooseUseTarget({ name: "sha", isCard: true }, true, false);
		},
	},
            "hpxlongxi":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxlongxi");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const card = get.cardPile2(cardx => get.subtypes(cardx).includes("equip3"));
			if (card) {
				await player.gain({ cards: [card], animate: "draw" });
			}
		},
	},
            "hpxtianshui":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxtianshui") && game.hasPlayer(current => current.hasDiscardableCards(player, "h"));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget(card, player, target) {
						return target.hasDiscardableCards(player, "h");
					},
					ai(target) {
						const player = get.player();
						return get.effect(target, { name: "guohe_copy", position: "h" }, player, player) > 0;
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			const result = await player
				.discardPlayerCard({
					target,
					position: "h",
					forced: true,
				})
				.forResult();
			if (result?.links?.length) {
				if (get.name(result.links[0], target) !== "sha") {
					await player.draw(2);
				}
			}
		},
	},
            "hpxwudu":{
		mark: true,
		intro: { content: "使用牌无任何次数限制" },
		mod: {
			cardUsable(card, player, num) {
				return Infinity;
			},
		},
		audio: 2,
		trigger: { player: "useCard1" },
		forced: true,
		locked: false,
		filter(event, player) {
			return event.addCount !== false;
		},
		async content(event, trigger, player) {
			trigger.addCount = false;
			const stat = player.getStat().card,
				name = trigger.card.name;
			if (typeof stat[name] == "number") {
				stat[name]--;
			}
		},
	},
            "hpxyinping":{
		mark: true,
		intro: { content: "其他角色计算与你的距离+1" },
		mod: {
			globalTo(from, to, distance) {
				return distance + 1;
			},
		},
	},
            "hpxlean":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxlean");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const cards = [];
			const card = get.cardPile2(cardx => get.name(cardx, false) == "sha" && get.natureList(cardx).length > 0);
			if (card) {
				cards.push(card);
			}
			const card2 = get.cardPile2(cardx => get.name(cardx, false) == "tiesuo");
			if (card2) {
				cards.push(card2);
			}
			if (cards.length) {
				await player.gain({ cards, animate: "draw" });
			}
		},
	},
            "hpxdonglai":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxdonglai");
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					ai(target) {
						const player = get.player();
						return (1 + target.countCards("h")) * get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			target.addSkill(event.name + "_effect");
		},
		subSkill: {
			effect: {
				charlotte: true,
				mark: true,
				intro: { content: "使用下一张牌无距离和次数限制" },
				mod: {
					targetInRange(card, player, target) {
						return true;
					},
					cardUsable(card, player, num) {
						return Infinity;
					},
				},
				trigger: { player: "useCard1" },
				filter(event, player) {
					return event.addCount !== false;
				},
				forced: true,
				popup: false,
				silent: true,
				firstDo: true,
				async content(event, trigger, player) {
					player.removeSkill(event.name);
					if (trigger.addCount !== false) {
						trigger.addCount = false;
						const stat = player.getStat().card,
							name = trigger.card.name;
						if (typeof stat[name] === "number") {
							stat[name]--;
						}
					}
				},
			},
		},
	},
            "hpxlinzi":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxlinzi");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const cards = [];
			while (cards.length < 3) {
				const card = get.discardPile(cardx => get.suit(cardx, false) == "club" && !cards.includes(cardx), "random");
				if (card) {
					cards.push(card);
				} else {
					break;
				}
			}
			if (cards.length) {
				await player.gain({ cards, animate: "gain2" });
			}
		},
	},
            "hpxbeihai":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxbeihai") && player.countCards("h") < player.maxHp;
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			await player.drawTo(player.maxHp);
		},
	},
            "hpxwenxi":{
		audio: 2,
		trigger: { player: "useCardAfter" },
		filter(event, player) {
			const suit = get.suit(event.card);
			return player.getHistory("useCard", evt => get.suit(evt.card) == suit).indexOf(event) == 0;
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			await player.draw();
		},
	},
            "hpxhandan":{
		audio: 2,
		trigger: { player: "useCardAfter" },
		filter(event, player) {
			if (get.type(event.card) != "trick" || get.is.damageCard(event.card)) {
				return false;
			}
			return event.cards.someInD();
		},
		usable: 1,
		async cost(event, trigger, player) {
			const cards = trigger.cards.filterInD();
			event.result = await player
				.chooseTarget({
					prompt: get.prompt(event.skill),
					prompt2: `令一名角色获得${get.translation(cards)}`,
					ai(target) {
						const player = get.player();
						if (target.hasJudge("lebu")) {
							return 0;
						}
						let att = get.attitude(player, target),
							name = _status.event.cards[0].name;
						if (att < 3) {
							return 0;
						}
						if (target.hasSkillTag("nogain")) {
							att /= 10;
						}
						if (name === "wuxie" && target.needsToDiscard(_status.event.cards)) {
							att /= 5;
						}
						return att / (1 + get.distance(player, target, "absolute"));
					},
					cards,
				})
				.forResult();
		},
		async content(event, trigger, player) {
			await event.targets[0].gain(trigger.cards.filterInD(), "gain2");
		},
	},
            "hpxhongnong":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxhongnong") && player.hasCards("he", card => get.type(card) == "equip");
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseCard({
					prompt: get.prompt2(event.skill),
					selectCard: [1, Infinity],
					filterCard(card, player) {
						return get.type(card) == "equip" && lib.filter.cardRecastable(card, player);
					},
					ai(card) {
						return 8 - get.value(card);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			await player.recast(event.cards);
			await player.recover();
		},
	},
            "hpxwenxian":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxwenxian");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			await player.gainMaxHp();
			await player.recover();
			const card = game.createCard("hxuwangzhimian", "club", 4);
			await player.gain({ cards: [card] });
		},
	},
            "hpxlangya":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxlangya");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			await player.chooseToGuanxing(5);
		},
	},
            "hpxpengcheng":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxpengcheng") && game.hasPlayer(current => current != player && current.hasCards("he"));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget(card, player, target) {
						return target != player && target.hasCards("he");
					},
					ai(target) {
						const player = get.player();
						let att = get.attitude(player, target);
						if (att < 0 && target.isHealthy()) {
							att--;
						}
						if (att > 0 && target.isDamaged()) {
							att++;
						}
						return att;
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			await target.chooseToGive({
				target: player,
				position: "he",
				forced: true,
			});
			await target.recover();
		},
	},
            "hpxdonghai":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxdonghai");
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					ai(target) {
						const player = get.player();
						return get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			target.addSkill(event.name + "_effect");
		},
		subSkill: {
			effect: {
				charlotte: true,
				mark: true,
				intro: { content: "下个摸牌阶段多摸一张牌" },
				trigger: { player: "phaseDrawBegin2" },
				filter(event, player) {
					return !event.numFixed;
				},
				forced: true,
				popup: false,
				async content(event, trigger, player) {
					player.removeSkill(event.name);
					trigger.num++;
				},
			},
		},
	},
            "hpxguangling":{
		audio: 2,
		enable: "chooseToUse",
		viewAsFilter(player) {
			return player.countCards("hes") > 1;
		},
		filterCard: true,
		selectCard: 2,
		viewAs: { name: "wugu" },
		position: "hes",
		prompt: "你可以将两张牌当【五谷丰登】使用。",
	},
            "hpxtaishan":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxtaishan");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const card = game.createCard("hchiwenyupei", "diamond", 4);
			await player.gain({ cards: [card], animate: "gain2" });
		},
	},
            "hpxjuancheng":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxjuancheng");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const cards = [];
			while (true) {
				const judgeEvent = player.judge({
					judge: card => {
						if (get.color(card) == "black") {
							return 1.5;
						}
						return -1.5;
					},
					judge2: result => result.bool,
				});
				if (get.mode() != "guozhan" && !player.hasSkillTag("rejudge")) {
					judgeEvent.set("callback", async event => {
						if (event.judgeResult.color == "black" && get.position(event.card, true) == "o") {
							await player.gain(event.card, "gain2");
						}
					});
				} else {
					judgeEvent.set("callback", async event => {
						if (event.judgeResult.color == "black") {
							event.getParent().orderingCards.remove(event.card);
						}
					});
				}
				const result = await judgeEvent.forResult();
				if (result?.bool && result?.card) {
					cards.push(result.card);
				} else {
					break;
				}
			}
			if (cards.someInD()) {
				await player.gain({
					cards: cards.filterInD(),
					animate: "gain2",
				});
			}
		},
	},
            "hpxchenliu":{
		audio: 2,
		trigger: { player: "phaseDiscardBefore" },
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			trigger.cancel();
		},
	},
            "hpxrencheng":{
		mod: {
			maxHandcard(player, num) {
				return num + player.countCards("h", card => get.name(card) == "sha");
			},
		},
		locked: false,
	},
            "hpxshouchun":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxshouchun");
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					ai(target) {
						const player = get.player();
						return get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			await event.targets[0].gainMaxHp();
		},
	},
            "hpxhefei":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxhefei") && player.hasCards("he");
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseToDiscard({
					prompt: get.prompt2(event.skill),
					position: "he",
					selectCard: [1, 2],
					ai(card) {
						return 6.5 - get.value(card);
					},
					chooseonly: true,
				})
				.forResult();
		},
		async content(event, trigger, player) {
			await player.discard(event.cards);
			await player.draw(event.cards.length);
		},
	},
            "hpxjuchao":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxjuchao") && game.hasPlayer(current => current.hasDiscardableCards(player, "he"));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget(card, player, target) {
						return target.hasDiscardableCards(player, "he");
					},
					ai(target) {
						const player = get.player();
						return get.effect(target, { name: "guohe_copy2" }, player, player);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			for (const target of [player, event.targets[0]].sortBySeat()) {
				await player.discardPlayerCard({
					target,
					position: "he",
					forced: true,
				});
			}
		},
	},
            "hpxlujiang":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxlujiang") && game.hasPlayer(current => player.canCompare(current));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget(card, player, target) {
						return player.canCompare(target);
					},
					ai(target) {
						const { player, goon } = get.event();
						if (!goon) {
							return 0;
						}
						return -get.attitude(player, target);
					},
				})
				.set(
					"goon",
					player.needsToDiscard() ||
						player.hasCards("h", card => {
							const val = get.value(card);
							if (val < 0) {
								return true;
							}
							if (val <= 5) {
								return card.number >= 11;
							}
							if (val <= 6) {
								return card.number >= 12;
							}
							return false;
						})
				)
				.forResult();
		},
		async content(event, trigger, player) {
			const result = await player.chooseToCompare(event.targets[0]).forResult();
			if (result?.winner?.isIn()) {
				await result.winner?.draw(2);
			}
		},
	},
            "hpxchengdu":{
		audio: 2,
		trigger: { player: "useCardAfter" },
		filter(event, player) {
			return event.targets?.includes(player);
		},
		usable: 1,
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			await player.draw();
		},
	},
            "hpxlinqiong":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxlinqiong") && game.hasPlayer(current => current.hasCards("he"));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt(event.skill),
					prompt2: "令任意名角色同时弃置一张牌",
					selectTarget: [1, Infinity],
					filterTarget(card, player, target) {
						return target.hasCards("he");
					},
					ai(target) {
						const player = get.player();
						return -get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const targets = event.targets.sortBySeat();
			const result = await player
				.chooseCardOL(targets, "he", true, "临邛：选择弃置一张牌", function (card, player) {
					return lib.filter.cardDiscardable(card, player, "hpxlinqiong");
				})
				.set("ai", get.unuseful)
				.forResult();
			const lose_list = [];
			for (let i = 0; i < result.length; i++) {
				const current = targets[i],
					card = result[i].cards[0];
				lose_list.push([current, result[i].cards]);
			}
			await game.loseAsync({ lose_list }).setContent("discardMultiple");
		},
	},
            "hpxzangke":{
		audio: 2,
		trigger: { player: "damageEnd" },
		filter(event, player) {
			if (!event.source?.isIn()) {
				return false;
			}
			return player.hasCards("he", card => {
				return lib.filter.cardDiscardable(card, player, "hpxzangke");
			});
		},
		async cost(event, trigger, player) {
			const { source: target } = trigger;
			event.result = await player
				.chooseToDiscard({
					prompt: get.prompt(event.skill, target),
					position: "he",
					prompt2: "弃置你与其的各一张牌",
					ai(card) {
						return _status.event.goon ? 6 - get.value(card) : 0;
					},
				})
				.set("chooseonly", true)
				.set(
					"goon",
					get.attitude(player, target) < 0 ||
						player
							.getCards("h")
							.concat(target.getCards("h"))
							.filter(card => get.value(card) < 5.5).length >= 2
				)
				.forResult();
		},
		async content(event, trigger, player) {
			const { source: target } = trigger;
			await player.discard(event.cards);
			await player.discardPlayerCard({
				target,
				position: "he",
				forced: true,
			});
		},
	},
            "hpxzhuti":{
		audio: 2,
		trigger: { player: "damageBefore" },
		filter(event, player) {
			return event.hasNature();
		},
		usable: 1,
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			trigger.cancel();
			await player.recover(trigger.num);
		},
	},
            "hpxanding":{
		audio: 2,
		trigger: { player: "damageBegin4" },
		filter(event, player) {
			return event.hasNature() && !event.notLink();
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			trigger.cancel();
		},
	},
            "hpxfengyi":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxfengyi") && player.isDamaged();
		},
		prompt2: "你可以回复1点体力",
		check(event, player) {
			return get.recoverEffect(player, player, player) > 0;
		},
		async content(event, trigger, player) {
			await player.recover();
		},
	},
            "hpxfufeng":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxfufeng");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const types = player
				.getCards("h")
				.map(card => get.type2(card))
				.toUniqued();
			const card = get.cardPile2(cardx => !types.includes(get.type2(cardx)));
			if (card) {
				await player.gain({ cards: [card], animate: "gain2" });
			}
		},
	},
            "hpxjingzhao":{
		audio: 2,
		trigger: { target: "useCardToTargeted" },
		filter(event, player) {
			if (get.name(event.card, false) == "sha") {
				return game.hasGlobalHistory("useCard", evt => get.type(evt.card, null, false) == "trick" && get.is.damageCard(evt.card) && evt.targets?.includes(player));
			} else if (get.type(event.card, null, false) == "trick" && get.is.damageCard(event.card)) {
				return game.hasGlobalHistory("useCard", evt => evt.card.name == "sha" && evt.targets?.includes(player));
			}
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			trigger.getParent().excluded.add(player);
		},
	},
            "hpxxuantu":{
		audio: 2,
		trigger: { global: "dying" },
		usable: 1,
		filter(event, player) {
			return event.reason?.cards?.someInD();
		},
		forced: true,
		locked: false,
		prompt2(event, player) {
			return `获得${get.translation(event.reason.cards.filterInD())}`;
		},
		async content(event, trigger, player) {
			const cards = trigger.reason.cards.filterInD();
			await player.gain({ cards, animate: "gain2" });
		},
	},
            "hpxbeiping":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxbeiping");
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			const cards = [];
			while (cards.length < 2) {
				const card = get.cardPile2(cardx => get.name(cardx) == "sha" && !cards.includes(cardx));
				if (card) {
					cards.push(card);
				} else {
					break;
				}
			}
			if (cards.length) {
				await player.gain({ cards, animate: "draw" });
			}
		},
	},
            "hpxfanyang":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxfanyang") && game.hasPlayer(current => player.inRange(current));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget(card, player, target) {
						return player.inRange(target);
					},
					ai(target) {
						const player = get.player();
						return get.damageEffect(target, player, player);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			await event.targets[0].damage();
		},
	},
            "hpxdaifang":{
		targetprompt2: target => {
			const player = get.player(),
				card = get.card();
			if (card?.name == "sha" && game.hasNature(card)) {
				return "不可响应";
			}
		},
		onChooseToUse(event) {
			event.targetprompt2.add(lib.skill.hpxdaifang.targetprompt2);
		},
		onChooseTarget(event) {
			event.targetprompt2.add(lib.skill.hpxdaifang.targetprompt2);
		},
		audio: 2,
		trigger: { player: "useCard" },
		filter(event, player) {
			return event.card.name == "sha" && game.hasNature(event.card);
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			trigger.directHit.addArray(game.players);
			game.log(player, "令", trigger.card, "不可响应");
		},
		ai: {
			directHit_ai: true,
			skillTagFilter(player, tag, arg) {
				return arg?.card?.name == "sha" && game.hasNature(arg.card);
			},
		},
	},
            "hpxxuchang":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxxuchang") && game.hasPlayer(current => current.getAttackRange() < player.getAttackRange());
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget(card, player, target) {
						return target.getAttackRange() < player.getAttackRange();
					},
					ai(target) {
						const player = get.player();
						return get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const {
				targets: [target],
			} = event;
			const num = player.getAttackRange();
			const num2 = target.getAttackRange();
			if (num2 < num) {
				target.addSkill(event.name + "_effect");
				target.addMark(event.name + "_effect", num - num2, false);
			}
		},
		subSkill: {
			effect: {
				charlotte: true,
				onremove: true,
				intro: { content: "攻击范围+#" },
				mod: {
					attackRange(player, num) {
						return num + player.countMark("hpxxuchang_effect");
					},
				},
				markimage: "image/card/attackRange.png",
			},
		},
	},
            "hpxpeixian":{
		targetprompt2: target => {
			const player = get.player(),
				card = get.card();
			if (card && get.type(card) == "trick") {
				return "不可响应";
			}
		},
		onChooseToUse(event) {
			event.targetprompt2.add(lib.skill.hpxpeixian.targetprompt2);
		},
		onChooseTarget(event) {
			event.targetprompt2.add(lib.skill.hpxpeixian.targetprompt2);
		},
		audio: 2,
		trigger: { player: "useCard" },
		filter(event, player) {
			return get.type(event.card) == "trick";
		},
		forced: true,
		locked: false,
		async content(event, trigger, player) {
			trigger.directHit.addArray(game.players);
			game.log(player, "令", trigger.card, "不可响应");
		},
		ai: {
			directHit_ai: true,
			skillTagFilter(player, tag, arg) {
				return arg?.card && get.type(arg.card) == "trick";
			},
		},
	},
            "hpxqiaoxian":{
		audio: 2,
		trigger: { player: "damageEnd" },
		prompt2: "摸一张牌",
		async content(event, trigger, player) {
			await player.draw();
		},
	},
            "hpxrunan":{
		audio: 2,
		trigger: { player: "changeSkillsAfter" },
		filter(event, player) {
			return event.addSkill.includes("hpxrunan") && player.getHandcardLimit() > 0;
		},
		async cost(event, trigger, player) {
			const num = player.getHandcardLimit();
			event.result = await player
				.chooseTarget({
					prompt: get.prompt(event.skill),
					prompt2: `令一名角色摸${get.cnNumber(num)}张牌`,
					ai(target) {
						const player = get.player();
						return get.effect(target, { name: "draw" }, player, player);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			await event.targets[0].draw(player.getHandcardLimit());
		},
	},
            "hxuwangzhimian":{
		equipSkill: true,
		trigger: { player: "phaseDrawBegin2" },
		forced: true,
		filter(event, player) {
			return !event.numFixed;
		},
		async content(event, trigger, player) {
			trigger.num += 2;
		},
		mod: {
			maxHandcard(player, num) {
				return num - 1;
			},
		},
	},
            "hchiwenyupei":{
		equipSkill: true,
		trigger: { player: ["phaseUseEnd", "phaseDrawBegin2"] },
		filter(event, player) {
			if (event.name == "phaseUse") {
				return player.isDamaged();
			}
			return player.isHealthy() && !event.numFixed;
		},
		forced: true,
		async content(event, trigger, player) {
			if (trigger.name == "phaseUse") {
				await player.recover();
			} else {
				trigger.num += 2;
			}
		},
	},
        
            "holchunhui":{
		audio: 2,
		forced: true,
		locked: false,
		trigger: {
			player: ["damageEnd", "phaseZhunbeiBegin"],
		},
		filter(event, player) {
			return game.hasPlayer(target => target != player && target.countCards("h"));
		},
		async content(event, trigger, player) {
			const bool = player.storage[`${event.name}_rewrite`];
			const color = bool ? "black" : "red";
			const result = await player
				.chooseTarget({
					prompt: `###${get.translation(event.name)}###令一名其他角色交给你一手张牌`,
					forced: true,
					filterTarget(card, player, target) {
						return target != player && target.countCards("h");
					},
					ai(target) {
						return -get.attitude(get.player(), target) * (114514 - target.countCards("h"));
					},
				})
				.forResult();
			const {
				targets: [target],
			} = result;
			player.line(target);
			const result2 = await target
				.chooseToGive({
					prompt: `春晖：交给${get.translation(player)}一张手牌`,
					forced: true,
					position: "h",
					target: player,
					ai(card) {
						if (get.color(card, false) == "black") {
							return 7 - get.value(card);
						}
						return 6 - get.value(card);
					},
				})
				.forResult();
			const {
				cards: [card],
			} = result2;
			if (get.color(card, false) == "black") {
				player.setStorage(`${event.name}_effect`, [color, target], true);
				player.addTempSkill(`${event.name}_effect`);
			}
		},
		subSkill: {
			effect: {
				charlotte: true,
				onremove: true,
				trigger: { global: "useCardToTarget" },
				forced: true,
				filter(event, player) {
					return player.storage.holchunhui_effect?.length && get.color(event.card) == player.storage.holchunhui_effect[0] && [player, player.storage.holchunhui_effect[1]].includes(event.target);
				},
				async content(event, trigger, player) {
					const targets = [player, player.storage.holchunhui_effect[1]].sortBySeat(_status.currentPhase);
					await game.doAsyncInOrder(targets, async target => {
						if (target.hasDiscardableCards(target, "h")) {
							await target.chooseToDiscard({ forced: true, position: "h" });
						}
					});
					player.removeSkill(event.name);
				},
				intro: {
					content([color, target], player) {
						return `你或${get.translation(target)}本回合下次成为${get.translation(color)}牌的目标时，你与其各弃一张手牌`;
					},
				},
			},
		},
	},
            "holxiasheng":{
		audio: 2,
		trigger: {
			player: ["useCard", "useCard2"],
		},
		filter(event, player, name) {
			const black = player.countCards("h", { color: "black" });
			const red = player.countCards("h", { color: "red" });
			const { targets, card } = event;
			const info = get.info(card);
			const color = get.color(card);
			const bool =
				name == "useCard"
					? true
					: info.allowMultiple !== false &&
						!info.multitarget &&
						targets?.length &&
						game.hasPlayer(target => {
							return !targets.includes(target) && lib.filter.targetEnabled2(card, player, target);
						});
			if (player.storage.holxiasheng_rewrite) {
				return black > red && color == "black" && bool;
			}
			if (name == "useCard") {
				return black < red && color == "black" && bool;
			}
			if (name == "useCard2") {
				return black > red && color == "red" && bool;
			}
			return false;
		},
		forced: true,
		async content(event, trigger, player) {
			if (event.triggername == "useCard") {
				await player.draw({ nodelay: true });
			} else {
				const { targets, card } = trigger;
				const result = await player
					.chooseTarget({
						prompt: `###${get.translation(event.name)}###为${get.translation(card)}增加一个目标`,
						filterTarget(card, player, target) {
							const { targets } = get.event();
							return targets.includes(target);
						},
						ai(target) {
							const card = get.event().getTrigger().card;
							const player = get.player();
							return get.effect(target, card, player, player);
						},
					})
					.set(
						"targets",
						game.filterPlayer(target => {
							return !targets.includes(target) && lib.filter.targetEnabled2(card, player, target);
						})
					)
					.forResult();
				if (result?.bool && result.targets?.length) {
					const {
						targets: [target],
					} = result;
					player.line(target);
					trigger.targets.add(target);
					game.log(target, "成为", card, "的额外目标");
				}
			}
		},
	},
            "holqiumu":{
		audio: 2,
		forced: true,
		trigger: { global: "dying" },
		filter(event, player) {
            const skills = ["holchunhui", "holxiasheng", "holqiumu"];
            if (!skills.some(skill => !player.storage[`${skill}_rewrite`])) {
                return false;
            }
            const color = player.storage.holqiumu_rewrite ? "black" : "red";
            return player.hasHistory("useCard", evt => evt.targets?.includes(event.player) && get.color(evt.card) == color);
        },
		logTarget: "player",
		async content(event, trigger, player) {
            const list = ["holchunhui", "holxiasheng", "holqiumu"].filter(skill => !player.storage[`${skill}_rewrite`]);
            if (!list.length) {
                return;
            }
            const result = await player.chooseControl({
                prompt: "秋暮：请选择要修改的技能",
                controls: list,
                choice: 0,
            }).forResult();
            const control = result?.control;
            if (!list.includes(control)) {
                return;
            }
            game.log(player, "修改了", `#g【${get.translation(control)}】`);
            player.setStorage(`${control}_rewrite`, true);
            const target = trigger.player;
            const cards = target.getGainableCards(player, "h", card => get.color(card) == "black");
            if (cards.length) {
                await player.gain({ cards, source: target, animate: "giveAuto" });
            }
        },
	},
        
            "holhexu":{
		audio: 2,
		mod: {
			maxHandcard(player, num) {
				return (
					num +
					player
						.getCards("h", card => !get.is.damageCard(card))
						.map(card => get.type2(card))
						.unique().length
				);
			},
		},
	},
            "holzeguang":{
		audio: 2,
		usable: 1,
		trigger: {
			target: "useCardToTargeted",
		},
		filter(event, player) {
			return get.is.damageCard(event.card) && player.hasCards("he", card => player.canRecast(card));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseCard({
					prompt: get.prompt2(event.skill),
					position: "he",
					selectCard: Math.min(
						player.countCards("he", card => player.canRecast(card)),
						3
					),
					filterCard: (card, player) => player.canRecast(card),
					ai(card) {
						return 6 - get.value(card);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const { cards } = event;
			await player.recast(cards);
			player.addTempSkill(event.name + "_give");
			player.markAuto(event.name + "_give", [[trigger, cards]]);
		},
		subSkill: {
			give: {
				charlotte: true,
				onremove: true,
				trigger: {
					global: "damageSource",
				},
				filter(event, player) {
                    const use = event.getParent("useCard", true);
                    return !!use && player.getStorage("holzeguang_give").some(([targeting, cards]) =>
                        targeting.card === event.card && targeting.getParent("useCard", true) === use && cards.someInD("d")
                    );
                },
				forced: true,
				popup: false,
				async content(event, trigger, player) {
                    const use = trigger.getParent("useCard", true);
                    if (!use) {
                        return;
                    }
                    const records = player.getStorage(event.name);
                    const record = records.find(([targeting, cards]) =>
                        targeting.card === trigger.card && targeting.getParent("useCard", true) === use && cards.someInD("d")
                    );
                    if (!record) {
                        return;
                    }
                    const toGive = record[1].filterInD("d");
                    const result = await player.chooseTarget({
                        createDialog: ["泽光：你可以令一名角色获得这些牌", toGive, [dialog => dialog.buttons.forEach(i => i.style.setProperty("opacity", 1)), "handle"]],
                        ai(target) {
                            const { cards, player } = get.event();
                            return get.attitude(player, target) * get.value(cards, target);
                        },
                    }).set("cards", toGive).forResult();
                    if (result.bool && result.targets?.length) {
                        const target = result.targets[0];
                        // 每条重铸记录仅转交一次，避免牌回到弃牌堆后重复结算。
                        records.remove(record);
                        if (!records.length) {
                            player.removeSkill(event.name);
                        }
                        player.line(target);
                        await target.gain({ cards: toGive, animate: "gain2" });
                    }
                },
			},
		},
	},
            "holchengen":{
		audio: 2,
		trigger: { global: "phaseEnd" },
		filter(event, player) {
			const current = _status.currentPhase;
			return current?.countCards("h") <= player.countCards("h") && game.hasPlayer(target => player.canCompare(target));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget(card, player, target) {
						return player.canCompare(target);
					},
					ai(target) {
						return -get.attitude(get.player(), target) / target.countCards("h");
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const {
				targets: [target],
			} = event;
			const result = await player.chooseToCompare(target).forResult();
			if (result.bool) {
				const cards = [result.player, result.target];
				while (cards.length) {
					if (!cards.some(card => get.position(card) == "d" && (player.hasUseTarget(card, void 0, false) || (get.info(card).notarget && lib.filter.cardEnabled(card, player))))) {
						break;
					}
					const result = await player
						.chooseCardButton({
							cards: cards.filterInD("d"),
							prompt: "承恩：请选择要使用的拼点牌",
							filter(button) {
								const card = button.link;
								const player = get.player();
								return player.hasUseTarget(card, void 0, false) || (get.info(card).notarget && lib.filter.cardEnabled(card, player));
							},
							ai(button) {
								return get.player().getUseValue(button.link);
							},
						})
						.forResult();
					const { links } = result;
					if (links?.length) {
						cards.remove(links[0]);
						await player.chooseUseTarget({ card: links[0], addCount: false });
					} else {
						break;
					}
				}
			} else {
				await target
					.chooseToUse({
						prompt: `承恩：是否对${get.translation(player)}使用一张【杀】`,
						filterCard(card, player, event) {
							if (get.itemtype(card) !== "card" || get.name(card) != "sha") {
								return false;
							}
							return lib.filter.filterCard.call(this, card, player, event);
						},
						filterTarget(card, player, target) {
							const { sourcex } = get.event();
							if (target != sourcex && !ui.selected.targets.includes(sourcex)) {
								return false;
							}
							return lib.filter.filterTarget.apply(this, arguments);
						},
						complexTarget: true,
					})
					.set("targetRequired", true)
					.set("complexSelect", true)
					.set("sourcex", player)
					.forResult();
			}
		},
	},
        
            "hmutao":{
		audio: "htwmutao",
		inherit: "htwmutao",
		filterTarget(card, player, target) {
			return target.countCards("h");
		},
		async content(event, trigger, player) {
			const source = event.target;
			const cards = source.getCards("h", { name: "sha" });
			if (!cards.length) {
				game.log("但", source, "没有", "#y杀", "！");
				return;
			}
			const next = source.addToExpansion(cards, source, "give");
			next.gaintag.add("hmutao");
			await next;
			let togive = source;
			while (source.getExpansions("hmutao").length) {
				togive = togive.getNext();
				await source.give(source.getExpansions("hmutao").randomGet(), togive);
			}
			source.line(togive);
			let num = togive.countCards("h", { name: "sha" });
			if (num) {
				await togive.damage(Math.min(2, num), source);
			}
		},
		intro: {
			content: "expansion",
			markcount: "expansion",
		},
	},
            "hyimou":{
		audio: 2,
		filter(event, player) {
			return event.player.isIn() && get.distance(event.player, player) <= 1;
		},
		inherit: "htwyimou",
		async content(event, trigger, player) {
			if (trigger.player != player) {
				player.addExpose(0.3);
			}
			var target = get.translation(trigger.player);
			var choiceList = ["令" + target + "获得牌堆里的一张【杀】", "令" + target + "将一张手牌交给另一名角色，然后" + target + "摸一张牌"];
			var list = ["选项一"];
			if (trigger.player.countCards("h") && game.hasPlayer(t => t !== trigger.player)) {
				list.push("选项二");
			} else {
				choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
			}
			var choice = (
				await player
					.chooseControl(list)
					.set("prompt", "毅谋：请选择一项")
					.set("choiceList", choiceList)
					.set("ai", function () {
						var evt = _status.event.getTrigger(),
							list = _status.event.list;
						var player = _status.event.player;
						var target = evt.player;
						if (target.countCards("h") && list.includes("选项二")) {
							return "选项二";
						}
						return "选项一";
					})
					.set("list", list)
					.forResult()
			).control;
			if (choice != "选项二") {
				var card = get.cardPile2(function (card) {
					return card.name == "sha";
				});
				if (card) {
					await trigger.player.gain(card, "gain2");
				} else {
					game.log("但牌堆里已经没有", "#y杀", "了！");
				}
				if (choice == "选项一") {
					return;
				}
			}
			if (trigger.player.countCards("h") && game.hasPlayer(t => t !== trigger.player)) {
				const result = await trigger.player
					.chooseCardTarget({
						prompt: "毅谋：将一张手牌交给另一名其他角色",
						filterCard: true,
						forced: true,
						filterTarget: lib.filter.notMe,
						ai1(card) {
							return 1 / Math.max(0.1, get.value(card));
						},
						ai2(target) {
							var player = _status.event.player,
								att = get.attitude(player, target);
							if (target.hasSkillTag("nogain")) {
								att /= 9;
							}
							return 4 + att;
						},
					})
					.forResult();
				if (!result?.bool || !result.cards?.length || !result.targets?.length) {
					return;
				}
				var target = result.targets[0];
				trigger.player.line(target);
				await trigger.player.give(result.cards, target);
				await trigger.player.draw();
			}
		},
	},
            "htwmutao":{
		audio: 2,
		enable: "phaseUse",
		filterTarget(card, player, target) {
			return target.countCards("h") && target !== player;
		},
		usable: 1,
		async content(event, trigger, player) {
			let source = event.target;
			let cards = source.getCards("h", { name: "sha" });
			if (!cards.length) {
				game.log("但", source, "没有", "#y杀", "！");
				return;
			}
			let togive = source.getNext();
			let gained;
			while (true) {
				let card = source.getCards("h", { name: "sha" }).randomGet();
				if (togive == gained) {
					break;
				}
				if (togive.isIn()) {
					await source.give(card, togive);
					gained = togive;
				}
				let num = togive == source ? 1 : 0;
				if (source.countCards("h", { name: "sha" }) > num) {
					togive = togive.getNext();
				} else {
					break;
				}
			}
			source.line(togive);
			let num = togive.countCards("h", { name: "sha" });
			if (num) {
				await togive.damage(Math.min(2, num), source);
			}
		},
		ai: {
			order: 10,
			result: {
				player(player, target) {
					var numx = target.countCards("h", { name: "sha" }),
						targetx = target,
						map = {};
					for (var i = 0; i < numx; i++) {
						targetx = targetx.getNext();
						map[targetx.playerid] ??= 0;
						map[targetx.playerid]++;
					}
					var att = get.damageEffect(targetx, player, player);
					return att * numx * Math.min(2, targetx.countCards("h", { name: "sha" }) + map[targetx.playerid]);
				},
			},
		},
	},
            "htwyimou":{
		audio: 2,
		trigger: { global: "damageEnd" },
		filter(event, player) {
			return event.player.isIn() && event.player !== player && get.distance(event.player, player) <= 1;
		},
		logTarget: "player",
		check(event, player) {
			return get.attitude(player, event.player) > 0;
		},
		async content(event, trigger, player) {
			const target = trigger.player,
				name = get.translation(target);
			if (trigger.player != player) {
				player.addExpose(0.3);
			}
			let choiceList = [`令${name}获得牌堆里的一张【杀】`, `令${name}将一张手牌交给另一名角色，然后${name}摸两张牌`, `背水！${target != player ? "将所有手牌交给" + name + "，然后" : ""}依次执行以上所有选项`];
			let list = ["选项一"];
			if (target.countCards("h") && game.hasPlayer(t => t !== target)) {
				list.push("选项二");
			} else {
				choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
			}
			if (player.countCards("h") && player !== target) {
				list.push("背水！");
			} else {
				choiceList[2] = '<span style="opacity:0.5">' + choiceList[2] + "</span>";
			}
			const { control } = await player
				.chooseControl(list)
				.set("prompt", "毅谋：请选择一项")
				.set("choiceList", choiceList)
				.set("ai", function () {
					var evt = _status.event.getTrigger(),
						list = _status.event.list;
					var player = _status.event.player;
					var target = evt.player;
					if ((target.hp >= target.countCards("h") + 2 || target == player) && list.includes("背水！")) {
						return "背水！";
					}
					if (target.countCards("h") && list.includes("选项二")) {
						return "选项二";
					}
					return "选项一";
				})
				.set("list", list)
				.forResult();
			if (control != "选项二") {
				let card = get.cardPile2(function (card) {
					return card.name == "sha";
				});
				if (card) {
					await target.gain(card, "gain2");
				} else {
					game.log("但牌堆里已经没有", "#y杀", "了！");
				}
			}
			if (control != "选项一") {
				if (target.countCards("h") && game.hasPlayer(t => t !== target)) {
					const result = await target
						.chooseCardTarget({
							prompt: "将一张手牌交给另一名其他角色并摸两张牌",
							filterCard: true,
							forced: true,
							filterTarget: lib.filter.notMe,
							ai1(card) {
								return 1 / Math.max(0.1, get.value(card));
							},
							ai2(target) {
								var player = _status.event.player,
									att = get.attitude(player, target);
								if (target.hasSkillTag("nogain")) {
									att /= 9;
								}
								return 4 + att;
							},
						})
						.forResult();
					if (result?.bool && result?.cards?.length && result?.targets?.length) {
						const targetx = result.targets[0];
						target.line(targetx);
						await target.give(result.cards, targetx);
						await target.draw(2);
					}
				}
			}
			if (control == "背水！" && player != target && player.countCards("h")) {
				await player.give(player.getCards("h"), target);
			}
		},
		ai: {
			threaten: 2.5,
		},
	},
        
            "holkuangxin":{
		init(player) {
			player.addSkill("holkuangxin_record");
		},
		onremove(player) {
			player.removeSkill("holkuangxin_record");
		},
		audio: 2,
		trigger: { player: "phaseUseBegin" },
		forced: true,
		async content(event, trigger, player) {
			const list = [];
			for (let i = 1; i <= player.hp; i++) {
				list.add(i);
			}
			const result = await player
				.chooseControl(list)
				.set("prompt", "###狂信###你失去任意点体力，摸等量的牌并展示已损失体力值+1张手牌。")
				.set("ai", () => {
					if (get.player().hp < 3) {
						return 0;
					}
					return get.player().hp - 2;
				})
				.forResult();
			if (!result?.control) {
				return;
			}
			await player.loseHp(result.control);
			await player.draw(result.control);
			const num = player.getDamagedHp() + 1;
			const resultx = await player
				.chooseCard(`狂信：展示${num}张手牌`, "h", num, true)
				.set("ai", card => get.player().getUseValue(card))
				.forResult();
			if (!resultx?.cards?.length) {
				return;
			}
			await player.showCards(resultx.cards, `${get.translation(player)}发动了【狂信】`);
			player.setMark(event.name, resultx.cards.length, false);
		},
		intro: {
			content: "上次展示了#张牌",
		},
		group: ["holkuangxin_recover"],
		subSkill: {
			record: {
				trigger: { player: ["phaseZhunbeiAfter", "phaseBefore", "enterGame"] },
				lastDo: true,
				charlotte: true,
				forced: true,
				popup: false,
				forceDie: true,
				filter(event, player) {
					return event.name != "phase" || game.phaseNumber == 0;
				},
				async content(event, trigger, player) {
					_status.holkuangxin ??= {};
					_status.holkuangxin[player.playerid] = player.hp;
				},
			},
			recover: {
				audio: "holkuangxin",
				trigger: { player: "phaseJieshuBegin" },
				filter(event, player) {
					const number = _status.holkuangxin?.[player.playerid];
					return typeof number === "number" && number !== player.hp;
				},
				forced: true,
				locked: false,
				async content(event, trigger, player) {
					const num = _status.holkuangxin[player.playerid] - player.hp;
					await player[num > 0 ? "recover" : "loseHp"](Math.abs(num));
				},
			},
		},
	},
            "holleishi":{
		audio: 2,
		trigger: { player: "useCardAfter" },
		filter(event, player) {
			return (
				player.isPhaseUsing() &&
				player.countMark("holleishi_used") < player.countMark("holkuangxin") &&
				player.hasHistory("lose", evt => {
					const evtx = evt.relatedEvent || evt.getParent();
					if (evtx != event) {
						return false;
					}
					return Object.values(evt.gaintag_map).flat().includes("holleishi");
				})
			);
		},
		async content(event, trigger, player) {
			player.addTempSkill(event.name + "_used", ["phaseUseAfter", "phaseChange"]);
			player.addMark(event.name + "_used", 1, false);
			const result = await player
				.judge()
				.set("callback", () => {
					const player = get.event().getParent(2).player,
						card = get.event().judgeResult.card;
					if (get.position(card, true) == "o") {
						player.gain(card, "gain2");
					}
				})
				.forResult();
			if (result.suit == get.suit(trigger.card)) {
				const resultx = await player
					.chooseTarget(`雷噬：对一名角色造成1点雷电伤害`, true)
					.set("ai", target => get.damageEffect(target, get.player(), get.player(), "thunder"))
					.forResult();
				if (!resultx?.targets?.length) {
					return;
				}
				const target = resultx.targets[0];
				player.line(target, "thunder");
				await target.damage("nocard", "thunder");
			} else {
				const resultx = await player
					.chooseCard(`雷噬：展示一张手牌，本回合下次判定时，若此牌在你的手牌区内，将此牌作为判定牌。`, "h", true)
					.set("ai", card => 6 - get.value(card))
					.forResult();
				if (!resultx?.cards?.length) {
					return;
				}
				const skill = event.name + "_judge";
				player.addGaintag(resultx.cards, skill);
				player.addTempSkill(skill);
				await player.showCards(resultx.cards, `${get.translation(player)}发动【雷噬】展示的牌`);
			}
		},
		group: ["holleishi_mark"],
		ai: {
			combo: "holkuangxin",
		},
		subSkill: {
			judge: {
				audio: "holleishi",
				onremove(player, skill) {
					player.removeGaintag(skill);
				},
				trigger: {
					player: "judgeBefore",
				},
				forced: true,
				popup: false,
				charlotte: true,
				filter(event, player) {
					return !event.directresult && player.countCards("h", card => card.hasGaintag("holleishi_judge"));
				},
				async content(event, trigger, player) {
					const cards = player.getCards("h", card => card.hasGaintag(event.name));
					if (!cards.length) {
						return;
					}
					let result;
					if (cards.length == 1) {
						result = { cards: cards };
					} else {
						result = await player
							.chooseCard(`雷噬：请选择一张牌作为判定牌`, "h", true, (card, player) => {
								return card.hasGaintag(get.event().getParent().name);
							})
							.set("ai", card => -get.value(card))
							.forResult();
					}
					if (!result?.cards?.length) {
						return;
					}
					player.$throw(result.cards);
					trigger.directresult = result.cards[0];
				},
			},
			used: {
				charlotte: true,
				onremove: true,
			},
			mark: {
				trigger: {
					global: "showCardsEnd",
				},
				forced: true,
				charlotte: true,
				popup: false,
				firstDo: true,
				filter(event, player) {
					return event.cards.some(i => get.owner(i) == player);
				},
				async content(event, trigger, player) {
					game.broadcastAll(
						cards => {
							cards.forEach(card => card.addGaintag("holleishi"));
						},
						trigger.cards.filter(i => get.owner(i) === player)
					);
					player.when({ global: "phaseAfter" }).step(async () => {
						player.removeGaintag("holleishi");
					});
				},
			},
		},
	},
            "hshiyuan":{
		audio: 2,
		trigger: { target: "useCardToTargeted" },
		frequent: true,
		filter(event, player) {
			let num = 1;
			if (_status.currentPhase && _status.currentPhase !== player && _status.currentPhase.group === "qun" && player.hasZhuSkill("hyuwei", _status.currentPhase)) {
				num = 2;
			}
			return (
				player !== event.player &&
				player.getHistory("gain", evt => {
					return evt.getParent(2).name === "hshiyuan" && evt.cards.length === 2 + get.sgn(event.player.hp - player.hp);
				}).length < num
			);
		},
		async content(event, trigger, player) {
			player.draw(2 + get.sgn(trigger.player.hp - player.hp));
		},
		ai: {
			effect: {
				target_use(card, player, target) {
					if (get.itemtype(player) !== "player" || player === target) {
						return 1;
					}
					let num = 1;
					const ds = 2 + get.sgn(player.hp - target.hp);
					if (player === _status.currentPhase && _status.currentPhase?.group === "qun" && target.hasZhuSkill("hyuwei", player)) {
						num = 2;
					}
					if (
						target.getHistory("gain", evt => {
							return evt.getParent(2).name === "hshiyuan" && evt.cards.length === ds;
						}).length >= num
					) {
						return 1;
					}
					const name = get.name(card);
					if (get.tag(card, "lose") || name === "huogong" || name === "juedou" || name === "tiesuo") {
						return [1, ds];
					}
					if (!target.hasFriend()) {
						return 1;
					}
					return [1, 0.5 * ds];
				},
			},
		},
	},
            "hdushi":{
		audio: 2,
		global: "hdushi2",
		locked: true,
		trigger: { player: "die" },
		forceDie: true,
		direct: true,
		skillAnimation: true,
		animationColor: "gray",
		filter(event, player) {
			return game.hasPlayer(current => current !== player);
		},
		async content(event, trigger, player) {
			const result = await player
				.chooseTarget({
					prompt: "请选择【毒逝】的目标",
					prompt2: "选择一名其他角色，令其获得技能【毒逝】",
					forced: true,
					filterTarget: lib.filter.notMe,
					ai: target => -get.attitude(player, target),
				})
				.set("forceDie", true)
				.forResult();
			if (!result.bool) {
				return;
			}
			const target = result.targets[0];
			player.logSkill("hdushi", target);
			target.markSkill("hdushi");
			target.addSkills("hdushi");
		},
		intro: { content: "您已经获得弘农王的诅咒" },
	},
            "hyuwei":{
		trigger: { player: "hshiyuanBegin" },
		filter(event, player) {
			return _status.currentPhase && _status.currentPhase.group === "qun";
		},
		zhuSkill: true,
		forced: true,
		async content(event, trigger, player) {},
		ai: { combo: "hshiyuan" },
	},
            "hdushi2":{
		mod: {
			cardSavable(card, player, target) {
				if (card.name === "tao" && target !== player && target.hasSkill("hdushi")) {
					return false;
				}
			},
		},
	},
            "hcslilu":{
		audio: 2,
		trigger: { player: "phaseDrawBegin1" },
		filter(event, player) {
			return !event.numFixed;
		},
		check(event, player) {
			return Math.min(player.maxHp, 5) - player.countCards("h") > 3 || game.hasPlayer(current => current !== player && get.attitude(player, current) > 0);
		},
		async content(event, trigger, player) {
			trigger.changeToZero();
			await player.drawTo(Math.min(player.maxHp, 5));
			const handCount = player.countCards("h");
			if (!handCount) {
				return;
			}
			let prompt = "将至少一张手牌交给一名其他角色";
			const markCount = player.countMark("hcslilu");
			if (markCount < handCount) {
				if (markCount > 0) {
					prompt += `。若给出的牌数大于${get.cnNumber(markCount)}张，则你`;
				} else {
					prompt += "，并";
				}
				prompt += "加1点体力上限并回复1点体力";
			}
			const hasBeneficiary = game.hasPlayer(current => current !== player && get.attitude(player, current) > 0 && !current.hasSkillTag("nogain") && !current.hasJudge("lebu"));
			const goon = hasBeneficiary && markCount < handCount ? markCount + 1 : 1;
			const result = await player
				.chooseCardTarget({
					prompt,
					filterCard: true,
					filterTarget: lib.filter.notMe,
					selectCard: [1, Infinity],
					forced: true,
					ai1: card => {
						if (ui.selected.cards.length >= _status.event.goon) {
							return 0;
						}
						if (get.tag(card, "damage") && game.hasPlayer(current => current !== player && get.attitude(player, current) > 0 && !current.hasSkillTag("nogain") && !current.hasJudge("lebu") && current.hasValueTarget(card))) {
							return 1;
						}
						return 1 / Math.max(0.1, get.value(card));
					},
					ai2: target => Math.sqrt(5 - Math.min(4, target.countCards("h"))) * get.attitude(_status.event.player, target),
					allowChooseAll: true,
				})
				.set("goon", goon)
				.forResult();
			if (!result.bool) {
				return;
			}
			const currentMarkCount = player.countMark("hcslilu");
			const giveEvent = player.give(result.cards, result.targets[0]);
			let gainMaxHpEvent;
			let recoverEvent;
			if (result.cards.length > currentMarkCount) {
				gainMaxHpEvent = player.gainMaxHp();
				recoverEvent = player.recover();
			}
			player.storage.hcslilu = result.cards.length;
			player.markSkill("hcslilu");
			await giveEvent;
			if (gainMaxHpEvent) {
				await gainMaxHpEvent;
				await recoverEvent;
			}
		},
	},
            "hcsyizheng":{
		audio: 2,
		trigger: { player: "phaseJieshuBegin" },
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget({
					prompt: get.prompt2(event.skill),
					filterTarget: lib.filter.notMe,
					ai: target => {
						if (target.isTurnedOver() || target.hasJudge("lebu")) {
							return 0;
						}
						return get.attitude(_status.event.player, target) * Math.max(0, target.countCards("h") - 2);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			player.storage.hcsyizheng2 = target;
			player.addTempSkill("hcsyizheng2", { player: "phaseBegin" });
		},
		ai: {
			combo: "hcslilu",
		},
	},
            "hcsyizheng2":{
		audio: "hcsyizheng",
		trigger: {
			global: ["recoverBegin", "damageBegin1"],
		},
		forced: true,
		charlotte: true,
		sourceSkill: "hcsyizheng",
		logTarget(event) {
			return event.name === "damage" ? event.source : event.player;
		},
		filter(event, player) {
			const target = lib.skill.hcsyizheng2.logTarget(event);
			if (target !== player.storage.hcsyizheng2) {
				return false;
			}
			return player.maxHp > target.maxHp;
		},
		async content(event, trigger, player) {
			await player.loseMaxHp();
			trigger.num++;
		},
		mark: "character",
		intro: {
			content: "$造成伤害或回复体力时，若你的体力上限大于其，则你减1点体力上限，然后此伤害/回复量+1",
		},
	},
            "hyise":{
		audio: 2,
		trigger: {
			global: "gainAfter",
			player: "loseAsyncAfter",
		},
		filter(event, player, name, target) {
			if (event.name == "loseAsync") {
				if (event.type != "gain") {
					return false;
				}
			}
			return target?.isIn();
		},
		getIndex(event, player) {
			const cards = event.getl?.(player)?.cards2;
			if (!cards?.length) {
				return false;
			}
			return game
				.filterPlayer(current => {
					if (current == player) {
						return false;
					}
					return event.getg?.(current)?.some(card => {
						if (!cards.includes(card)) {
							return false;
						}
						return (get.color(card, player) == "red" && current.isDamaged()) || get.color(card, player) == "black";
					});
				})
				.sortBySeat();
		},
		async cost(event, trigger, player) {
			const target = event.indexedData;
			const colors = ["red", "black"].filter(color => trigger.getg(target).some(card => trigger.getl(player).cards2.includes(card) && get.color(card, player) == color));
			const result = await player
				.chooseButton(
					[
						get.prompt(event.skill, target),
						[
							[
								["recover", `令${get.translation(target)}回复1点体力`],
								["damage", `令${get.translation(target)}下次受到【杀】造成的伤害+1`],
							],
							"textbutton",
						],
					],
					[1, colors.length]
				)
				.set("filterButton", button => {
					const { player, target, colors } = get.event();
					const link = button.link;
					if (link == "recover") {
						return colors.includes("red") && target.isDamaged();
					}
					return colors.includes("black");
				})
				.set("ai", button => {
					const { player, target, colors } = get.event();
					const link = button.link;
					if (link == "recover" && get.recoverEffect(target, player, player) > 0) {
						return 2;
					}
					if (link == "damage" && get.attitude(player, target) < 0) {
						return 1;
					}
					return 0;
				})
				.set("target", target)
				.set("colors", colors)
				.forResult();
			event.result = {
				bool: result?.bool,
				cost_data: result?.links,
				targets: [target],
			};
		},
		async content(event, trigger, player) {
			const { indexedData: target, cost_data } = event;
			if (cost_data.includes("recover")) {
				await target.recover();
			}
			if (cost_data.includes("damage")) {
				target.addSkill(event.name + "_damage");
				target.addMark(event.name + "_damage", 1, false);
				game.log(target, "下一次受到【杀】的伤害", "#g+1");
			}
		},
		subSkill: {
			damage: {
				charlotte: true,
				onremove: true,
				trigger: { player: "damageBegin3" },
				filter(event, player) {
					return event.card?.name == "sha";
				},
				forced: true,
				popup: false,
				async content(event, trigger, player) {
					trigger.num += player.countMark(event.name);
					player.removeSkill(event.name);
				},
				intro: { content: "下一次受到杀的伤害+#" },
			},
		},
	},
            "hshunshi":{
		audio: 2,
		trigger: { player: ["damageEnd", "phaseZhunbeiBegin"] },
		filter(event, player) {
			return (event.name != "damage" || player != _status.currentPhase) && player.countCards("he") > 0 && game.hasPlayer(current => current != player && current != event.source);
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseCardTarget({
					prompt: get.prompt2(event.skill),
					filterCard: true,
					filterTarget(card, player, target) {
						return target != player && target != _status.event.source;
					},
					position: "he",
					source: trigger.source,
					ai1(card) {
						const { player, source } = get.event();
						if (player.hasSkill("hyise")) {
							if (
								get.color(card, player) == "red" &&
								game.hasPlayer(current => {
									return current != player && current != source && current.isDamaged() && get.recoverEffect(current, player, player) > 0;
								})
							) {
								return 10 - get.value(card);
							}
							if (get.color(card, player) == "black") {
								return 4 - get.value(card);
							}
						}
						return 8 - get.value(card);
					},
					ai2(target) {
						const player = get.player(),
							card = ui.selected.cards[0];
						if (player.hasSkill("hyise")) {
							if (get.color(card) == "red" && target.isDamaged()) {
								return 2 * get.recoverEffect(target, player, player);
							}
							if (get.color(card) == "black") {
								return -get.attitude(player, target);
							}
						}
						if (get.value(card, target) < 0) {
							return -get.attitude(player, target);
						}
						if (get.value(card, target) < 1) {
							return 0.01 * -get.attitude(player, target);
						}
						return Math.max(1, get.value(card, target) - get.value(card, player)) * get.attitude(player, target);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			await player.give(event.cards, event.targets[0]);
			player.addMark(event.name + "_mark", 1, false);
			player.addTempSkill(event.name + "_mark", { player: "phaseEnd" });
		},
		subSkill: {
			mark: {
				charlotte: true,
				onremove: true,
				trigger: { player: "phaseDrawBegin2" },
				filter(event, player) {
					return !event.numFixed;
				},
				forced: true,
				popup: false,
				async content(event, trigger, player) {
					trigger.num += player.countMark(event.name);
				},
				mod: {
					maxHandcard(player, num) {
						return num + player.countMark("hshunshi_mark");
					},
					cardUsable(card, player, num) {
						if (card.name == "sha") {
							return num + player.countMark("hshunshi_mark");
						}
					},
				},
				intro: { content: "拥有#层“顺世”效果" },
			},
		},
	},
            "hkangge":{
		audio: 2,
		trigger: { player: "phaseBegin" },
		direct: true,
		filter(event, player) {
			return player.phaseNumber === 1 && !player.storage.hkangge && game.hasPlayer(current => current !== player);
		},
		async content(event, trigger, player) {
			const result = await player
				.chooseTarget({
					prompt: "请选择【抗歌】的目标",
					prompt2: "其于回合外摸牌后，你摸等量的牌；其进入濒死状态时，你可令其回复体力至1点；其死亡后，你弃置所有牌并失去1点体力",
					filterTarget: lib.filter.notMe,
					forced: true,
					ai: target => get.attitude(_status.event.player, target),
				})
				.forResult();
			if (!result.bool) {
				return;
			}
			const target = result.targets[0];
			player.logSkill("hkangge", target);
			if ((get.mode() !== "identity" || player.identity !== "nei") && (target.identityShown || (typeof target.ai.expose === "number" && target.ai.expose > 0.5))) {
				player.addExpose(0.4);
			}
			player.addSkill("hkangge_clear");
			player.storage.hkangge = target;
			player.markSkill("hkangge");
			await game.delayx();
		},
		intro: { content: "已指定$为目标" },
		group: ["hkangge_draw", "hkangge_dying", "hkangge_die"],
		subSkill: {
			draw: {
				audio: "hkangge",
				trigger: {
					global: ["gainAfter", "loseAsyncAfter"],
				},
				forced: true,
				filter(event, player) {
					if (player.countMark("hkangge_draw") >= 3) {
						return false;
					}
					const target = player.storage.hkangge;
					return target && target !== _status.currentPhase && event.getg(target).length > 0;
				},
				logTarget: "player",
				async content(event, trigger, player) {
					const num = Math.min(3 - player.countMark("hkangge_draw"), trigger.getg(player.storage.hkangge).length);
					player.addMark("hkangge_draw", num, false);
					await player.draw(num);
				},
			},
			clear: {
				trigger: { global: "phaseBeginStart" },
				forced: true,
				firstDo: true,
				popup: false,
				charlotte: true,
				filter(event, player) {
					return player.countMark("hkangge_draw") > 0;
				},
				async content(event, trigger, player) {
					player.removeMark("hkangge_draw", player.countMark("hkangge_draw"), false);
				},
			},
			dying: {
				audio: "hkangge",
				trigger: { global: "dying" },
				logTarget: "player",
				filter(event, player) {
					return event.player === player.storage.hkangge && event.player.hp < 1 && !player.hasSkill("hkangge_temp");
				},
				check(event, player) {
					return get.attitude(player, event.player) > 0;
				},
				prompt2: "令其将体力值回复至1点",
				async content(event, trigger, player) {
					player.addTempSkill("hkangge_temp", "roundStart");
					await trigger.player.recover(1 - trigger.player.hp);
				},
			},
			temp: {},
			die: {
				audio: "hkangge",
				trigger: { global: "dieAfter" },
				filter(event, player) {
					return event.player === player.storage.hkangge;
				},
				forced: true,
				async content(event, trigger, player) {
					const cards = player.getCards("he");
					if (cards.length) {
						await player.discard({ cards });
					}
					await player.loseHp();
				},
			},
		},
		ai: {
			threaten: 2,
		},
	},
            "hjielie":{
		audio: 2,
		trigger: { player: "damageBegin4" },
		filter(event, player) {
			return (!event.source || (event.source !== player && event.source !== player.storage.hkangge)) && player.storage.hkangge && player.storage.hkangge.isIn();
		},
		async cost(event, trigger, player) {
			const result = await player
				.chooseControl({
					controls: [...lib.suit, "cancel2"],
					prompt: get.prompt("hjielie"),
					prompt2: `防止伤害并改为失去等量体力，且令${get.translation(player.storage.hkangge)}从弃牌堆中随机获得等量的花色牌`,
					ai: () => {
						if (get.attitude(player, player.storage.hkangge) <= 0) {
							return "cancel2";
						}
						return lib.suit.randomGet();
					},
				})
				.forResult();
			event.result = {
				bool: result.control !== "cancel2",
				cost_data: {
					suit: result.control,
				},
			};
		},
		logTarget(_event, player) {
			return player?.storage.hkangge;
		},
		async content(event, trigger, player) {
			const { suit } = event.cost_data;
			trigger.cancel();
			await player.loseHp(trigger.num);

			const cards = [];
			while (cards.length < trigger.num) {
				const card = get.discardPile(card => get.suit(card, false) === suit && !cards.includes(card), "random");
				if (card) {
					cards.push(card);
				} else {
					break;
				}
			}
			if (cards.length) {
				await player.storage.hkangge.gain({
					cards,
					animate: "gain2",
				});
			}
		},
	},
            "hzexing":{
		enable: "phaseUse",
		usable: 1,
		position: "he",
		selectCard: 1,
		filterCard: true,
		discard: false,
		lose: false,
		delay: false,
		filter(event, player) {
			return player.countCards("he") > 0 && game.hasPlayer(target => lib.skill.hzexing.filterTarget(null, player, target));
		},
		filterTarget(card, player, target) {
			return target !== player && target.isIn() && !player.getStorage("hzexing_refused").includes(target);
		},
		gainable(player, target, suit) {
			return target.getCards("h", card => get.suit(card, target) !== suit && lib.filter.canBeGained(card, player, target));
		},
		attitudeWeight(viewer, target) {
			return viewer === target ? 1 : Math.max(-1, Math.min(1, get.attitude(viewer, target) / 5));
		},
		pickValue(source, target, card) {
			const relation = lib.skill.hzexing.attitudeWeight(source, target);
			return get.value(card, source) - relation * get.value(card, target) * 0.6;
		},
		async content(event, trigger, player) {
			let shown = event.cards[0],
				target = event.target;
			while (player.isIn() && target?.isIn()) {
				if (get.owner(shown) !== player || !["h", "e"].includes(get.position(shown))) break;
				const suit = get.suit(shown, player);
				await player.showCards([shown], "择行");
				if (!player.isIn() || !target.isIn()) break;
				const canExchange = lib.skill.hzexing.gainable(player, target, suit).length >= 2;
				const choice = await target
					.chooseButton(
						[
							"择行：请选择一项",
							[
								[
									["exchange", "其观看你的手牌并获得两张与展示牌花色不同的牌，然后你获得展示牌"],
									["loseHp", "失去1点体力，其可沿用展示牌重新选择其他角色"],
								],
								"textbutton",
							],
						],
						true
					)
					.set("canExchange", canExchange)
					.set("hzexingSource", player)
					.set("hzexingShown", shown)
					.set("hzexingSuit", suit)
					.set("filterButton", button => button.link !== "exchange" || get.event().canExchange)
					.set("ai", button => {
						const evt = get.event();
						const target = get.player();
						const source = evt.hzexingSource;
						const shown = evt.hzexingShown;
						const skill = lib.skill.hzexing;
						const cards = skill.gainable(source, target, evt.hzexingSuit);
						let value;
						if (button.link === "exchange") {
							if (cards.length < 2) return 0;
							const picked = cards
								.slice()
								.sort((a, b) => skill.pickValue(source, target, b) - skill.pickValue(source, target, a))
								.slice(0, 2);
							const loss = picked.reduce((sum, card) => sum + get.value(card, target), 0);
							const sourceGain = picked.reduce((sum, card) => sum + get.value(card, source), 0) - get.value(shown, source);
							let zhiyiValue = 0;
							if (source.hasSkill("htt_zhiyi") && (source.getStat("triggerSkill").htt_zhiyi || 0) < 1) {
								const colors = [...new Set(picked.map(card => get.color(card, false)).filter(color => ["red", "black"].includes(color)))];
								const shownColor = get.color(shown, source);
								const shownInHand = get.position(shown) === "h";
								// 展示牌仍在手中时，其他未知手牌仅按数量估计颜色匹配率。
								const unknown = Math.max(0, source.countCards("h") - (shownInHand ? 1 : 0));
								const first = shownInHand && colors.includes(shownColor) ? 1 : colors.length === 2 ? (unknown > 0 ? 1 : 0) : colors.length === 1 ? 1 - Math.pow(0.5, unknown) : 0;
								const second = ["red", "black"].includes(shownColor) ? (colors.includes(shownColor) ? 1 : 1 - Math.pow(0.5, unknown)) : 0;
								const probability = first + (1 - first) * second;
								let best = null,
									bestEffect = 0;
								for (const current of game.filterPlayer()) {
									const effect = get.effect(current, { name: "draw" }, source, source);
									if (effect > bestEffect) {
										bestEffect = effect;
										best = current;
									}
								}
								zhiyiValue = best ? probability * 4 * skill.attitudeWeight(target, best) : 0;
							}
							value = get.value(shown, target) - loss + 0.6 * skill.attitudeWeight(target, source) * sourceGain + zhiyiValue;
						} else {
							const hpCost = target.hp <= 1 ? 100 : target.hp === 2 ? 16 : target.hp === 3 ? 9 : 6;
							const effect = get.effect(target, { name: "losehp" }, target, target);
							// 仅评估失去体力，不将受伤触发的卖血收益计入。
							value = effect === 0 ? 0 : effect > 0 ? Math.min(8, effect) : -hpCost;
							if (target.hp <= 1) value = Math.min(value, -hpCost);
							if (source.countCards("he") > 0) {
								const options = game
									.filterPlayer()
									.filter(current => current !== target && skill.filterTarget(null, source, current))
									.map(current => {
										// 后续角色仅使用公开体力和手牌数量进行估计。
										const hpRisk = current.hp <= 1 ? 18 : current.hp === 2 ? 10 : 6;
										const harm = current.countCards("h") < 2 ? hpRisk : Math.min(hpRisk, 6);
										return {
											sourceValue: -skill.attitudeWeight(source, current) * harm,
											viewerValue: -skill.attitudeWeight(target, current) * harm,
										};
									})
									.filter(option => option.sourceValue > 0)
									.sort((a, b) => b.sourceValue - a.sourceValue);
								// 后续两名候选目标分别赋予 0.65 和 0.2 权重。
								value += Math.max(-12, Math.min(12, (options[0]?.viewerValue || 0) * 0.65 + (options[1]?.viewerValue || 0) * 0.2));
							}
						}
						return 1 / (1 + Math.exp(-Math.max(-100, Math.min(100, value)) / 8));
					})
					.forResult();
				if (!choice.bool) break;
				// 记录本回合已选择的目标，两个选项均计入。
				player.addTempSkill("hzexing_refused", "phaseAfter");
				player.markAuto("hzexing_refused", [target]);
				if (choice.links[0] === "exchange") {
					const allowed = lib.skill.hzexing.gainable(player, target, suit);
					const result = await player
						.chooseButton(["择行：观看其手牌，选择两张牌获得", target.getCards("h")], 2, true)
						.set("allowed", allowed)
						.set("hzexingSource", player)
						.set("hzexingTarget", target)
						.set("filterButton", button => get.event().allowed.includes(button.link))
						.set("ai", button => {
							const evt = get.event();
							return 30 + lib.skill.hzexing.pickValue(evt.hzexingSource, evt.hzexingTarget, button.link);
						})
						.forResult();
					if (result.bool) {
						// 等待获得牌及知意结算完毕，再交出展示牌。
						await player.gain(result.links, target, "giveAuto");
						if (player.isIn() && target.isIn() && get.owner(shown) === player && ["h", "e"].includes(get.position(shown))) {
							await player.give(shown, target);
						}
					}
					break;
				}
				await target.loseHp();
				if (!player.isIn() || !lib.skill.hzexing.filter(event, player)) break;
				if (get.owner(shown) !== player || !["h", "e"].includes(get.position(shown))) break;
				// 选项二沿用最初展示的牌，仅重新选择目标。
				const next = await player
					.chooseTarget("择行：沿用展示牌，可重新选择一名其他角色", lib.skill.hzexing.filterTarget)
					.set("ai", target => -get.attitude(get.player(), target))
					.forResult();
				if (!next.bool) break;
				target = next.targets[0];
			}
		},
		check: card => 6 - get.value(card),
		ai: { order: 7, result: { target: -1 } },
		subSkill: {
			refused: { charlotte: true, onremove: true },
		},
	},
            "htt_zhiyi":{
		trigger: { global: ["gainAfter", "loseAsyncAfter"] },
		usable: 1,
		filter(event, player) {
			// 多人获得事件由 loseAsync 汇总，避免其子 gain 事件重复触发。
			if (event.name === "gain" && event.getParent().name === "loseAsync") return false;
			const own = event.getg(player) || [];
			const lost = event.getl(player)?.cards2 || [];
			const cards = own.slice();
			for (const target of game.filterPlayer()) {
				if (target === player) continue;
				for (const card of event.getg(target) || []) {
					if (lost.includes(card) && !cards.includes(card)) cards.push(card);
				}
			}
			const colors = cards.map(card => get.color(card, false)).filter(color => color === "red" || color === "black");
			return colors.length > 0 && player.hasCard(card => !cards.includes(card) && colors.includes(get.color(card, player)), "h");
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget(get.prompt("htt_zhiyi"), "令一名角色摸一张牌", (card, player, target) => target.isIn())
				.set("ai", target => get.effect(target, { name: "draw" }, get.player(), get.player()))
				.forResult();
		},
		async content(event, trigger, player) {
			if (event.targets[0].isIn()) await event.targets[0].draw();
		},
	},
            "holpingyuan":{
		audio: 2,
		trigger: {
			player: ["enterGame", "phaseBegin"],
			global: "phaseBefore",
		},
		filter(event, player, name) {
			if (name == "phaseBegin") {
				return true;
			}
			return event.name != "phase" || game.phaseNumber == 0;
		},
		async cost(event, trigger, player) {
			if (!player.getEquip("hpiliche")) {
				const name = "hpiliche";
				let card;
				const target = game.findPlayer(current => {
					const equip = current.getEquip(name);
					return equip?.name === name;
				});
				if (target) {
					card = target.getEquip(name);
				} else {
					card = game.createCard(name, lib.card[name].cardcolor, 9);
				}
				if (!player.canEquip(card, true)) {
					return;
				}
				event.result = await player
					.chooseBool({
						prompt: get.prompt(event.skill),
						prompt2: `将${get.translation(card)}置于装备区（顶替原装备）并摸一张牌`,
						choice: true,
					})
					.forResult();
				event.result.cards = [card];
			} else {
				const choiceList = [`移动霹雳车`, "视为使用一张【杀】"];
				const controls = [];
				const bool1 = player.canMoveCard(void 0, true, player, card => get.name(card) == "hpiliche");
				const bool2 = player.hasUseTarget({ name: "sha", isCard: true }, void 0, false);
				if (bool1) {
					controls.push("选项一");
				}
				if (bool2) {
					controls.push("选项二");
				}
				if (!controls.length) {
					return;
				}
				const result = await player
					.chooseControl({
						controls: [...controls, "cancel2"],
						choiceList,
						choice: (() => {
							const goon1 = player.canMoveCard(true, true, player, card => get.name(card) == "hpiliche");
							const goon2 = player.hasValueTarget({ name: "sha", isCard: true }, void 0, false);
							if (!bool1) {
								return goon2 ? 0 : 2;
							}
							if (!bool2) {
								return goon1 ? 0 : 2;
							}
							return goon2 ? 1 : 2;
						})(),
						prompt: get.prompt(event.skill),
						prompt2: "移动霹雳车或视为使用一张【杀】",
					})
					.forResult();
				event.result = {
					bool: result.control != "cancel2",
					cost_data: {
						index: ["选项一", "选项二"].indexOf(result.control),
					},
				};
			}
		},
		async content(event, trigger, player) {
			const { cards } = event;
			if (cards?.length) {
				const card = cards[0];
				const owner = get.owner(card);
				if (owner) {
					owner.$give(card, player, false);
				} else {
					player.$gain2(card, false);
				}
				await game.delayx();
				await player.equip(card);
				await player.draw();
			} else {
				const { index } = event.cost_data;
				if (index == 0) {
					await player.moveCard({ forced: true, sourceTargets: [player], filter: card => get.name(card) == "hpiliche" });
				} else {
					await player.chooseUseTarget({
						card: get.autoViewAs({ name: "sha", isCard: true }),
						forced: true,
						addCount: false,
					});
				}
			}
		},
	},
            "holliaoyi":{
		audio: 2,
		trigger: {
			global: "useCard",
		},
		filter(event, player) {
			const target = _status.currentPhase;
			return target == event.player && !player.getStorage("holliaoyi_used").includes(target) && target.getHistory("useCard", evt => evt.targets.includes(player)).indexOf(event) == 0;
		},
		logTarget: () => _status.currentPhase,
		async cost(event, trigger, player) {
			const target = _status.currentPhase;
			const choiceList = ["摸一张牌", `令${get.translation(trigger.card)}对你无效`];
			const result = await player
				.chooseControl({
					controls: ["cancel2"],
					choiceList,
					prompt: get.prompt2(event.skill, target),
					choice: get.effect(player, trigger.card, target, player) >= 0 ? 0 : 1,
				})
				.forResult();
			event.result = {
				bool: result.control != "cancel2",
				cost_data: {
					index: result.index,
				},
			};
		},
		async content(event, trigger, player) {
			const {
				cost_data: { index },
				targets: [target],
			} = event;
			player.addSkill(`${event.name}_used`);
			player.markAuto(`${event.name}_used`, target);
			if (index == 0) {
				await player.draw();
			} else {
				game.log(trigger.card, "对", player, "无效");
				trigger.excluded.add(player);
			}
		},
		subSkill: {
			used: {
				charlotte: true,
				onremove: true,
				intro: {
					content: "已触发过目标：$",
				},
			},
		},
	},
            "hpiliche":{
		equipSkill: true,
		trigger: {
			source: "damageSource",
		},
		filter(event, player) {
			return event.player != player && event.player.countDiscardableCards(player, "hej") > 0;
		},
		check(event, player) {
			return get.effect(event.player, { name: "guohe_copy" }, player, player) > 0;
		},
		logTarget: "player",
		async content(event, trigger, player) {
			const {
				targets: [target],
			} = event;
			await player.discardPlayerCard({ target, position: "hej", forced: true });
		},
	},
            "holbiguo":{
		audio: 2,
		trigger: { player: "phaseDrawEnd" },
		filter(event, player) {
			return player.hasDiscardableCards(player, "he");
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseToDiscard({
					prompt: get.prompt2(event.skill),
					position: "he",
					chooseonly: true,
					ai(card) {
						return 6 - get.value(card);
					},
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const { cards: discard } = event;
			await player.modedDiscard({ cards: discard });
			const cards = ["basic", "trick", "equip"].map(type => get.cardPile2(card => get.type2(card) == type)).filter(Boolean);
			if (cards.length) {
				await player.showCards(cards, get.translation(player) + "发动了【愎果】");
				await player.gain({ cards, animate: "gain2" });
			}
			player.addTempSkill(`${event.name}_effect`);
		},
		subSkill: {
			effect: {
				audio: "holbiguo",
				charlotte: true,
				trigger: {
					target: "useCardToTargeted",
				},
				filter(event, player) {
					return game.hasPlayer(target => player.canCompare(target));
				},
				async cost(event, trigger, player) {
					event.result = await player
						.chooseTarget({
							prompt: get.prompt(event.skill),
							prompt2: "可以与一名其他角色拼点，没赢的角色本回合不能使用或打出与双方拼点牌类型相同的牌",
							filterTarget(card, player, target) {
								return player.canCompare(target);
							},
							ai(target) {
								return -get.attitude(_status.event.player, target) / target.countCards("h");
							},
						})
						.forResult();
				},
				async content(event, trigger, player) {
					const {
						targets: [target],
					} = event;
					const result = await player.chooseToCompare(target).set("small", player.hasSkill("holdouyu")).forResult();
					const types = [get.type2(result.player), get.type2(result.target)].unique();
					[player, target].forEach(target => {
						if (target != result.winner) {
							target.addTempSkill("holbiguo_debuff");
							target.markAuto("holbiguo_debuff", types);
						}
					});
				},
			},
			debuff: {
				charlotte: true,
				onremove: true,
				intro: {
					content: "不能使用或打出$牌",
				},
				mod: {
					cardEnabled(card, player) {
						if (player.getStorage("holbiguo_debuff").includes(get.type2(card))) {
							return false;
						}
					},
					cardSavable(card, player) {
						if (player.getStorage("holbiguo_debuff").includes(get.type2(card))) {
							return false;
						}
					},
					cardRespondable(card, player) {
						if (player.getStorage("holbiguo_debuff").includes(get.type2(card))) {
							return false;
						}
					},
				},
			},
		},
	},
            "holdouyu":{
		audio: 2,
		trigger: {
			global: "compareCardShowBefore",
		},
		filter(event, player) {
			if (event.player == player) {
				return true;
			}
			if (event.targets?.length) {
				return event.targets.includes(player);
			} else {
				return event.target == player;
			}
		},
		async cost(event, trigger, player) {
			if (trigger.targets?.length) {
				const targets = [trigger.player, ...trigger.targets].remove(player);
				event.result = await player
					.chooseTarget({
						prompt: get.prompt2(event.skill),
						filterTarget(card, player, target) {
							return get.event().targets.includes(target);
						},
						ai(target) {
							return Math.random() - 0.5;
						},
					})
					.set("targets", targets)
					.forResult();
			} else {
				const target = trigger.player == player ? trigger.target : trigger.player;
				event.result = await player
					.chooseBool({
						prompt: get.prompt2(event.skill, target),
						choice: true,
					})
					.forResult();
				event.result.targets = [target];
			}
		},
		async content(event, trigger, player) {
			const {
				targets: [target],
			} = event;
			const targets = [player, target];
			game.log(targets, "交换了拼点牌");
			if (trigger.targets?.length) {
				const { cardlist, lose_list } = trigger;
				const [card1] = lose_list.find(i => i[0] === targets[0])[1];
				const [card2] = lose_list.find(i => i[0] === targets[1])[1];
				const index1 = cardlist.indexOf(card1);
				const index2 = cardlist.indexOf(card2);
				if (index1 >= 0 && index2 >= 0) {
					[cardlist[index1], cardlist[index2]] = [cardlist[index2], cardlist[index1]];
				} else {
					trigger.card1 = index1 < 0 ? card2 : card1;
					cardlist[index1 < 0 ? index2 : index1] = index1 < 0 ? card1 : card2;
				}
			} else {
				const list = [trigger.card1, trigger.card2];
				trigger.card1 = list[1];
				trigger.card2 = list[0];
			}
			player
				.when({ global: ["chooseToCompareAfter", "compareMultipleAfter"] })
				.filter(evt => {
					if (evt.name == "chooseToCompare") {
						return evt == trigger;
					}
					return evt.getParent() == trigger;
				})
				.then(async (event, trigger, player) => {
					const winner = trigger.winner || trigger.result.winner;
					if (winner == player) {
						await player.draw(2);
					}
				});
		},
	},
            "holjiyun":{
		audio: 2,
		trigger: {
			player: "phaseZhunbeiBegin",
			global: "useCardAfter",
		},
		filter(event, player) {
			if (event.name == "phaseZhunbei") {
				return true;
			}
			return (
				event.player.hasHistory("lose", evt => {
					const evtx = evt.relatedEvent || evt.getParent();
					if (evtx != event) {
						return false;
					}
					return Object.values(evt.gaintag_map).flat().includes("holjiyun_effect");
				}) && player.getExpansions("holjiyun")?.length < 3
			);
		},
		async cost(event, trigger, player) {
			if (trigger.name == "phaseZhunbei") {
				const max = Math.max(1, player.getExpansions(event.skill).length);
				event.result = await player
					.chooseTarget(`###${get.prompt(event.skill)}###令至多${get.cnNumber(max)}名角色各摸一张牌`, [1, max])
					.set("ai", target => {
						const player = get.player();
						return get.effect(target, { name: "draw" }, player, player);
					})
					.forResult();
			} else {
				let cards = [];
				trigger.player.checkHistory("lose", evt => {
					if ((evt.relatedEvent || evt.getParent()) != trigger) {
						return false;
					}
					//还原下OL神必结算
					cards.addArray(evt.cards.filter(card => evt.gaintag_map[card.cardid]?.includes("holjiyun_effect") && ["e", "o", "d"].includes(get.position(card))));
				});
				if (cards.length > 3 - player.getExpansions(event.skill).length) {
					const num = 3 - player.getExpansions(event.skill).length;
					const result = await player
						.chooseCardButton(`集运：请将${num}张牌作为「粮」置于武将牌上`, cards, num, true)
						.set("ai", button => {
							return get.buttonValue(button);
						})
						.forResult();
					cards = result.links;
				}
				if (!cards.length) {
					return;
				} else {
					event.result = {
						bool: true,
						cost_data: cards,
					};
				}
			}
		},
		async content(event, trigger, player) {
			if (trigger.name == "phaseZhunbei") {
				const targets = event.targets?.sortBySeat();
				for (const target of targets) {
					await target.draw("nodelay").set("gaintag", ["holjiyun_effect"]);
				}
				await game.delayx();
			} else {
				const cards = event.cost_data;
				await player.addToExpansion(cards, "gain2").set("gaintag", ["holjiyun"]);
			}
		},
		marktext: "粮",
		intro: {
			name: "粮（集运）",
			markcount: "expansion",
			content: "expansion",
		},
		onremove: true,
		group: ["holjiyun_init"],
		subSkill: {
			init: {
				audio: "holjiyun",
				trigger: {
					player: "enterGame",
					global: "phaseBefore",
				},
				filter(event, player) {
					return event.name != "phase" || game.phaseNumber == 0;
				},
				forced: true,
				async content(event, trigger, player) {
					const cards = [];
					for (const type of ["basic", "trick", "equip"]) {
						const card = get.cardPile2(cardx => get.type2(cardx) === type && !cards.includes(cardx));
						if (card) {
							cards.push(card);
						}
					}
					if (cards.length) {
						player.addToExpansion({ cards, animate: "gain2", gaintag: ["holjiyun"] });
					}
				},
			},
		},
	},
            "holshuliang":{
		audio: 2,
		enable: ["chooseToUse", "chooseToRespond"],
		hiddenCard(player, name) {
			if (player.getExpansions("holjiyun").some(card => card.name == name)) {
				return true;
			}
		},
		filter(event, player) {
			if (event.responded || event.holshuliang) {
				return false;
			}
			return player.getExpansions("holjiyun").some(card => event.filterCard(card, player, event));
		},
		usable: 1,
		chooseButton: {
			dialog(event, player) {
				return ui.create.dialog("输粮", player.getExpansions("holjiyun"), "hidden");
			},
			filter(button, player) {
				const evt = _status.event.getParent();
				return evt.filterCard(button.link, player, evt);
			},
			check(button) {
				const card = button.link,
					player = get.player();
				if (get.event().getParent().type != "phase") {
					return 1;
				}
				return player.getUseValue(card);
			},
			backup(links, player) {
				return {
					audio: "holshuliang",
					filterCard(card) {
						return card === lib.skill.holshuliang_backup.card;
					},
					selectCard: -1,
					viewAs: links[0],
					card: links[0],
					position: "x",
				};
			},
			prompt(links, player) {
				return "输粮：请选择" + get.translation(links[0]) + "的目标";
			},
		},
		ai: {
			combo: "holjiyun",
			effect: {
				target(card, player, target, effect) {
					if (get.tag(card, "respondShan")) {
						return 0.7;
					}
					if (get.tag(card, "respondSha")) {
						return 0.7;
					}
				},
			},
			order: 9,
			respondShan: true,
			respondSha: true,
			result: {
				player(player) {
					if (_status.event.dying) {
						return get.attitude(player, _status.event.dying);
					}
					return 1;
				},
			},
		},
		group: ["holshuliang_allocate"],
		subSkill: {
			backup: { audio: "holshuliang" },
			allocate: {
				audio: "holshuliang",
				trigger: { player: "phaseJieshuBegin" },
				filter(event, player) {
					return player.getExpansions("holjiyun").length > 0;
				},
				async cost(event, trigger, player) {
					const cards = player.getExpansions("holjiyun");
					event.result = await player
						.chooseBool()
						.set("createDialog", [`###${get.prompt(event.skill)}###将任意张「集运」牌分配给至多等量角色`, cards])
						.set("ai", () => {
							return true;
						})
						.forResult();
				},
				async content(event, trigger, player) {
					if (_status.connectMode) {
						game.broadcastAll(() => (_status.noclearcountdown = true));
					}
					const cards = player.getExpansions("holjiyun"),
						map = {};
					while (cards.length) {
						const result = await player
							.chooseButtonTarget({
								createDialog: [`集运：请选择要分配的牌和目标`, cards],
								forced: Object.keys(map).length == 0,
								selectButton: [1, cards.length],
								cardsx: cards,
								map: map,
								filterTarget: true,
								ai1(button) {
									if (get.event().cardsx.length < 2) {
										return false;
									}
									const { player, map } = get.event();
									return Math.max(
										...game.filterPlayer().map(target => {
											return [...ui.selected.cards, button.link, ...(map[target.playerid] || [])].reduce((sum, card) => {
												return get.value(card, target) * get.attitude(player, target);
											}, 0);
										})
									);
								},
								ai2(target) {
									const player = get.player();
									const card = ui.selected.buttons[0].link;
									if (card) {
										return get.value(card, target) * get.attitude(player, target);
									}
									return 0;
								},
							})
							.forResult();
						if (result?.bool && result.targets?.length && result.links?.length) {
							cards.removeArray(result.links);
							const id = result.targets[0].playerid;
							if (!map[id]) {
								map[id] = [];
							}
							map[id].addArray(result.links);
						} else {
							break;
						}
					}
					if (_status.connectMode) {
						game.broadcastAll(() => {
							delete _status.noclearcountdown;
							game.stopCountChoose();
						});
					}
					if (Object.keys(map).length) {
						const gain_list = [];
						for (const i in map) {
							const source = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
							player.line(source, "green");
							gain_list.push([source, map[i]]);
							game.log(source, "获得了", map[i]);
						}
						await game
							.loseAsync({
								gain_list: gain_list,
								giver: player,
								animate: "gain2",
							})
							.setContent("gaincardMultiple");
					}
				},
			},
		},
	},
            "holshutong":{
		audio: 2,
		forced: true,
		trigger: { player: "useCardToPlayered" },
		filter(event, player) {
			return event.isFirstTarget;
		},
		logTarget: "targets",
		async content(event, trigger, player) {
			const { targets } = event;
			const suit = get.suit(trigger.card);
			[player].concat(targets.sortBySeat()).forEach(target => {
				target.addTempSkill(`${event.name}_debuff`);
				target.markAuto(`${event.name}_debuff`, suit);
			});
			if (targets.every(target => target.getHp() == player.getHp())) {
				await player.draw();
			}
		},
		subSkill: {
			debuff: {
				charlotte: true,
				onremove: true,
				silent: true,
				trigger: { player: "useCard1" },
				async content(event, trigger, player) {
					player.removeSkill(event.name);
				},
				intro: {
					content: "使用的下张牌花色不能为：$",
				},
				mod: {
					cardEnabled(card, player) {
						if (player.getStorage("holshutong_debuff").includes(get.suit(card))) {
							return false;
						}
					},
					cardSavable(card, player) {
						if (player.getStorage("holshutong_debuff").includes(get.suit(card))) {
							return false;
						}
					},
				},
			},
		},
	},
            "holzhijie":{
		audio: 2,
		trigger: { global: "phaseEnd" },
		filter(event, player) {
			return (player.hasHistory("useCard") || player.hasHistory("respond")) && game.hasGlobalHistory("useCard", evt => evt.targets.includes(player)) && game.hasPlayer(target => player.inRange(target));
		},
		locked: true,
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget(`###${get.translation(event.skill)}###${get.skillInfoTranslation(event.skill, player)}`, true, (card, player, target) => {
					return player.inRange(target);
				})
				.set("ai", target => get.damageEffect(target, get.player(), get.player()))
				.forResult();
		},
		async content(event, trigger, player) {
			const { targets } = event;
			await targets[0].damage();
		},
	},
            "holsaying":{
		audio: 2,
		trigger: {
			player: "phaseUseBegin",
		},
		filter(event, player) {
			return game.hasPlayer(current => {
				return current != player && current.countGainableCards(player, "hej");
			});
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget(get.prompt2(event.skill), (card, player, current) => {
					return current != player && current.countGainableCards(player, "hej");
				})
				.set("ai", target => {
					const player = get.player();
					let eff = get.effect(target, { name: "shunshou" }, player, player);
					if (get.attitude(target, player) < 0 && target.inRange(player)) {
						let num = target.countCards("h") / 4;
						eff += get.effect(player, { name: "sha" }, target, player) * num;
					}
					return eff;
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			await player.gainPlayerCard(target, "hej", true);
			if (target.inRange(player)) {
				await target
					.chooseToUse(
						function (card, player, event) {
							if (get.name(card) != "sha") {
								return false;
							}
							return lib.filter.filterCard.apply(this, arguments);
						},
						"飒影：是否对" + get.translation(player) + "使用一张杀？"
					)
					.set("targetRequired", true)
					.set("complexTarget", true)
					.set("filterTarget", function (card, player, target) {
						const { sourcex: source } = get.event();
						if (target != source && !ui.selected.targets.includes(source)) {
							return false;
						}
						return lib.filter.filterTarget.apply(this, arguments);
					})
					.set("sourcex", player);
			} else {
				const name = event.name;
				player.markAuto(name, target);
				player.addTip(`${name}_${target.playerid}`, `飒影 ${get.translation(target)}`);
				target.addTip(`${name}_${player.playerid}`, `飒影 ${get.translation(player)}`);
				player
					.when({
						global: "roundStart",
					})
					.assign({
						mod: {
							inRange(player, target) {
								if (player.getStorage("holsaying").includes(target)) {
									return true;
								}
							},
							inRangeOf(target, player) {
								if (player.getStorage("holsaying").includes(target)) {
									return true;
								}
							},
						},
					})
					.step(async (event, trigger, player) => {
						player?.unmarkAuto(name, target);
						player?.removeTip(`${name}_${target.playerid}`);
						target?.removeTip(`${name}_${player.playerid}`);
					});
			}
		},
	},
            "holtongxin":{
		audio: 2,
		trigger: {
			player: "damageEnd",
			source: "damageSource",
		},
		filter(event, player, name) {
			if (player.getStorage("holtongxin_used").includes(name)) {
				return false;
			}
			if ([event.player, event.source].some(target => !target?.isIn())) {
				return false;
			}
			return event.player.countCards("he") > event.player.getDamagedHp();
		},
		async cost(event, trigger, player) {
			const target = trigger.player;
			const result = await player
				.discardPlayerCard(target, "he", target.getDamagedHp() + 1)
				.set("prompt", get.prompt2(event.skill, target))
				.set("ai", button => {
					const { player, owner, damager } = get.event(),
						card = button.link;
					if (get.damageEffect(damager, player, player) < 0) {
						return 0;
					}
					if (player != owner && !player.hasSkillTag("viewHandcard", null, owner, true) && get.position(card) == "h") {
						return Math.random() + 4;
					}
					if (player == owner) {
						return card.name == "sha" ? 10 : 7 - get.value(card);
					}
					return 8 - get.value(card);
				})
				.set("chooseonly", true)
				.set("owner", target)
				.set("damager", trigger.source)
				.forResult();
			if (result.bool) {
				event.result = {
					bool: true,
					targets: [target],
					cost_data: result.links,
				};
			}
		},
		async content(event, trigger, player) {
			player.addTempSkill("holtongxin_used");
			player.markAuto("holtongxin_used", event.triggername);
			const {
				targets: [target],
				cost_data: cards,
			} = event;
			const { cards: discards } = await target.modedDiscard(cards, player).forResult();
			player.line(trigger.source);
			await trigger.source.damage(player);
			if (discards.filter(card => get.name(card) == "sha")?.someInD("od")) {
				const next = player.gain(discards.filter(card => get.name(card) == "sha").filterInD("od"), "gain2");
				next.gaintag.add(event.name);
				await next;
			}
		},
		init(player) {
			player.addSkill("holtongxin_limit");
		},
		subSkill: {
			limit: {
				onremove(player, skill) {
					player.removeGaintag("holtongxin");
				},
				charlotte: true,
				mod: {
					cardUsable(card, player) {
						if (get.number(card) === "unsure" || card.cards?.some(card => card.hasGaintag("holtongxin"))) {
							return Infinity;
						}
					},
				},
				inherit: "nocount",
				filter(event, player) {
					return (
						event.addCount !== false &&
						player.hasHistory("lose", evt => {
							return (evt.relatedEvent || evt.getParent()) == event && Object.values(evt.gaintag_map).flat().includes("holtongxin");
						})
					);
				},
			},
			used: {
				charlotte: true,
				onremove: true,
			},
		},
	},
            "holzongluan":{
		audio: 2,
		trigger: { player: "phaseZhunbeiBegin" },
		filter(event, player) {
			return game.hasPlayer(t => t.hasUseTarget(new lib.element.VCard({ name: "sha", storage: { holzongluan: true }, isCard: true })));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget(get.prompt2(event.skill), (card, player, target) => {
					return target.hasUseTarget(new lib.element.VCard({ name: "sha", storage: { holzongluan: true }, isCard: true }));
				})
				.set("ai", target => {
					const player = get.player(),
						card = new lib.element.VCard({ name: "sha", storage: { holzongluan: true }, isCard: true });
					let targets = game.filterPlayer(current => {
						if (!target.canUse(card, current)) {
							return false;
						}
						return get.effect(current, card, target, player) > 0;
					});
					if (!targets.length) {
						return 0;
					}
					if (targets.some(current => get.effect(current, card, target, target) > 0)) {
						targets = targets.filter(current => get.effect(current, card, target, target) > 0);
					} else {
						targets = [targets.sort((a, b) => get.effect(b, card, target, target) - get.effect(a, card, target, target))[0]];
					}
					return targets.reduce((sum, current) => sum + get.effect(current, card, target, player), 0);
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			const next = target.chooseUseTarget(new lib.element.VCard({ name: "sha", storage: { holzongluan: true }, isCard: true }), true, false).set("selectTarget", [1, Infinity]);
			await next;
			const num = game.countPlayer2(current => current.hasHistory("damage", evt => evt.getParent(3) == next), true);
			if (num > 0) {
				await player.chooseToDiscard(num, true, "he", "allowChooseAll");
			}
		},
		init(player, skill) {
			game.addGlobalSkill(`${skill}_effect`);
		},
		subSkill: {
			effect: {
				mod: {
					playerEnabled(card, player, target) {
						if (card.storage?.holzongluan && !player.inRange(target)) {
							return false;
						}
					},
				},
			},
		},
	},
            "holwenren":{
		audio: 2,
		enable: "phaseUse",
		usable: 1,
		filterTarget: true,
		selectTarget: [1, Infinity],
		async content(event, trigger, player) {
			const { target } = event;
			const num = !target.countCards("h") + (target.countCards("h") <= player.countCards("h"));
			if (num) {
				await target.draw(num);
			}
		},
		ai: {
			order: 10,
			result: {
				target(player, target) {
					return !target.countCards("h") || target.countCards("h") <= player.countCards("h") ? 1 : 0;
				},
			},
		},
	},
            "holzhaohuo":{
		audio: 2,
		trigger: { global: "damageEnd" },
		filter(event, player) {
			if (event.player == player || player != _status.currentPhase || !event.player.isIn()) {
				return false;
			}
			return event.player.getHistory("damage").indexOf(event) === 0 && event.player.countCards("h");
		},
		forced: true,
		logTarget: "player",
		async content(event, trigger, player) {
			player.addTempSkill("holzhaohuo_tag");
			const next = trigger.player.chooseToGive(player, true, "h");
			next.gaintag.add("holzhaohuo_tag");
			await next;
		},
		subSkill: {
			tag: {
				charlotte: true,
				onremove(player, skill) {
					player.removeGaintag(skill);
				},
				mod: {
					cardEnabled2(card) {
						if ([card].concat(card.cards || []).some(c => get.itemtype(c) === "card" && c.hasGaintag("holzhaohuo_tag"))) {
							return false;
						}
					},
					ignoredHandcard(card) {
						if (card.hasGaintag("holzhaohuo_tag")) {
							return true;
						}
					},
					cardDiscardable(card, player, name) {
						if (name === "phaseDiscard" && card.hasGaintag("holzhaohuo_tag")) {
							return false;
						}
					},
				},
			},
		},
	},
            "holshuzi":{
		audio: 2,
		enable: "phaseUse",
		filter(event, player) {
			return game.hasPlayer(target => target !== player) && player.countCards("he") >= 2;
		},
		filterCard: true,
		selectCard: 2,
		position: "he",
		filterTarget: lib.filter.notMe,
		check(card) {
			return 7 - get.value(card);
		},
		usable: 1,
		lose: false,
		discard: false,
		delay: false,
		async content(event, trigger, player) {
			const { cards, target } = event;
			await player.give(cards, target);
			const names = cards
				.slice()
				.map(i => get.name(i, false))
				.unique();
			const resultx = await target.chooseToGive(player, "h", true).forResult();
			if (resultx?.bool && resultx.cards?.length) {
				if (names.includes(get.name(resultx.cards[0], false))) {
					const str = get.translation(target);
					let choices = ["造成伤害"],
						choiceList = ["对" + str + "造成1点伤害"];
					if (
						player.canMoveCard(
							null,
							null,
							game.filterPlayer(i => i != target),
							target
						)
					) {
						choices.push("给其移牌");
						choiceList.push("将场上的一张牌移动至" + str + "的对应区域");
					}
					choices.push("cancel2");
					const result = await player
						.chooseControl(choices)
						.set("ai", () => {
							const { player, target } = get.event().getParent(),
								choices = get.event().controls;
							if (get.damageEffect(target, player, player) > 0) {
								return "造成伤害";
							}
							if (
								player.canMoveCard(
									true,
									null,
									game.filterPlayer(i => i != target),
									target
								) &&
								choices.includes("给其移牌")
							) {
								return "给其移牌";
							}
							return "cancel2";
						})
						.set("prompt", "束辎：是否选择一项执行？")
						.set("choiceList", choiceList)
						.forResult();
					if (result.control !== "cancel2") {
						if (result.index === 0) {
							await target.damage();
						} else {
							await player.moveCard(
								true,
								game.filterPlayer(i => i != target),
								target
							);
						}
					}
				}
			}
		},
		ai: {
			order: 7,
			result: {
				player(player, target) {
					return (
						get.damageEffect(target, player, player) +
						player.canMoveCard(
							true,
							null,
							game.filterPlayer(i => i != target),
							target
						)
					);
				},
			},
		},
	},
            "holkuangshou":{
		audio: 2,
		trigger: { player: "damageEnd" },
		forced: true,
		async content(event, trigger, player) {
			await player.draw(3);
			await player.chooseToDiscard(
				"he",
				true,
				game.countPlayer2(target => target.hasHistory("damage"))
			);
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
						const limit = game.countPlayer2(i => i === target || i.getHistory("sourceDamage").length);
						return [1, 2.5 - limit];
					}
				},
			},
		},
	},
            
            "hleiluan":{
		audio: 2,
		onChooseToUse(event) {
			if (!game.online && !event.hleiluan) {
				const player = event.player;
				let basic = lib.inpile.filter(i => get.type(i) == "basic");
				player.getRoundHistory("useCard", evt => {
					if (get.type(evt.card) == "basic") {
						basic.remove(evt.card.name);
					}
				});
				event.set("hleiluan", [basic, lib.skill.hleiluan.getNum()]);
			}
		},
		getNum() {
			return Math.max(
				1,
				game.countPlayer(current => current.isLinked())
			);
		},
		enable: "chooseToUse",
		filter(event, player) {
			if (!event.hleiluan || player.countCards("hes") < event.hleiluan[1] || event.type == "wuxie") {
				return false;
			}
			return get
				.inpileVCardList(info => {
					const name = info[2],
						type = get.type(name);
					return type == "basic" && event.hleiluan[0].includes(name);
				})
				.some(card => {
					return event.filterCard({ name: card[2], nature: card[3] }, player, event);
				});
		},
		chooseButton: {
			dialog(event, player) {
				const list = get
					.inpileVCardList(info => {
						const name = info[2],
							type = get.type(name);
						return type == "basic" && event.hleiluan[0].includes(name);
					})
					.filter(card => {
						return event.filterCard({ name: card[2], nature: card[3] }, player, event);
					});
				return ui.create.dialog("累卵", [list, "vcard"]);
			},
			check(button) {
				if (get.event().getParent().type != "phase") {
					return 1;
				}
				return get.player().getUseValue({ name: button.link[2], nature: button.link[3] });
			},
			backup(links, player) {
				return {
					audio: "hleiluan",
					filterCard: true,
					selectCard: get.event().hleiluan[1],
					check(card) {
						return 1 / (get.value(card) || 0.5);
					},
					viewAs: {
						name: links[0][2],
						nature: links[0][3],
					},
					position: "hes",
					popname: true,
					allowChooseAll: true,
					async precontent(event, trigger, player) {
						player.addTempSkill("hleiluan_effect");
					},
				};
			},
			prompt(links) {
				return "将" + get.cnNumber(get.event().hleiluan[1]) + "张牌当作" + (get.translation(links[0][3]) || "") + "【" + get.translation(links[0][2]) + "】使用";
			},
		},
		hiddenCard(player, name) {
			let basic = lib.inpile.filter(i => get.type(i) == "basic");
			player.getRoundHistory("useCard", evt => {
				if (get.type(evt.card) == "basic") {
					basic.remove(evt.card.name);
				}
			});
			const num = lib.skill.hleiluan.getNum();
			return basic.includes(name) && player.countCards("hes") >= num;
		},
		ai: {
			order(item, player) {
				if (player && get.event().type == "phase") {
					let list = get
						.inpileVCardList(info => {
							return get.info("hleiluan").hiddenCard(player, info[2]);
						})
						.map(card => {
							return { name: card[2], nature: card[3] };
						})
						.filter(card => player.getUseValue(card, true, true) > 0);
					if (!list.length) {
						return 0;
					}
					list.sort((a, b) => {
						return player.getUseValue(b, true, true) - player.getUseValue(a, true, true);
					});
					return get.order(list[0], player) * 1.01;
				}
				return 0.001;
			},
			respondSha: true,
			respondShan: true,
			skillTagFilter(player, tag, arg) {
				if (arg === "respond") {
					return false;
				}
				const name = tag == "respondSha" ? "sha" : "shan";
				return get.info("hleiluan").hiddenCard(player, name);
			},
			result: {
				player: 1,
			},
		},
		subSkill: {
			backup: {},
			effect: {
				trigger: {
					player: "loseAfter",
					global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
				},
				charlotte: true,
				forced: true,
				locked: false,
				popup: false,
				filter(event, player) {
					if (event.getParent().skill !== "hleiluan_backup" || player.countCards("h")) {
						return false;
					}
					const evt = event.getl(player);
					return evt && evt.player === player && evt.hs && evt.hs.length;
				},
				async content(event, trigger, player) {
					await player.draw(2);
					let cards = get.discarded().filter(c => get.type(c) === "trick");
					if (cards?.length) {
						const result = await player
							.chooseButton(["累卵：获得一张普通锦囊牌", cards], true)
							.set("ai", button => get.buttonValue(button))
							.forResult();
						if (result?.bool && result?.links?.length) {
							await player.gain(result.links, "gain2");
						}
					}
					player.tempBanSkill("hleiluan", { player: "damageEnd" });
				},
			},
		},
	},
            "hfuchao":{
		audio: 2,
		trigger: {
			player: "useCardAfter",
			global: "roundEnd",
		},
		filter(event, player) {
			if (event.name == "useCard") {
				return _status.currentPhase?.isIn() && !_status.currentPhase.isLinked() && get.type(event.card) === "basic";
			}
			return true;
		},
		forced: true,
		logTarget(event, player) {
			if (event.name == "useCard") {
				return _status.currentPhase;
			}
			return game.filterPlayer(current => current.isLinked() || current === player).sortBySeat();
		},
		async content(event, trigger, player) {
			if (trigger.name === "useCard") {
				await _status.currentPhase.link(true);
			} else {
				await game.asyncDraw(game.filterPlayer(current => current === player || current.isLinked()).sortBySeat());
				if (game.hasPlayer(current => current.isLinked())) {
					const num = lib.skill.hleiluan.getNum();
					for (const target of game.filterPlayer(current => current.isLinked()).sortBySeat()) {
						if (!target.isIn() || !target.countDiscardableCards(target, "he")) {
							continue;
						}
						await target.chooseToDiscard(num, "he", true);
					}
				}
			}
		},
	},
            "holzuolian":{
		audio: 2,
		enable: "phaseUse",
		filter(event, player) {
			return player.getHp() > 0 && game.hasPlayer(target => target.countCards("h"));
		},
		filterTarget(card, player, target) {
			return target.countCards("h");
		},
		selectTarget() {
			return [1, get.event().player.getHp()];
		},
		usable: 1,
		multitarget: true,
		multiline: true,
		async content(event, trigger, player) {
			const targets = event.targets.sortBySeat();
			const cards = targets.slice().map(i => i.getCards("h").randomGet());
			const next = player
				.showCards(cards, get.translation(player) + "发动了【佐练】")
				.set("customButton", button => {
					const target = get.owner(button.link);
					button.querySelector(".info").innerHTML = target.getName();
				})
				.set("log", (cards, player) => [player, "展示了", cards.map(card => get.owner(card)), "的", cards])
				.set("delay_time", Math.min(targets.length * 2.5, 7.5))
				.set("closeDialog", false);
			await next;
			//videoId只有执行了事件才会有！
			const id = next.videoId;
			const update = id => {
				const dialog = get.idDialog(id);
				if (dialog) {
					const div = dialog.querySelector(".caption");
					div.innerHTML = "是否将这些牌与牌堆或弃牌堆中的属性杀交换？";
					ui.update();
				}
			};
			if (player.isOnline2()) {
				player.send(update, id);
			} else {
				update(id);
			}
			const result = await player.chooseBool().set("dialog", get.idDialog(id)).forResult();
			game.broadcastAll("closeDialog", id);
			if (!result?.bool) {
				return;
			}
			let hasFire = true;
			for (let i = 0; i < targets.length; i++) {
				let target = targets[i];
				let card = cards[i];
				let cardx;
				if (hasFire) {
					let cardxs = get.cardPile(card => {
						return card.name == "sha" && game.hasNature(card, "fire");
					});
					if (cardxs) {
						cardx = cardxs;
					} else {
						hasFire = false;
					}
				}
				if (!hasFire) {
					let cardxs = get.cardPile(card => {
						return card.name == "sha" && get.nature(card, false);
					});
					if (cardxs) {
						cardx = cardxs;
					} else {
						player.popup("杯具");
						player.chat("我属性【杀】呢？！");
						game.log("但牌堆和弃牌堆都没有属性【杀】！");
						return;
					}
				}
				if (!cardx) {
					return;
				}
				let position;
				if (get.position(cardx, true) === "c") {
					position = "牌堆";
					target.$throw([card], 1000);
					await target
						.lose([card], ui.cardPile)
						.set("insert_index", () => {
							return ui.cardPile.childNodes[get.event().num];
						})
						.set("num", Array.from(ui.cardPile.childNodes).indexOf(cardx));
				} else if (get.position(cardx, true) === "d") {
					position = "弃牌堆";
					await target.loseToDiscardpile(card);
				}
				game.log(target, "将", cards[i], `与${position}的`, cardx, "交换");
				await target.gain(cardx, "gain2").set("log", false);
			}
		},
		ai: {
			order: 10,
			result: {
				target(player, target) {
					//插个眼，等PZ157拯救此AI
					return 0.5 - Math.random();
				},
			},
		},
	},
            "holjingzhou":{
		audio: 2,
		trigger: { player: "damageBegin3" },
		filter(event, player) {
			return player.getHp() > 0;
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget(get.prompt2(event.skill), [1, player.getHp()])
				.set("ai", target => {
					const player = get.event().player,
						trigger = get.event().getTrigger();
					if (trigger.hasNature() && target == player) {
						return -get.effect(target, { name: "tiesuo" }, player, player);
					}
					return get.effect(target, { name: "tiesuo" }, player, player);
				})
				.forResult();
		},
		async content(event, trigger, player) {
			for (const i of event.targets) {
				await i.link(!i.isLinked());
			}
		},
	},
            "holjieyan":{
		audio: 2,
		trigger: {
			global: ["equipAfter", "addJudgeAfter", "loseAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
		},
		getIndex(event, player) {
			return game.filterPlayer(current => event.getl(current)?.hs?.length === 2).sortBySeat();
		},
		filter: (event, player, name, target) => target?.isIn(),
		logTarget: (event, player, name, target) => target,
		check: (event, player, name, target) => [player, target].reduce((sum, i) => sum + get.effect(i, { name: "draw" }, player, player), 0) > 0,
		async content(event, trigger, player) {
			const [target] = event.targets;
			let gains = [];
			for (let i = 0; i < 2; i++) {
				const next = [player, target][i].draw(...[i === 0 ? "nodelay" : "bottom"]);
				const result = (await next.forResult()).cards;
				if (get.itemtype(result) == "cards") {
					gains.push([[player, target][i], result[0]]);
				}
			}
			await player
				.showCards(gains.map(i => i[1]).flat(), `${get.translation(player)}发动了【节言】`)
				.set("customButton", button => {
					const target = get.owner(button.link);
					if (target) {
						button.node.gaintag.innerHTML = target.getName();
					}
				})
				.set("delay_time", 3)
				.set("multipleShow", true);
			if (
				gains
					.map(i => i[1])
					.map(c => get.suit(c, false))
					.unique().length === gains.length
			) {
				player.popup("杯具");
				player.tempBanSkill("holjieyan");
			} else {
				player.popup("洗具");
			}
		},
	},
            "holjinghua":{
		audio: 2,
		trigger: {
			global: "roundStart",
			player: "phaseBegin",
		},
		forced: true,
		filter: (event, player, name) => !(name === "phaseBegin" && !player.hasCard(c => c.hasGaintag("holjinghua"), "hej")),
		async content(event, trigger, player) {
			if (event.triggername === "roundStart") {
				const next = player.draw(2);
				next.gaintag = [event.name];
				await next;
			} else {
				let cards = player.getCards("hej").filter(c => c.hasGaintag(event.name));
				if (cards.length > 1) {
					const result = await player
						.chooseToMove("镜花：将牌按顺序置于牌堆底(右为底)", true)
						.set("list", [["牌堆底", cards]])
						.set("processAI", function (list) {
							const cards = list[0][1].slice(0);
							return [cards];
						})
						.forResult();
					if (!result.bool) {
						return;
					}
					cards = result.moved[0];
				}
				await player.lose(cards, ui.cardPile, false, "blank").set("log", false);
			}
		},
	},
            "holshuiyue":{
		audio: 2,
		trigger: {
			global: "roundEnd",
			player: "phaseEnd",
		},
		forced: true,
		filter: (event, player, name) => !(name === "roundEnd" && !player.hasCard(c => c.hasGaintag("holshuiyue"), "hej")),
		async content(event, trigger, player) {
			if (event.triggername === "phaseEnd") {
				const next = player.draw(2);
				next.gaintag = [event.name];
				await next;
			} else {
				let cards = player.getCards("hej").filter(c => c.hasGaintag("holshuiyue"));
				if (cards.length > 1) {
					const result = await player
						.chooseToMove("水月：将牌按顺序置于牌堆顶(左为上)", true)
						.set("list", [["牌堆顶", cards]])
						.set("reverse", _status.currentPhase?.next && get.attitude(player, _status.currentPhase.next) > 0)
						.set("processAI", function (list) {
							const cards = list[0][1].slice(0);
							cards.sort(function (a, b) {
								return (_status.event.reverse ? 1 : -1) * (get.value(b) - get.value(a));
							});
							return [cards];
						})
						.forResult();
					if (!result.bool) {
						return;
					}
					cards = result.moved[0];
				}
				await player.lose(cards, ui.cardPile, false, "blank", "insert").set("log", false);
			}
		},
	},
            "holderu":{
		audio: 2,
		enable: "phaseUse",
		filterTarget(card, player, target) {
			return player !== target;
		},
		usable: 1,
		async content(event, trigger, player) {
			const { target } = event;
			const cardname = get.inpileVCardList(info => info[0] == "basic" && !info[3]);
			const answer = target.getCards("h", c => get.type(c) == "basic");
			const dialog = [`${get.translation(event.name)}：请猜测${get.translation(get.translation(target))}手牌中的基本牌牌名`, [cardname, "vcard"]];
			const { links } = await player
				.chooseButton(dialog, [0, Infinity], true)
				.set("ai", () => -0.5 + Math.random())
				.forResult();
			let list = cardname.map(c => answer.some(i => get.name(i) === c[2]) === links?.map(j => j[2]).includes(c[2]));
			if (list.includes(true)) {
				await player.recover();
			}
			if (list.includes(false)) {
				const card = answer.filter(c => lib.filter.canBeGained(c, player, target)).randomGet();
				if (card) {
					await player.gain(card, "give");
				}
			}
			if (list.every(c => c === true)) {
				await player.drawTo(player.getHp());
			}
		},
		ai: {
			order: 7,
			result: {
				player(player, target) {
					return 2 - Math.sign(get.attitude(player, target));
				},
			},
		},
	},
            "hollinjie":{
		audio: 2,
		trigger: { player: "damageEnd" },
		filter(event, player) {
			const { source } = event;
			return source?.countDiscardableCards(source, "h") > 0;
		},
		forced: true,
		logTarget: "source",
		async content(event, trigger, player) {
			const { source } = trigger;
			const { cards } = await source.chooseToDiscard(true).forResult();
			if (cards?.length && cards[0].name == "sha") {
				await player.draw();
			}
		},
	},
            "holcangxin":{
		audio: 2,
		trigger: { player: "damageBegin4" },
		filter(event, player) {
			return (
				game
					.getGlobalHistory(
						"everything",
						evt => {
							return evt.name == "damage" && evt.player == player;
						},
						event
					)
					.indexOf(event) == 0
			);
		},
		checkx(event, player) {
			var target = event.source;
			return get.damageEffect(player, target, player) <= 0;
		},
		forced: true,
		async content(event, trigger, player) {
			const cards = get.bottomCards(3, true);
			const result = await player
				.chooseButton(["###藏心：请选择要弃置的牌###若以此法弃置了红桃牌，则减少弃置红桃牌数的伤害", cards], [0, cards.length], true, "allowChooseAll")
				.set("ai", function (button) {
					if (!_status.event.bool && get.suit(button.link, false) == "heart") {
						return 0;
					}
					if (get.suit(button.link, false) != "heart") {
						return 1;
					}
					const num = get.event().getTrigger().num;
					if (num > ui.selected.buttons.filter(but => get.suit(but.link, false) == "heart").length) {
						return 1;
					}
					return 0;
				})
				.set("bool", lib.skill.holcangxin.checkx(trigger, player))
				.forResult();
			if (result.bool) {
				player.$throw(result.links, 1000);
				await game.cardsDiscard(result.links);
				const num = result.links.filter(card => get.suit(card, false) == "heart").length;
				if (num) {
					trigger.num -= Math.min(trigger.num, num);
				}
			} else {
				event.finish();
				return;
			}
			await game.delayx();
		},
		group: "holcangxin_yingzi",
		subSkill: {
			yingzi: {
				audio: "holcangxin",
				trigger: { player: "phaseDrawBegin" },
				forced: true,
				async content(event, trigger, player) {
					const cards = get.bottomCards(3, true);
					player.showCards(cards, get.translation(player) + "发动了【藏心】");
					const num = cards.filter(card => get.suit(card, false) == "heart").length;
					if (num) {
						await player.draw(num);
					}
				},
			},
		},
	},
            "holrunwei":{
		audio: 2,
		trigger: { global: "phaseDiscardBegin" },
		filter(event, player) {
			return event.player.isDamaged();
		},
		async cost(event, trigger, player) {
			let str = get.translation(trigger.player);
			const result = await player
				.chooseControl("弃牌，+1", "摸牌，-1", "cancel2")
				.set("choiceList", ["令" + str + "弃置一张牌，且其本回合手牌上限+1", "令" + str + "摸一张牌，且其本回合手牌上限-1"])
				.set("ai", function () {
					let player = _status.event.player,
						target = _status.event.getTrigger().player,
						att = get.sgn(get.attitude(player, target));
					if (!att) {
						return 2;
					}
					let dis = target.needsToDiscard(0, null, true),
						res = [
							-att *
								(1 +
									Math.max(
										0,
										dis -
											(target.hasCard(i => {
												return get.value(i, target) <= 6;
											}, "e")
												? 1
												: 2)
									)),
							att * (1 - Math.max(0, dis + 2)),
							-att * dis,
						];
					return res.indexOf(Math.max(...res));
				})
				.set("prompt", get.prompt(event.skill, trigger.player))
				.forResult();
			event.result = {
				bool: result.control !== "cancel2",
				cost_data: result.index,
			};
		},
		logTarget: "player",
		async content(event, trigger, player) {
			if (event.cost_data === 0) {
				await trigger.player
					.chooseToDiscard("he", true)
					.set("ai", card => {
						if (get.position(card) == "e") {
							return get.event().e - get.value(card);
						}
						return 1 / (get.value(card) || 0.5);
					})
					.set(
						"e",
						(function () {
							if (
								!trigger.player.hasCard(i => {
									return get.value(i, trigger.player) <= 6;
								}, "e")
							) {
								return 0;
							}
							if (!trigger.player.needsToDiscard(-2)) {
								return 0;
							}
							return 6.2;
						})()
					);
				trigger.player.addTempSkill("holrunwei_+");
				trigger.player.addMark("holrunwei_+", 1, false);
			}
			if (event.cost_data === 1) {
				await trigger.player.draw();
				trigger.player.addTempSkill("holrunwei_-");
				trigger.player.addMark("holrunwei_-", 1, false);
			}
		},
		subSkill: {
			"+": {
				charlotte: true,
				onremove: true,
				marktext: "+",
				intro: { content: "手牌上限+#" },
				mod: {
					maxHandcard(player, num) {
						return num + player.countMark("holrunwei_+");
					},
				},
			},
			"-": {
				charlotte: true,
				onremove: true,
				marktext: "-",
				intro: { content: "手牌上限-#" },
				mod: {
					maxHandcard(player, num) {
						return num - player.countMark("holrunwei_-");
					},
				},
			},
		},
	},
        },
        translate:{
            hlieshi: "烈誓",
            hlieshi_info: "出牌阶段，你可以选择一项：1.废除判定区并受到你造成的1点火焰伤害；2.弃置所有【闪】；3.弃置所有【杀】。然后令一名其他角色从你未选择的选项中选择一项。",
            hdianzhan: "点盏",
            hdianzhan_info: "锁定技。当你每轮第一次使用一种花色的牌后：若此牌的目标数为1且目标未横置，你横置此牌目标；若你有此花色的手牌，你重铸这些牌。均执行后你摸一张牌。",
            hhuanyin: "还阴",
            hhuanyin_info: "锁定技。当你进入濒死状态时，摸四张牌然后将手牌弃至四张。",
            hzhenjie: "贞节",
            hzhenjie_info: "当你成为其他角色使用【杀】或伤害锦囊的目标后，你可以失去1点体力并令此牌对你无效，然后你若没有防具随机装备一件防具",
            "h_yuhua":"羽化",
            "h_yuhua2":"羽化",
            "h_yuhua_info":"锁定技，当你受到非属性伤害且非锦囊牌伤害时防止此伤害,然后如果你防具栏不为空则你弃置一张防具栏上的防具牌；体力流失和体力上限减少对你无效。",
            "h_qirang":"祈禳",
            "h_qirang2":"祈禳",
            "h_qirang_info":"当有装备牌进入你的装备区或你失去装备牌时，你可以随机获得牌堆中的一张非延时锦囊牌。",
            "h_zishu":"自书",
            "h_zishu_info":"锁定技，你的回合外，你获得的牌均会在当前回合结束后置入弃牌堆；你的回合内，当你不因〖自书〗而获得牌时，你摸一张牌。",
            "h_yingyuan":"应援",
            "h_yingyuan_info":"当你于回合内使用的牌结算完成后，你可以将其交给一名其他角色（相同牌名的牌每回合限一次）。",
            "h_fengpo":"凤魄",
            "h_fengpo2":"凤魄",
            "h_fengpo3":"凤魄",
            "h_fengpo_info":"每回合限一次。当你于出牌阶段使用带有「伤害」这一标签的基本牌或普通锦囊牌指定目标后，你可以选择一项：1.摸X张牌并令该目标回合结束前下次受到的伤害+X（X为其手牌中方牌的数量）；2.获得该目标的手牌中所有方块牌.。",
            "c_mayunlu":"马云禄",
            "c_guanyinpin":"关银屏",
            "h_huxiao":"虎啸",
            "h_huxiao3":"虎啸",
            "h_xueji":"雪恨",
            "h_gypwuji":"武继",
            "h_gypwuji_info":"觉醒技，结束阶段开始时，若你于此回合内造成过3点或更多伤害，你加1点体力上限并回复1点体力，然后从场上、牌堆或弃牌堆中获得【青龙偃月刀】",
            "h_xueji_info":"出牌阶段限一次，你可以弃置一张红色牌，然后选择至多X名角色，横置这些角色并对其中一名角色造成1点火焰伤害。（X为你已损失的体力值且至少为1）",
            "h_huxiao_info":"锁定技，当你造成火属性伤害时，你和该角色摸一张牌。然后，你于此回合内对其使用牌没有次数限制。",
            "h_moukui":"谋溃",
            "h_moukui2":"谋溃",
            "h_moukui_info":"当你使用【杀】指定目标后，你可以选择一项：摸一张牌并回复一点体力，或弃置其一张牌并使其失去一点体力。若如此做，当此【杀】被【闪】抵消时，目标角色弃置你的一张牌你失去一点体力。 ",
            "h_zhidao":"雉盗",
            "h_zhidao2":"雉盗",
            "h_zhidao_info":"锁定技，当你于你的回合对区域里有牌的其他角色造成伤害后，你获得其手牌、装备区和判定区里的各一张牌，然后直到回合结束，这个角色不能被选择为你使用牌的目标。",
            "h_jili":"寄篱",
            "h_jili_info":"锁定技，当一名其他角色成为红色基本牌或红色普通锦囊牌的目标时，若其与你的距离为1且你既不是此牌的使用者也不是目标，你也成为此牌的目标。",
            "h_zhoufu":"咒缚",
            "h_zhoufu2":"咒缚",
            "h_zhoufu3":"咒缚",
            "h_yingbin":"影兵",
            "h_yingbin_info":"锁定技，有“咒”的角色使用与“咒”花色相同的牌时其失去一点体力，然后你摸一张牌；当你因同一名角色的同一张“咒”的效果摸第二张牌时，移去该“咒”。",
            "h_zhoufu_info":"出牌阶段限一次，你可以将一张手牌置于一名没有“咒”的其他角色的武将牌旁，称为“咒”。当有“咒”的角色判定时，其改为将“咒”作为判定牌；一名角色的回合结束时，若有角色于此回合因判定而移除过“咒”，则你令这些角色各失去1点体力。",
            "h_yuanhu":"援护",
            "h_yuanhu_info":"结束阶段开始时，你可以将一张装备牌置于一名角色的装备区里，然后根据此装备牌的类型执行以下对应效果。武器牌：弃置该角色距离1以内的一名角色区域中的两张牌；防具牌：该角色摸两张牌；坐骑牌：该角色回复1点体力；宝物牌：该角色获得一个额外回合。",
            "h_junbing":"郡兵",
            "h_junbing2":"郡兵",
            "h_quji":"去疾",
            "h_quji_info":"出牌阶段限一次，你可以弃置X张牌（X为你已损失的体力值），然后令至多X名已受伤的角色各摸X张牌并回复1点体力。若你以此法弃置的牌中有黑色牌，你失去一点体力。",
            "h_junbing_info":"一名角色的结束阶段开始时，若其手牌数不大于1，该角色可以摸两张牌。若如此做，该角色将所有手牌交给你，然后你可以交给其最多等量的牌。",
            "h_fuman":"抚蛮",
            "h_fuman2":"抚蛮",
            "h_fuman_info":"出牌阶段，你可以将一张手牌交给一名本回合未获得过〖抚蛮〗牌的其他角色，其于下个回合结束之前使用〖抚蛮〗牌时，你摸一张牌。",
            "h_kaikang":"慷忾",
            "h_kaikang_info":"当一名角色成为【杀】或【决斗】的目标后，若你至该角色的距离不大于2，你可以摸一张牌。若如此做，你交给其一张牌并展示之。若为装备牌，该角色可以使用此牌。",
            "h_heishang":"黑裳",
            "h_heishang_info":"锁定技，当你的黑色牌被弃置时你选择一名角色对你使用顺手牵羊然后你摸三张牌",
            "h_xiehui":"黠慧",
            "h_xiehui2":"黠慧",
            "h_xiehui_info":"锁定技，你的黑色牌不计入手牌上限；其他角色获得你的黑色牌时，其不能使用、打出、弃置这些牌直到其体力值减少为止。",
            "h_lianzhu":"连诛",
            "h_lianzhu_info":"出牌阶段限一次，你可以展示并交给一名其他角色一张牌，若此牌为黑色，其选择一项：1.你摸两张牌；2.弃置两张牌",
            "h_tuogu":"托孤",
            "h_tuogu_info":"一名角色死亡时，你可以令其选择其武将牌上的一个技能（主公技，限定技，觉醒技，隐匿技等特殊技能除外），然后你获得其选择的技能并失去上次因〖托孤〗获得的技能。",
            "h_shanzhuan":"擅专",
            "h_shanzhuan_info":"当你对其他角色造成伤害后，若其判定区没有牌，则你你可以将其的一张牌置于其的判定区。若此牌不为延时锦囊牌且此牌为：红色，此牌视为【乐不思蜀】；黑色，此牌视为【兵粮寸断】。回合结束时，若你本回合内未造成伤害，你可摸一张牌。",
            "h_mingzhe":"明哲",
            "h_huanshi":"缓释",
            "h_hongyuan":"弘援",
            "h_hongyuan_info":"摸牌阶段，你可以少摸一张牌并指定至多三名角色。若如此做，这些角色各摸一张牌。",
            "h_huanshi_info":"一名角色的判定牌生效前，你可令其观看你的手牌。若如此做，该角色选择你的一张牌，你打出此牌代替之。",
            "h_mingzhe_info":"当你于回合外使用或打出红色牌，或因弃置失去一张红色牌后，你可以摸一张牌。",
            "h_kuangfu":"狂斧",
            "h_kuangfu_info":"当你造成伤害时，你获得其装备区内的所有牌。",
            "h_neifa":"内伐",
            "h_neifa_info":"出牌阶段开始时，你可以摸两张牌或获得场上的一张牌，然后弃置一张牌。若弃置的牌是基本牌，本回合你不能使用锦囊和装备牌，且【杀】的使用次数+X且目标+1；若弃置的不是基本牌，本回合你不能使用基本牌，且使用普通锦囊牌选择目标时可以增加或减少一个目标，前两次使用装备牌时摸X张牌（X为你发动〖内伐〗弃牌后手牌中因〖内伐〗而不能使用的牌的数量且最多为5）。",
            "h_neifa_use":"内伐",
            "h_qingzhong":"清忠",
            "h_qingzhongx":"清忠",
            "h_qingzhongx_info":"出牌阶段开始时，你可以摸两张牌，若如此做，此阶段结束时，你与手牌数最少的角色交换手牌。",
            "h_weijing":"卫境",
            "h_weijing_info":"每轮各限一次，①当你需要使用或打出【杀】时，你可以视为使用或打出一张【杀】；②当你需要使用或打出【闪】时，你可以视为使用或打出一张【闪】。",
            "h_ziyuan":"资援",
            "h_ziyuan_info":"出牌阶段限一次，你可以将任意张点数之和不小于13的手牌交给一名其他角色，然后该角色回复1点体力。",
            "h_jugu":"巨贾",
            "h_jugu_info":"锁定技，1.你的手牌上限+X。2.游戏开始时，你摸X张牌（X为你的体力上限）。3你回合外获得牌时额外摸一张牌",
            "h_cuirui":"摧锐",
            "h_cuirui_info":"锁定技，限定技,你的第一个判定阶段开始时，跳过此阶段,摸X张牌（X为你的体力上限）。",
            "h_liewei":"裂围",
            "h_liewei_info":"每回合限X次（X为你的体力值），当有其他角色因你造成伤害而进入濒死状态时，你可以摸两张牌。",
            "h_shenxian":"甚贤",
            "h_shenxian2":"甚贤",
            "h_qiangwu":"枪舞",
            "h_qiangwu3":"枪舞",
            "h_qiangwu_info":"出牌阶段，你可以进行判定。若如此做，直到回合结束，你使用点数小于判定结果的【杀】时不受距离限制，且你使用点数大于判定结果的【杀】时不计入出牌阶段的使用次数限制。",
            "h_shenxian_info":"每名角色的回合限一次，你的回合外，当有其他角色因弃置而失去基本牌时，你可以摸一张牌。",
            "h_mouzhu":"谋诛",
            "h_mouzhu_info":"出牌阶段限一次，你可以令一名有牌的其他角色交给你一张牌，之后若其没有手牌视为对你使用一张【杀】。若其有手牌你与其拼点，若你赢，你视为对其使用一张【杀】，否则其视为对你使用一张【杀】。",
            "h_yanhuo":"延祸",
            "h_yanhuo_info":"杀死你的角色将武将牌翻面",
            h_tianming: "天命",
            h_mizhao: "密诏",
            h_tianming_info: "当你成为【杀】的目标时，你可以弃置X张牌（不足则全弃，无牌则不弃），然后摸X张牌；若此时全场体力值最多的角色仅有一名且不是你，该角色也可以如此做。(X为你的体力上限)",
            h_mizhao_info: "出牌阶段限一次，你可以将所有手牌交给一名其他角色。若如此做，你令该角色与你指定的另一名有手牌的角色拼点，视为拼点赢的角色对没赢的角色使用一张【杀】。",
            h_twzhuiting: "坠廷",
            h_twzhuiting_info: "主公技，当一张锦囊牌即将对你生效时，其他魏势力角色和群势力角色可将一张与此牌颜色相同的牌当作【无懈可击】使用。",
            h_chouhai: "仇海",
            h_chouhai_info: "锁定技，当你受到渠道为【杀】的伤害时，若你没有手牌，此伤害+1。",
            h_guiming: "归命",
            h_guiming_info: "主公技，锁定技，你将残蚀描述中的“已受伤角色”改为“已受伤角色或其他吴势力角色”。",
            h_canshi: "残蚀",
            h_canshi2: "残蚀",
            h_canshi_info: "摸牌阶段开始时，你可以多摸X张牌（X为已受伤的角色数），若如此做，当你于此回合内使用【杀】或普通锦囊牌时，你弃置一张牌。",
            h_shefu: "设伏",
            h_shefu2: "设伏",
            h_shefu_bg: "伏",
            h_shefu_info: "结束阶段开始时，你可以将一张牌移出游戏，称为「伏兵」。并为「伏兵」记录一个基本牌或锦囊牌的名称（须与其他「伏兵」记录的名称均不同）。你的回合外，当有其他角色使用与你记录的「伏兵」牌名相同的手牌时，你可以取消此牌的所有目标，然后移去该「伏兵」。若此时处于使用者的回合内，则你令使用者当前的所有非Charlotte技失效直至回合结束。",
            h_benyu: "贲育",
            h_benyu2: "贲育",
            h_benyu_info: "当你受到伤害后，你可选择：①将手牌摸至与伤害来源手牌数相同（至多摸至10张）；②弃置大于伤害来源手牌数的牌，然后对其造成1点伤害。",
            hjuanxia: "狷狭",
            hjuanxia_info: "结束阶段，你可以选择一名其他角色。你依次视为对其使用至多三种单目标普通锦囊牌。然后其下回合结束时，可视为对你使用等量的【杀】。",
            hdingcuo: "定措",
            hdingcuo_info: "每回合限一次。当你受到或造成伤害后，你可摸两张牌。若这两张牌颜色不同，则你弃置一张手牌。",
            hxianfu: "先辅",
            hxianfu2: "先辅",
            hxianfu2_bg: "辅",
            hxianfu_info: "锁定技，游戏开始时，你选择一名其他角色，当其受到伤害后，你受到等量的伤害，当其回复体力后，你回复等量的体力。",
            hchouce: "筹策",
            hchouce_info: "当你受到1点伤害后，你可以判定，若结果为：黑色，你弃置一名角色区域里的一张牌；红色，你选择一名角色，其摸一张牌，若其是〖先辅〗选择的角色，改为其摸两张牌。",
            hxuwangzhimian: "虚妄之冕",
            hxuwangzhimian_info: "锁定技，摸牌阶段，你令额定摸牌数+2；你的手牌上限-1。",
            holremaozhu: "茂著",
            holremaozhu_info: `锁定技，回合开始时，或你绘制了一幅“地图”的所有城市，你将手牌中的花色补至4，并展开一幅“地图”。回合结束时，你获得一个本回合已展开的“地图”技能，直到你下回合结束。`,
            holremaozhu_faq: "关于【茂著】“地图”",
            get holremaozhu_faq_info() {
		const mapSkill = new Map([
			["hpxbingzhou", ["hpxqixian", "hpxyanmen", "hpxjiuyuan", "hpxwuxiang"]],
			["hpxjizhou", ["hpxbohai", "hpxchangshan", "hpxjulu", "hpxpingyuan"]],
			["hpxjingzhou", ["hpxnanyang", "hpxshangyong", "hpxxiangyang", "hpxjiangxia"]],
			["hpxliangzhou", ["hpxjuyan", "hpxdunhuang", "hpxyumen", "hpxwuwei"]],
			["hpxliangzhoux", ["hpxhanzhong", "hpxbaxi", "hpxmianzhu", "hpxfuling"]],
			["hpxningzhou", ["hpxdianchi", "hpxailao", "hpxquting", "hpxnanfu"]],
			["hpxqinzhou", ["hpxlongxi", "hpxtianshui", "hpxwudu", "hpxyinping"]],
			["hpxqingzhou", ["hpxlean", "hpxdonglai", "hpxlinzi", "hpxbeihai"]],
			["hpxsizhou", ["hpxwenxi", "hpxhandan", "hpxhongnong", "hpxwenxian"]],
			["hpxxuzhou", ["hpxlangya", "hpxpengcheng", "hpxdonghai", "hpxguangling"]],
			["hpxyanzhou", ["hpxtaishan", "hpxjuancheng", "hpxchenliu", "hpxrencheng"]],
			["hpxyangzhou", ["hpxshouchun", "hpxhefei", "hpxjuchao", "hpxlujiang"]],
			["hpxyizhou", ["hpxchengdu", "hpxlinqiong", "hpxzangke", "hpxzhuti"]],
			["hpxyongzhou", ["hpxanding", "hpxfengyi", "hpxfufeng", "hpxjingzhao"]],
			["hpxyouzhou", ["hpxxuantu", "hpxbeiping", "hpxfanyang", "hpxdaifang"]],
			["hpxyuzhou", ["hpxxuchang", "hpxpeixian", "hpxqiaoxian", "hpxrunan"]],
		]);
		return "<br>" + [...mapSkill].map(([mapName, cities]) => `<li>${get.poptip(mapName)}：${cities.map(get.poptip).join("、")}`).join("<br>");
	},
            holrejinlan: "尽览",
            holrejinlan_info: "当你于回合内使用♠/♥/♣/♦牌后，你可以绘制东/西/南/北方位的所有“地图”。你绘制一处城市后，执行对应城市的效果。",
            holcaifeng: "采风",
            holcaifeng_info: "出牌阶段每张地图限一次，你可以弃置任意张牌，然后从牌堆或弃牌堆中随机获得等量张其余花色的牌。",
            hpxbingzhou: "并州",
            hpxbingzhou_info: "当你获得此技能后，你可以视为使用一张【决斗】。",
            hpxyanmen: "雁门",
            hpxyanmen_info: "当你获得此技能后，你从牌堆中获得一张武器牌和一张进攻坐骑牌。",
            hpxjiuyuan: "九原",
            hpxjiuyuan_info: "你使用【杀】可以额外指定任意名目标。",
            hpxqixian: "祁县",
            hpxqixian_info: "每回合限一次。你可以重铸一张装备牌，视为使用一张【杀】或【过河拆桥】。",
            hpxwuxiang: "武乡",
            hpxwuxiang_info: "当你获得此技能后，你从牌堆中获得一张【火攻】。",
            hpxjizhou: "冀州",
            hpxjizhou_info: "当你获得此技能后，你从牌堆中获得一张【万箭齐发】。",
            hpxbohai: "渤海",
            hpxbohai_info: "当你获得此技能后，你可以弃置一张武器牌，然后摸两张牌。",
            hpxchangshan: "常山",
            hpxchangshan_info: "当你获得此技能后，你从牌堆中获得两张【闪】。",
            hpxjulu: "巨鹿",
            hpxjulu_info: "每回合限一次。当你失去点数为黑桃2-9的牌后，你摸一张牌。",
            hpxpingyuan: "平原",
            hpxpingyuan_info: "每回合限一次。当你失去最后的手牌后，你摸一张牌。",
            hpxjingzhou: "荆州",
            hpxjingzhou_info: "当你获得此技能后，你可以交给一名角色任意张手牌。",
            hpxnanyang: "南阳",
            hpxnanyang_info: "当你获得此技能后，你可以重铸一张锦囊牌，与一名角色各回复1点体力。",
            hpxshangyong: "上庸",
            hpxshangyong_info: "当你获得此技能后，你可以与一名其他角色各摸一张牌。",
            hpxxiangyang: "襄阳",
            hpxxiangyang_info: "当你获得此技能后，你可以移动场上一张牌。",
            hpxjiangxia: "江夏",
            hpxjiangxia_info: "当你获得此技能后，你可以令一名其他角色摸两张牌，然后交给你一张牌。",
            hpxliangzhou: "凉州",
            hpxliangzhou_info: "你可以将一张黑色牌当【杀】使用。",
            hpxjuyan: "居延",
            hpxjuyan_info: "当你获得此技能后，你从牌堆中获得三张攻击范围各不相同的武器牌。",
            hpxdunhuang: "敦煌",
            hpxdunhuang_info: "你的【杀】被抵消后，你摸一张牌。",
            hpxyumen: "玉门",
            hpxyumen_info: "已连环的角色不能响应你的牌。",
            hpxwuwei: "武威",
            hpxwuwei_info: "每回合限一次。你使用伤害牌时可以额外指定一个目标。",
            hpxliangzhoux: "梁州",
            hpxliangzhoux_info: "当你成为【杀】的目标后，使用者弃置一张牌。",
            hpxhanzhong: "汉中",
            hpxhanzhong_info: "当你获得此技能后，你可以与一名其他角色交换手牌。",
            hpxbaxi: "巴西",
            hpxbaxi_info: "当你获得此技能后，你可以指定一名其他角色，其使用当前手牌无次数限制。",
            hpxmianzhu: "绵竹",
            hpxmianzhu_info: "结束阶段，你观看牌堆顶三张牌，然后可以获得其中类型不同的牌各一张。",
            hpxfuling: "涪陵",
            hpxfuling_info: "你的装备牌不能被其他角色弃置。",
            hpxningzhou: "宁州",
            hpxningzhou_info: "你使用的【杀】不能被抵消，且造成的伤害均视为体力流失。",
            hpxdianchi: "滇池",
            hpxdianchi_info: "每回合限一次。一名角色受到火焰伤害后，你可以令其失去1点体力。",
            hpxailao: "哀牢",
            hpxailao_info: "当你获得此技能后，你可以令一名角色选择一项：1.弃置两张牌；2.失去1点体力。",
            hpxquting: "句町",
            hpxquting_info: "当你获得此技能后，你可以失去1点体力，然后摸三张牌。",
            hpxnanfu: "南涪",
            hpxnanfu_info: "当你获得此技能后，你可以失去1点体力，然后视为使用一张【杀】。",
            hpxqinzhou: "秦州",
            hpxqinzhou_info: "当你获得此技能后，你可以选择一名其他角色，其使用的下一张牌对你无效。",
            hpxlongxi: "陇西",
            hpxlongxi_info: "当你获得此技能后，你从牌堆中获得一张防御坐骑牌。",
            hpxtianshui: "天水",
            hpxtianshui_info: "当你获得此技能后，你可以弃置一名角色一张手牌，若此牌不为【杀】，你摸两张牌。",
            hpxwudu: "武都",
            hpxwudu_info: "你使用牌无次数限制。",
            hpxyinping: "阴平",
            hpxyinping_info: "其他角色计算与你的距离+1。",
            hpxqingzhou: "青州",
            hpxqingzhou_info: "当你获得此技能后，你可以弃置所有手牌，然后摸等量的牌。",
            hpxlean: "乐安",
            hpxlean_info: "当你获得此技能后，你从牌堆获得一张属性【杀】和一张【铁索连环】。",
            hpxdonglai: "东莱",
            hpxdonglai_info: "当你获得此技能后，你可以令一名角色使用的下一张牌无距离和任何次数限制。",
            hpxlinzi: "临淄",
            hpxlinzi_info: "当你获得此技能后，你获得弃牌堆中三张随机的梅花牌。",
            hpxbeihai: "北海",
            hpxbeihai_info: "当你获得此技能后，你将手牌摸至体力上限。",
            hpxsizhou: "司州",
            hpxsizhou_info: "当你获得此技能后，你可以获得一名角色一张手牌。",
            hpxwenxi: "闻喜",
            hpxwenxi_info: "当你每回合首次使用一个花色的牌后，你摸一张牌。",
            hpxhandan: "邯郸",
            hpxhandan_info: "每回合限一次。当你使用一张非伤害普通锦囊后，你令一名角色获得此牌。",
            hpxhongnong: "弘农",
            hpxhongnong_info: "当你获得此技能后，你可以重铸任意张装备牌并回复1点体力。",
            hpxwenxian: "温县",
            hpxwenxian_info: "当你获得此技能后，你加1点体力上限并回复1点体力，然后获得一张【虚妄之冕】。",
            hpxxuzhou: "徐州",
            hpxxuzhou_info: "当你获得此技能后，你可以令一名其他角色获得以下效果：当其于其的回合外使用牌后，其摸一张牌。",
            hpxlangya: "琅琊",
            hpxlangya_info: "当你获得此技能后，你观看牌堆顶的五张牌，然后以任意顺序置于牌堆顶或牌堆底。",
            hpxpengcheng: "彭城",
            hpxpengcheng_info: "当你获得此技能后，你可以令一名其他角色交给你一张牌，然后其回复1点体力。",
            hpxdonghai: "东海",
            hpxdonghai_info: "当你获得此技能后，你令一名角色下个摸牌阶段多摸一张牌。",
            hpxguangling: "广陵",
            hpxguangling_info: "你可以将两张牌当一张【五谷丰登】使用。",
            hpxyanzhou: "兖州",
            hpxyanzhou_info: "每回合限一次。当你回复体力后，你摸一张牌。",
            hpxtaishan: "泰山",
            hpxtaishan_info: "当你获得此技能后，你将一张【螭纹玉佩】置入手牌。",
            hchiwenyupei: "螭纹玉佩",
            hchiwenyupei_info: "锁定技。出牌阶段结束时，你回复1点体力；摸牌阶段，若你未受伤，你多摸两张牌。",
            hpxjuancheng: "鄄城",
            hpxjuancheng_info: "当你获得此技能后，你判定，若为黑色，你获得判定牌并重复此流程。",
            hpxchenliu: "陈留",
            hpxchenliu_info: "你跳过弃牌阶段。",
            hpxrencheng: "任城",
            hpxrencheng_info: "你的手牌上限+X（X为你【杀】的数量）。",
            hpxyangzhou: "扬州",
            hpxyangzhou_info: "当你获得此技能后，你可以令一名其他角色回复1点体力。",
            hpxshouchun: "寿春",
            hpxshouchun_info: "当你获得此技能后，你可以令一名角色增加1点体力上限。",
            hpxlujiang: "庐江",
            hpxlujiang_info: "当你获得此技能后，你可以拼点，赢的角色摸两张牌。",
            hpxhefei: "合肥",
            hpxhefei_info: "当你获得此技能后，你可以弃置至多两张牌，然后摸等量的牌。",
            hpxjuchao: "居巢",
            hpxjuchao_info: "当你获得此技能后，你可以弃置你与一名角色各一张牌。",
            hpxyizhou: "益州",
            hpxyizhou_info: "你不能成为延时锦囊牌的目标。",
            hpxchengdu: "成都",
            hpxchengdu_info: "每回合限一次。当你对自己使用牌后，你摸一张牌。",
            hpxlinqiong: "临邛",
            hpxlinqiong_info: "当你获得此技能后，你可以令任意名角色同时弃置一张牌。",
            hpxzangke: "牂牁",
            hpxzangke_info: "当你受到伤害后，你可以弃置你与伤害来源各一张牌。",
            hpxzhuti: "朱提",
            hpxzhuti_info: "每回合限一次。当你受到属性伤害时，你改为回复等量体力。",
            hpxyongzhou: "雍州",
            hpxyongzhou_info: "当你获得此技能后，你可以摸两张牌，然后将手牌弃至手牌上限。",
            hpxanding: "安定",
            hpxanding_info: "当你因传导受到的属性伤害时，防止之。",
            hpxfengyi: "冯翊",
            hpxfengyi_info: "当你获得此技能后，你可以回复1点体力。",
            hpxfufeng: "扶风",
            hpxfufeng_info: "当你获得此技能后，你从牌堆获得一张你手牌中未拥有类型的牌。",
            hpxjingzhao: "京兆",
            hpxjingzhao_info: "若有角色本回合对你使用过：【杀】/伤害锦囊牌，伤害锦囊牌/【杀】对你无效。",
            hpxyouzhou: "幽州",
            hpxyouzhou_info: "当你获得此技能后，你增加1点体力上限。",
            hpxxuantu: "玄菟",
            hpxxuantu_info: "每回合限一次。一名角色进入濒死状态时，你获得使其进入此濒死状态的牌。",
            hpxbeiping: "北平",
            hpxbeiping_info: "当你获得此技能后，你从牌堆中获得两张【杀】。",
            hpxfanyang: "范阳",
            hpxfanyang_info: "当你获得此技能后，你可以对攻击范围内的一名角色造成1点伤害。",
            hpxdaifang: "带方",
            hpxdaifang_info: "你的属性【杀】不能被响应。",
            hpxyuzhou: "豫州",
            hpxyuzhou_info: "当你获得此技能后，你可以进入连环状态，令一名体力值小于你的角色回复1点体力。",
            hpxxuchang: "许昌",
            hpxxuchang_info: "当你获得此技能后，你可令一名其他角色攻击范围增加至与你相同。",
            hpxpeixian: "沛县",
            hpxpeixian_info: "你的普通锦囊牌不能被响应。",
            hpxqiaoxian: "谯县",
            hpxqiaoxian_info: "当你受到伤害后，你可以摸一张牌。",
            hpxrunan: "汝南",
            hpxrunan_info: "当你获得此技能后，你可以令一名角色摸X张牌（X为你的手牌上限）。",
            holchunhui: "春晖",
            holchunhui_info: "准备阶段或当你受到伤害后，令一名其他角色交给你一张手牌。若此牌为黑色，本回合你或其下一次成为红色牌的目标时，各弃置一张手牌。",
            holxiasheng: "夏晟",
            holxiasheng_info: "锁定技，若你手牌中：红色牌较多，你使用黑色牌时摸一张牌；黑色牌较多，你使用红色牌可多指定一个目标（无距离限制）。",
            holqiumu: "秋暮",
            holqiumu_info: `锁定技，本回合成为过你的红色牌目标的角色进入濒死状态时，你将${get.poptip("holchunhui")}、${get.poptip("holxiasheng")}或〖秋暮〗描述中的“红色”改为“黑色”，若描述变化，你获得其所有黑色手牌。`,
            holhexu: "和煦",
            holhexu_info: "锁定技，你的手牌上限+X（X为你非伤害牌的类别数）。",
            holzeguang: "泽光",
            holzeguang_info: "每回合限一次，当你成为伤害牌的目标后，你可重铸三张牌（不足则全部重铸)。然后若此伤害牌造成伤害，你可令一名角色获得重铸牌。",
            holchengen: "承恩",
            holchengen_info: "每回合结束时，若当前回合角色的手牌数小于等于你，你可与一名角色拼点。若你赢，你可使用拼点牌；若你没赢，拼点目标可对你使用一张【杀】。",
            hmutao: "募讨",
            hmutao_info: "出牌阶段限一次。你可以选择一名角色，令其将手牌中所有的【杀】置于武将牌上，然后将这些牌依次随机交给其下家开始的每一名角色。然后其对最后一名以此法获得【杀】的角色A造成X点伤害（X为A手牌中【杀】的数量且至多为2）。",
            hyimou: "毅谋",
            hyimou_info: "当与你距离1以内的一名角色受到伤害后，你可以选择一项：1.令其从牌堆中获得一张【杀】；2.令其将一张手牌交给另一名角色，然后摸一张牌。",
            htwmutao: "募讨",
            htwmutao_info: "出牌阶段限一次。你可以选择一名其他角色，令其将手牌中所有的【杀】依次交给其下家开始的每一名角色。然后其对最后一名以此法获得【杀】的角色A造成X点伤害（X为A手牌中【杀】的数量且至多为2）。",
            htwyimou: "毅谋",
            htwyimou_info: `当与你距离1以内的其他角色受到伤害后，你可以选择一项：1.令其从牌堆中获得一张【杀】；2.令其将一张手牌交给另一名角色并摸两张牌；3.${get.poptip("rule_beishui")}：将所有手牌交给其。`,
            holkuangxin: "狂信",
            holkuangxin_info: "锁定技，出牌阶段开始时，你失去任意点体力，摸等量的牌并展示已损失体力值+1张手牌。结束阶段，你调整体力值与上个准备阶段结束后相同。",
            holleishi: "雷噬",
            holleishi_judge: "雷噬·判",
            holleishi_info: "出牌阶段限X次（X为你上次发动〖狂信〗展示牌的数量），你使用本回合展示过的牌结算完成后，可进行一次判定并获得判定牌，若判定结果与使用牌的花色：相同，你对一名角色造成1点雷电伤害；不同，你展示一张牌，本回合下次判定时，若此牌在你的手牌区内，将此牌作为判定牌。",
            hshiyuan: "诗怨",
            hshiyuan_info: "每回合每项限一次，当你成为其他角色使用牌的目标后：①若其体力值大于你，你摸三张牌。②若其体力值等于你，你摸两张牌。③若其体力值小于你，你摸一张牌。",
            hdushi: "毒逝",
            hdushi_info: "锁定技，你处于濒死状态时，其他角色不能对你使用【桃】。你死亡时，你选择一名其他角色获得〖毒逝〗。",
            hyuwei: "余威",
            hyuwei_info: "主公技，锁定技，其他群雄角色的回合内，你将〖诗怨〗改为“每回合每项限两次”。",
            hcslilu: "礼赂",
            hcslilu_info: "摸牌阶段，你可以放弃摸牌，改为将手牌摸至X张（X为你的体力上限和5中的最小值），然后将至少一张手牌交给一名其他角色。若你以此法给出的牌数大于你上次以此法给出的牌数，则你加1点体力上限并回复1点体力。",
            hcsyizheng: "翊正",
            hcsyizheng2: "翊正",
            hcsyizheng_info: "结束阶段开始时，你可以选择一名其他角色。你的下回合开始前，当该角色造成伤害或回复体力时，若其体力上限小于你，则你减1点体力上限，且令此伤害值/回复值+1。",
            hyise: "异色",
            hyise_info: "其他角色得到你的牌后，若这些牌中：有红色牌，你可令其回复1点体力；有黑色牌，其下次受到因执行【杀】的效果造成的伤害时，此伤害+1。",
            hshunshi: "顺世",
            hshunshi_info: "准备阶段开始时，或当你于回合外受到伤害后，你可将一张牌交给一名不为伤害来源的其他角色并获得如下效果直到你的回合结束：摸牌阶段的额定摸牌数+1，使用【杀】的次数上限+1，手牌上限+1。",
            hkangge: "抗歌",
            hkangge_info: "你的第一个回合开始时，选择一名其他角色，该角色每次于其回合外得到牌后，你摸等量的牌（每回合至多摸三张）；其进入濒死状态时，你可令其回复体力至1点（每轮限一次）。该角色死亡时，你弃置所有牌并失去1点体力。",
            hjielie: "节烈",
            hjielie_info: "当你受到除自己和“抗歌”角色以外的角色造成的伤害时，你可以防止此伤害并选择一种花色，然后你失去X点体力，令“抗歌”角色从弃牌堆中随机获得X张此花色的牌（X为伤害值）。",
            hzexing: "择行",
            hzexing_info: "出牌阶段限一次，你可展示一张牌并选择一名其他角色，令其选择一项：1.你观看其手牌并获得两张与展示牌花色不同的牌，然后其获得展示牌；2.其失去1点体力，然后你可重新选择一名其他角色并重复此流程（本回合每名角色限一次）。",
            htt_zhiyi: "知意",
            htt_zhiyi_info: "每回合限一次，当你获得牌后或其他角色获得你的牌后，若你手牌中有其他此颜色的牌，你可令一名角色摸一张牌。",
            holpingyuan: "平垣",
            holpingyuan_info: "游戏开始时或回合开始时，若你的装备区没有【霹雳车】，你可将其置于装备区（顶替原装备）并摸一张牌；若你的装备区有【霹雳车】，你可移动之或视为使用一张【杀】。",
            holliaoyi: "料意",
            holliaoyi_info: "当前回合角色本回合首次对你使用牌时，你可以选择一项：1.摸一张牌；2.令此牌对你无效。然后你不能再对其发动此技能。",
            hpiliche: "霹雳车",
            hpiliche_info: "你对其他角色造成伤害后，你可以弃置其区域内的一张牌。此牌进入非装备区时，销毁之。",
            holbiguo: "愎果",
            holbiguo_info: "摸牌阶段结束时，你可弃置一张牌，改为从牌堆中展示并获得每个类型的牌各一张。然后你本回合成为牌的目标后，你可以与一名其他角色拼点，没赢的角色本回合不能使用或打出与双方拼点牌类型相同的牌。",
            holdouyu: "斗誉",
            holdouyu_info: "你的拼点牌亮出前，你可以与对方交换拼点牌，若你赢，你摸两张牌。",
            holjiyun: "集运",
            holjiyun_effect: "集运",
            holjiyun_info: "①游戏开始时，你将牌堆中三张类别不同的牌称为「粮」置于你的武将牌上。②准备阶段，你可令至多X名角色各摸一张牌（X为你拥有的「粮」数且至少为1），这些角色使用其因此获得的牌结算完成后，若你拥有的「粮」数小于3，则你将此牌对应的实体牌称为「粮」置于你的武将牌上。",
            holshuliang: "输粮",
            holshuliang_info: "①每回合限一次，你可使用或打出一张「粮」。②结束阶段，你可将任意「粮」交给至多等量角色。",
            holshutong: "束统",
            holshutong_info: "锁定技，你使用一张牌指定目标后，本回合你与目标角色使用的下一张牌不能为此花色。若目标角色均与你体力值相同，你摸一张牌。",
            holzhijie: "直节",
            holzhijie_info: "锁定技，每回合结束时，若你此回合使用或打出过牌，且你成为过牌的目标，你对攻击范围内的一名角色造成1点伤害。",
            holsaying: "飒影",
            holsaying_info: "出牌阶段开始时，你可以获得一名其他角色区域里一张牌，然后若你在其攻击范围内，其可对你使用一张【杀】；若你不在其攻击范围内，本轮你与其视为在对方的攻击范围内。",
            holtongxin: "恫心",
            holtongxin_info: "每回合各限一次，你造成或受到伤害后，可弃置受伤角色X+1张牌并对伤害来源造成1点伤害（X为受伤角色已损失体力值），然后你获得其中的【杀】且你使用这些牌无次数限制。",
            holzongluan: "纵乱",
            holzongluan_info: "准备阶段，你可以选择一名角色，其视为使用一张可以指定攻击范围内任意名角色的【杀】，然后你弃置X张牌（X为以此法受到伤害的角色数）。",
            holzhaohuo: "招祸",
            holzhaohuo_info: "锁定技，其他角色于你的回合内首次受到伤害后，其须交给你一张手牌，你本回合不能使用或打出这些牌，且这些牌本回合不计入手牌上限。",
            holwenren: "温仁",
            holwenren_info: "出牌阶段限一次，你可以选择任意名角色，其每满足一项便摸一张牌：1.没有手牌；2.手牌数小于等于你。",
            holshuzi: "束辎",
            holshuzi_info: "出牌阶段限一次，你可以交给一名其他角色两张牌，然后其交给你一张手牌，若你交给其的牌包含其交给你的牌的牌名，则你可以选择一项：①对其造成1点伤害；②将场上一张牌移动至其对应区域。",
            holkuangshou: "恇守",
            holkuangshou_info: "锁定技，当你受到伤害后，你摸三张牌，然后弃置X张牌（X为本回合受到过伤害的角色数）。",
            
            
            hleiluan: "累卵",
            hleiluan_info: "你可以将X张牌当一张你本轮未使用过的基本牌使用（X为已连环的角色数且至少为1）。若你以此法失去最后的手牌，你摸两张牌，从本回合弃牌堆中获得一张普通锦囊牌，然后此技能失效，直到你下次受到伤害后。",
            hfuchao: "覆巢",
            hfuchao_info: "锁定技，你使用基本牌后，当前回合角色进入连环状态。每轮结束时，你与已连环的角色各摸一张牌，然后已连环的角色弃置X张牌（X为已连环的角色数且至少为1）。",
            holzuolian: "佐练",
            holzuolian_tag: "展示牌",
            holzuolian_info: "出牌阶段限一次，你可以选择至多X名有手牌的角色（X为你的体力值），你随机展示这些角色的各一张手牌，然后你可以令这些角色依次将展示牌与牌堆和弃牌堆中的属性【杀】进行交换。",
            holjingzhou: "精舟",
            holjingzhou_info: "当你受到伤害时，你可以选择至多X名角色（X为你的体力值）这些角色中处于/未处于连环状态的角色重置/横置武将牌。",
            holjieyan: "节言",
            holjieyan_info: "一名角色一次性失去了恰好两张手牌后，你可以与其从牌堆两端各摸一张牌并展示，若花色不同，此技能本回合失效。",
            holjinghua: "镜花",
            holjinghua_info: "锁定技，每轮开始时，你摸两张牌。回合开始时，你将“镜花”牌置于牌堆底。",
            holshuiyue: "水月",
            holshuiyue_info: "锁定技，回合结束时，你摸两张牌。每轮结束时，你将“水月”牌置于牌堆顶。",
            holderu: "德辱",
            holderu_info: "出牌阶段限一次，你可以猜测一名其他角色手牌中的基本牌牌名，若你:有猜对，你回复1点体力;有猜错，随机获得其一张基本牌:全部猜对，你将手牌摸至体力值。",
            hollinjie: "临节",
            hollinjie_info: "锁定技，你受到伤害后，来源弃置一张手牌，若为【杀】，你摸一张牌。",
            holcangxin: "藏心",
            holcangxin_info: "锁定技。①当你每回合第一次受到伤害时，你观看牌堆底的三张牌并弃置其中任意张牌，然后此伤害-X。②摸牌阶段开始时，你展示牌堆底的三张牌，然后摸X张牌（X为其中红桃牌的数量）。",
            holrunwei: "润微",
            holrunwei_info: "一名角色的弃牌阶段开始时，若其已受伤，则你可以选择一项：①令其弃置一张牌，其本回合手牌上限+1；②令其摸一张牌，其本回合手牌上限-1。",
            "#holchunhui1": "翩翩蝶儿舞流连，缓缓上云间。",
            "#holchunhui2": "渺渺涟漪一圈点，摇漾春如线。",
            "#holxiasheng1": "小池消长夏，撷莲一朵劝何郎。",
            "#holxiasheng2": "茉莉逢初夏，架上荼蘼未了春。",
            "#holqiumu1": "断井残垣，良辰美景奈何天。",
            "#holqiumu2": "朝飞暮卷，顾盼只道韶光贱。",
            "#hh_caojinyu:die": "伤春怯夏悲秋意，何郎却不怜人。",
            "#holhexu1": "和风拂汉柳，细雨润未央。",
            "#holhexu2": "妾心若春水，潺潺解君忧。",
            "#holzeguang1": "且行且过，深宫之内亦有暖阳。",
            "#holzeguang2": "执灯映寒雪，长夜虽漫，可待春晖。",
            "#holchengen1": "承恩长乐不觉久，惟愿君王万载长。",
            "#holchengen2": "妾非皎月，但为萤火，与君共明晦。",
            "#hh_dongguiren:die": "汉之广矣，不可泳思。",
            "#hyimou": "绍因权专利，久必生变，不若屯军以观。",
            "#htwmutao1": "董贼暴乱，天下定当奋节讨之！",
            "#htwmutao2": "募州郡义士，讨祸国逆贼！",
            "#htwyimou1": "今畜士众之力，据其要害，贼可破之。",
            "#htwyimou2": "泰然若定，攻敌自溃！",
            "#hh_baoxin:die": "区区黄巾流寇，如何挡我？呃啊……",
            "#holkuangxin1": "汉庭之上，皆为窃天之贼！",
            "#holkuangxin2": "黄天之下，再无饥寒之祸。",
            "#holleishi1": "雷芒裂苍穹，群山已撼，试问谁能挡！",
            "#holleishi2": "天公降怒，雷光闪处，万物皆夷灭！",
            "#hh_zhangmancheng:die": "逡巡不前者，杀！",
            "#ext:hh_sp/htwmutao1":"董贼暴乱，天下定当奋节讨之！",
            "#ext:hh_sp/htwmutao2":"募州郡义士，讨祸国逆贼！",
            "#ext:hh_sp/htwyimou1":"今畜士众之力，据其要害，贼可破之。",
            "#ext:hh_sp/hyimou":"绍因权专利，久必生变，不若屯军以观。",
            "#hyimou1":"今畜士众之力，据其要害，贼可破之。",
            "#ext:hh_sp/hyimou1":"今畜士众之力，据其要害，贼可破之。",
            "#hyimou2":"绍因权专利，久必生变，不若屯军以观。",
            "#ext:hh_sp/hyimou2":"绍因权专利，久必生变，不若屯军以观。",
            "#hshiyuan1": "感怀诗于前，绝怨赋于后。",
            "#hshiyuan2": "汉宫楚歌起，四面无援矣。",
            "#hdushi1": "孤无病，此药无需服。",
            "#hdushi2": "辟恶之毒，为最毒。",
            "#ext:hh_sp/hshiyuan1":"感怀诗于前，绝怨赋于后。",
            "#ext:hh_sp/hshiyuan2":"汉宫楚歌起，四面无援矣。",
            "#ext:hh_sp/hdushi1":"孤无病，此药无需服。",
            "#ext:hh_sp/hdushi2":"辟恶之毒，为最毒。",
            "#hh_liubian:die": "侯非侯，王非王……",
            "#hcslilu1": "乱狱滋丰，以礼赂之。",
            "#hcslilu2": "微薄之礼，聊表敬意！",
            "#hcsyizheng1": "玉树盈阶，望子成龙！",
            "#hcsyizheng2": "择善者，翊赞季兴。",
            "#ext:hh_sp/hcslilu1":"乱狱滋丰，以礼赂之。",
            "#ext:hh_sp/hcslilu2":"微薄之礼，聊表敬意！",
            "#ext:hh_sp/hcsyizheng1":"玉树盈阶，望子成龙！",
            "#ext:hh_sp/hcsyizheng2":"择善者，翊赞季兴。",
            "#hh_caosong:die": "孟德，勿忘汝父之仇！",
            "#hyise1": "明丽端庄，双瞳剪水。",
            "#hyise2": "姿色天然，貌若桃李。",
            "#hshunshi1": "顺应时运，得保安康。",
            "#hshunshi2": "随遇而安，宠辱不惊。",
            "#ext:hh_sp/hyise1":"明丽端庄，双瞳剪水。",
            "#ext:hh_sp/hyise2":"姿色天然，貌若桃李。",
            "#ext:hh_sp/hshunshi1":"顺应时运，得保安康。",
            "#ext:hh_sp/hshunshi2":"随遇而安，宠辱不惊。",
            "#hh_dufuren:die": "往事云烟，去日苦多……",
            "#hkangge1": "慷慨悲歌，以抗凶逆。",
            "#hkangge2": "忧惶昼夜，抗之以歌。",
            "#hjielie1": "节烈之妇，从一而终也！",
            "#hjielie2": "清闲贞静，守节整齐。",
            "#ext:hh_sp/hkangge1":"慷慨悲歌，以抗凶逆。",
            "#ext:hh_sp/hkangge2":"忧惶昼夜，抗之以歌。",
            "#ext:hh_sp/hjielie1":"节烈之妇，从一而终也！",
            "#ext:hh_sp/hjielie2":"清闲贞静，守节整齐。",
            "#hh_tangji:die": "皇天崩兮后土颓……",
            "#holpingyuan1": "发石为锋，夷平敌军土山！",
            "#holpingyuan2": "献此奇械，山石壁垒何足惧。",
            "#holliaoyi1": "君之所谋，吾已了然于胸。",
            "#holliaoyi2": "徒劳之举，吾早有应对之策。",
            "#ext:hh_sp/holpingyuan1":"发石为锋，夷平敌军土山！",
            "#ext:hh_sp/holpingyuan2":"献此奇械，山石壁垒何足惧。",
            "#ext:hh_sp/holliaoyi1":"君之所谋，吾已了然于胸。",
            "#ext:hh_sp/holliaoyi2":"徒劳之举，吾早有应对之策。",
            "#hh_liuye:die": "料尽天下事，难料吾之归途……",
            "#holbiguo1": "三军号令皆自我出，莫要再来置喙！",
            "#holbiguo2": "黄河奔流入海，未假外力！",
            "#holdouyu1": "安静如斯？嗯，必是腹诽！",
            "#holdouyu2": "胜则叹，败则喜，你是何居心？",
            "#ext:hh_sp/holbiguo1":"三军号令皆自我出，莫要再来置喙！",
            "#ext:hh_sp/holbiguo2":"黄河奔流入海，未假外力！",
            "#ext:hh_sp/holdouyu1":"安静如斯？嗯，必是腹诽！",
            "#ext:hh_sp/holdouyu2":"胜则叹，败则喜，你是何居心？",
            "#hh_pangji:die": "兵马之意不从我出，无罪，无罪！",
            "#holjiyun1": "父督永安险，儿护粮秣安。",
            "#holjiyun2": "明修江州仓，暗筑剑阁道。",
            "#holshuliang1": "三军征伐在前，吾等勠力于后。",
            "#holshuliang2": "不求史册载吾名，但记此粮抵阴平。",
            "#ext:hh_sp/holjiyun1":"父督永安险，儿护粮秣安。",
            "#ext:hh_sp/holjiyun2":"明修江州仓，暗筑剑阁道。",
            "#ext:hh_sp/holshuliang1":"三军征伐在前，吾等勠力于后。",
            "#ext:hh_sp/holshuliang2":"不求史册载吾名，但记此粮抵阴平。",
            "#hh_lifeng:die": "惟望否可复通，逝可复还。",
            "#holshutong1": "宜循春秋之义，秉承正统。",
            "#holshutong2": "整束古仁人之礼，统饬今世。",
            "#holzhijie1": "今邦国殄瘁，唯世子慎以行正。",
            "#holzhijie2": "校计甲兵，不问风俗，真大负众望！",
            "#ext:hh_sp/holshutong1":"宜循春秋之义，秉承正统。",
            "#ext:hh_sp/holshutong2":"整束古仁人之礼，统饬今世。",
            "#ext:hh_sp/holzhijie1":"今邦国殄瘁，唯世子慎以行正。",
            "#ext:hh_sp/holzhijie2":"校计甲兵，不问风俗，真大负众望！",
            "#hh_cuiyan:die": "时乎时乎，会当有变时……",
            "#holsaying1": "残影过处，唯余霜刃映血！",
            "#holsaying2": "箭雨未至影先行，破阵犹似过惊鸿。",
            "#holtongxin1": "三军胆裂非因剑，一念慑魂自威仪！",
            "#holtongxin2": "战鼓未擂心先乱，何不卸甲拜红妆？",
            "#ext:hh_sp/holsaying1":"残影过处，唯余霜刃映血！",
            "#ext:hh_sp/holsaying2":"箭雨未至影先行，破阵犹似过惊鸿。",
            "#ext:hh_sp/holtongxin1":"三军胆裂非因剑，一念慑魂自威仪！",
            "#ext:hh_sp/holtongxin2":"战鼓未擂心先乱，何不卸甲拜红妆？",
            "#hh_sunyuan:die": "此月，曾照闺中……",
            "#holzongluan1": "曹家车骑入徐，沿途卫所当便宜行事。",
            "#holzongluan2": "张闿何在，速去将曹老太爷礼送出境。",
            "#holwenren1": "徐州地方千里，足壮玄德羽翼。",
            "#holwenren2": "自古举贤以仁，玄德当仁不让。",
            "#holzhaohuo1": "曹军如狼似虎，我徐州百姓何辜！",
            "#holzhaohuo2": "这是那张闿所为，与我陶谦有何干系！",
            "#ext:hh_sp/holzongluan1":"曹家车骑入徐，沿途卫所当便宜行事。",
            "#ext:hh_sp/holzongluan2":"张闿何在，速去将曹老太爷礼送出境。",
            "#ext:hh_sp/holwenren1":"徐州地方千里，足壮玄德羽翼。",
            "#ext:hh_sp/holwenren2":"自古举贤以仁，玄德当仁不让。",
            "#ext:hh_sp/holzhaohuo1":"曹军如狼似虎，我徐州百姓何辜！",
            "#ext:hh_sp/holzhaohuo2":"这是那张闿所为，与我陶谦有何干系！",
            "#hh_taoqian:die": "玄德，徐州就交给你了。",
            "#holshuzi1": "本初啊，冀州虽大，却也没有余粮！",
            "#holshuzi2": "不是韩某小气，是实在没有一粒米了。",
            "#holkuangshou1": "常言道以和为贵，打打杀杀作甚？",
            "#holkuangshou2": "诸位都是体面人，不可妄动刀兵。",
            
            
            "#ext:hh_sp/holshuzi1":"本初啊，冀州虽大，却也没有余粮！",
            "#ext:hh_sp/holshuzi2":"不是韩某小气，是实在没有一粒米了。",
            "#ext:hh_sp/holkuangshou1":"常言道以和为贵，打打杀杀作甚？",
            "#ext:hh_sp/holkuangshou2":"诸位都是体面人，不可妄动刀兵。",
            
            
            "#hh_hanfu:die": "本初，我可是请你吃过饭的！",
            "#hleiluan1": "安有巢毁而卵不破乎！",
            "#hleiluan2": "抱木渡河，木既沉，渡者何谈生。",
            "#hfuchao1": "曹公视我父为仇雠，家门风雨飘摇。",
            "#hfuchao2": "你我如卵相累，恐坠顽石之中。",
            "#ext:hh_sp/hleiluan1":"安有巢毁而卵不破乎！",
            "#ext:hh_sp/hleiluan2":"抱木渡河，木既沉，渡者何谈生。",
            "#ext:hh_sp/hfuchao1":"曹公视我父为仇雠，家门风雨飘摇。",
            "#ext:hh_sp/hfuchao2":"你我如卵相累，恐坠顽石之中。",
            "#hh_kongshu:die": "若死者有知，得见父母，岂非至愿……",
            "#holjingzhou1": "艨艟连江，敌必不战自退。",
            "#holjingzhou2": "精舟锐进，直捣孙家老巢。",
            "#holzuolian1": "有我操练水军，曹公大可放心！",
            "#holzuolian2": "好！儿郎们很有精神！",
            "#ext:hh_sp/holjingzhou1":"艨艟连江，敌必不战自退。",
            "#ext:hh_sp/holjingzhou2":"精舟锐进，直捣孙家老巢。",
            "#ext:hh_sp/holzuolian1":"有我操练水军，曹公大可放心！",
            "#ext:hh_sp/holzuolian2":"好！儿郎们很有精神！",
            "#hh_caimao:die": "丞相，末将忠心耿耿呀……",
            "#holjieyan1": "父高居殿陛，德当配其位。",
            "#holjieyan2": "君子慎行，阿耶固君子，应有所不为。",
            "#holjinghua1": "白驹失蹄，踏断谁家黄花？",
            "#holjinghua2": "镜中花败，万般皆是虚影。",
            "#holshuiyue1": "灵犀失乌角，奔于野，触山壁。",
            "#holshuiyue2": "水中捧明月，月碎万点星光。",
            "#ext:hh_sp/holjieyan1":"父高居殿陛，德当配其位。",
            "#ext:hh_sp/holjieyan2":"君子慎行，阿耶固君子，应有所不为。",
            "#ext:hh_sp/holjinghua1":"白驹失蹄，踏断谁家黄花？",
            "#ext:hh_sp/holjinghua2":"镜中花败，万般皆是虚影。",
            "#ext:hh_sp/holshuiyue1":"灵犀失乌角，奔于野，触山壁。",
            "#ext:hh_sp/holshuiyue2":"水中捧明月，月碎万点星光。",
            "#hh_yuanji:die": "空捧冰心抱玉壶。",
            "#holderu1": "涣去他处，复骂将军，可乎?",
            "#holderu2": "我闻唯德可以辱人，不闻以骂。",
            "#hollinjie1": "人不怯于勇，亦不患于凶。",
            "#hollinjie2": "生义不可得兼，舍生而取义者也。",
            "#ext:hh_sp/holderu1":"涣去他处，复骂将军，可乎?",
            "#ext:hh_sp/holderu2":"我闻唯德可以辱人，不闻以骂。",
            "#ext:hh_sp/hollinjie1":"人不怯于勇，亦不患于凶。",
            "#ext:hh_sp/hollinjie2":"生义不可得兼，舍生而取义者也。",
            "#hh_yuanhuan:die": "乱世无礼，亦无义。",
            "#holrunwei1": "流水不言，泽德万物。",
            "#holrunwei2": "生如春雨，润物无声。",
            "#holcangxin1": "世间百味，品在唇而味在心。",
            "#holcangxin2": "我藏风雨于心，故而衣不沾雨。",
            "#ext:hh_sp/holrunwei1":"流水不言，泽德万物。",
            "#ext:hh_sp/holrunwei2":"生如春雨，润物无声。",
            "#ext:hh_sp/holcangxin1":"世间百味，品在唇而味在心。",
            "#ext:hh_sp/holcangxin2":"我藏风雨于心，故而衣不沾雨。",
            "#hh_luyusheng:die": "郁生既为张妇，誓不再许！",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_hejin.jpg","hh_caoshuang.jpg","h_zhangxingcai.jpg","h_maliang.jpg","h_zhugeguo.jpg","h_zhangbao.jpg","h_caohong.jpg","h_mazhong.jpg","h_zhugejin.jpg","h_yuantanyuanshang.jpg","h_panfeng.jpg","h_niujin.jpg","h_cangang.jpg","h_fuwan.jpg","h_mayunlu.jpg","h_mizhu.jpg","h_yanbaihu.jpg","h_simalang.jpg","h_guanyinping.jpg","h_dongbai.jpg","h_wluzhi.jpg","hh_peixiu.jpg","hh_peixiu.mp3","hh_caojinyu.jpg","hh_caojinyu.mp3","hh_dongguiren.jpg","hh_dongguiren.mp3","hh_baoxin.jpg","hh_baoxin.mp3","hh_zhangmancheng.jpg","hh_zhangmancheng.mp3","hh_liubian.jpg","hh_liubian.mp3","hh_caosong.jpg","hh_caosong.mp3","hh_dufuren.jpg","hh_dufuren.mp3","hh_tangji.jpg","hh_tangji.mp3","hh_tangtang.png","hh_liuye.jpg","hh_liuye.mp3","hh_pangji.jpg","hh_pangji.mp3","hh_lifeng.jpg","hh_lifeng.mp3","hh_cuiyan.jpg","hh_cuiyan.mp3","hh_sunyuan.jpg","hh_sunyuan.mp3","hh_taoqian.jpg","hh_taoqian.mp3","hh_hanfu.jpg","hh_hanfu.mp3","hh_kongshu.jpg","hh_kongshu.mp3","hh_caimao.jpg","hh_caimao.mp3","hh_yuanji.jpg","hh_yuanji.mp3","hh_yuanhuan.jpg","hh_yuanhuan.mp3","hh_luyusheng.jpg","hh_luyusheng.mp3"],"card":["hxuwangzhimian.png"],"skill":["holremaozhu1.mp3","holremaozhu2.mp3","holrejinlan1.mp3","holrejinlan2.mp3","holcaifeng1.mp3","holcaifeng2.mp3","holchunhui1.mp3","holchunhui2.mp3","holxiasheng1.mp3","holxiasheng2.mp3","holqiumu1.mp3","holqiumu2.mp3","holhexu1.mp3","holhexu2.mp3","holzeguang1.mp3","holzeguang2.mp3","holchengen1.mp3","holchengen2.mp3","htwmutao1.mp3","htwmutao2.mp3","htwyimou1.mp3","htwyimou2.mp3","holkuangxin1.mp3","holkuangxin2.mp3","holleishi1.mp3","holleishi2.mp3","hyimou1.mp3","hyimou2.mp3","hshiyuan1.mp3","hshiyuan2.mp3","hdushi1.mp3","hdushi2.mp3","hcslilu1.mp3","hcslilu2.mp3","hcsyizheng1.mp3","hcsyizheng2.mp3","hyise1.mp3","hyise2.mp3","hshunshi1.mp3","hshunshi2.mp3","hkangge1.mp3","hkangge2.mp3","hjielie1.mp3","hjielie2.mp3","holpingyuan1.mp3","holpingyuan2.mp3","holliaoyi1.mp3","holliaoyi2.mp3","holbiguo1.mp3","holbiguo2.mp3","holdouyu1.mp3","holdouyu2.mp3","holjiyun1.mp3","holjiyun2.mp3","holshuliang1.mp3","holshuliang2.mp3","holshutong1.mp3","holshutong2.mp3","holzhijie1.mp3","holzhijie2.mp3","holsaying1.mp3","holsaying2.mp3","holtongxin1.mp3","holtongxin2.mp3","holzongluan1.mp3","holzongluan2.mp3","holwenren1.mp3","holwenren2.mp3","holzhaohuo1.mp3","holzhaohuo2.mp3","holshuzi1.mp3","holshuzi2.mp3","holkuangshou1.mp3","holkuangshou2.mp3","hleiluan1.mp3","hleiluan2.mp3","hfuchao1.mp3","hfuchao2.mp3","holzuolian1.mp3","holzuolian2.mp3","holjingzhou1.mp3","holjingzhou2.mp3","holjieyan1.mp3","holjieyan2.mp3","holjinghua1.mp3","holjinghua2.mp3","holshuiyue1.mp3","holshuiyue2.mp3","holderu1.mp3","holderu2.mp3","hollinjie1.mp3","hollinjie2.mp3","holcangxin1.mp3","holcangxin2.mp3","holrunwei1.mp3","holrunwei2.mp3"]}}})