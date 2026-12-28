game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_晋",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_yanghuiyu":["female","jin",3,["h_huirong","h_ciwei","h_caiyuan"],["hiddenSkill"]],
            "h_wangyuanji":["female","jin",3,["h_qianchong","h_yanxi"],[]],
            "h_zhongyan":["female","jin",3,["hguangu","hxiaoyong","h_yifa"],[]],
            "h_zhanghua":["male","jin",3,["hbihun","hchuanwu","hjianhe"],[]],
            "h_duyu": ["male", "jin", 4, ["hsanchen", "hzhaotao"]],
            "h_yanghu": ["male", "jin", 4, ["hhuaiyuan", "hchongxin", "hdezhang"]],
            "h_simashi": ["male", "jin", "3/4", ["htaoyin", "hyimie", "hruilve", "htairan"], ["hiddenSkill", "zhu", "name:司马|师"]],
            "h_simazhao": ["male", "jin", 3, ["htuishi", "hzhaoran", "hdaigong", "hchengwu"], ["zhu", "hiddenSkill", "name:司马|昭"]],
            "hh_zuofen":["female","jin",3,["hzhaosong","hlisi"],[]],
            "hh_yangzhi":["female","jin",3,["hxinwanyi","hmaihuo"],["clan:弘农杨氏"]],
            "hh_yangyan":["female","jin",3,["hxinxuanbei","hxianwan"],["clan:弘农杨氏"]],
            "hh_jin_jiachong":["male","jin",3,["hxiongshu","hjianhui"],[]],
        },
        translate:{
            "h_yanghuiyu":"羊徽瑜",
            "h_wangyuanji":"王元姬",
            "h_zhongyan":"钟琰",
            "h_zhanghua":"张华",
            "h_duyu": "杜预",
            "h_yanghu": "羊祜",
            "h_simashi": "司马师",
            "h_simazhao": "司马昭",
            "hh_zuofen":"左棻",
            "hh_yangzhi":"杨芷",
            "hh_yangyan":"杨艳",
            "hh_jin_jiachong":"晋贾充",
        },
    },
    card:{
        card:{
        },
        translate:{
        },
        list:[],
    },
    skill:{
        skill:{
hdaigong: {
        usable: 1,
        audio: 2,
        trigger: {
            player: "damageBegin4",
        },
        filter: function (event, player) {
            return event.source != undefined && player.countCards("h") > 0;
        },
        content: function () {
            "step 0";
            player.showHandcards();
            "step 1";
            var cards = player.getCards("h");
            var suits = [];
            for (var i = 0; i < cards.length; i++) {
                suits.add(get.suit(cards[i]));
            }
            trigger.source
                .chooseCard("he", "交给" + get.translation(player) + "一张满足条件的牌，否则防止此伤害。", function (card) {
                    return !_status.event.suits.includes(get.suit(card));
                })
                .set("suits", suits).ai = function (card) {
                var player = _status.event.player;
                var target = _status.event.getParent("hdaigong").player;
                if (get.damageEffect(target, player, player) > 0) return 6.5 - get.value(card);
                return 0;
            };
            "step 2";
            if (result.bool) {
                trigger.source.give(result.cards, player, true);
            } else trigger.cancel();
        },
    },
            hzhaoran: {
        audio: 2,
        trigger: { player: "phaseUseBegin" },
        preHidden: true,
        content: function () {
            player.addTempSkill("hzhaoran2", "phaseUseAfter");
            var cards = player.getCards("h");
            if (cards.length > 0) player.addShownCards(cards, "visible_zhaoran");
        },
    },
    hzhaoran2: {
        audio: "hzhaoran",
        group: "hzhaoran3",
        init: (player, skill) => {
            if (!player.storage[skill]) player.storage[skill] = [];
        },
        onremove: true,
        trigger: {
            player: "loseAfter",
            global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
        },
        forced: true,
        charlotte: true,
        popup: false,
        filter: function (event, player, name) {
            if (name == "gainBegin") return true;
            var evt = event.getl(player);
            if (!evt || !evt.hs || !evt.hs.length) return false;
            var list = player.getStorage("hzhaoran2");
            for (var i of evt.hs) {
                var suit = get.suit(i, player);
                if (!list.includes(suit) && !player.countCards("h", { suit: suit })) return true;
            }
            return false;
        },
        content: function () {
            "step 0";
            if (trigger.delay === false) game.delayx();
            "step 1";
            var list = [];
            var suits = get.copy(player.storage.hzhaoran2);
            suits.addArray(
                player.getCards("h").map(function (card) {
                    return get.suit(card);
                })
            );
            var evt = trigger.getl(player);
            for (var i of evt.hs) {
                var suit = get.suit(i, player);
                if (!suits.includes(suit)) list.add(suit);
            }
            event.count = list.length;
            player.markAuto("hzhaoran2", list);
            "step 1";
            event.count--;
            var filterTarget = function (card, player, target) {
                return target != player && target.countDiscardableCards(player, "he") > 0;
            };
            if (
                !game.hasPlayer(function (current) {
                    return filterTarget(null, player, current);
                })
            )
                event._result = { bool: false };
            else
                player.chooseTarget(filterTarget, "弃置一名其他角色的一张牌或摸一张牌").set("ai", function (target) {
                    var att = get.attitude(player, target);
                    if (att >= 0) return 0;
                    if (
                        target.countCards("he", function (card) {
                            return get.value(card) > 5;
                        })
                    )
                        return -att;
                    return 0;
                });
            "step 2";
            if (!result.bool) {
                player.logSkill("hzhaoran2");
                player.draw();
            } else {
                var target = result.targets[0];
                player.logSkill("hzhaoran2", target);
                player.discardPlayerCard(target, true, "he");
            }
            if (event.count > 0) event.goto(1);
        },
        intro: {
            content: "已因$牌触发过效果",
        },
    },
    hzhaoran3: {
        trigger: { player: ["phaseUseEnd", "gainBegin"] },
        forced: true,
        charlotte: true,
        firstDo: true,
        silent: true,
        content: function () {
            if (event.triggername == "gainBegin") {
                trigger.gaintag.add("visible_zhaoran");
            } else {
                player.hideShownCards(player.getCards("h"), "visible_zhaoran");
            }
        },
    },
    hchengwu: {
        audio: 2,
        zhuSkill: true,
        mod: {
            inRange: function (from, to) {
                if (!from.hasZhuSkill("hchengwu") || from._hchengwu) return;
                from._hchengwu = true;
                var bool = game.hasPlayer(function (current) {
                    return current != from && current != to && current.group == "jin" && from.hasZhuSkill("hchengwu", current) && current.inRange(to);
                });
                delete from._hchengwu;
                if (bool) return true;
            },
        },
    },
            htuishi: {
        audio: 2,
        trigger: { player: "showCharacterAfter" },
        forced: true,
        locked: false,
        hiddenSkill: true,
        filter: function (event, player) {
            var target = _status.currentPhase;
            return player != target && target && target.isAlive() && event.toShow?.some(i => get.character(i).skills?.includes("htuishi"));
        },
        content: function () {
            player.addTempSkill("htuishi2");
        },
    },
    htuishi2: {
        trigger: { global: "phaseEnd" },
        direct: true,
        charlotte: true,
        filter: function (event, player) {
            var target = _status.currentPhase;
            return (
                target != player &&
                target &&
                target.isAlive() &&
                game.hasPlayer(function (current) {
                    return current != target && target.inRange(current);
                })
            );
        },
        content: function () {
            "step 0";
            var target = _status.currentPhase;
            event.target = target;
            player
                .chooseTarget(get.prompt2("htuishi", event.target), function (card, player, target) {
                    var source = _status.event.source;
                    return source != target && source.inRange(target);
                })
                .set("source", target)
                .set("goon", get.damageEffect(target, player, player) > 0)
                .set("ai", function (target) {
                    if (!_status.event.goon) return 0;
                    var evt = _status.event;
                    return get.effect(target, { name: "sha" }, evt.source, evt.player);
                });
            "step 1";
            if (result.bool) {
                event.target2 = result.targets[0];
                player.logSkill("htuishi");
                player.line2([target, event.target2]);
                game.delayx();
            } else event.finish();
            "step 2";
            target.chooseToUse({
                preTarget: event.target2,
                prompt: "请对" + get.translation(event.target2) + "使用一张【杀】，或受到来自" + get.translation(player) + "的1点伤害",
                filterCard: function (card, player) {
                    return get.name(card) == "sha" && lib.filter.filterCard.apply(this, arguments);
                },
                filterTarget: function (card, player, target) {
                    return target == _status.event.preTarget && lib.filter.filterTarget.apply(this, arguments);
                },
                addCount: false,
            });
            "step 3";
            if (!result.bool) target.damage();
        },
    },
            htaoyin: {
        audio: 2,
        trigger: { player: "showCharacterAfter" },
        hiddenSkill: true,
        logTarget: function () {
            return _status.currentPhase;
        },
        filter: function (event, player) {
            var target = _status.currentPhase;
            return player != target && target && target.isAlive() && event.toShow?.some(i => get.character(i).skills?.includes("htaoyin"));
        },
        check: function (event, player) {
            return get.attitude(player, _status.currentPhase) < 0;
        },
        content: function () {
            _status.currentPhase.addTempSkill("htaoyin2");
            _status.currentPhase.addMark("htaoyin2", 2, false);
        },
        ai: {
            expose: 0.2,
        },
    },
    htaoyin2: {
        onremove: true,
        charlotte: true,
        intro: {
            content: "手牌上限-#",
        },
        mod: {
            maxHandcard: function (player, num) {
                return num - player.countMark("htaoyin2");
            },
        },
    },
    hyimie: {
        audio: 2,
        usable: 1,
        preHidden: true,
        trigger: { source: "damageBegin1" },
        filter: function (event, player) {
            return player != event.player && event.num < event.player.hp;
        },
        check: function (event, player) {
            if (event.player.hasSkillTag("nodamage")) return false;
            let tj = player.countCards("hs", function (card) {
                    return get.name(card) === "tao" || get.name(card) === "jiu";
                }),
                att = get.attitude(_status.event.player, event.player),
                eff = get.damageEffect(event.player, player, _status.event.player, get.natureList(event)),
                fd = event.player.hasSkillTag("filterDamage", null, {
                    player: player,
                    card: event.card,
                }),
                hp = player.hp + tj;
            if (player.storage.htairan2) hp -= player.storage.htairan2;
            if (eff <= 0 || fd || att >= -2 || Math.abs(hp) <= 1) return false;
            if (hp > 2 || (eff > 0 && event.player.isLinked() && event.hasNature())) return true;
            return !event.player.countCards("hs") || (event.player.hp > 2 * event.num && !event.player.hasSkillTag("maixie"));
        },
        logTarget: "player",
        content: function () {
            player.loseHp();
            trigger.player.addTempSkill("hyimie2");
            trigger.hyimie_num = trigger.player.hp - trigger.num;
            trigger.num = trigger.player.hp;
        },
        ai: {
            damageBonus: true,
            skillTagFilter: function (player, tag, arg) {
                return arg && arg.target && arg.target.hp > 1 && player.hp > 1 && get.attitude(player, arg.target) < -2;
            },
        },
    },
    hyimie2: {
        trigger: { player: "damageEnd" },
        forced: true,
        popup: false,
        charlotte: true,
        filter: function (event, player) {
            return typeof event.hyimie_num == "number";
        },
        content: function () {
            player.recover(trigger.hyimie_num);
        },
    },
    hruilve: {
        unique: true,
        audio: 2,
        global: "hruilve2",
        zhuSkill: true,
    },
    hruilve2: {
        enable: "phaseUse",
        discard: false,
        lose: false,
        delay: false,
        line: true,
        log: false,
        prepare: function (cards, player, targets) {
            targets[0].logSkill("hruilve");
        },
        prompt: function () {
            var player = _status.event.player;
            var list = game.filterPlayer(function (target) {
                return target != player && target.hasZhuSkill("hruilve", player);
            });
            var str = "将一张具有伤害标签的基本牌或锦囊牌交给" + get.translation(list);
            if (list.length > 1) str += "中的一人";
            return str;
        },
        filter: function (event, player) {
            if (player.group != "jin") return false;
            if (player.countCards("h", lib.skill.hruilve2.filterCard) == 0) return false;
            return game.hasPlayer(function (target) {
                return target != player && target.hasZhuSkill("hruilve", player) && !target.hasSkill("hruilve3");
            });
        },
        filterCard: function (card) {
            if (!get.tag(card, "damage")) return false;
            var type = get.type(card);
            return type == "basic" || type == "trick";
        },
        visible: true,
        filterTarget: function (card, player, target) {
            return target != player && target.hasZhuSkill("hruilve", player) && !target.hasSkill("hruilve3");
        },
        content: function () {
            player.give(cards, target);
            target.addTempSkill("hruilve3", "phaseUseEnd");
        },
        ai: {
            expose: 0.3,
            order: 1,
            result: {
                target: 5,
            },
        },
    },
    hruilve3: {},
    htairan: {
        audio: 2,
        trigger: { player: "phaseEnd" },
        forced: true,
        preHidden: true,
        filter: function (event, player) {
            return player.hp < player.maxHp || player.countCards("h") < player.maxHp;
        },
        content: function () {
            "step 0";
            player.addSkill("htairan2");
            if (!player.storage.htairan2) player.storage.htairan2 = 0;
            var num = player.maxHp - player.hp;
            if (num > 0) {
                player.storage.htairan2 = num;
                player.recover(num);
            }
            "step 1";
            if (player.countCards("h") < player.maxHp) player.drawTo(Math.min(player.maxHp, 5 + player.countCards("h"))).gaintag = ["htairan"];
        },
    },
    htairan2: {
        mod: {
            aiOrder: function (player, card, num) {
                if (card.hasGaintag && card.hasGaintag("htairan")) return 10 * num;
            },
            aiValue: function (player, card, num) {
                if (card.hasGaintag && card.hasGaintag("htairan")) {
                    if (card.name !== "wuxie" && (get.type(card) === "basic" || get.type(card, "trick") === "trick")) return num / 64;
                    return num / 8;
                }
            },
            aiUseful: function (player, card, num) {
                return lib.skill.htairan2.mod.aiValue.apply(this, arguments);
            },
        },
        audio: "htairan",
        trigger: { player: "phaseUseBegin" },
        charlotte: true,
        forced: true,
        onremove: true,
        content: function () {
            var map = player.storage.htairan2;
            if (map > 0) player.loseHp(map);
            var hs = player.getCards("h", function (card) {
                return card.hasGaintag("htairan");
            });
            if (hs.length) player.discard(hs);
            player.removeSkill("htairan2");
        },
    },
            hhuaiyuan: {
        audio: 2,
        trigger: {
            player: "loseAfter",
            global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
        },
        filter: function (event, player) {
            var evt = event.getl(player);
            if (!evt || !evt.hs || !evt.hs.length) return false;
            if (event.name == "lose") {
                for (var i in event.gaintag_map) {
                    if (event.gaintag_map[i].includes("hhuaiyuanx")) return true;
                }
                return false;
            }
            return player.hasHistory("lose", function (evt) {
                if (event != evt.getParent()) return false;
                for (var i in evt.gaintag_map) {
                    if (evt.gaintag_map[i].includes("hhuaiyuanx")) return true;
                }
                return false;
            });
        },
        forced: true,
        locked: false,
        content: function () {
            "step 0";
            var num = 0;
            if (trigger.name == "lose") {
                for (var i in trigger.gaintag_map) {
                    if (trigger.gaintag_map[i].includes("hhuaiyuanx")) num++;
                }
            } else
                player.getHistory("lose", function (evt) {
                    if (trigger != evt.getParent()) return false;
                    for (var i in evt.gaintag_map) {
                        if (evt.gaintag_map[i].includes("hhuaiyuanx")) num++;
                    }
                    return false;
                });
            event.count = num;
            "step 1";
            event.count--;
            player.chooseTarget(true, "请选择【怀远】的目标", "令一名角色执行一项：⒈其的手牌上限+1。⒉其的攻击范围+1。⒊其摸一张牌。").set("ai", function (target) {
                var player = _status.event.player,
                    att = get.attitude(player, target);
                if (att <= 0) return 0;
                if (target.hasValueTarget({ name: "sha" }, false) && !target.hasValueTarget({ name: "sha" })) att *= 2.2;
                if (target.needsToDiscard()) att *= 1.3;
                return att * Math.sqrt(Math.max(1, 4 - target.countCards("h")));
            });
            "step 2";
            if (result.bool) {
                var target = result.targets[0];
                event.target = target;
                player.line(target, "green");
                var str = get.translation(target);
                player
                    .chooseControl()
                    .set("choiceList", ["令" + str + "的手牌上限+1", "令" + str + "的攻击范围+1", "令" + str + "摸一张牌"])
                    .set("ai", function () {
                        var player = _status.event.player,
                            target = _status.event.getParent().target;
                        if (target.hasValueTarget({ name: "sha" }, false) && !target.hasValueTarget({ name: "sha" })) return 1;
                        if (target.needsToDiscard()) return 0;
                        return 2;
                    });
            } else event.finish();
            "step 3";
            if (result.index == 2) target.draw();
            else {
                target.addSkill("hhuaiyuan_effect" + result.index);
                target.addMark("hhuaiyuan_effect" + result.index, 1, false);
                game.log(target, "的", "#g" + ["手牌上限", "攻击范围"][result.index], "+1");
                game.delayx();
            }
            if (event.count > 0) event.goto(1);
        },
        group: ["hhuaiyuan_init", "hhuaiyuan_die"],
        subSkill: {
            init: {
                audio: "hhuaiyuan",
                trigger: {
                    global: "phaseBefore",
                    player: "enterGame",
                },
                forced: true,
                locked: false,
                filter: function (event, player) {
                    return (event.name != "phase" || game.phaseNumber == 0) && player.countCards("h") > 0;
                },
                content: function () {
                    var hs = player.getCards("h");
                    if (hs.length) player.addGaintag(hs, "hhuaiyuanx");
                },
            },
            die: {
                trigger: { player: "die" },
                direct: true,
                forceDie: true,
                skillAnimation: true,
                animationColor: "water",
                filter: function (event, player) {
                    return player.hasMark("hhuaiyuan_effect0") || player.hasMark("hhuaiyuan_effect1");
                },
                content: function () {
                    "step 0";
                    var str = "令一名其他角色",
                        num1 = player.countMark("hhuaiyuan_effect0"),
                        num2 = player.countMark("hhuaiyuan_effect1");
                    if (num1 > 0) {
                        str += "手牌上限+";
                        str += num1;
                        if (num2 > 0) str += "且";
                    }
                    if (num2 > 0) {
                        str += "攻击范围+";
                        str += num2;
                    }
                    player
                        .chooseTarget(lib.filter.notMe, get.prompt("hhuaiyuan"), str)
                        .set("forceDie", true)
                        .set("ai", function (target) {
                            return get.attitude(_status.event.player, target) + 114514;
                        });
                    "step 1";
                    if (result.bool) {
                        var target = result.targets[0];
                        player.logSkill("hhuaiyuan_die", target);
                        var num1 = player.countMark("hhuaiyuan_effect0"),
                            num2 = player.countMark("hhuaiyuan_effect1");
                        if (num1 > 0) {
                            target.addSkill("hhuaiyuan_effect0");
                            target.addMark("hhuaiyuan_effect0", num1, false);
                        }
                        if (num2 > 0) {
                            target.addSkill("hhuaiyuan_effect1");
                            target.addMark("hhuaiyuan_effect1", num2, false);
                        }
                        game.delayx();
                    }
                },
            },
            effect0: {
                charlotte: true,
                onremove: true,
                mod: {
                    maxHandcard: function (player, num) {
                        return num + player.countMark("hhuaiyuan_effect0");
                    },
                },
                marktext: "怀",
                intro: { content: "手牌上限+#" },
            },
            effect1: {
                charlotte: true,
                onremove: true,
                mod: {
                    attackRange: function (player, num) {
                        return num + player.countMark("hhuaiyuan_effect1");
                    },
                },
                marktext: "远",
                intro: { content: "攻击范围+#" },
            },
        },
    },
    hchongxin: {
        audio: 2,
        enable: "phaseUse",
        usable: 1,
        filter: function (event, player) {
            return (
                player.countCards("he") > 0 &&
                game.hasPlayer(function (current) {
                    return current != player && current.countCards("h") > 0;
                })
            );
        },
        filterCard: true,
        filterTarget: function (card, player, target) {
            return target != player && target.countCards("h") > 0;
        },
        check: function (card) {
            return 6 - get.value(card);
        },
        discard: false,
        lose: false,
        delay: false,
        position: "he",
        content: function () {
            "step 0";
            player.recast(cards);
            "step 1";
            if (target.countCards("he") > 0) {
                target.chooseCard("he", true, "请重铸一张牌", lib.filter.cardRecastable);
            } else event.finish();
            "step 2";
            if (result.bool) {
                target.recast(result.cards);
            }
        },
        ai: {
            order: 6,
            result: {
                player: 1,
                target: function (player, target) {
                    return 0.5 * Math.sqrt(Math.min(3, target.countCards("h")));
                },
            },
        },
    },
    hdezhang: {
        audio: 2,
        trigger: { player: "phaseZhunbeiBegin" },
        derivation: "hweishu",
        juexingji: true,
        forced: true,
        skillAnimation: true,
        animationColor: "thunder",
        filter: function (event, player) {
            return !player.hasCard(function (card) {
                return card.hasGaintag("hhuaiyuanx");
            }, "h");
        },
        content: function () {
            player.awakenSkill("hdezhang");
            player.loseMaxHp();
            player.addSkills("hweishu");
        },
    },
    hweishu: {
        audio: 2,
        trigger: { player: "gainAfter" },
        forced: true,
        filter: function (event, player) {
            return event.getParent().name == "draw" && event.getParent(2).name != "hweishu" && event.getParent("phaseDraw").player != player;
        },
        content: function () {
            "step 0";
            player.chooseTarget(true, "请选择【卫戍】的目标", "令一名角色摸一张牌").set("ai", function (target) {
                return get.attitude(_status.event.player, target) * Math.sqrt(Math.max(1, 4 - target.countCards("h")));
            });
            "step 1";
            if (result.bool) {
                var target = result.targets[0];
                player.line(target, "green");
                target.draw();
            }
        },
        group: "hweishu_discard",
        subSkill: {
            discard: {
                trigger: {
                    player: "loseAfter",
                    global: "loseAsyncAfter",
                },
                forced: true,
                filter: function (event, player) {
                    return event.type == "discard" && event.getParent(3).name != "hweishu_discard" && event.getParent("phaseDiscard").player != player && event.getl(player).cards2.length > 0 && game.hasPlayer(target => target != player && target.countDiscardableCards(player, "he") > 0);
                },
                content: function () {
                    "step 0";
                    player
                        .chooseTarget(true, "请选择【卫戍】的目标", "弃置一名其他角色的一张牌", function (card, player, target) {
                            return target != player && target.countDiscardableCards(player, "he") > 0;
                        })
                        .set("ai", function (target) {
                            var player = _status.event.player;
                            return get.effect(target, { name: "guohe_copy2" }, player, player);
                        });
                    "step 1";
                    if (result.bool) {
                        var target = result.targets[0];
                        player.line(target, "green");
                        player.discardPlayerCard(target, "he", true);
                    }
                },
            },
        },
    },
hsanchen: {
        audio: 2,
        enable: "phaseUse",
        usable: 1,
        filter: function (event, player) {
            var stat = player.getStat("hsanchen");
            return game.hasPlayer(function (current) {
                return !stat || !stat.includes(current);
            });
        },
        filterTarget: function (card, player, target) {
            var stat = player.getStat("hsanchen");
            return !stat || !stat.includes(target);
        },
        content: function () {
            "step 0";
            var stat = player.getStat();
            if (!stat.hsanchen) stat.hsanchen = [];
            stat.hsanchen.push(target);
            if (get.mode() != "guozhan") player.addMark("hsanchen", 1, false);
            target.draw(3);
            "step 1";
            if (!target.countCards("he")) event._result = { bool: false };
            else
                target.chooseToDiscard("he", true, 3).set("ai", function (card) {
                    var list = ui.selected.cards.map(function (i) {
                        return get.type2(i);
                    });
                    if (!list.includes(get.type2(card))) return 7 - get.value(card);
                    return -get.value(card);
                });
            "step 2";
            if (result.bool && result.cards && result.cards.length) {
                var list = [];
                for (var i of result.cards) list.add(get.type2(i));
                if (list.length == result.cards.length) {
                    target.draw();
                    player.getStat("skill").hsanchen--;
                    if (get.mode() == "guozhan") player.addTempSkills("hpozhu");
                }
            } else {
                target.draw();
                player.getStat("skill").hsanchen--;
                if (get.mode() == "guozhan") player.addTempSkills("hpozhu");
            }
        },
        ai: {
            order: 9,
            threaten: 1.7,
            result: {
                target: function (player, target) {
                    if (target.hasSkillTag("nogain")) return 0.1;
                    return Math.sqrt(target.countCards("he"));
                },
            },
        },
        intro: {
            content: "已发动过#次技能",
        },
        marktext: "陈",
    },
    hzhaotao: {
        audio: 2,
        forbid: ["guozhan"],
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        juexingji: true,
        skillAnimation: true,
        animationColor: "thunder",
        filter: function (event, player) {
            return player.countMark("hsanchen") > 2;
        },
        content: function () {
            player.awakenSkill("hzhaotao");
            player.loseMaxHp();
            player.addSkills("hpozhu");
        },
        derivation: "hpozhu",
        ai: {
            combo: "hsanchen",
        },
    },
    hpozhu: {
        audio: 2,
        enable: "phaseUse",
        viewAsFilter: function (player) {
            return player.countCards("hs") > 0;
        },
        viewAs: { name: "chuqibuyi" },
        filterCard: true,
        position: "hs",
        check: function (card) {
            return 7 - get.value(card);
        },
        group: "hpozhu2",
    },
    hpozhu2: {
        audio: ["hpozhu"],
        trigger: { player: "useCardAfter" },
        silent: true,
        filter: function (event, player) {
            return (
                event.skill == "hpozhu" &&
                (get.mode() == "guozhan" ||
                    !player.getHistory("sourceDamage", function (evt) {
                        return evt.card == event.card;
                    }).length)
            );
        },
        content: function () {
            player.tempBanSkill("hpozhu");
        },
    },
            hbihun: {
                audio: 2,
                trigger: { player: "useCardToPlayer" },
                forced: true,
                filter: function (event, player) {
                    return event.isFirstTarget && player.countCards("h") > player.getHandcardLimit() && event.targets.some(target => target != player);
                },
                //group:'hbihun_give',
                content: function () {
                    if (trigger.targets.length == 1) {
                        var cards = trigger.cards.filterInD();
                        if (cards.length) {
                            game.delayx();
                            trigger.targets[0].gain(cards, "gain2");
                        }
                    }
                    var targets = trigger.targets.filter(target => target != player);
                    trigger.targets.removeArray(targets);
                    trigger.getParent().triggeredTargets1.removeArray(targets);
                },
                ai: {
                    threaten: 0.8,
                    neg: true,
                    effect: {
                        player: function (card, player, target) {
                            if ((!card.isCard || !card.cards) && get.itemtype(card) != "card") return;
                            let cs = 0;
                            if (
                                target &&
                                player != target &&
                                player.countCards("h", i => {
                                    if (card === i || (card.cards && card.cards.includes(i))) {
                                        cs++;
                                        return false;
                                    }
                                    return true;
                                }) > player.getHandcardLimit()
                            ) {
                                let targets = [],
                                    evt = _status.event.getParent("useCard");
                                targets.addArray(ui.selected.targets);
                                if (evt && evt.card == card) targets.addArray(evt.targets);
                                if (targets.length) {
                                    if (targets.length > 1 || !targets.includes(target)) return "zeroplayertarget";
                                    return;
                                }
                                let info = get.info(card);
                                if (!info || info.notarget || !info.filterTarget) return;
                                let range,
                                    select = get.copy(info.selectTarget),
                                    filter;
                                if (select === undefined) range = [1, 1];
                                else if (typeof select === "number") range = [select, select];
                                else if (get.itemtype(select) === "select") range = select;
                                else if (typeof select === "function") range = select(card, player);
                                if (info.singleCard) range = [1, 1];
                                game.checkMod(card, player, range, "selectTarget", player);
                                if (range[1] < -1) range = [1, 1];
                                else if (range[0] < 0) {
                                    if (info.filterTarget === true) filter = game.players.length;
                                    else
                                        filter = game.countPlayer(current => {
                                            return info.filterTarget(card, player, current);
                                        });
                                    range = [filter, filter];
                                }
                                if (range && range[0] > 1 && range[1] > 1) return "zeroplayertarget";
                                return [0, 0, 0, 1];
                            }
                        },
                    },
                },
                /*subSkill:{
                    give:{
                        trigger:{player:'useCardAfter'},
                        filter:function(event,player){
                            return event._hbihun&&event._hbihun.isIn()&&event.cards.filterInD().length;
                        },
                        forced:true,
                        popup:false,
                        content:function(){
                            trigger._hbihun.gain(trigger.cards.filterInD(),'gain2');
                        }
                    }
                }*/
            },
            hchuanwu: {
                audio: 2,
                trigger: {
                    player: "damageEnd",
                    source: "damageSource",
                },
                forced: true,
                filter: function (event, player) {
                    return player.getAttackRange() > 0;
                },
                content: function () {
                    var skills = game.filterSkills(
                        player.getStockSkills(true, true).filter(skill => {
                            const info = get.info(skill);
                            return !info.persevereSkill || !info.charlotte;
                        }),
                        player
                    );
                    var num = Math.min(player.getAttackRange(), skills.length);
                    skills = skills.slice(0, num);
                    player.disableSkill("hchuanwu", skills);
                    player.addTempSkill("hchuanwu_restore");
                    var str = "";
                    for (var i of skills) {
                        str += "【" + get.translation(i) + "】、";
                        player.popup(i);
                    }
                    str = str.slice(0, -1);
                    game.log(player, "的技能", "#g" + str, "失效了");
                    player.draw(num);
                },
                subSkill: {
                    restore: {
                        charlotte: true,
                        forced: true,
                        popup: false,
                        onremove: function (player) {
                            player.enableSkill("hchuanwu");
                            game.log(player, "恢复了技能");
                        },
                    },
                },
            },
            hjianhe: {
                audio: 2,
                enable: "phaseUse",
                filterTarget: function (card, player, target) {
                    return !player.getStorage("hjianhe_chosen").includes(target);
                },
                filterCard: function (card, player) {
                    if (ui.selected.cards.length) {
                        var cardx = ui.selected.cards[0];
                        if (get.type(cardx) == "equip") return get.type(card) == "equip";
                        return get.name(card) == get.name(cardx);
                    }
                    var cards = player.getCards("he");
                    for (var cardx of cards) {
                        if (card != cardx) {
                            if (get.type(cardx) == "equip" && get.type(card) == "equip") return true;
                            if (get.name(card) == get.name(cardx)) return true;
                        }
                    }
                    return false;
                },
                selectCard: [2, Infinity],
                position: "he",
                complexCard: true,
                discard: false,
                visible: true,
                prepare: "throw",
                loseTo: "discardPile",
                delay: 0.5,
                check: function (card) {
                    if (get.type(card) == "equip") return 15 - get.value(card);
                    return 7 - get.value(card);
                },
                content: function () {
                    "step 0";
                    player.draw(cards.length);
                    player.addTempSkill("hjianhe_chosen", "phaseUseAfter");
                    player.markAuto("hjianhe_chosen", [target]);
                    "step 1";
                    var type = get.type2(cards[0]);
                    target
                        .chooseCard(get.translation(player) + "对你发动了【剑合】", "请重铸" + get.cnNumber(cards.length) + "张" + get.translation(type) + "牌，或点“取消”受到1点雷电伤害", cards.length, "he", (card, player) => {
                            return get.type2(card) == _status.event.type && player.canRecast(card);
                        })
                        .set("ai", card => {
                            if (_status.event.goon) return (get.type(card) == "equip" ? 15 : 7) - get.value(card);
                            return 0;
                        })
                        .set("type", type)
                        .set("goon", get.damageEffect(target, player, target, "thunder") < 0);
                    "step 2";
                    if (result.bool) {
                        target.recast(result.cards);
                    } else {
                        target.damage(player, "thunder");
                    }
                    "step 3";
                    game.delayx();
                },
                ai: {
                    order: function (item, player) {
                        if (player.hasSkill("hbihun") && player.countCards("h") > player.getHandcardLimit()) return 11;
                        return 4;
                    },
                    threaten: 2.4,
                    expose: 0.1,
                    result: {
                        target: function (player, target) {
                            var cards = ui.selected.cards,
                                type = get.type2(cards[0]);
                            if (
                                target.countCards("he", card => {
                                    return get.type(card) == type && get.value(card) <= 5;
                                }) >= cards.length
                            )
                                return 1;
                            return -1;
                        },
                    },
                },
                subSkill: {
                    chosen: {
                        charlotte: true,
                        onremove: true,
                        intro: { content: "本阶段已对$发动过技能" },
                    },
                },
            },
                        h_yifa: {
                audio: 2,
                trigger: { target: "useCardToTargeted" },
                forced: true,
                logTarget: "player",
                filter: function (event, player) {
                    return player != event.player && (event.card.name == "sha" || (get.color(event.card) == "black" && get.type(event.card) == "trick"));
                },
                content: function () {
                    var target = trigger.player;
                    target.addTempSkill("h_yifa2", { player: "phaseEnd" });
                    target.addMark("h_yifa2", 1, false);
                },
                ai: { threaten: 0.8 },
            },
            h_yifa2: {
                charlotte: true,
                onremove: true,
                intro: { content: "手牌上限-#" },
                mod: {
                    maxHandcard: function (player, num) {
                        return num - player.countMark("h_yifa2");
                    },
                },
            },
            hguangu: {
                audio: 2,
                enable: "phaseUse",
                usable: 1,
                zhuanhuanji: true,
                mark: true,
                marktext: "☯",
                intro: {
                    content(storage) {
                        return "转换技。出牌阶段限一次，你可以观看" + (storage ? "一名角色的至多四张手" : "牌堆顶的至多四张") + "牌，然后可以使用其中的一张牌。";
                    },
                },
                filter(event, player) {
                    if (player.storage.hguangu)
                        return game.hasPlayer(current => {
                            return current.countCards("h");
                        });
                    return true;
                },
                chooseButton: {
                    dialog(event, player) {
                        var dialog = ui.create.dialog("观骨：选择观看牌堆的牌数", "hidden");
                        if (player.storage.hguangu) dialog.forceDirect = true;
                        return dialog;
                    },
                    chooseControl(event, player) {
                        var list = [1, 2, 3, 4].map(i => {
                            return get.cnNumber(i, true);
                        });
                        list.push("cancel2");
                        return list;
                    },
                    check(button, player) {
                        var ret;
                        if (!player.hasSkill("hxiaoyong")) ret = 4;
                        else {
                            var list = [4, 3, 2, 1];
                            player.getHistory("useCard", evt => {
                                var len = get.cardNameLength(evt.card);
                                list.remove(len);
                            });
                            if (list.length) ret = list[0];
                            else ret = 4;
                        }
                        return get.cnNumber(ret, true);
                    },
                    backup(result, player) {
                        return {
                            audio: "hguangu",
                            filterCard: () => false,
                            selectCard: -1,
                            filterTarget(card, player, target) {
                                if (player.storage.hguangu) return true;
                                return false;
                            },
                            selectTarget() {
                                var player = _status.event.player;
                                if (player.storage.hguangu) return 1;
                                return -1;
                            },
                            num: result.index + 1,
                            content() {
                                "step 0";
                                player.changeZhuanhuanji("hguangu");
                                if (!targets.length) {
                                    var num = lib.skill.hguangu_backup.num;
                                    var cards = get.cards(num);
                                    event.cards = cards.slice(0);
                                    while (cards.length) ui.cardPile.insertBefore(cards.pop().fix(), ui.cardPile.firstChild);
                                    game.updateRoundNumber();
                                    event.goto(2);
                                } else {
                                    var ret;
                                    if (!player.hasSkill("hxiaoyong")) ret = 4;
                                    else {
                                        var list = [4, 3, 2, 1];
                                        player.getHistory("useCard", evt => {
                                            var len = get.cardNameLength(evt.card);
                                            list.remove(len);
                                        });
                                        if (list.length) ret = list[0];
                                        else ret = 4;
                                    }
                                    player
                                        .choosePlayerCard(target, "h", true, [1, 4])
                                        .set("prompt", "观骨：观看" + get.translation(target) + "的至多四张牌")
                                        .set("ai", button => {
                                            if (ui.selected.buttons.length >= _status.event.num) return 0;
                                            return Math.random();
                                        })
                                        .set("num", ret);
                                }
                                "step 1";
                                if (result.bool) {
                                    event.cards = result.links;
                                } else {
                                    event.finish();
                                }
                                "step 2";
                                var count = cards.length;
                                event.getParent().viewedCount = count;
                                player
                                    .chooseButton(["观骨：是否使用其中一张牌？", cards])
                                    .set("filterButton", button => {
                                        var player = _status.event.player;
                                        var card = button.link;
                                        var cardx = {
                                            name: get.name(card, get.owner(card)),
                                            nature: get.nature(card, get.owner(card)),
                                            cards: [card],
                                        };
                                        return player.hasUseTarget(cardx, null, false);
                                    })
                                    .set("ai", button => {
                                        var len = _status.event.len;
                                        var card = button.link;
                                        var fix = 1;
                                        if (get.cardNameLength(card) == len) fix = 2;
                                        return fix * _status.event.player.getUseValue(card);
                                    })
                                    .set(
                                        "len",
                                        (function () {
                                            if (!player.hasSkill("hxiaoyong")) return 0;
                                            var list = [];
                                            player.getHistory("useCard", evt => {
                                                var len = get.cardNameLength(evt.card);
                                                list.add(len);
                                            });
                                            if (!list.includes(count)) return count;
                                            if (list.length) return list.randomGet();
                                            return 4;
                                        })()
                                    );
                                "step 3";
                                if (result.bool) {
                                    var card = result.links[0];
                                    cards.remove(card);
                                    var cardx = {
                                        name: get.name(card, get.owner(card)),
                                        nature: get.nature(card, get.owner(card)),
                                        cards: [card],
                                    };
                                    var next = player.chooseUseTarget(cardx, [card], true, false).set("oncard", card => {
                                        var owner = _status.event.getParent().owner;
                                        if (owner) owner.$throw(card.cards);
                                    });
                                    if (card.name === cardx.name && get.is.sameNature(card, cardx, true)) next.viewAs = false;
                                    var owner = get.owner(card);
                                    if (owner != player && get.position(card) == "h") {
                                        next.throw = false;
                                        next.set("owner", owner);
                                    }
                                }
                            },
                            ai: {
                                order: 10,
                                result: {
                                    target(player, target) {
                                        return -Math.min(target.countCards("h"), 4) / 2;
                                    },
                                },
                            },
                        };
                    },
                    prompt(result, player) {
                        if (!player.storage.hguangu) return "点击“确定”以观看牌堆顶牌";
                        return "观骨：选择观看牌的目标";
                    },
                },
                subSkill: {
                    backup: {},
                },
                ai: {
                    order: 10,
                    result: {
                        player: 1,
                    },
                },
            },
            hxiaoyong: {
                audio: 2,
                trigger: {
                    player: "useCard",
                },
                filter(event, player) {
                    var len = get.cardNameLength(event.card);
                    if (
                        player.hasHistory(
                            "useCard",
                            function (evt) {
                                return evt != event && get.cardNameLength(evt.card) == len;
                            },
                            event
                        )
                    )
                        return false;
                    if (!player.getStat().skill.hguangu) return false;
                    var history = player
                        .getAllHistory("useSkill", evt => {
                            return evt.skill == "hguangu_backup";
                        })
                        .map(evt => evt.event);
                    if (!history.length) return false;
                    var num = 0;
                    for (var i = history.length - 1; i >= 0; i--) {
                        var evt = history[i];
                        if (evt.viewedCount) {
                            num = evt.viewedCount;
                            break;
                        }
                    }
                    if (num && len == num) return true;
                    return false;
                },
                forced: true,
                content() {
                    "step 0";
                    delete player.getStat().skill.hguangu;
                    game.log(player, "重置了", "#g【观骨】");
                },
                ai: {
                    combo: "hguangu",
                },
                mod: {
                    aiOrder(player, card, num) {
                        if (!player.hasSkill("hguangu") || !player.getStat().skill.hguangu) return;
                        var history = player
                            .getAllHistory("useSkill", evt => {
                                return evt.skill == "hguangu_backup";
                            })
                            .map(evt => evt.event);
                        if (!history.length) return;
                        var numx = 0;
                        for (var i = history.length - 1; i >= 0; i--) {
                            var evt = history[i];
                            if (evt.viewedCount) {
                                numx = evt.viewedCount;
                                break;
                            }
                        }
                        if (numx == get.cardNameLength(card)) {
                            if (
                                !player.hasHistory("useCard", evt => {
                                    return numx == get.cardNameLength(evt.card);
                                })
                            ) {
                                return num + 9;
                            }
                        }
                    },
                },
            },
            "h_huirong":{
                trigger:{
                    player:"showCharacterAfter",
                },
                audio:"ext:hh_晋:2",
                forced:true,
                filter:function(event,player){
                    return event.toShow&&event.toShow.contains('h_yanghuiyu')&&game.hasPlayer(function(target){
                        var num=target.countCards('h');
                        return num>target.hp||num<Math.min(5,target.hp);
                    });
                },
                content:function(){
                    'step 0'
                    player.chooseTarget('请选择【慧容】的目标','令一名角色将手牌数摸至/弃置至与其体力值相同（至多摸至五张）',true,function(card,player,target){
                        var num=target.countCards('h');
                        return num>target.hp||num<Math.min(5,target.hp);
                    }).set('ai',function(target){
                        var att=get.attitude(_status.event.player,target);
                        var num=target.countCards('h');
                        if(num>target.hp) return -att*(num-target.hp);
                        return att*Math.max(0,Math.min(5,target.hp)-target.countCards('h'));
                    });
                    'step 1'
                    if(result.bool){
                        var target=result.targets[0];
                        player.line(target,'green');
                        if(target.countCards('h')<target.hp) target.drawTo(Math.min(5,target.hp));
                        else target.chooseToDiscard('h',true,target.countCards('h')-target.hp);
                    }
                },
            },
            "h_ciwei":{
                audio:"ext:hh_晋:2",
                trigger:{
                    global:"useCard",
                },
                direct:true,
                filter:function(event,player){
                    if(event.all_excluded||event.player==player||event.player!=_status.currentPhase||!player.countCards('he')) return false;
                    return event.player.getHistory('useCard').indexOf(event)==1&&['basic','trick'].contains(get.type(event.card));
                },
                content:function(){
                    'step 0'
                    player.chooseToDiscard(get.prompt('h_ciwei',trigger.player),'弃置一张牌，取消'+get.translation(trigger.card)+'的所有目标','he').set('ai',function(card){
                        return (_status.event.goon/1.4)-get.value(card);
                    }).set('goon',function(){
                        if(!trigger.targets.length) return -get.attitude(player,trigger.player);
                        var num=0;
                        for(var i of trigger.targets){
                            num-=get.effect(i,trigger.card,trigger.player,player)
                        }
                        return num;
                    }()).logSkill=['h_ciwei',trigger.player];
                    'step 1'
                    if(result.bool){
                        trigger.targets.length=0;
                        trigger.all_excluded=true;
                    }
                },
                global:"h_ciwei_ai",
            },
            "h_ciwei_ai":{
                mod:{
                    aiOrder:function(player,card,num){
                        if(player!=_status.currentPhase||player.getHistory('useCard').length>1||!game.hasPlayer(function(current){
                            return current!=player&&(get.realAttitude||get.attitude)(current,player)<0&&current.hasSkill('h_ciwei')&&current.countCards('he')>0;
                        })) return;
                        if(player.getHistory('useCard').length==0){
                            if(['basic','trick'].contains(get.type(card))) return num+10;
                            return;
                        }
                        if(!['basic','trick'].contains(get.type(card))) return num+10;
                        if(!player._h_ciwei_temp){
                            player._h_ciwei_temp=true;
                            num/=Math.max(1,player.getUseValue(card));
                        }
                        delete player._h_ciwei_temp;
                        return num;
                    },
                },
            },
            "h_caiyuan":{
                audio:"ext:hh_晋:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                forced:true,
                filter:function(event,player){
                    return !player.hasSkill('h_caiyuan_mark')&&player.phaseNumber>1;
                },
                content:function(){
                    player.draw(2);
                },
                group:"h_caiyuan_count",
                subSkill:{
                    mark:{
                        marktext:"媛",
                        charlotte:true,
                        intro:{
                            content:"已扣减过体力",
                        },
                        sub:true,
                    },
                    count:{
                        trigger:{
                            player:"changeHp",
                        },
                        silent:true,
                        charlotte:true,
                        audio:"h_caiyuan",
                        content:function(){
                            player.logSkill('h_caiyuan_count')
                            player.addTempSkill('h_caiyuan_mark',{player:'phaseAfter'});
                            if(player.hasSkill('h_caiyuan')) player.markSkill('h_caiyuan_mark');
var card=get.cardPile(function(card){
            return get.type(card)=='trick';
        });
        if(card){
            player.gain(card,'gain2')&&player.chooseUseTarget(card);
        }
                        },
                        sub:true,
                        forced:true,
                        popup:false,
                    },
                },
            },
            "h_qianchong":{
                audio:"ext:hh_晋:2",
                group:["h_qcweimu","h_qcmingzhe"],
            },
            "h_qcweimu":{
                audio:"h_qianchong",
                trigger:{
                    target:"useCardToBefore",
                },
                forced:true,
                filter:function(event,player){
    var es=player.getCards('e');
                    if(!es.length) return false;
                    for(var i=0;i<es.length;i++){
                        if(get.color(es[i])=='black'&&event.player!=player&&event.targets.contains(player)==true&&get.type(event.card)=='trick'&&get.color(event.card)=='black') return true;
                        return false;
                    }
    },
                content:function(){
       trigger.cancel();
    },
                ai:{
                    effect:{
                        target:function(card,player,target){
                return 0.7
            },
                    },
                    threaten:0.8,
                },
            },
            "h_qcmingzhe":{
                audio:"h_qianchong",
                trigger:{
                    target:"useCardToBefore",
                },
                forced:true,
                filter:function(event,player){
    var es=player.getCards('e');
                    if(!es.length) return false;
                    for(var i=0;i<es.length;i++){
                        if(get.color(es[i])=='red'&&event.player!=player&&event.targets.contains(player)==true&&get.type(event.card)=='trick'&&get.color(event.card)=='red') return true;
                        return false;
                    }
    },
                content:function(){
       player.draw();
    },
                ai:{
                    effect:{
                        target:function(card,player,target){
                return 0.7
            },
                    },
                    threaten:0.8,
                },
            },
            "h_yanxi":{
                audio:"ext:hh_晋:2",
                enable:"phaseUse",
                usable:1,
                filterTarget:function(card,player,target){
                    return target!=player&&target.countCards('h')>0;
                },
                filter:function(event,player){
                    return game.hasPlayer(function(current){
                        return current!=player&&current.countCards('h')>0;
                    });
                },
                content:function(){
                    'step 0'
                    event.card=target.getCards('h').randomGet();
                    var cards;
                    cards=get.cards(2);
                    event.cards=cards.concat([event.card]);
                    while(cards.length){
                        ui.cardPile.insertBefore(cards.pop().fix(),ui.cardPile.firstChild);
                    }
                    if(get.mode()=='guozhan'){
                        var num=ui.cardPile.childElementCount;
                        var num1=get.rand(1,num-1),num2=get.rand(1,num-1);
                        if(num1==num2){
                            if(num1==0) num2++;
                            else num1--;
                        }
                        event.cards=[event.card,ui.cardPile.childNodes[num1],ui.cardPile.childNodes[num2]];
                    }
                    game.updateRoundNumber();
                    event.cards.randomSort();
                    game.log(player,'展示了',event.cards);
                    event.videoId=lib.status.videoId++;
                    var str=get.translation(player)+'对'+get.translation(target)+'发动了【宴戏】';
                    game.broadcastAll(function(str,id,cards){
                        var dialog=ui.create.dialog(str,cards);
                        dialog.videoId=id;
                    },str,event.videoId,event.cards);
                    game.addVideo('showCards',player,[str,get.cardsInfo(event.cards)]);
                    game.delay(2);
                    'step 1'
                    var func=function(id,target){
                        var dialog=get.idDialog(id);
                        if(dialog) dialog.content.firstChild.innerHTML='猜猜哪张是'+get.translation(target)+'的手牌？';
                    };
                    if(player==game.me) func(event.videoId,target);
                    else if(player.isOnline()) player.send(func,event.videoId,target);
                    'step 2'
                    var next=player.chooseButton(true);
                    next.set('dialog',event.videoId);
                    next.set('ai',function(button){
                        if(_status.event.answer) return button.link==_status.event.answer?1:0;
                        return get.value(button.link,_status.event.player);
                    });
                    if(player.hasSkillTag('viewHandcard',null,target,true)) next.set('answer',card);
                    'step 3'
                    game.broadcastAll('closeDialog',event.videoId);
                    player.addTempSkill('h_yanxi2');
                    var card2=result.links[0];
                    if(card2==card){
                        player.popup('洗具');
                        cards.remove(card2);
                        player.$gain2(cards);
                        player.gain(cards,'log').gaintag.add('h_yanxi');
                        player.gain(card,target,'bySelf','give').gaintag.add('h_yanxi');
                    }
                    else{
                        player.popup('杯具');
                        player.gain(card2,'gain2').gaintag.add('h_yanxi');
                    }
                },
                ai:{
                    order:6,
                    result:{
                        player:1,
                        target:-0.6,
                    },
                },
            },
            "h_yanxi2":{
                mod:{
                    ignoredHandcard:function(card,player){
                        if(card.hasGaintag('h_yanxi')) return true;
                    },
                    cardDiscardable:function(card,player,name){
                        if(name=='phaseDiscard'&&card.hasGaintag('h_yanxi')) return false;
                    },
                },
                onremove:function(player){
                    player.removeGaintag('h_yanxi');
                },
            },
            "hzhaosong":{
		audio: 2,
		trigger: { global: "phaseDrawAfter" },
		logTarget: "player",
		filter(event, player) {
			if (player == event.player || !event.player.countCards("h")) {
				return false;
			}
			return !["basic", "trick", "equip"].some(mark => event.player.hasMark("hzhaosong_" + mark));
		},
		prompt2: "令其交给你一张手牌，并根据类型获得对应的标记",
		check(event, player) {
			return get.attitude(player, event.player) > 0;
		},
		async content(event, trigger, player) {
			const { player: target } = trigger;
			if (!target.countCards("h")) {
				return;
			}
			const { cards } = await target.chooseToGive(player, "h", true, `${get.translation(player)}发动了【诏颂】；请交给其一张手牌`).forResult();
			if (!cards?.length) {
				return;
			}
			const mark = event.name + "_" + get.type2(cards[0], target);
			if (lib.skill[mark]) {
				target.addSkill(mark);
				target.addMark(mark);
			}
		},
		subSkill: {
			basic: {
				marktext: "颂",
				intro: {
					name: "诏颂(颂)",
					name2: "颂",
					content: "当你使用【杀】选择唯一目标时，你可移去“颂”，并为此【杀】增加至多两个目标。",
				},
				trigger: { player: "useCard2" },
				charlotte: true,
				onremove: true,
				filter(event, player) {
					return player.hasMark("hzhaosong_basic") && event.card.name == "sha" && event.targets.length == 1 && game.hasPlayer(current => current != player && current != event.targets[0] && lib.filter.targetEnabled2(event.card, player, current));
				},
				async cost(event, trigger, player) {
					event.result = await player
						.chooseTarget([1, 2], "是否弃置“颂”标记？", `为${get.translation(trigger.card)}增加至多两个目标`, (card, player, target) => {
							const evt = get.event().getTrigger();
							return target != player && target != evt.targets[0] && lib.filter.targetEnabled2(evt.card, player, target) && lib.filter.targetInRange(evt.card, player, target);
						})
						.set("ai", target => {
							const evt = get.event().getTrigger();
							return get.effect(target, evt.card, evt.player, evt.player);
						})
						.forResult();
				},
				async content(event, trigger, player) {
					if (player != event.player && !player.isOnline()) {
						await game.delayx();
					}
					player.removeMark(event.name, 1);
					player.removeSkill(event.name);
					trigger.targets.addArray(event.targets);
				},
			},
			trick: {
				marktext: "诔",
				intro: {
					name: "诏颂(诔)",
					name2: "诔",
					content: "当你进入濒死状态时，你可移去“诔”，然后将体力回复至1点并摸一张牌。",
				},
				trigger: { player: "dying" },
				prompt: "是否弃置“诔”标记？",
				prompt2: "回复体力至1点并摸一张牌。",
				charlotte: true,
				onremove: true,
				filter(event, player) {
					return player.hasMark("hzhaosong_trick") && player.hp < 1;
				},
				check(event, player) {
					if (player.countCards("hs", card => player.canSaveCard(card, player)) >= 1 - player.hp) {
						return false;
					}
					return true;
				},
				async content(event, trigger, player) {
					player.removeMark(event.name, 1);
					player.removeSkill(event.name);
					await player.recoverTo(1);
					await player.draw();
				},
			},
			equip: {
				marktext: "赋",
				intro: {
					name: "诏颂(赋)",
					name2: "赋",
					content: "出牌阶段开始时，你可移去“赋”并弃置一名角色区域内的至多两张牌。",
				},
				trigger: { player: "phaseUseBegin" },
				charlotte: true,
				onremove: true,
				filter(event, player) {
					return player.hasMark("hzhaosong_equip") && game.hasPlayer(current => current.countDiscardableCards(player, "hej"));
				},
				async cost(event, trigger, player) {
					event.result = await player
						.chooseTarget("是否弃置“赋”标记？", "弃置一名角色区域内的至多两张牌", (card, player, target) => {
							return target.countDiscardableCards(player, "hej");
						})
						.set("ai", target => {
							const player = get.player(),
								att = get.attitude(player, target) > 0 ? 2 : 1;
							return get.effect(target, { name: "guohe_copy" }, player, player) * att;
						})
						.forResult();
				},
				async content(event, trigger, player) {
					const {
						targets: [target],
					} = event;
					player.removeMark(event.name, 1);
					player.removeSkill(event.name);
					if (target.countDiscardableCards(player, "hej")) {
						await player.discardPlayerCard(target, true, "hej", [1, 2]);
					}
				},
			},
		},
	},
            "hlisi":{
		audio: 2,
		trigger: { player: "useCardAfter" },
		filter(event, player) {
			if (player == _status.currentPhase || !event.cards.someInD()) {
				return false;
			}
			return game.hasPlayer(current => current != player && current.countCards("h") <= player.countCards("h"));
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget(get.prompt(event.skill), `将${get.translation(trigger.cards.filterInD())}交给一名手牌数不大于你的其他角色`, (card, player, target) => {
					return target != player && target.countCards("h") <= player.countCards("h");
				})
				.set("ai", target => {
					const { player, cards } = get.event();
					let att = get.attitude(player, target),
						name = cards[0].name;
					if (att < 3) {
						return 0;
					}
					if (target.hasJudge("lebu")) {
						att /= 5;
					}
					if (name === "sha" && target.hasSha()) {
						att /= 5;
					}
					if (name === "wuxie" && target.needsToDiscard(cards)) {
						att /= 5;
					}
					return att / (1 + get.distance(player, target, "absolute"));
				})
				.set("cards", trigger.cards)
				.forResult();
		},
		async content(event, trigger, player) {
			await event.targets[0].gain(trigger.cards.filterInD(), "gain2");
		},
	},
            "hxinwanyi":{
		audio: "hwanyi",
		trigger: { player: "useCardToTargeted" },
		filter(event, player) {
			return player !== event.target && event.targets.length === 1 && (event.card.name === "sha" || get.type(event.card, null, false) === "trick") && event.target.countCards("he") > 0;
		},
		locked: false,
		logTarget: "target",
		check(event, player) {
			return get.effect(event.target, { name: "guohe_copy2" }, player, player) > 0;
		},
		prompt2: "将该角色的一张牌置于武将牌上作为“嫕”",
		async content(event, trigger, player) {
			const target = trigger.target;
			const result = await player
				.choosePlayerCard({
					target,
					position: "he",
					forced: true,
				})
				.forResult();
			if (!result.bool || !result.cards?.length) {
				return;
			}
			await player.addToExpansion({
				cards: result.cards,
				source: target,
				animate: "give",
				gaintag: ["hxinwanyi"],
			});
		},
		mod: {
			cardEnabled(card, player) {
				const cards = player.getExpansions("hxinwanyi");
				if (cards.length) {
					const suit = get.suit(card);
					if (suit === "none") {
						return;
					}
					for (const expansionCard of cards) {
						if (get.suit(expansionCard, player) === suit) {
							return false;
						}
					}
				}
			},
			cardRespondable(card, player) {
				const cards = player.getExpansions("hxinwanyi");
				if (cards.length) {
					const suit = get.suit(card);
					if (suit === "none") {
						return;
					}
					for (const expansionCard of cards) {
						if (get.suit(expansionCard, player) === suit) {
							return false;
						}
					}
				}
			},
			cardSavable(card, player) {
				const cards = player.getExpansions("hxinwanyi");
				if (cards.length) {
					const suit = get.suit(card);
					if (suit === "none") {
						return;
					}
					for (const expansionCard of cards) {
						if (get.suit(expansionCard, player) === suit) {
							return false;
						}
					}
				}
			},
			cardDiscardable(card, player) {
				const cards = player.getExpansions("hxinwanyi");
				if (cards.length) {
					const suit = get.suit(card);
					if (suit === "none") {
						return;
					}
					for (const expansionCard of cards) {
						if (get.suit(expansionCard, player) === suit) {
							return false;
						}
					}
				}
			},
		},
		marktext: "嫕",
		intro: {
			markcount: "expansion",
			content: "expansion",
		},
		onremove(player, skill) {
			const cards = player.getExpansions(skill);
			if (cards.length) {
				player.loseToDiscardpile({ cards });
			}
		},
		group: "hxinwanyi_give",
		subSkill: {
			give: {
				audio: "hwanyi",
				trigger: { player: ["phaseJieshuBegin", "damageEnd"] },
				forced: true,
				locked: false,
				filter(event, player) {
					return player.hasExpansions("hxinwanyi");
				},
				async content(event, trigger, player) {
					const cards = player.getExpansions("hxinwanyi");
					const result = await player
						.chooseButtonTarget({
							createDialog: ["婉嫕：令一名角色获得一张“嫕”", cards],
							forced: true,
							ai1: button => get.buttonValue(button),
							ai2: target => get.attitude(get.player(), target),
						})
						.forResult();
					if (result?.bool && result.targets?.length && result.links?.length) {
						const target = result.targets[0];
						player.line(target);
						await player.give(result.links, target, true);
					}
				},
			},
		},
	},
            "hmaihuo":{
		audio: 2,
		trigger: { target: "useCardToTargeted" },
		logTarget: "player",
		filter(event, player) {
			const evt2 = event.getParent(2);
			if (evt2 == null) {
				return false;
			}
			return event.card.name === "sha" && event.card.isCard && evt2.name !== "hmaihuo_effect" && event.cards.filterInD().length > 0 && event.targets.length === 1 && event.player.isIn() && !event.player.hasExpansions("hmaihuo_effect");
		},
		prompt2(event) {
			return `令${get.translation(event.card)}暂时对你无效`;
		},
		check(event, player) {
			return get.effect(player, event.card, event.player, player) < 0;
		},
		async content(event, trigger, player) {
			trigger.excluded.add(player);
			const target = trigger.player;
			const cards = trigger.cards.filterInD();
			target.storage.hmaihuo_target = player;
			target.addSkill("hmaihuo_effect");
			await target.addToExpansion({ cards, animate: "gain2", gaintag: ["hmaihuo_effect"] });
		},
		group: "hmaihuo_damage",
		subSkill: {
			effect: {
				trigger: { player: "phaseUseBegin" },
				forced: true,
				charlotte: true,
				filter(event, player) {
					return player.hasExpansions("hmaihuo_effect");
				},
				async content(event, trigger, player) {
					const cards = player.getExpansions("hmaihuo_effect");
					let card = cards[0];
					if (card.name !== "sha") {
						card = get.autoViewAs({ name: "sha", isCard: true }, cards);
					}
					const target = player.storage.hmaihuo_target;
					player.removeSkill("hmaihuo_effect");
					if (target.isIn() && player.canUse(card, target, void 0, true)) {
						await player.useCard({ card, cards, targets: [target] });
					}
				},
				marktext: "祸",
				intro: {
					content: "expansion",
					markcount: "expansion",
				},
				onremove(player, skill) {
					const cards = player.getExpansions(skill);
					if (cards.length) {
						player.loseToDiscardpile({ cards });
					}
				},
				ai: { threaten: 1.05 },
			},
			damage: {
				audio: "hmaihuo",
				trigger: { source: "damageSource" },
				forced: true,
				locked: false,
				filter(event, player) {
					return event.player.hasSkill("hmaihuo_effect") && event.player.hasExpansions("hmaihuo_effect");
				},
				async content(event, trigger, player) {
					trigger.player.removeSkill("hmaihuo_effect");
				},
			},
		},
	},
            "hwanyi":{
		audio: 2,
		enable: "phaseUse",
		filter(event, player) {
			return player.getStorage("hwanyi_used").length < 4 && player.hasCard(card => get.is.yingbian(card), "hs");
		},
		chooseButton: {
			dialog(event, player) {
				var list = ["zhujinqiyuan", "chuqibuyi", "shuiyanqijunx", "dongzhuxianji"];
				list.removeArray(player.getStorage("hwanyi_used"));
				return ui.create.dialog("婉嫕", [list, "vcard"], "hidden");
			},
			filter(button, player) {
				return lib.filter.filterCard({ name: button.link[2] }, player, _status.event.getParent());
			},
			check(button) {
				return _status.event.player.getUseValue({ name: button.link[2] });
			},
			backup(links) {
				return {
					audio: "hwanyi",
					popname: true,
					viewAs: {
						name: links[0][2],
					},
					filterCard(card) {
						return get.is.yingbian(card);
					},
					check(card) {
						return 1 / Math.max(1, get.value(card));
					},
					position: "hs",
					onuse(links, player) {
						player.addTempSkill("hwanyi_used");
						player.markAuto("hwanyi_used", [links.card.name]);
					},
				};
			},
			prompt(links) {
				return "将一张应变牌当做" + get.translation(links[0][2]) + "使用";
			},
		},
		ai: { order: 8, result: { player: 1 } },
		subSkill: {
			backup: {},
			used: {
				charlotte: true,
				onremove: true,
			},
		},
	},
            "hxinxuanbei":{
		audio: "hxuanbei",
		enable: "phaseUse",
		usable: 1,
		filter(event, player) {
			return game.hasPlayer(current => lib.skill.hxinxuanbei.filterTarget(null, player, current));
		},
		filterTarget(card, player, target) {
			return target !== player && target.hasCards("hej");
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			const result = await player
				.choosePlayerCard({
					target,
					position: "hej",
					forced: true,
				})
				.forResult();
			if (!result.bool || !result.cards?.length) {
				return;
			}
			const card = result.cards[0];
			const cardx = get.autoViewAs({ name: "sha" }, [card]);
			if ((get.position(card) !== "j" && !game.checkMod(card, target, "unchanged", "cardEnabled2", target)) || !target.canUse(cardx, player, false)) {
				return;
			}
			const next = target.useCard({
				card: cardx,
				cards: [card],
				targets: [player],
				addCount: false,
			});
			await next;
			const num = player.hasHistory("damage", evt => evt.card === next.card) ? 2 : 1;
			await player.draw(num);
		},
		ai: {
			order: 7,
			result: {
				player(player, target) {
					return get.effect(target, { name: "guohe_copy" }, player, player) + get.effect(player, { name: "sha" }, target, player);
				},
			},
		},
	},
            "hxianwan":{
		audio: 2,
		enable: "chooseToUse",
		filter(event, player) {
			return (
				event.filterCard &&
				event.filterCard(
					{
						name: "sha" + (player.isLinked() ? "" : "n"),
						isCard: true,
					},
					player,
					event
				)
			);
		},
		viewAs(cards, player) {
			return {
				name: "sha" + (player.isLinked() ? "" : "n"),
				isCard: true,
			};
		},
		filterCard: () => false,
		selectCard: -1,
		prompt: "将武将牌重置并视为使用【杀】",
		log: false,
		check: () => 1,
		async precontent(event, trigger, player) {
			player.logSkill("hxianwan");
			await player.link();
		},
		ai: {
			order: 3.4,
			respondSha: true,
			respondShan: true,
			skillTagFilter(player, tag) {
				return tag == "respondSha" + (player.isLinked() ? "" : "n");
			},
			effect: {
				target(card, player, target, current) {
					if (get.tag(card, "respondShan") && current < 0 && !player.isLinked()) {
						return 0.4;
					}
				},
			},
		},
	},
            "hxuanbei":{
		audio: 2,
		trigger: {
			global: "phaseBefore",
			player: ["enterGame", "useCardAfter"],
		},
		filter(event, player) {
			if (event.name == "useCard") {
				return !player.hasSkill("hxuanbei_used", null, null, false) && (event.card.yingbian || get.is.yingbian(event.card)) && event.cards.someInD() && game.hasPlayer(current => player != current);
			}
			return event.name != "phase" || game.phaseNumber == 0;
		},
		async cost(event, trigger, player) {
			if (trigger.name == "useCard") {
				const cards = trigger.cards.filterInD();
				const { bool, targets } = await player
					.chooseTarget(get.prompt(event.name.slice(0, -5)), `令一名其他角色获得${get.translation(cards)}`, lib.filter.notMe)
					.set("ai", target => {
						let att = get.attitude(get.player(), target);
						if (att < 3) {
							return 0;
						}
						if (target.hasJudge("lebu")) {
							att /= 2;
						}
						if (target.hasSkillTag("nogain")) {
							att /= 10;
						}
						return att / (1 + get.distance(player, target, "absolute"));
					})
					.forResult();
				event.result = {
					bool: bool,
					targets: targets,
					cost_data: cards,
				};
			} else {
				event.result = {
					bool: true,
				};
			}
		},
		async content(event, trigger, player) {
			if (trigger.name == "useCard") {
				player.addTempSkill(event.name + "_used");
				const next = event.targets[0].gain(event.cost_data, "gain2");
				next.giver = player;
				await next;
			} else {
				const cards = [];
				while (cards.length < 2) {
					const card = get.cardPile2(i => get.is.yingbian(i) && !cards.includes(i));
					if (!card) {
						break;
					} else {
						cards.push(card);
					}
				}
				if (cards.length) {
					await player.gain(cards, "gain2");
				}
			}
		},
		subSkill: { used: { charlotte: true } },
	},
            "hxiongshu":{
		audio: 2,
		trigger: { global: "phaseUseBegin" },
		filter(event, player) {
			return player != event.player && event.player.countCards("h") > 0 && player.countCards("he") >= player.countMark("hxiongshu_count");
		},
		logTarget: "player",
		async cost(event, trigger, player) {
			const { player: target } = trigger;
			const num = player.countMark("hxiongshu_count");
			const goon = get.attitude(player, target) < 0;
			let next;
			if (num > 0) {
				next = player
					.chooseToDiscard("he", num, get.prompt(event.skill, target), `弃置${get.cnNumber(num)}张牌并展示其一张手牌`, "chooseonly")
					.set("goon", goon)
					.set("ai", card => {
						const { player, goon } = get.event();
						if (!goon) {
							return 0;
						}
						return 6 - player.countMark("hxiongshu_count") - get.value(card);
					});
			} else {
				next = player
					.chooseBool(get.prompt(event.skill, target), "展示其一张牌")
					.set("goon", goon)
					.set("ai", () => {
						return get.event().goon;
					});
			}
			event.result = await next.forResult();
		},
		async content(event, trigger, player) {
			const {
				targets: [target],
				cards,
				name: skillName,
			} = event;
			player.addTempSkill(skillName + "_count", "roundStart");
			player.addMark(skillName + "_count", 1, false);
			if (get.itemtype(cards) == "cards") {
				await player.discard(cards);
			}
			if (!target.countCards("h")) {
				return;
			}
			let result = await player.choosePlayerCard(target, true, "h").forResult();
			if (!result?.cards?.length) {
				return;
			}
			const [card] = result.cards,
				name = get.name(card),
				str = get.translation(target);
			await player.showCards(card, get.translation(player) + "对" + str + "发动了【凶竖】");
			result = await player
				.chooseControl("会使用", "不会使用")
				.set("prompt", "预测：" + str + "是否会使用" + get.translation(name) + "？")
				.set(
					"choice",
					(() => {
						if (!target.hasValueTarget(card)) {
							return 1;
						}
						return Math.random() < 0.5 ? 0 : 1;
					})()
				)
				.set("ai", () => get.event().choice)
				.forResult();
			if (typeof result?.index != "number") {
				return;
			}
			const { index } = result;
			if (Math.random() < 0.5) {
				target.storage.hxiongshu_ai = name;
				target.addTempSkill("hxiongshu_ai", "phaseUseAfter");
			}
			player
				.when({ global: "phaseUseEnd" })
				.filter(evt => evt == trigger)
				.step(async () => {
					if (target.hasHistory("useCard", evt => evt.card.name == name && evt.getParent("phaseUse") == trigger) == (index == 0)) {
						if (target.isIn()) {
							await target.damage();
						}
					} else {
						if (target.getCards("hej").includes(card)) {
							await player.gain(card, target, "give");
						} else if (get.position(card, true) == "d") {
							await player.gain(card, "gain2");
						}
					}
				})
				.assign({ audio: "hxiongshu", popup: true })
				.translation("凶竖");
		},
		ai: { expose: 0.35 },
		subSkill: {
			ai: {
				charlotte: true,
				onremove: true,
				ai: {
					effect: {
						player_use(card, player, target) {
							if (card.name == player.storage.hxiongshu_ai) {
								return "zeroplayertarget";
							}
						},
					},
				},
			},
			count: {
				charlotte: true,
				onremove: true,
			},
		},
	},
            "hjianhui":{
		init(player, skill) {
			player.addSkill(skill + "_record");
			const source = player.getAllHistory("damage", evt => evt.source && evt.source != player).lastItem?.source;
			if (source) {
				player.storage[skill] = source;
				player.markSkillCharacter(skill, source, "奸回", "这仇我记下了");
				player.addTip(skill, `${get.translation(skill)} ${get.translation(source)}`);
			}
		},
		onremove(player, skill) {
			delete player.storage[skill];
			player.removeSkill(skill + "_record");
			player.removeTip(skill);
		},
		audio: 2,
		getLastPlayer(evt, player) {
			var history = player.getAllHistory("damage");
			if (!history.length) {
				return null;
			}
			var i = history.indexOf(evt);
			if (i == -1) {
				i = history.length - 1;
			} else {
				i--;
			}
			for (i; i >= 0; i--) {
				if (history[i].source && history[i].source != player) {
					return history[i].source;
				}
			}
			return null;
		},
		trigger: { player: "damageEnd" },
		forced: true,
		filter(event, player) {
			return event.source?.isIn() && event.source == lib.skill.hjianhui.getLastPlayer(event, player) && event.source.countCards("he") > 0;
		},
		async content(event, trigger, player) {
			await trigger.source.chooseToDiscard("he", true);
		},
		group: "hjianhui_draw",
		subSkill: {
			draw: {
				audio: "hjianhui",
				trigger: { source: "damageSource" },
				forced: true,
				logTarget: "player",
				filter(event, player) {
					return event.player == lib.skill.hjianhui.getLastPlayer(event, player);
				},
				async content(event, trigger, player) {
					await player.draw();
				},
			},
			record: {
				charlotte: true,
				trigger: { player: "damageEnd" },
				filter(event, player) {
					return event.source && event.source !== player && event.source !== player.storage.hjianhui;
				},
				firstDo: true,
				forced: true,
				popup: false,
				async content(event, trigger, player) {
					const { source } = trigger;
					player.storage.hjianhui = source;
					player.markSkillCharacter("hjianhui", source, "奸回", "这仇我记下了");
					player.addTip("hjianhui", `${get.translation("hjianhui")} ${get.translation(source)}`);
				},
			},
		},
	},
        },
                dynamicTranslate: {
            hguangu(player) {
                if (player.storage.hguangu) return '转换技，出牌阶段限一次。阴：你可以观看牌堆顶的至多四张牌；<span class="bluetext">阳：你可以观看一名角色的至多四张手牌。</span>然后你可以使用其中的一张牌。';
                return '转换技，出牌阶段限一次。<span class="bluetext">阴：你可以观看牌堆顶的至多四张牌；</span>阳：你可以观看一名角色的至多四张手牌。然后你可以使用其中的一张牌。';
            },
        },
        translate:{
            "h_huirong":"慧容",
            "h_huirong_info":"隐匿技，锁定技。当你登场后，你令一名角色将手牌数摸至/弃至与体力值相同（至多摸至五张）。",
            "h_ciwei":"慈威",
            "h_ciwei_info":"一名角色于其回合内使用第二张牌时，若此牌为基本牌或普通锦囊牌，则你可以弃置一张牌，取消此牌的所有目标。",
            "h_caiyuan":"才媛",
            "h_caiyuan_info":"锁定技，当你扣减体力时，你从牌堆随机获得一张锦囊牌（你可以立即使用这张牌）并且获得一枚“才媛”标记直到你的下回合结束。结束阶段开始时，若你没有“才媛”标记且此回合不是你的第一个回合 ，则你摸两张牌。",
            "h_qianchong":"谦冲",
            "h_qianchong_info":"锁定技，若你的装备区内有牌且有红色，则你成为红色锦囊牌的目标时抽一张牌。有黑色，则你成为黑色锦囊牌的目标时取消之。",
            "h_qcweimu":"谦冲",
            "h_qcweimu_info":"",
            "h_qcmingzhe":"谦冲",
            "h_qcmingzhe_info":"",
            "h_yanxi":"宴戏",
            "h_yanxi2":"宴戏",
            "h_yanxi_info":"出牌阶段，你可选择一名有手牌的角色。你将该角色的一张随机手牌与牌堆顶的两张牌混合后展示，并选择其中一张。若你以此法选择的是该角色的手牌，则你获得这三张牌。否则你获得选择的牌。你通过〖宴戏〗获得的牌，不计入当前回合的手牌上限。",
            hguangu: "观骨",
            hguangu_info: "转换技，出牌阶段限一次。阴：你可以观看牌堆顶的至多四张牌；阳：你可以观看一名角色的至多四张手牌。然后你可以使用其中的一张牌。",
            hxiaoyong: "啸咏",
            hxiaoyong_info: "锁定技。当你于回合内首次使用字数为X的牌时，你重置〖观骨〗（X为你上次发动〖观骨〗观看的牌数）。",
            h_yifa: "仪法",
            h_yifa2: "仪法",
            h_yifa_info: "锁定技，其他角色使用【杀】或黑色普通锦囊牌指定你为目标后，其手牌上限-1直到其回合结束。",
            hbihun: "弼昏",
            hbihun_info: "锁定技。当你使用牌指定其他角色为目标时，若你的手牌数大于手牌上限且若此牌的目标数：大于1，取消此目标；为1，其获得此牌。",
            hchuanwu: "穿屋",
            hchuanwu_info: "锁定技。当你造成或受到伤害后，你令武将牌上的前X个未失效的技能失效直到回合结束。然后你摸等同于你此次失效的技能数张牌（X为你的攻击范围）。",
            hjianhe: "剑合",
            hjianhe_info: "出牌阶段每名角色限一次。你可以重铸至少两张同名牌或至少两张装备牌，然后令一名角色选择一项：1.重铸等量张与你以此法重铸的牌类型相同的牌；2.受到你造成的1点雷电伤害。",
            hsanchen: "三陈",
            hsanchen_info: "出牌阶段限一次。你可选择一名本回合内未选择过的角色。其摸三张牌，然后弃置三张牌。若其未以此法弃置牌或以此法弃置的牌的类别均不相同，则其摸一张牌且〖三陈〗于此阶段内使用次数上限+1。",
            hsanchen_info_guozhan: "出牌阶段，你可选择一名本回合内未选择过的角色。其摸三张牌，然后弃置三张牌。若其未以此法弃置牌或以此法弃置的牌的类别均不相同，则其摸一张牌且你获得技能〖破竹〗直到回合结束。否则你本阶段内不能再发动〖三陈〗。",
            hzhaotao: "诏讨",
            hzhaotao_info: "觉醒技，准备阶段，若你本局游戏内发动〖三陈〗的次数大于2，则你减1点体力上限并获得〖破竹〗。",
            hpozhu: "破竹",
            hpozhu_info: "出牌阶段，你可以将一张手牌当做【出其不意】使用。若你未因此牌造成过伤害，则你不能再发动〖破竹〗直到回合结束。",
            hhuaiyuan: "怀远",
            hhuaiyuanx: "绥",
            hhuaiyuan_info: "①游戏开始时，你将你的手牌标记为“绥”。②当你失去一张“绥”后，你令一名角色执行一项：⒈其的手牌上限+1。⒉其的攻击范围+1。⒊其摸一张牌。③当你死亡时，你可令一名其他角色的手牌上限+X，且攻击范围+Y（X和Y为你自己被执行过〖怀远②〗的选项一和选项二的次数）。",
            hchongxin: "崇信",
            hchongxin_info: "出牌阶段限一次，你可重铸一张牌，且令一名有手牌的其他角色也重铸一张牌。",
            hdezhang: "德彰",
            hdezhang_info: "觉醒技。准备阶段，若你没有“绥”，则你减1点体力上限并获得〖卫戍〗。",
            hweishu: "卫戍",
            hweishu_info: "锁定技。①当你于摸牌阶段外不因〖卫戍①〗而摸牌后，你令一名角色摸一张牌。②当你于弃牌阶段外不因〖卫戍②〗而弃置牌后，你弃置一名其他角色的一张牌。",
            htaoyin: "韬隐",
            htaoyin2: "韬隐",
            htaoyin_info: "隐匿技，当你登场后，若当前回合角色存在且不是你，则你可令该角色本回合的手牌上限-2。",
            hyimie: "夷灭",
            hyimie2: "夷灭",
            hyimie_info: "每回合限一次，当你对其他角色造成伤害时，若伤害值X小于Y，则你可失去1点体力，将伤害值改为Y。此伤害结算结束后，其回复(Y-X)点体力（Y为其体力值）。",
            hruilve: "睿略",
            hruilve2: "睿略",
            hruilve_info: "主公技，其他晋势力角色的出牌阶段限一次，该角色可以将一张带有伤害标签的基本牌或锦囊牌交给你。",
            htairan: "泰然",
            htairan2: "泰然",
            htairan_info: "锁定技，回合结束时，你将体力回复至体力上限，并将手牌摸至体力上限（称为“泰然”牌，且至多摸五张）。然后你的下一个出牌阶段开始时，你失去上一次以此法回复的体力值的体力，弃置所有“泰然”牌。",
            htuishi: "推弑",
            htuishi_info: "隐匿技，你于其他角色A的回合内登场时，可于此回合结束时选择其攻击范围内的一名角色B。A选择一项：①对B使用一张【杀】。②你对A造成1点伤害。",
            hzhaoran: "昭然",
            hzhaoran2: "昭然",
            hzhaoran_info: "出牌阶段开始时，你可令你的手牌对其他角色可见直到出牌阶段结束。若如此做，当你于此阶段内失去一张手牌后，若你的手牌里没有与此牌花色相同的牌且你本回合内未因该花色的牌触发过此效果，则你选择一项：①摸一张牌。②弃置一名其他角色的一张牌。",
            hchengwu: "成务",
            hchengwu_info: "主公技，锁定技，其他晋势力角色攻击范围内的角色视为在你的攻击范围内。",
            hdaigong: "怠攻",
            hdaigong_info: "每回合限一次。当你受到伤害时，你可以展示所有手牌，然后令伤害来源选择一项：交给你一张与你所有手牌花色均不相同的一张牌，或防止此伤害。",
            hzhaosong: "诏颂",
            hzhaosong_info: "一名其他角色的摸牌阶段结束时，若其没有因〖诏颂〗而获得的标记，则你可令其正面向上交给你一张手牌。根据此牌的类型，该角色获得对应的标记和效果：<br>锦囊牌：“诔”标记。当拥有者进入濒死状态时，其可弃置所有“诔”，将体力回复至1点并摸一张牌。<br>装备牌：“赋”标记。拥有者的出牌阶段开始时，其可弃置所有“赋”，弃置一名角色区域内的至多两张牌。<br>基本牌：“颂”标记。当使用者使用仅指定一个目标的【杀】时，其可弃置“颂”，为此【杀】增加至多两个目标（有距离限制）。",
            hlisi: "离思",
            hlisi_info: "当你于回合外使用的牌结算结束后，你可将其交给一名手牌数不大于你的其他角色。",
            hwanyi: "婉嫕",
            hwanyi_info: "每回合每项限一次。出牌阶段，你可以将一张具有应变效果的牌当做【逐近弃远】/【出其不意】/【水淹七军】/【洞烛先机】使用。",
            hmaihuo: "埋祸",
            hmaihuo_info: "①当你成为其他角色使用【杀】的目标后，若此【杀】不为转化牌且有对应的实体牌且其武将牌上没有“祸”且你是此牌的唯一目标，则你可以令此牌对你无效，并将此【杀】置于其武将牌上，称为“祸”。②一名其他角色的出牌阶段开始时，若其武将牌上有“祸”，则其对你使用此“祸”（有距离限制且计入次数限制，若你不是此牌的合法目标，则改为将此“祸”置入弃牌堆）。③当你对有“祸”的其他角色造成伤害后，你移去其“祸”。",
            hxinwanyi: "婉嫕",
            hxinwanyi_info: "①当你使用【杀】或普通锦囊牌指定其他角色为唯一目标后，你可将其的一张牌置于你的武将牌上作为“嫕”。②你不能使用/打出/弃置与“嫕”花色相同的牌。③结束阶段或当你受到伤害后，你令一名角色获得你的一张“嫕”。",
            hxuanbei: "选备",
            hxuanbei_info: "①游戏开始时，你从牌堆中获得两张具有应变标签的牌。②每回合限一次。当你使用的具有应变标签的牌结算结束后，你可将此牌对应的所有实体牌交给一名其他角色。",
            hxianwan: "娴婉",
            hxianwan_info: "①当你需要使用【闪】时，若你的武将牌未横置，则你可以横置武将牌并视为使用【闪】。②当你需要使用【杀】时，若你的武将牌横置，则你可以重置武将牌并视为使用【杀】。",
            hxinxuanbei: "选备",
            hxinxuanbei_info: "出牌阶段限一次。你可选择一名其他角色区域内的一张牌。然后其对你使用对应实体牌为此牌的【杀】。然后若此【杀】，未对你造成过伤害，你摸一张牌；对你造成过伤害，你摸两张牌。",
            hxiongshu: "凶竖",
            hxiongshu_info: "其他角色的出牌阶段开始时，你可弃置X张牌（X为你本轮内此前已发动过此技能的次数，为0则不弃）并展示其一张手牌，然后你预测“其本阶段内是否会使用与展示牌牌名相同的牌”。此阶段结束时，若你的预测正确，则你对其造成1点伤害；否则你获得展示牌。",
            hjianhui: "奸回",
            hjianhui_info: "锁定技。你记录上次对你造成伤害的其他角色。当你对其造成伤害后，你摸一张牌；当你受到其造成的伤害后，其弃置一张牌。",
            "#hzhaosong1": "领诏者，可上而颂之。",
            "#hzhaosong2": "今为诏，以上告下也。",
            "#hlisi1": "骨肉至亲，化为他人。",
            "#hlisi2": "梦想魂归，见所思兮。",
            "#ext:hh_晋/hzhaosong1":"领诏者，可上而颂之。",
            "#ext:hh_晋/hzhaosong2":"今为诏，以上告下也。",
            "#ext:hh_晋/hlisi1":"骨肉至亲，化为他人。",
            "#ext:hh_晋/hlisi2":"梦想魂归，见所思兮。",
            "#hh_zuofen:die": "惨怆愁悲……",
            "#hwanyi1": "天性婉嫕，易以道御。",
            "#hwanyi2": "婉嫕利珍，为后攸行。",
            "#hmaihuo1": "祸根未决，转而滋蔓。",
            "#hmaihuo2": "无德之亲，终为祸根。",
            "#ext:hh_晋/hwanyi1":"天性婉嫕，易以道御。",
            "#ext:hh_晋/hwanyi2":"婉嫕利珍，为后攸行。",
            "#ext:hh_晋/hmaihuo1":"祸根未决，转而滋蔓。",
            "#ext:hh_晋/hmaihuo2":"无德之亲，终为祸根。",
            "#hh_yangzhi:die": "贾氏……构陷……",
            "#hxuanbei1": "博选良家，以充后宫。",
            "#hxuanbei2": "非良家，不可选也。",
            "#hxianwan1": "婉而从物，不竞不争。",
            "#hxianwan2": "娴婉恭谨，重贤加礼。",
            "#ext:hh_晋/hxuanbei1":"博选良家，以充后宫。",
            "#ext:hh_晋/hxuanbei2":"非良家，不可选也。",
            "#ext:hh_晋/hxianwan1":"婉而从物，不竞不争。",
            "#ext:hh_晋/hxianwan2":"娴婉恭谨，重贤加礼。",
            "#hh_yangyan:die": "一旦殂损，痛悼伤怀……",
            "#hxiongshu1": "怀志拥权，谁敢不服？",
            "#hxiongshu2": "天下凶凶，由我一人。",
            "#hjianhui1": "一箭之仇，十年不忘！",
            "#hjianhui2": "此仇不报，怨恨难消！",
            "#ext:hh_晋/hxiongshu1":"怀志拥权，谁敢不服？",
            "#ext:hh_晋/hxiongshu2":"天下凶凶，由我一人。",
            "#ext:hh_晋/hjianhui1":"一箭之仇，十年不忘！",
            "#ext:hh_晋/hjianhui2":"此仇不报，怨恨难消！",
            "#hh_jin_jiachong:die": "任元褒，吾与汝势不两立！",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_wangyuanji.jpg","h_yanghuiyu.jpg","hh_zuofen.jpg","hh_zuofen.mp3","hh_yangzhi.jpg","hh_yangzhi.mp3","hh_yangyan.jpg","hh_yangyan.mp3","hh_jin_jiachong.jpg","hh_jin_jiachong.mp3"],"card":[],"skill":["hzhaosong1.mp3","hzhaosong2.mp3","hlisi1.mp3","hlisi2.mp3","hmaihuo1.mp3","hmaihuo2.mp3","hwanyi1.mp3","hwanyi2.mp3","hxianwan1.mp3","hxianwan2.mp3","hxuanbei1.mp3","hxuanbei2.mp3","hxiongshu1.mp3","hxiongshu2.mp3","hjianhui1.mp3","hjianhui2.mp3"]}}})