game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_sp2",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_kebineng":["male","qun",4,["h_pingduan"],[]],
            "h_shenpei":["male","qun",3,["h_beizhan","h_shouye","h_gangzhi"],[]],
            "h_baosanniang":["female","shu",3,["hwuniang", "hzhennan", "hxushen"],[]],
            "h_huangquan":["male","shu",3,["h_dianhu","h_jianji"],[]],
            "h_hucheer":["male","qun",4,["h_daoji","h_fuzhong"],[]],
            "h_wenyang":["male","wei",5,["h_lvli","h_choujue"],[]],
            "h_chunyuqiong":["male","qun",4,["h_cangchu","h_liangying","h_shishou"],[]],"h_dongxie":["female","qun","3/5",["hjiaowei", "hbianyu", "hfengyao"],[]],
            "h_weizi":["male","qun",3,["hyuanzi","hliejie"],[]],
            "h_zhujun":["male","qun",4,["holfendi","holjuxiang","holcuipo"],[]],
            "h_qinghegongzhu":["female","wei",3,["hzengou","hqhzhangji"],[]],
            "h_qinlang":["male","wei",3,["hxianying"],[]],
            "h_huanshujun":["female","wei",3,["hhuanpei","hwenyi","hmiaoxin"],[]],
            "h_fengfangnv":["female","qun",3,["hzhuangshu","hchuiti"],[]],
            "h_ruiji":["female","wu",3,["hqiaoli","hqingliang"],[]],
            "h_chendeng":["male","qun",4,["holfengji","holxuanhui"],[]],
        "h_dongzhao":["male","wei",3,["holxianlve","holzaowang"],[]],
        "h_caoteng":["male","qun",3,["holyongzu","holqingliu"],[]],
        "h_quhuang":["male","wu",3,["holqiejian","holnishou"],[]],
        "h_mengda":["male","shu",4,["holgoude"],[]],},
        translate:{
            "h_kebineng":"轲比能",
            "h_shenpei":"审配",
            "h_weizi":"卫兹",
            "h_zhujun":"朱儁",
            "h_qinghegongzhu":"清河公主",
            "h_qinlang":"秦朗",
            "h_huanshujun":"环淑君",
            "h_baosanniang":"鲍三娘",
            "h_huangquan":"黄权",
            "h_hucheer":"胡车儿",
            "h_wenyang":"文鸯",
            "h_chunyuqiong":"淳于琼",
            "h_fengfangnv":"冯妤",
            "h_ruiji":"芮姬",
            "h_chendeng":"陈登",
            "h_dongxie":"董翓",
        
        "h_dongzhao":"董昭",
        "h_caoteng":"曹腾",
        "h_quhuang":"屈晃",
        "h_mengda":"孟达",},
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
            h_pingduan: {
                audio: 2,
                enable: "phaseUse",
                usable: 1,
                filterTarget: true,
                async content(event, trigger, player) {
                    const target = event.targets[0],
                        str = player != target ? `###${get.translation(player)}对你发动了【平端】###` : `###平端###`;
                    const { bool: use } = await target
                        .chooseToUse(function (card, player, event) {
                            return get.type(card) == "basic" && lib.filter.cardEnabled.apply(this, arguments);
                        }, str + `你可以使用一张基本牌，然后摸一张牌`)
                        .set("addCount", false)
                        .forResult();
                    if (!use) {
                        return;
                    }
                    await target.draw();
                    if (!target.countCards("he", card => get.type2(card) == "trick" && target.canRecast(card, target))) {
                        return;
                    }
                    const { cards } = await target
                        .chooseCard(
                            "he",
                            (card, player) => {
                                return get.type2(card) == "trick" && player.canRecast(card, player);
                            },
                            str + `你可以重铸一张锦囊牌，然后摸一张牌`
                        )
                        .set("ai", card => 11 - get.value(card))
                        .forResult();
                    if (!cards || !cards.length) {
                        return;
                    }
                    await target.recast(cards);
                    await target.draw();
                    if (!target.countCards("e")) {
                        return;
                    }
                    const result = await target
                        .chooseCard(str + `你可以交给${get.translation(player)}你装备区的一张牌，然后摸一张牌`, "e")
                        .set("ai", card => {
                            if (get.attitude(target, player) > 0) {
                                return get.value(card);
                            }
                            return 0;
                        })
                        .forResult();
                    if (!result.bool || !result.cards || !result.cards.length) {
                        return;
                    }
                    await target.give(result.cards, player);
                    await target.draw();
                },
                ai: {
                    order: 6,
                    result: {
                        target(player, target) {
                            return target.countCards("he") + 0.5;
                        },
                    },
                },
            },
            hjiaowei: {
        audio: 2,
        trigger: { player: "useCard" },
        filter(event, player) {
            if (player.countCards("h") <= player.getHp()) {
                return false;
            }
            return get.color(event.card) === "black" && game.hasPlayer(target => target.getHp() <= player.getHp());
        },
        logTarget(event, player) {
            return game.filterPlayer(target => target.getHp() <= player.getHp()).sortBySeat();
        },
        forced: true,
        content() {
            trigger.directHit.addArray(event.targets);
            game.log(event.targets, "不可响应", trigger.card);
        },
        ai: {
            directHit_ai: true,
            skillTagFilter(player, tag, arg) {
                if (!arg?.card || get.color(arg.card) !== "black") {
                    return;
                }
                const filter = card => !ui.selected.cards.includes(card) || arg.card !== card || !arg.card?.cards?.includes(card);
                if (player.countCards("h", filter) <= player.getHp()) {
                    return false;
                }
                return arg?.target && arg.target.getHp() <= player.getHp();
            },
        },
        mod: {
            ignoredHandcard(card, player) {
                if (get.color(card) == "black") {
                    return true;
                }
            },
            cardDiscardable(card, player, name) {
                if (name == "phaseDiscard" && get.color(card) == "black") {
                    return false;
                }
            },
            targetInRange(card, player, target) {
                if (player.countCards("h") <= player.getHp()) {
                    return;
                }
                if (target.getHp() <= player.getHp() && get.color(card) == "black") {
                    return true;
                }
            },
        },
    },
    hbianyu: {
        audio: 2,
        trigger: {
            source: "damageSource",
            player: "damageEnd",
        },
        filter(event, player) {
            if (!event.card || event.card.name !== "sha") {
                return false;
            }
            return event.player.isIn() && Math.min(event.player.getDamagedHp(), event.player.countCards("h")) > 0;
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
            const target = trigger.player,
                num = target.getDamagedHp();
            const result = await player
                .choosePlayerCard(target, true, "h", [1, num])
                .set(
                    "prompt",
                    (() => {
                        return '###鞭御###<div class="text center">令' + get.translation(target) + "至多" + get.cnNumber(num) + "张手牌为无次数限制的【杀】</div>";
                    })()
                )
                .forResult();
            if (result?.bool && result.cards?.length) {
                target.addSkill("hbianyu_viewAs");
                target.addGaintag(result.cards, "hbianyu_viewAs");
                if ([player, target].some(current => current.getCards("h").every(card => get.name(card, current) == "sha"))) {
                    await player.draw(2);
                }
            }
        },
        subSkill: {
            viewAs: {
                mod: {
                    cardname(card) {
                        if (get.itemtype(card) === "card" && card.hasGaintag("hbianyu_viewAs")) {
                            return "sha";
                        }
                    },
                    cardnature(card) {
                        if (get.itemtype(card) === "card" && card.hasGaintag("hbianyu_viewAs")) {
                            return false;
                        }
                    },
                    cardUsable(card) {
                        if (card.name === "sha" && card.cards?.length === 1 && card.cards[0].hasGaintag("hbianyu_viewAs")) {
                            return Infinity;
                        }
                    },
                },
                charlotte: true,
                onremove: (player, skill) => player.removeGaintag(skill),
                trigger: { player: "useCard1" },
                filterx(event, player) {
                    if (get.type(event.card) !== "basic") {
                        return true;
                    }
                    if (event.card.name !== "sha" || event.addCount === false) {
                        return false;
                    }
                    if (!event.cards || event.cards.length !== 1) {
                        return false;
                    }
                    return player.hasHistory("lose", evt => {
                        const evtx = evt.relatedEvent || evt.getParent();
                        if (evtx !== event) {
                            return false;
                        }
                        return Object.keys(evt.gaintag_map).some(i => evt.gaintag_map[i].includes("hbianyu_viewAs"));
                    });
                },
                forced: true,
                popup: false,
                firstDo: true,
                content() {
                    if (get.type(trigger.card) !== "basic") {
                        player.removeSkill(event.name);
                    } else {
                        trigger.addCount = false;
                    }
                },
                mark: true,
                intro: { content: "选择的牌视为无次数限制的【杀】直到使用非基本牌" },
            },
        },
    },
    hfengyao: {
        audio: 2,
        trigger: {
            source: "damageBegin1",
            global: ["loseAfter", "loseAsyncAfter", "gainAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter"],
        },
        filter(event, player) {
            if (event.name === "damage") {
                return [player, event.player].some(target =>
                    target.hasVCard(card => {
                        return get.suit(card) === "spade" && lib.filter.cardDiscardable(card, player);
                    }, "ej")
                );
            }
            if (player.isHealthy()) {
                return false;
            }
            return game.hasPlayer2(target => event.getl?.(target)?.es?.some(card => get.suit(card, target) === "spade"));
        },
        locked: true,
        async cost(event, trigger, player) {
            if (trigger.name === "damage") {
                const target = trigger.player;
                const dialog = ['###凤瑶###<div class="text center">弃置你或' + get.translation(target) + "场上的一张黑桃牌，令此伤害+1</div>"];
                for (const current of [player, target]) {
                    for (const pos of ["e", "j"]) {
                        const cards = current.getCards(pos, card => get.suit(card) === "spade" && lib.filter.cardDiscardable(card, player));
                        if (cards.length) {
                            dialog.push('<div class="text center">' + (current === player ? "你" : get.translation(current)) + "的" + { e: "手牌区", j: "装备区" }[pos] + "</div>");
                            dialog.push(cards);
                        }
                    }
                }
                event.result = await player
                    .chooseButton(dialog, true)
                    .set("ai", button => {
                        const player = get.player(),
                            card = button.link,
                            owner = get.owner(card);
                        return -get.attitude(player, owner) * get.value(card, owner);
                    })
                    .forResult();
                event.result.cards = event.result.links;
                event.result.targets = [target];
            } else {
                event.result = { bool: true };
            }
        },
        async content(event, trigger, player) {
            if (trigger.name === "damage") {
                const owner = get.owner(event.cards[0]);
                await owner.modedDiscard(event.cards);
                trigger.num++;
            } else {
                await player.recover();
            }
        },
    },
    hyuanzi: {
        audio: "ext:hh_sp2:2",
        trigger: { global: "phaseZhunbeiBegin" },
        logTarget: "player",
        filter(event, player) {
            return player != event.player && event.player.isIn() && player.countCards("h") > 0 && !player.hasSkill("hyuanzi_round", null, null, false);
        },
        check(event, player) {
            if (event.player.hasJudge("lebu") || get.attitude(player, event.player) < 2) {
                return false;
            }
            return game.hasPlayer(function (current) {
                return current !== player && current !== event.player && event.player.inRange(current) && get.attitude(event.player, current) < 0;
            });
        },
        content() {
            var cards = player.getCards("h");
            player.give(cards, trigger.player);
            player.addTempSkill("hyuanzi_effect");
            player.addTempSkill("hyuanzi_round", "roundStart");
        },
        subSkill: {
            effect: {
                charlotte: true,
                audio: "ext:hh_sp2:hyuanzi",
                trigger: { global: "damageSource" },
                forced: true,
                filter(event, player) {
                    var source = event.source;
                    return source && source == _status.currentPhase && player.countCards("h") <= source.countCards("h");
                },
                content() {
                    player.draw(2);
                },
            },
            round: { charlotte: true },
        },
    },
    hliejie: {
        audio: "ext:hh_sp2:2",
        trigger: { player: "damageEnd" },
        direct: true,
        filter(event, player) {
            return player.countCards("he") > 0;
        },
        content() {
            "step 0";
            var source = trigger.source;
            var prompt2 = "弃置至多三张牌并摸等量的牌";
            if (source) {
                prompt2 += "，若弃置的牌中有红色牌，则弃置" + get.translation(source) + "至多等量的牌";
            }
            var next = player.chooseToDiscard("he", [1, 3], get.prompt("hliejie"), prompt2);
            next.set("ai", function (card) {
                return 6 - get.value(card);
            });
            if (source) {
                next.logSkill = ["hliejie", source];
            } else {
                next.logSkill = "hliejie";
            }
            "step 1";
            if (result.bool) {
                var cards = result.cards;
                player.draw(cards.length);
                if (trigger.source) {
                    var num = cards.filter(function (i) {
                        return get.color(i, player) == "red";
                    }).length;
                    if (num > 0) {
                        player.discardPlayerCard(trigger.source, "he", [1, num]).set("forceAuto", true);
                    }
                }
            }
        },
    },
    holfendi: {
        audio: "ext:hh_sp2:2",
        trigger: { player: "useCardToPlayered" },
        filter(event, player) {
            return event.targets.length == 1 && event.card.name == "sha" && event.targets[0].countCards("h") > 0;
        },
        logTarget: "target",
        async cost(event, trigger, player) {
            const { target } = trigger;
            event.result = await player
                .choosePlayerCard(target, "h", [1, player.maxHp], `分敌：展示${get.translation(target)}至多${get.cnNumber(player.maxHp, true)}张手牌`, "allowChooseAll")
                .set("ai", button => {
                    if (_status.event.all) {
                        return 1;
                    }
                    if (ui.selected.buttons.length) {
                        return 0;
                    }
                    return Math.random();
                })
                .set("all", !target.mayHaveShan(player, "use") && Math.random() < 0.75)
                .set("forceAuto", true)
                .forResult();
        },
        async content(event, trigger, player) {
            const { cards, name } = event,
                { target } = trigger;
            await target.showCards(cards, get.translation(player) + "对" + get.translation(target) + "发动了【分敌】");
            target.addTempSkill("holfendi_tag");
            target.addGaintag(cards, "holfendi_tag");
            target.markAuto("holfendi_tag", [trigger.getParent()]);
            player
                .when({
                    source: "damageSource",
                    player: "useCardAfter",
                })
                .filter(evt => {
                    if (evt.name == "useCard") {
                        return evt == trigger.getParent();
                    }
                    return evt.getParent(evtx => evtx == trigger.getParent(), true) && evt.player == target;
                })
                .step(async (event, trigger, player) => {
                    if (trigger.name == "useCard") {
                        return;
                    }
                    player.logSkill(name, [target]);
                    const cardsx = [...target.getCards("h"), ...Array.from(ui.discardPile)].filter(card => cards.includes(card));
                    if (cardsx.length) {
                        await player.gain(cardsx, "give");
                    }
                });
        },
        subSkill: {
            tag: {
                charlotte: true,
                onremove(player, skill) {
                    player.removeGaintag(skill);
                    delete player.storage[skill];
                },
                trigger: { global: "useCardAfter" },
                filter(event, player) {
                    return player.getStorage("holfendi_tag").includes(event);
                },
                forced: true,
                popup: false,
                async content(event, trigger, player) {
                    const { name } = event;
                    player.unmarkAuto(name, [trigger]);
                    if (!player.getStorage(name).length) {
                        player.removeSkill(name);
                    }
                },
                mod: {
                    cardEnabled(card, player) {
                        if (!card?.cards?.length || card.cards?.some(i => !i.hasGaintag("holfendi_tag"))) {
                            return false;
                        }
                        if (get.itemtype(card) == "card") {
                            if (!card.hasGaintag("holfendi_tag")) {
                                return false;
                            }
                        }
                    },
                    cardRespondable(card, player) {
                        return lib.skill.holfendi_tag.mod.cardEnabled.apply(this, arguments);
                    },
                    cardSavable(card, player) {
                        return lib.skill.holfendi_tag.mod.cardEnabled.apply(this, arguments);
                    },
                },
            },
        },
    },
    holjuxiang: {
        audio: "ext:hh_sp2:2",
        trigger: {
            player: "gainAfter",
            global: "loseAsyncAfter",
        },
        usable: 1,
        filter(event, player) {
            const evt = event.getParent("phaseDraw");
            if (evt?.name == "phaseDraw") {
                return false;
            }
            const hs = player.getCards("h"),
                cards = event.getg(player).filter(i => hs.includes(i));
            return cards.length && cards.every(card => lib.filter.cardDiscardable(card, player, "holjuxiang"));
        },
        check(event, player) {
            const target = _status.currentPhase;
            if (!target || get.attitude(player, target) <= 0) {
                return false;
            }
            const evt = event.getParent("phase");
            if (!evt || !evt.phaseList.some((phase, index) => index >= evt.num && phase.startsWith("phaseUse"))) {
                return false;
            }
            if (target.getCardUsable({ name: "sha" }) >= target.countCards("hs", "sha")) {
                return false;
            }
            if (!target.hasValueTarget({ name: "sha" })) {
                return false;
            }
            const hs = player.getCards("h"),
                cards = event.getg(player).filter(i => hs.includes(i));
            return cards.reduce((val, card) => val + get.value(card), 0) < 10;
        },
        prompt2(event, player) {
            const hs = player.getCards("h"),
                cards = event.getg(player).filter(i => hs.includes(i)),
                target = _status.currentPhase;
            let str = `弃置${get.translation(cards)}`;
            if (target?.isIn()) {
                str = `${str}，然后令${get.translation(target)}本回合出杀次数+${cards.length}`;
            }
            return str;
        },
        async content(event, trigger, player) {
            const hs = player.getCards("h"),
                cards = trigger.getg(player).filter(i => hs.includes(i));
            await player.modedDiscard(cards);
            const target = _status.currentPhase;
            if (target?.isIn()) {
                player.line(target);
                target.addTempSkill("holjuxiang_sha");
                target.addMark("holjuxiang_sha", cards.length, false);
            }
        },
        subSkill: {
            sha: {
                charlotte: true,
                intro: { content: "使用【杀】的次数上限+#" },
                onremove: true,
                mod: {
                    cardUsable(card, player, num) {
                        if (card.name == "sha") {
                            return num + player.countMark("holjuxiang_sha");
                        }
                    },
                },
            },
        },
    },
    holcuipo: {
        audio: "ext:hh_sp2:2",
        trigger: { player: "useCard" },
        forced: true,
        filter(event, player) {
            return get.cardNameLength(event.card) == player.getHistory("useCard").indexOf(event) + 1;
        },
        content() {
            var card = trigger.card;
            if (card.name == "sha" || (get.type(card) == "trick" && get.tag(card, "damage") > 0)) {
                trigger.baseDamage++;
            } else {
                player.draw();
            }
        },
        mod: {
            aiOrder(player, card, num) {
                if (typeof card == "object" && get.cardNameLength(card) == player.getHistory("useCard").length + 1) {
                    return num + 10;
                }
            },
        },
    },
    hzengou: {
        audio: "ext:hh_sp2:2",
        trigger: { global: "useCard" },
        filter(event, player) {
            return (
                event.card.name == "shan" &&
                player.inRange(event.player) &&
                (player.hp > 0 ||
                    player.hasCard(function (card) {
                        return get.type(card) != "basic" && lib.filter.cardDiscardable(card, player, "hzengou");
                    }, "eh"))
            );
        },
        logTarget: "player",
        check(event, player) {
            if (get.attitude(player, event.player) >= 0) {
                return false;
            }
            if (get.damageEffect(event.player, event.getParent(3).player, player, get.nature(event.card)) <= 0) {
                return false;
            }
            if (
                player.hasCard(function (card) {
                    return get.type(card) != "basic" && get.value(card) < 7 && lib.filter.cardDiscardable(card, player, "hzengou");
                }, "eh")
            ) {
                return true;
            }
            return player.hp > Math.max(1, event.player.hp);
        },
        content() {
            "step 0";
            trigger.all_excluded = true;
            var str = "弃置一张非基本牌";
            if (player.hp > 0) {
                str += "，或点「取消」失去1点体力";
            }
            var next = player
                .chooseToDiscard(
                    str,
                    function (card) {
                        return get.type(card) != "basic";
                    },
                    "he"
                )
                .set("ai", function (card) {
                    return 7 - get.value(card);
                });
            if (player.hp <= 0) {
                next.set("forced", true);
            }
            "step 1";
            if (!result.bool) {
                player.loseHp();
            }
            "step 2";
            var cards = trigger.cards.filterInD();
            if (cards.length) {
                player.gain(cards, "gain2");
            }
        },
    },
    hqhzhangji: {
        audio: "ext:hh_sp2:2",
        trigger: { global: "phaseJieshuBegin" },
        direct: true,
        filter(event, player) {
            if (!event.player.isIn()) {
                return false;
            }
            if (player.getHistory("sourceDamage").length > 0) {
                return true;
            }
            if (player.getHistory("damage").length > 0) {
                return event.player.countCards("he") > 0;
            }
            return false;
        },
        content() {
            "step 0";
            event.target = trigger.player;
            if (player.getHistory("sourceDamage").length) {
                player
                    .chooseBool(get.prompt("hqhzhangji", event.target), "令" + get.translation(event.target) + "摸两张牌")
                    .set("choice", get.attitude(player, event.target) > 0)
                    .set("ai", () => _status.event.choice);
            } else {
                event.goto(2);
            }
            "step 1";
            if (result.bool) {
                player.logSkill("hqhzhangji", target);
                event.logged = true;
                target.draw(2);
            }
            "step 2";
            if (target.isIn() && target.countCards("he") > 0 && player.getHistory("damage").length > 0) {
                player
                    .chooseBool(get.prompt("hqhzhangji", event.target), "令" + get.translation(event.target) + "弃置两张牌")
                    .set("choice", get.attitude(player, event.target) < 0)
                    .set("ai", () => _status.event.choice);
            } else {
                event.finish();
            }
            "step 3";
            if (result.bool) {
                if (!event.logged) {
                    player.logSkill("hqhzhangji", target);
                }
                target.chooseToDiscard("he", true, 2);
            }
        },
    },
    hxianying: {
        audio: "ext:hh_sp2:2",
        trigger: { player: ["damageEnd", "phaseZhunbeiBegin"] },
        check(event, player) {
            const num = player.getRoundHistory("useSkill", evt => evt.skill == "hxianying").length;
            if (num > 2) {
                const num2 = player.countCards("he");
                return !num2 || num2 > num + 1 || num2 + 2 < num + 1;
            }
            return true;
        },
        async content(event, trigger, player) {
            await player.draw(2);
            const hs = player.getCards("he", card => lib.filter.cardDiscardable(card, player, "hxianying"));
            const record = event.name + "_record",
                effect = event.name + "_effect",
                storage = player.getStorage(record),
                choices = Array.from({ length: hs.length + 1 })
                    .map((_, i) => i)
                    .filter(i => !storage.includes(i));
            player.addTempSkill(record, "roundStart");
            let result;
            switch (Math.sign(hs.length - Math.min(...choices))) {
                case -1:
                    result = { bool: false };
                    break;
                case 0:
                    result = { bool: true, cards: hs };
                    break;
                case 1:
                    result = await player
                        .chooseToDiscard("he", [0, Infinity], get.prompt(event.name), `你可以弃置任意张牌，若这些牌同名，则本回合结束时你可以视为使用之${storage.length ? `（本轮已弃置过的牌数：${storage}）` : ``}`, true, "allowChooseAll")
                        .set("filterOk", () => {
                            return !get.event().storage.includes(ui.selected.cards.length);
                        })
                        .set("chooseonly", true)
                        .set("storage", storage)
                        .set("choices", choices)
                        .set("ai", card => {
                            const { player, names, choices } = get.event();
                            const list = names.filter(i => i[1] > choices.remove(0)[0]).map(i => i[0]);
                            if (list.length) {
                                let num = choices.remove(0)[0];
                                if (ui.selected.cards.length >= num) {
                                    return 0;
                                }
                                if (!list.includes(get.name(card, player))) {
                                    return 0;
                                }
                                return 15 - get.value(card);
                            } else {
                                let num = choices[0];
                                if (ui.selected.cards.length >= num) {
                                    return 0;
                                }
                                return 6 - get.value(card);
                            }
                        })
                        .set(
                            "names",
                            (function () {
                                const hs = player.getCards("he", card => {
                                    if (!lib.filter.cardDiscardable(card, player)) {
                                        return false;
                                    }
                                    return player.hasValueTarget(card) && ["basic", "trick"].includes(get.type(card));
                                });
                                return hs
                                    .map(i => get.name(i, player))
                                    .reduce((arr, name) => {
                                        const index = arr.find(item => item[0] == name);
                                        if (!index) {
                                            arr.push([name, 1]);
                                        } else {
                                            index[1]++;
                                        }
                                        return arr;
                                    }, [])
                                    .sort((a, b) => b[1] - a[1]);
                            })()
                        )
                        .forResult();
                    break;
            }
            if (result?.bool) {
                const cards = result.cards || [];
                if (cards.length) {
                    await player.discard(cards);
                }
                player.markAuto(record, [cards.length]);
                player.storage[record].sort((a, b) => a - b);
                player.addTip(record, [get.translation(record), ...player.storage[record]].join(" "));
                const names = cards.map(card => get.name(card, player)).toUniqued();
                if (names.length !== 1 || !["basic", "trick"].includes(get.type(names[0]))) {
                    return;
                }
                player.addTempSkill(effect);
                player.storage[effect].push(names[0]);
                player.markSkill(effect);
            }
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
                        if (!target.hasFriend() || target.getStorage("hxianying_record").length > 3) {
                            return;
                        }
                        if (target.hp >= 4) {
                            return [1, 2];
                        }
                        if (target.hp == 3) {
                            return [1, 1.5];
                        }
                        if (target.hp == 2) {
                            return [1, 0.5];
                        }
                    }
                },
            },
        },
        subSkill: {
            record: {
                charlotte: true,
                onremove(player, skill) {
                    delete player.storage[skill];
                    player.removeTip(skill);
                },
                intro: { content: "本轮因【贤膺】已经弃置牌数：$" },
            },
            effect: {
                charlotte: true,
                onremove: true,
                init(player, skill) {
                    player.storage[skill] ??= [];
                },
                trigger: { global: "phaseEnd" },
                forced: true,
                popup: false,
                async content(event, trigger, player) {
                    let cards = player.getStorage(event.name).filter(name => player.hasUseTarget(get.autoViewAs({ name: name, isCard: true })));
                    while (cards.length) {
                        const { bool, links } = await player
                            .chooseButton(["贤膺：是否使用视为其中一张牌？", [cards, "vcard"]])
                            .set("filterButton", button => {
                                return get.player().hasUseTarget(button.link[2]);
                            })
                            .set("ai", button => {
                                return get.player().getUseValue(button.link[2]);
                            })
                            .forResult();
                        if (bool) {
                            const name = links[0][2],
                                card = get.autoViewAs({ name: name, isCard: true });
                            cards.remove(name);
                            await game.delayx();
                            await player.chooseUseTarget(true, card, false);
                        } else {
                            break;
                        }
                    }
                    player.removeSkill(event.name);
                },
                intro: { content: (storage, player) => `本回合结束时可以视为使用牌名：${storage.map(i => get.translation(i)).join("、")}` },
            },
        },
    },
    hhuanpei: {
        audio: "ext:hh_sp2:2",
        round: 1,
        enable: "chooseToUse",
        filter(event, player) {
            if (player.countCards("h") == player.hp) {
                return false;
            }
            return get.inpileVCardList(info => {
                if (info[0] !== "basic") {
                    return false;
                }
                const card = new lib.element.VCard({ name: info[2], nature: info[3], isCard: true });
                return event.filterCard(card, player, event);
            }).length;
        },
        chooseButton: {
            dialog(event, player) {
                const list = get.inpileVCardList(info => {
                    if (info[0] !== "basic") {
                        return false;
                    }
                    const card = new lib.element.VCard({ name: info[2], nature: info[3], isCard: true });
                    return event.filterCard(card, player, event);
                });
                const dialog = ui.create.dialog("环佩", [list, "vcard"], "hidden");
                dialog.direct = true;
                return dialog;
            },
            check(button) {
                const player = get.player(),
                    card = new lib.element.VCard({ name: button.link[2], nature: button.link[3], isCard: true });
                let eff = _status.event.getParent().type == "phase" ? player.getUseValue(card) : 3;
                return eff + player.hp - player.countCards("h");
            },
            backup(links, player) {
                return {
                    viewAs: {
                        name: links[0][2],
                        nature: links[0][3],
                        suit: "none",
                        number: null,
                        isCard: true,
                    },
                    popname: true,
                    ignoreMod: true,
                    filterCard(card, player) {
                        return player.countCards("h") > player.hp && lib.filter.cardDiscardable(card, player, "hhuanpei");
                    },
                    selectCard() {
                        const player = get.player(),
                            num = player.countCards("h") - player.hp;
                        if (num > 0) {
                            return num;
                        }
                        return -1;
                    },
                    manualConfirm: true,
                    check(card) {
                        return 1 / Math.max(0.1, get.value(card));
                    },
                    async precontent(event, trigger, player) {
                        player.logSkill("hhuanpei");
                        const cards = event.result.cards;
                        if (cards.length) {
                            await player.modedDiscard(cards);
                        } else {
                            await player.drawTo(player.hp);
                        }
                        const { name, nature } = event.result.card;
                        event.result.card = new lib.element.VCard({ name, nature, isCard: true });
                        event.result.cards = [];
                    },
                };
            },
            prompt(links, player) {
                const num = player.countCards("h") - player.hp;
                const str = num > 0 ? `弃置${get.cnNumber(num)}张手牌` : `摸${get.cnNumber(-num)}张牌`;
                return `${str}，然后视为使用一张${get.translation(links[0][3] || "")}${get.translation(links[0][2])}`;
            },
        },
        hiddenCard(player, name) {
            if (get.type(name) != "basic") {
                return false;
            }
            return player.countCards("h") != player.hp;
        },
        ai: {
            save: true,
            skillTagFilter(player, tag) {
                return player.countCards("h") != player.hp;
            },
            order: 3,
            result: {
                player(player, target) {
                    if (_status.event.dying) {
                        return get.attitude(player, _status.event.dying);
                    }
                    return 1;
                },
            },
        },
    },
    hwenyi: {
        audio: "ext:hh_sp2:2",
        trigger: {
            global: ["changeHpAfter"],
        },
        filter(event, player) {
            if (player.countMark("hwenyi_used") > player.countMark("hwenyi_limit")) {
                return false;
            }
            if (event.player.hp != 1 || event.num == 0) {
                return false;
            }
            return player.hasUsableCard("tao", "use") || player.countCards("he", card => _status.connectMode || get.type(card) == "equip");
        },
        init(player, skill) {
            player.markSkill("hwenyi_limit");
        },
        onremove(player, skill) {
            player.unmarkSkill("hwenyi_limit");
        },
        async cost(event, trigger, player) {
            const result = await player
                .chooseButton([
                    get.prompt(event.skill, trigger.player),
                    [
                        [
                            ["tao", "对其使用一张桃"],
                            ["equip", "交给其一张装备令其使用之"],
                        ],
                        "textbutton",
                    ],
                ])
                .set("filterButton", button => {
                    const player = get.player();
                    if (button.link == "tao") {
                        return player.hasUsableCard("tao", "use");
                    }
                    return player.countCards("he", card => get.type(card) == "equip");
                })
                .set("ai", button => {
                    const { player, target } = get.event();
                    if (button.link == "tao") {
                        return get.effect(target, { name: "tao" }, player, player) > 0 ? 3 : 0;
                    }
                    return 0;
                })
                .set("target", trigger.player)
                .forResult();
            if (!result?.bool || !result.links?.length) {
                return;
            }
            const type = result.links[0];
            if (type == "tao") {
                const result = await player
                    .chooseToUse({
                        prompt: `温宜：是否对${get.translation(trigger.player)}使用一张桃？`,
                        filterCard(card, player) {
                            if (get.name(card) != "tao") {
                                return false;
                            }
                            return lib.filter.cardEnabled(card, player, "forceEnable");
                        },
                        targetRequired: true,
                        filterTarget(card, player, target) {
                            card ??= get.card();
                            if (target != get.event().sourcex) {
                                return false;
                            }
                            return lib.filter.targetEnabled2(card, player, target);
                        },
                        sourcex: trigger.player,
                    })
                    .set("logSkill", [event.skill, trigger.player])
                    .forResult();
                if (result?.bool) {
                    event.result = {
                        bool: true,
                        targets: [trigger.player],
                        skill_popup: false,
                        cost_data: type,
                    };
                }
                return;
            } else {
                event.result = await player
                    .chooseCard(`温宜：是否交给${get.translation(trigger.player)}一张装备牌并令其使用之？`, "he")
                    .set("filterCard", (card, palyer) => {
                        return get.type(card, player) == "equip";
                    })
                    .set("ai", card => {
                        const { player, sourcex } = get.event();
                        return get.equipValue(card, sourcex) * get.sgnAttitude(player, sourcex);
                    })
                    .set("sourcex", trigger.player)
                    .forResult();
            }
            event.result.targets = [trigger.player];
        },
        async content(event, trigger, player) {
            const {
                cards,
                targets: [target],
                cost_data,
            } = event;
            player.addSkill("hwenyi_used");
            player.addMark("hwenyi_used", 1, false);
            player.markSkill("hwenyi_limit");
            if (cost_data == "tao") {
            } else {
                await player.give(cards, target);
                if (target.getCards("h").includes(cards[0]) && target.hasUseTarget(cards[0])) {
                    await target.chooseUseTarget(cards[0], true);
                }
            }
            await target.link(false);
            await target.turnOver(false);
        },
        subSkill: {
            used: {
                charlotte: true,
                onremove(player, skill) {
                    player.clearMark(skill, false);
                    if (player.hasSkill("hwenyi", null, null, false)) {
                        player.markSkill("hwenyi_limit");
                    }
                },
            },
            limit: {
                intro: {
                    markcount(storage, player) {
                        const used = player.countMark("hwenyi_used"),
                            max = player.countMark("hwenyi_limit") + 1;
                        if (max > used) {
                            return max - used;
                        }
                        return null;
                    },
                    content(storage, player) {
                        const used = player.countMark("hwenyi_used"),
                            max = player.countMark("hwenyi_limit") + 1;
                        return `剩余可发动次数：${max - used}`;
                    },
                },
            },
        },
    },
    hmiaoxin: {
        audio: "ext:hh_sp2:2",
        forced: true,
        trigger: {
            player: "damageEnd",
        },
        getIndex(event) {
            return event.num ?? 0;
        },
        async content(event, trigger, player) {
            const count = player.countMark("hwenyi_limit") + 1 - player.countMark("hwenyi_used");
            if (player.hasSkill("hwenyi", null, null, false) && count === 0) {
                player.addMark("hwenyi_limit", 1, false);
                game.log(player, "的", "#g【温宜】", "可发动次数+1");
                await player.draw();
            } else {
                await player.draw(2);
            }
        },
    },
            "h_gangzhi":{
                audio:"ext:hh_sp2:2",
                trigger:{
                    player:"damageBefore",
                },
                forced:true,
                content:function(){
                    trigger.cancel();
                    trigger.player.loseHp(trigger.num);
                },
            },
            "h_beizhan":{
                trigger:{
                    player:"phaseJieshuBegin",
                },
                direct:true,
                audio:"ext:hh_sp2:2",
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt2('h_beizhan')).set('ai',function(target){
                        var player=_status.event.player;
                        var att=get.attitude(player,target);
                        var hs=target.countCards('h');
                        var ht=target.maxHp;
                        if(hs>=ht&&target.isMaxHandcard()) return -att*hs;
                        if(hs<ht&&game.hasPlayer(function(current){
                            return current.countCards('h')>ht;
                        })) return att*2*(ht-hs);
                        return 0;
                    });
                    'step 1'
                    if(result.bool){
                        var target=result.targets[0];
                        player.logSkill('h_beizhan',target);
                        target.drawTo(Math.min(5,target.maxHp))
                        target.addSkill('h_beizhan2');
                    }
                },
                ai:{
                    expose:0.25,
                },
            },
            "h_beizhan2":{
                trigger:{
                    player:"phaseBegin",
                },
                silent:true,
                firstDo:true,
                content:function(){
                    player.removeSkill('h_beizhan2');
                    if(player.isMaxHandcard()) player.addTempSkill('zishou2');
                },
                mark:true,
                intro:{
                    content:"回合开始时，若手牌数为全场最多，则回合内不能使用牌指定其他角色为目标",
                },
                forced:true,
                popup:false,
            },
            "h_shouye":{
                audio:"ext:hh_sp2:2",
                group:"h_shouye_after",
                trigger:{
                    target:"useCardToTarget",
                },
                filter:function(event,player){
                    return event.player!=player&&event.targets.length==1;
                },
                check:function(event,player){
                    if(event.player==game.me||event.player.isOnline()) return get.attitude(player,event.player)<0;
                    return get.effect(player,event.card,event.player,player)<0;
                },
                usable:1,
                logTarget:"player",
                content:function(){
                    'step 0'
                    player.line(trigger.player,'green');
                    player.chooseToDuiben(trigger.player);
                    'step 1'
                    if(result.bool){
                        trigger.targets.remove(player);
                        trigger.getParent().triggeredTargets2.remove(player);
                        trigger.getParent().h_shouyeer=player;
                    }
                },
                subSkill:{
                    after:{
                        sub:true,
                        trigger:{
                            global:"useCardAfter",
                        },
                        forced:true,
                        silent:true,
                        popup:false,
                        filter:function(event,player){
                            if(event.h_shouyeer!=player) return false;
                            if(event.cards){
                                for(var i=0;i<event.cards.length;i++){
                                    if(event.cards[i].isInPile()) return true;
                                }
                            }
                            return false;
                        },
                        content:function(){
                            var list=[];
                            for(var i=0;i<trigger.cards.length;i++){
                                if(trigger.cards[i].isInPile()){
                                    list.push(trigger.cards[i]);
                                }
                            }
                            player.gain(list,'gain2','log');
                        },
                    },
                },
            },
            hwuniang: {
        audio: 2,
        enable: "chooseToUse",
        filter(event, player) {
            return player.hasCard(card => (get.position(card) === "h" && _status.connectMode) || get.type2(card) !== "basic", "hes");
        },
        filterCard(card) {
            return get.type2(card) !== "basic";
        },
        position: "hes",
        viewAs: {
            name: "sha",
            storage: { hwuniang: true },
        },
        check(card) {
            return 7 - get.value(card);
        },
        precontent() {
            event.result._apply_args = {
                oncard: (card, player) => {
                    const evt = get.event();
                    evt.directHit.addArray(game.players);
                },
            };
            player.addTempSkill("hwuniang_mxzxz");
        },
        ai: {
            respondSha: true,
            skillTagFilter(player, tag, arg) {
                if (arg === "respond" || !get.info("hwuniang").filter(null, player)) {
                    return false;
                }
            },
            result: {
                player: 1,
            },
        },
        locked: false,
        mod: {
            targetInRange(card) {
                if (card?.storage?.hwuniang) {
                    return true;
                }
            },
        },
        subSkill: {
            mxzxz: {
                charlotte: true,
                audio: "hwuniang",
                trigger: { player: "useCardAfter" },
                filter(event, player) {
                    return event.skill === "hwuniang" && event.targets?.some(i => i.isIn() && i.countCards("he"));
                },
                async cost(event, trigger, player) {
                    const targets = trigger.targets;
                    event.result = await player
                        .chooseTarget(
                            get.prompt(event.skill),
                            (card, player, target) => {
                                return get.event().targets.includes(target) && target.countCards("he");
                            },
                            "获得一名目标角色的一张牌"
                        )
                        .set("targets", targets)
                        .set("ai", target => {
                            const player = get.player();
                            return (
                                get.effect(target, { name: "shunshou_copy2" }, player, player) *
                                (() => {
                                    if (target.hasCard(card => get.type2(card) === "basic", "he")) {
                                        return 3;
                                    }
                                    if (player.getHp() > 3 || (player.getHp() > 2 && player.hasSkill("hzhennan", null, null, false) && player.awakenedSkills.includes("hzhennan"))) {
                                        return 1;
                                    }
                                    return 0;
                                })()
                            );
                        })
                        .forResult();
                },
                async content(event, trigger, player) {
                    const target = event.targets[0];
                    const result = await player
                        .gainPlayerCard(target, "he", true)
                        .set("ai", button => {
                            const { player, target } = get.event();
                            const card = button.link;
                            return get.value(card) * (get.type2(card) === "basic" ? 3 : 1);
                        })
                        .forResult();
                    if (result?.bool && result.cards?.some(i => get.type2(i, target) !== "basic")) {
                        const resultx = await player
                            .chooseBool(`武娘：失去1点体力，重置所有角色的〖镇南〗`)
                            .set("choice", player.hp > 1 && game.hasPlayer(target => get.attitude(player, target) && target.awakenedSkills.includes("hzhennan")))
                            .forResult();
                        if (resultx?.bool) {
                            await player.loseHp();
                            game.filterPlayer().forEach(target => {
                                if (target.awakenedSkills.includes("hzhennan")) {
                                    target.restoreSkill("hzhennan");
                                    target.popup("hzhennan");
                                    game.log(target, "重置了技能", "#g【" + get.translation("hzhennan") + "】");
                                }
                            });
                        }
                    }
                },
            },
        },
    },
    hzhennan: {
        audio: 2,
        limited: true,
        trigger: { player: "phaseZhunbeiBegin" },
        filter(event, player) {
            return player.countDiscardableCards(player, "he") > 1;
        },
        skillAnimation: true,
        animationColor: "orange",
        async cost(event, trigger, player) {
            event.result = await player
                .chooseToDiscard(get.prompt2(event.skill), "he", 2)
                .set("ai", card => {
                    const player = get.player(),
                        nanman = new lib.element.VCard({ name: "nanman", isCard: true });
                    const targets = game.filterPlayer(target => player.canUse(nanman, target) && get.effect(target, nanman, player, player) > 0).sort((a, b) => get.effect(b, nanman, player, player) - get.effect(a, nanman, player, player));
                    if (!targets.length) {
                        return 0;
                    }
                    return 7 - get.value(card);
                    /*
                    targets.reduce((sum, target) => {
                        return sum + get.effect(target, nanman, player, player);
                    }, 0)*/
                })
                .set("logSkill", event.skill)
                .forResult();
        },
        popup: false,
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            player.addTempSkill("hzhennan_dist");
            const nanman = new lib.element.VCard({ name: "nanman", storage: { hzhennan: true }, isCard: true });
            if (player.hasUseTarget(nanman, true, false)) {
                const result = await player.chooseUseTarget(nanman, true, false, [1, Infinity]).forResult();
                if (result?.bool && result.targets?.length) {
                    const targets = result.targets.filter(target => !target.hasHistory("damage", evt => evt.getParent(4) === event)).sortBySeat();
                    if (targets.length > 0) {
                        player.line(targets);
                        player.markAuto("hzhennan_dist", targets);
                    }
                }
            }
        },
        subSkill: {
            dist: {
                charlotte: true,
                onremove: true,
                intro: { content: "players" },
                mod: {
                    cardUsableTarget(card, player, target) {
                        if (player.getStorage("hzhennan_dist").includes(target)) {
                            return true;
                        }
                    },
                },
                trigger: { source: "damageSource" },
                filter(event, player) {
                    const target = event.player;
                    if (!event.card?.storage?.hzhennan || event.getParent().type !== "card") {
                        return false;
                    }
                    return target.isIn() && event.getParent(2).targets?.includes(target) && target.countCards("he") > 0;
                },
                forced: true,
                popup: false,
                async content(event, trigger, player) {
                    const target = trigger.player;
                    const cards = target.getDiscardableCards(target, "he");
                    if (cards.length) {
                        player.line(target);
                        await target.discard(cards.randomGet());
                    }
                },
            },
        },
    },
    hxushen: {
        audio: 2,
        limited: true,
        trigger: { player: "dying" },
        filter(event, player) {
            return game.hasPlayer(target => target !== player);
        },
        skillAnimation: true,
        animationColor: "fire",
        async cost(event, trigger, player) {
            event.result = await player
                .chooseTarget(get.prompt2(event.skill), lib.filter.notMe)
                .set("ai", target => {
                    const player = get.player(),
                        att = get.attitude(player, target);
                    if (att <= 0) {
                        return 0;
                    }
                    const ranks = target.getSkills(null, false, false).reduce((sum, name) => {
                        _status.event.skillRankPlayer = target;
                        sum += get.skillRank(name);
                        delete _status.event.skillRankPlayer;
                        return sum;
                    }, 1);
                    return att / ranks;
                })
                .set("logSkill", event.skill)
                .forResult();
        },
        derivation: ["zhengnan", "hzhennan"],
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            const target = event.targets[0];
            let result;
            if (target.hasSkill("hzhennan", null, false, false)) {
                result = { index: 0 };
            } else {
                result = await target
                    .chooseControl()
                    .set("prompt", get.translation(event.name) + "：请选择一项")
                    .set("choiceList", ["失去所有技能，然后获得技能【征南】", "获得技能【镇南】"])
                    .set("ai", () => {
                        const player = get.player();
                        const ranks = player.getSkills(null, false, false).reduce((sum, name) => {
                            return sum + get.skillRank(name, "inout");
                        }, 1);
                        return ranks > get.skillRank("zhengnan") ? 1 : 0;
                    })
                    .forResult();
            }
            if (result.index === 0) {
                await target.changeSkills(["zhengnan"], target.getSkills(null, false, false));
            } else {
                await target.addSkills("hzhennan");
            }
            //await player.recoverTo(2);
        },
    },
            "h_dianhu":{
                audio:"ext:hh_sp2:2",
                trigger:{
                    global:["gameDrawAfter","dieAfter"],
                },
                forced:true,
                filter:function (event, player, name){ 
        if (name == 'dieAfter') {
            return game.players.length>1&&event.player.hasSkill('h_dianhu2');
        }
        return true;
    },
                content:function (){ 
        'step 0' 
        player.chooseTarget('选择【点虎】的目标',lib.translate.h_dianhu_info,true,function(card,player,target){ 
            return target!=player&&!target.hasSkill('h_dianhu2'); 
        }).set('ai',function(target){ 
            var att=get.attitude(_status.event.player,target); 
            if(att<0) return -att+3; 
            return Math.random(); 
        }); 
        'step 1' 
        if(result.bool){ 
            var target=result.targets[0]; 
            player.line(target,'green'); 
            game.log(target,'成为了','【点虎】','的目标'); 
            target.storage.h_dianhu2=player; 
            target.addSkill('h_dianhu2'); 
        } 
    },
            },
            "h_dianhu2":{
                mark:"character",
                usable:1,
                intro:{
                    content:"当你受到伤害或回复体力后，$摸一张牌",
                },
                nopop:true,
                trigger:{
                    player:["damageAfter","recoverAfter"],
                },
                forced:true,
                popup:false,
                content:function (){
                    'step 0'
                    var target=player.storage.h_dianhu2;
                    target.logSkill('h_dianhu');
                    target.draw();
                },
                onremove:true,
            },
            "h_jianji":{
                audio:"ext:hh_sp2:2",
                enable:"phaseUse",
                usable:1,
                filterTarget:function (card,player,target){
                return target!=player;
                },
                content:function (){
                    'step 0'
                    target.draw();
                    'step 1'
                    var card=result[0];
                    if(card&&game.hasPlayer(function(current){
                        return target.canUse(card,current);
                    })&&get.owner(card)==target){
                        target.chooseToUse({
                            prompt:'是否使用'+get.translation(card)+'？',
                            filterCard:function(cardx,player,target){
                                return cardx==_status.event.cardx;
                            },
                            cardx:card,
                        });
                    }
                },
                ai:{
                    order:7.5,
                    result:{
                        target:1,
                    },
                },
            },
            "h_daoji":{
                audio:"ext:hh_sp2:2",
                trigger:{
                    global:"useCard",
                },
                direct:true,
                filter:function(event,player){
                    if(player==event.player||get.subtype(event.card,false)!='equip1'||(event.player.isDead()&&!event.cards.filterInD().length)) return false;
                    var all=event.player.getAllHistory('useCard');
                    for(var i of all){
                        if(get.subtype(i.card,false)=='equip1') return i==event;
                    }
                    return false;
                },
                content:function(){
                    'step 0'
                    var list=[];
                    event.addIndex=0;
                    if(trigger.cards.filterInD().length>0) list.push('获得'+get.translation(trigger.cards.filterInD()));
                    else event.addIndex++;
                    if(trigger.player.isAlive()) list.push('令'+get.translation(trigger.player)+'本回合不能使用或打出【杀】');
                    player.chooseControl('cancel2').set('choiceList',list).set('prompt',get.prompt('h_daoji',trigger.player)).set('ai',function(){
                        var evt=_status.event.getParent(),player=evt.player,evt2=evt._trigger;
                        if(evt.addIndex==0){
                            var noob=get.attitude(player,evt2.player)<0?1:'cancel2';
                            if(player.countMark('h_fuzhong')==3) return noob;
                            if(get.effect(evt2.targets[0],evt2.card,evt2.player,player)<3) return 0;
                            return noob;
                        }
                        return get.attitude(player,evt2.player)<0?0:'cancel2';
                    });
                    'step 1'
                    if(result.control!='cancel2'){
                        player.logSkill('h_daoji',trigger.player);
                        game.delayx();
                        if(result.index+event.addIndex==0){
                            player.gain(trigger.cards.filterInD(),'gain2');
                        }
                        else trigger.player.addTempSkill('h_daoji2');
                    }
                },
            },
            "h_daoji2":{
                charlotte:true,
                mark:true,
                mod:{
                    cardEnabled:function(card){
                        if(card.name=='sha') return false;
                    },
                    cardRespondable:function(card){
                        if(card.name=='sha') return false;
                    },
                },
                intro:{
                    content:"本回合不能使用或打出杀",
                },
            },
            "h_fuzhong":{
                audio:"ext:hh_sp2:2",
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                forced:true,
                filter:function(event,player){
                    return player.countMark('h_fuzhong')>3;
                },
                content:function(){
                    'step 0'
                    player.chooseTarget(lib.filter.notMe,'对一名其他角色造成1点伤害',true).set('ai',function(target){
                        var player=_status.event.player;
                        return get.damageEffect(target,player,player);
                    });
                    'step 1'
                    if(result.bool){
                        var target=result.targets[0];
                        player.line(target);
                        target.damage('nocard');
                    }
                    var num=player.countMark('h_fuzhong');
                    if(num) player.removeMark('h_fuzhong',num);
                },
                marktext:"重",
                intro:{
                    content:"mark",
                },
                group:["h_fuzhong_gain","h_fuzhong_yingzi"],
                mod:{
                    maxHandcard:function(player,num){
                        if(player.hasMark('h_fuzhong')) return num+1;
                    },
                    globalFrom:function(player,target,num){
                        if(player.countMark('h_fuzhong')>1) return num-1;
                    },
                },
                subSkill:{
                    gain:{
                        audio:"h_fuzhong",
                        trigger:{
                            player:"gainAfter",
                        },
                        forced:true,
                        filter:function(event,player){
                            return player!=_status.currentPhase;
                        },
                        content:function(){
                            player.addMark('h_fuzhong',1);
                        },
                        sub:true,
                    },
                    yingzi:{
                        audio:"h_fuzhong",
                        trigger:{
                            player:"phaseDrawBegin2",
                        },
                        forced:true,
                        filter:function(event,player){
                            return !event.numFixed&&player.countMark('h_fuzhong')>2;
                        },
                        content:function(){
                            trigger.num++;
                        },
                        sub:true,
                    },
                },
            },
            "h_lvli":{
                audio:"ext:hh_sp2:2",
                trigger:{
                    player:"damageEnd",
                    source:"damageSource",
                },
                filter:function(event,player,name){
                    var stat=player.getStat().skill;
                    if(!stat.h_lvli) stat.h_lvli=0;
                    if(name=='damageEnd'&&!player.storage.h_beishui) return false;
                    if(stat.h_lvli>1) return false;
                    if(stat.h_lvli>0&&(player!=_status.currentPhase||!player.storage.h_choujue)) return false;
                    if(player.hp==player.countCards('h')) return false;
                    if(player.hp<player.countCards('h')&&player.isHealthy()) return false;
                    return true;
                },
                content:function(){
                    var stat=player.getStat().skill;
                    stat.h_lvli++;
                    var num=player.hp-player.countCards('h');
                    if(num>0) player.draw(num);
                    else player.recover(-num);
                },
            },
            "h_choujue":{
                derivation:["h_beishui","h_qingjiao"],
                trigger:{
                    global:"phaseAfter",
                },
                audio:"ext:hh_sp2:2",
                skillAnimation:true,
                animationColor:"water",
                unique:true,
                juexingji:true,
                forced:true,
                init:function(player,skill){
                    if(!player.storage[skill]) player.storage[skill]=false;
                },
                filter:function(event,player){
                    if(player.storage.h_choujue) return false;
                    return Math.abs(player.hp-player.countCards('h'))>=3;
                },
                content:function(){
                    player.awakenSkill('h_choujue');
                    player.storage.h_choujue=true;
                    player.loseMaxHp();
                    player.addSkill('h_beishui');
                },
            },
            "h_beishui":{
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                audio:"ext:hh_sp2:2",
                skillAnimation:"epic",
                animationColor:"thunder",
                unique:true,
                juexingji:true,
                forced:true,
                init:function(player,skill){
                    if(!player.storage[skill]) player.storage[skill]=false;
                },
                filter:function(event,player){
                    if(player.storage.h_beishui) return false;
                    return Math.min(player.hp,player.countCards('h'))<2;
                },
                content:function(){
                    player.awakenSkill('h_beishui');
                    player.storage.h_beishui=true;
                    player.loseMaxHp();
                    player.addSkill('h_qingjiao');
                },
            },
            "h_qingjiao":{
                trigger:{
                    player:"phaseUseBegin",
                },
                audio:"ext:hh_sp2:2",
                filter:function(event,player){
                    return (ui.cardPile.hasChildNodes()||ui.discardPile.hasChildNodes());
                },
                content:function(){
                    'step 0'
                    player.discard(player.getCards('h'));
                    'step 1'
                    var evt=trigger.getParent();
                    if(evt&&evt.getParent&&!evt.h_qingjiao){
                        evt.h_qingjiao=true;
                        var next=game.createEvent('h_qingjiao_discard',false,evt.getParent());
                        next.player=player;
                        next.setContent(function(){
                            var hs=player.getCards('he');
                            if(hs.length) player.discard(hs);
                        });
                    }
                    'step 2'
                    var list=[];
                    var typelist=[];
                    var getType=function(card){
                        var sub=get.subtype(card);
                        if(sub) return sub;
                        return card.name;
                    };
                    for(var i=0;i<ui.cardPile.childElementCount;i++){
                        var node=ui.cardPile.childNodes[i];
                        var typex=getType(node);
                        if(!typelist.contains(typex)){
                            list.push(node);
                            typelist.push(typex);
                            if(list.length>=8) break;
                        }
                    }
                    if(list.length<8){
                        for(var i=0;i<ui.discardPile.childElementCount;i++){
                            var node=ui.discardPile.childNodes[i];
                            var typex=getType(node);
                                if(!typelist.contains(typex)){
                                list.push(node);
                                typelist.push(typex);
                                if(list.length>=8) break;
                            }
                        }
                    }
                    player.gain(list,'gain2');
                    'step 3'
                    game.updateRoundNumber();
                },
            },
            "h_cangchu_ai":{
                charlotte:true,
                ai:{
                    filterDamage:true,
                    skillTagFilter:function(player,tag,arg){
            if(!player.hasMark('h_cangchu')) return false;
            if(!game.hasPlayer(function(current){
                return current.hasSkill('h_shishou');
            })) return false;
            if(arg&&arg.player){
                if(arg.player.hasSkillTag('jueqing',false,player)) return false;
            }
        },
                },
            },
            "h_cangchu":{
                marktext:"粮",
                intro:{
                    name:"储粮",
                    "name2":"粮",
                    content:"当前有#个“粮”",
                },
                audio:"ext:hh_sp2:2",
                trigger:{
                    global:"gameDrawAfter",
                },
                forced:true,
                content:function(){
        player.logSkill('h_cangchu');
        player.addMark('h_cangchu',3);
        player.addSkill('h_cangchu_ai');

    },
                group:["h_cangchu2"],
            },
            "h_shishou":{
                audio:"ext:hh_sp2:true",
                trigger:{
                    global:["damageBegin4"],
                },
                forced:true,
                filter:function(event,player){
        return event.player.hasMark('h_cangchu')&&(event.nature=='fire');
        
    },
                content:function(){
        player.line(trigger.player,'green');
            trigger.player.chooseToDiscard(trigger.player.countMark('h_cangchu'),'he',true);
            trigger.player.removeMark('h_cangchu',trigger.player.countMark('h_cangchu'));
            trigger.player.loseHp();
    },
                group:["h_shishou2"],
            },
            "h_shishou2":{
                audio:"ext:hh_sp2:true",
                trigger:{
                    global:["useCard"],
                },
                forced:true,
                filter:function(event,player){
        return event.player.hasMark('h_cangchu')&&(event.card&&event.card.name=='jiu');
        
    },
                content:function(){
        player.line(trigger.player,'green');
            trigger.player.chooseToDiscard(trigger.player.countMark('h_cangchu'),'he',true);
            trigger.player.removeMark('h_cangchu',trigger.player.countMark('h_cangchu'));
    },
            },
            "h_liangying":{
                audio:"ext:hh_sp2:2",
                trigger:{
                    player:"phaseUseEnd",
                },
                filter:function(event,player){
                if(!player.hasMark('h_cangchu')&&player.countCards('he')<player.countMark('h_cangchu')) return false;
                return true;
    },
                check:function(event,player){ 
        return get.attitude(player,event.target)>0; 
    },
                direct:true,
                content:function (){
        'step 0'
        player.chooseTarget(get.prompt('h_liangying'),"移去一个“粮”或弃置“粮”数量的牌，然后令一名角色获得一个“粮”",function(card,player,target){
            return !target.hasMark('h_cangchu')
        }).ai=function(target){
            var player=_status.event.player;
            if(player.storage.h_cangchu>=0) return get.attitude(player,target);
            return -1;
        };
        'step 1'
        if(result.bool){
            event.target=result.targets[0];
            if(player.hasMark('h_cangchu')&&player.countCards('he')>=player.countMark('h_cangchu')){
                player.chooseControl().set('choiceList',['弃置'+get.cnNumber(player.countMark('h_cangchu'))+'张牌','弃置一个“粮”']).set('ai',function(){
                  if(player.countCards('he')>=6) return 0;
                   return 1;
                });
            }
            if(player.hasMark('h_cangchu')&&player.countCards('he')<player.countMark('h_cangchu')) return event._result={index:1}; 

            else event._result={index:0};
        }else{
            event.finish();
        };
        'step 2'
        //player.line(event.target,'green');
        player.logSkill('h_liangying',target);
        if(result.index==1){
            player.removeMark('h_cangchu',1);
        }else{
            if(player.countMark('h_cangchu')>0) player.chooseToDiscard(player.countMark('h_cangchu'),'he',true);
            if((player.countMark('h_cangchu')==0)&&(player==target)) player.chooseToDiscard(3,'he',true)&&player.addMark('h_cangchu',1);
            if((player.countMark('h_cangchu')==0)&&(player!==target)) player.chooseToDiscard(2,'he',true);    
        };
       target.addMark('h_cangchu',2);
       target.addSkill('h_cangchu_ai');
    },
            },
            "h_cangchu2":{
                audio:"h_cangchu",
                trigger:{
                    global:["phaseDrawBegin2"],
                },
                forced:true,
                filter:function(event,player){
        return event.player.hasMark('h_cangchu');
        
    },
                content:function(){
        player.line(trigger.player,'green');
        trigger.num+=(trigger.player.countMark('h_cangchu'));
        trigger.player.removeMark('h_cangchu',1);
        
    },
            },
            "hhpingjian_use":{
                audio:"hhpingjian",
                enable:"phaseUse",
                usable:1,
                position:"he",
                content:function(){
                    'step 0'
                    if(!player.storage.hhpingjian) player.storage.hhpingjian=[];
                    event._result={bool:true};
                    'step 1'
                    if(result.bool){
                        var list=[];
                        var skills=[];
                        var map=[];
                        if(!_status.characterlist){
                            lib.skill.hhpingjian.initList();
                        }
                        _status.characterlist.randomSort();
                        for(var i=0;i<_status.characterlist.length;i++){
                            var name=_status.characterlist[i];
                            if(name.indexOf('zuoci')!=-1||name.indexOf('xushao')!=-1) continue;
                            var skills2=lib.character[name][3];
                            for(var j=0;j<skills2.length;j++){
                                if(player.storage.hhpingjian.contains(skills2[j])) continue;
                                if(skills.contains(skills2[j])||lib.skill.hhpingjian.phaseUse_special.contains(skills2[j])){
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
                                    if(!info||!info.enable||info.viewAs||info.limited||info.juexingji||info.zhuanhuanji||info.hiddenSkill||info.dutySkill) continue;
                                    if(info.enable=='phaseUse'||Array.isArray(info.enable)&&info.enable.contains('phaseUse')){
                                        if(info.init||info.onChooseToUse||info.ai&&(info.ai.combo||info.ai.notemp||info.ai.neg)) continue;
                                        if(info.filter){
                                            try{
                                                var bool=info.filter(event.getParent(2),player);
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
                    player.addTempSkill(result.control,'phaseUseEnd');
                    player.addTempSkill('hhpingjian_temp','phaseUseEnd');
                    player.storage.hhpingjian_temp=result.control;
                    //event.getParent(2).goto(0);
                },
                ai:{
                    order:10,
                    result:{
                        player:1,
                    },
                },
            },
            "hhpingjian_temp":{
                onremove:true,
                trigger:{
                    player:["useSkillBegin","useCard1"],
                },
                silent:true,
                firstDo:true,
                filter:function(event,player){
                    var info=lib.skill[event.skill];
                    if(!info) return false;
                    if(event.skill==player.storage.hhpingjian_temp) return true;
                    if(info.sourceSkill==player.storage.hhpingjian_temp||info.group==player.storage.hhpingjian_temp) return true;
                    if(Array.isArray(info.group)&&info.group.contains(player.storage.hhpingjian_temp)) return true;
                    return false;
                },
                content:function(){
                    player.removeSkill(player.storage.hhpingjian_temp);
                    player.removeSkill('hhpingjian_temp');
                },
            },
            hchuiti: {
		audio: "ext:hh_sp2:2",
		usable: 1,
		trigger: { global: ["loseAfter", "loseAsyncAfter"] },
		filter(event, player) {
			if (event.type != "discard" || event.getlx === false) {
				return false;
			}
			return game.hasPlayer(current => {
				const evt = event.getl(current);
				if (!evt?.cards2?.some(i => get.position(i, true) == "d" && player.hasUseTarget(i))) {
					return false;
				}
				return player == current || current.getEquips(5).some(card => card.name.startsWith("zhuangshu_"));
			});
		},
		async cost(event, trigger, player) {
			const cards = game
				.filterPlayer(current => {
					const evt = trigger.getl(current);
					if (!evt?.cards2?.some(i => get.position(i, true) == "d" && player.hasUseTarget(i))) {
						return false;
					}
					return player == current || current.getEquips(5).some(card => card.name.startsWith("zhuangshu_"));
				})
				.reduce((list, current) => list.addArray(trigger.getl(current).cards2.filter(i => get.position(i, true) == "d" && player.hasUseTarget(i))), []);
			const { bool, links } = await player
				.chooseButton(["垂涕：是否使用其中的一张牌？", cards])
				.set("ai", button => {
					return get.player().getUseValue(button.link);
				})
				.forResult();
			event.result = {
				bool: bool,
				cost_data: links,
			};
		},
		async content(event, trigger, player) {
			const {
				cost_data: [card],
			} = event;
			player.$gain2(card, false);
			await game.delayx();
			await player.chooseUseTarget(true, card, false);
		},
	},
hzhuangshu: {
		audio: "ext:hh_sp2:2",
		trigger: {
			global: ["phaseBegin", "phaseBefore"],
			player: "enterGame",
		},
		derivation: ["zhuangshu_basic", "zhuangshu_trick", "zhuangshu_equip"],
		filter(event, player, name) {
			if (name === "phaseBegin") {
				return (
					event.player.isIn() &&
					event.player.hasEmptySlot(5) &&
					player.hasCard(card => {
						if (_status.connectMode) {
							return true;
						}
						return ["basic", "trick", "equip"].includes(get.type2(card)) && lib.filter.cardDiscardable(card, player);
					}, "he")
				);
			}
			return (event.name !== "phase" || game.phaseNumber === 0) && player.hasEnabledSlot(5);
		},
		async cost(event, trigger, player) {
			if (event.triggername == "phaseBegin") {
				const { player: target } = trigger;
				event.result = await player
					.chooseToDiscard("he", get.prompt(event.skill, target), "弃置一张牌，并根据此牌的类型，按如下关系将一张宝物牌置入该角色的装备区：{<基本牌,【琼梳】>，<锦囊牌，【犀梳】>，<装备牌，【金梳】>}。", card => {
						return ["basic", "trick", "equip"].includes(get.type2(card));
					})
					.set("ai", card => {
						const player = get.player();
						if (get.attitude(player, get.event().getTrigger().player) < 4) {
							return 0;
						}
						const name = "zhuangshu_" + get.type2(card, player);
						if (game.hasPlayer(current => current.getEquip(name) && get.attitude(player, current) > 0)) {
							return 0;
						}
						return 7 - get.value(card);
					})
					.forResult();
				if (event.result.bool) {
					event.result.targets = [target];
				}
			} else {
				const { bool, links } = await player
					.chooseButton([get.prompt(event.skill), [["zhuangshu_basic", "zhuangshu_trick", "zhuangshu_equip"], "vcard"]])
					.set("filterButton", button => {
						return !game.hasPlayer(current => current.getEquip(button.link[2]));
					})
					.forResult();
				event.result = {
					bool: bool,
					cost_data: links,
				};
			}
		},
		async content(event, trigger, player) {
			if (event.triggername == "phaseBegin") {
				const {
					cards,
					targets: [target],
				} = event;
				const name = "zhuangshu_" + get.type2(cards[0], cards[0].original == "h" ? player : false);
				if (lib.card[name] && target.isIn() && target.hasEmptySlot(5)) {
					let card;
					const target1 = game.findPlayer(current => {
						const equip = current.getEquip(name);
						return equip?.name === name;
					});
					if (target1) {
						card = target1.getEquip(name);
						target1.$give(card, target, false);
					} else {
						card = game.createCard(name, lib.card[name].cardcolor, 12);
						target.$gain2(card, false);
					}
					await game.delayx();
					await target.equip(card);
				}
			} else {
				const name = event.cost_data[0][2],
					card = game.createCard(name, lib.card[name].cardcolor, 12);
				player.$gain2(card, false);
				await game.delayx();
				await player.equip(card);
			}
		},
	},
	hqingliang: {
		audio: "ext:hh_sp2:2",
		trigger: { target: "useCardToTarget" },
		filter(event, player) {
			if (event.targets.length != 1) {
				return false;
			}
			var bool1 = event.card.name == "sha";
			var bool2 = get.type2(event.card) == "trick" && get.tag(event.card, "damage");
			if (!bool1 && !bool2) {
				return false;
			}
			return player != event.player && player.countCards("h") > 0;
		},
		usable: 1,
		logTarget: "player",
		check(event, player) {
			if (get.attitude(player, event.player) > 0 || event.player.hasSkillTag("nogain")) {
				return true;
			}
			var eff = get.effect(player, event.card, event.player, player);
			if (eff >= 0) {
				return false;
			}
			var suits = [],
				banned = [],
				hs = player.getCards("h");
			for (var i of hs) {
				var suit = get.suit(i, player);
				suits.add(suit);
				if (!lib.filter.cardDiscardable(i, player, "hqingliang")) {
					banned.add(suit);
				}
			}
			suits.removeArray(banned);
			for (var i of suits) {
				var cards = player.getCards("h", function (card) {
					return get.suit(card, player) == i;
				});
				if (-eff / 2 - get.value(cards, player) > 0) {
					return true;
				}
			}
			return false;
		},
		content() {
			"step 0";
			player.showHandcards(get.translation(player) + "发动了【清靓】");
			"step 1";
			var suits = [],
				banned = [],
				hs = player.getCards("h");
			for (var i of hs) {
				var suit = get.suit(i, player);
				suits.add(suit);
				if (!lib.filter.cardDiscardable(i, player, "hqingliang")) {
					banned.add(suit);
				}
			}
			if (suits.length > banned.length) {
				player
					.chooseControl()
					.set("choiceList", ["和" + get.translation(trigger.player) + "各摸一张牌", "弃置一种花色的所有手牌，令" + get.translation(trigger.card) + "对自己无效"])
					.set("ai", function () {
						var player = _status.event.player,
							event = _status.event.getTrigger();
						if (get.attitude(player, event.player) > 0 || event.player.hasSkillTag("nogain")) {
							return 0;
						}
						return 1;
					});
				event.suits = suits;
				suits.removeArray(banned);
				suits.sort();
			} else {
				event._result = { index: 0 };
			}
			"step 2";
			if (result.index == 0) {
				var list = [player, trigger.player].sortBySeat();
				list[0].draw("nodelay");
				list[1].draw();
				event.finish();
			} else {
				if (event.suits.length == 1) {
					event._result = { control: event.suits[0] };
				} else {
					player
						.chooseControl(event.suits)
						.set("prompt", "选择弃置一种花色的所有牌")
						.set("ai", function () {
							var player = _status.event.player,
								list = _status.event.controls.slice(0);
							var gett = function (suit) {
								var cards = player.getCards("h", function (card) {
									return get.suit(card, player) == suit;
								});
								return get.value(cards);
							};
							return list.sort(function (b, a) {
								return gett(b) - gett(a);
							})[0];
						});
				}
			}
			"step 3";
			var cards = player.getCards("h", function (card) {
				return get.suit(card) == result.control;
			});
			if (cards.length) {
				player.discard(cards);
			}
			trigger.targets.remove(player);
			trigger.getParent().triggeredTargets2.remove(player);
			trigger.untrigger();
		},
	},
hqiaoli: {
		onChooseToUse(event) {
			if (event.type == "phase" && !game.online && !(event.qiaoli_equip1 && event.qiaoli_noequip1)) {
				let player = event.player;
				const list = player.getStorage("qiaoli_used");
				if (list.includes("equip1")) {
					event.set("qiaoli_equip1", true);
				}
				if (list.length && list.some(i => i != "equip1")) {
					event.set("qiaoli_noequip1", true);
				}
			}
		},
		audio: "ext:hh_sp2:2",
		enable: "phaseUse",
		viewAs: {
			name: "juedou",
			hqiaoli: true,
		},
		filterCard(card, player) {
			if (get.type(card) != "equip") {
				return false;
			}
			var event = _status.event;
			if (get.subtype(card) == "equip1" && event.qiaoli_equip1) {
				return false;
			}
			if (get.subtype(card) != "equip1" && event.qiaoli_noequip1) {
				return false;
			}
			return true;
		},
		viewAsFilter(player) {
			return (
				player.isPhaseUsing() &&
				player.hasCard(function (card) {
					return lib.skill.hqiaoli.filterCard(card, player);
				}, "hes")
			);
		},
		check(card) {
			if (get.position(card) == "e") {
				return 7.5 - get.value(card);
			}
			return 12 - _status.event.player.getUseValue(card);
		},
		position: "hes",
		precontent() {
			player.addTempSkill("qiaoli_used");
			const subtype = get.subtype(event.result.cards[0]) || "equip";
			player.markAuto("qiaoli_used", [subtype]);
			player.addTempSkill("qiaoli_norespond");
			player.addTempSkill("hqiaoli_effect");
		},
		ai: {
			directHit_ai: true,
			skillTagFilter(player, tag, arg) {
				return arg && arg.card && arg.card.name == "juedou" && _status.event.skill == "hqiaoli";
			},
		},
		subSkill: {
			used: {
				charlotte: true,
				onremove: true,
			},
			norespond: {
				charlotte: true,
				trigger: { player: "useCard1" },
				filter(event, player) {
					return event.card.hqiaoli && get.subtype(event.cards[0]) != "equip1";
				},
				forced: true,
				popup: false,
				content() {
					player.addTempSkill("qiaoli_gain");
					trigger.directHit.addArray(game.players);
					game.log(trigger.card, "不可被响应");
				},
			},
			effect: {
				charlotte: true,
				trigger: { source: "damageSource" },
				filter(event, player) {
					return event.card && event.cards && event.card.hqiaoli && get.subtype(event.cards[0]) == "equip1";
				},
				forced: true,
				popup: false,
				content() {
					"step 0";
					var card = trigger.cards[0];
					var num = 1;
					var info = get.info(card, false);
					if (info && info.distance && typeof info.distance.attackFrom == "number") {
						num -= info.distance.attackFrom;
					}
					player.draw(num);
					"step 1";
					var cards = result;
					if (get.itemtype(cards) != "cards") {
						event.finish(5);
						return;
					}
					var hs = player.getCards("h");
					cards = cards.filter(function (card) {
						return hs.includes(card);
					});
					if (!cards.length) {
						event.finish(5);
						return;
					}
					event.cards = cards;
					if (_status.connectMode) {
						game.broadcastAll(function () {
							_status.noclearcountdown = true;
						});
					}
					event.given_map = {};
					"step 2";
					player.chooseCardTarget({
						filterCard(card) {
							return _status.event.cards.includes(card) && !card.hasGaintag("qiaoli_given");
						},
						cards: cards,
						filterTarget: lib.filter.notMe,
						selectCard: [1, cards.length],
						prompt: "是否将获得的牌分配给其他角色？",
						ai1(card) {
							return -1;
						},
						ai2(target) {
							return -1;
						},
						allowChooseAll: true,
					});
					"step 3";
					if (result.bool) {
						var res = result.cards,
							target = result.targets[0].playerid;
						player.addGaintag(res, "qiaoli_given");
						cards.removeArray(res);
						if (!event.given_map[target]) {
							event.given_map[target] = [];
						}
						event.given_map[target].addArray(res);
						if (cards.length) {
							event.goto(2);
						}
					}
					"step 4";
					if (_status.connectMode) {
						game.broadcastAll(function () {
							delete _status.noclearcountdown;
						});
						game.stopCountChoose();
					}
					for (var i in event.given_map) {
						var source = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
						player.line(source, "green");
						source.gain(event.given_map[i], player, "giveAuto");
					}
					event.next.sort(function (a, b) {
						return lib.sort.seat(a.player, b.player);
					});
				},
			},
			gain: {
				charlotte: true,
				audio: "ext:hh_sp2:2",
				trigger: { player: "phaseJieshuBegin" },
				forced: true,
				content() {
					var card = get.cardPile2(function (card) {
						return get.type(card) == "equip";
					});
					if (card) {
						player.gain(card, "gain2");
					}
				},
			},
		},
	},
	hqingliang: {
		audio: "ext:hh_sp2:2",
		trigger: { target: "useCardToTarget" },
		filter(event, player) {
			if (event.targets.length != 1) {
				return false;
			}
			var bool1 = event.card.name == "sha";
			var bool2 = get.type2(event.card) == "trick" && get.tag(event.card, "damage");
			if (!bool1 && !bool2) {
				return false;
			}
			return player != event.player && player.countCards("h") > 0;
		},
		usable: 1,
		logTarget: "player",
		check(event, player) {
			if (get.attitude(player, event.player) > 0 || event.player.hasSkillTag("nogain")) {
				return true;
			}
			var eff = get.effect(player, event.card, event.player, player);
			if (eff >= 0) {
				return false;
			}
			var suits = [],
				banned = [],
				hs = player.getCards("h");
			for (var i of hs) {
				var suit = get.suit(i, player);
				suits.add(suit);
				if (!lib.filter.cardDiscardable(i, player, "hqingliang")) {
					banned.add(suit);
				}
			}
			suits.removeArray(banned);
			for (var i of suits) {
				var cards = player.getCards("h", function (card) {
					return get.suit(card, player) == i;
				});
				if (-eff / 2 - get.value(cards, player) > 0) {
					return true;
				}
			}
			return false;
		},
		content() {
			"step 0";
			player.showHandcards(get.translation(player) + "发动了【清靓】");
			"step 1";
			var suits = [],
				banned = [],
				hs = player.getCards("h");
			for (var i of hs) {
				var suit = get.suit(i, player);
				suits.add(suit);
				if (!lib.filter.cardDiscardable(i, player, "hqingliang")) {
					banned.add(suit);
				}
			}
			if (suits.length > banned.length) {
				player
					.chooseControl()
					.set("choiceList", ["和" + get.translation(trigger.player) + "各摸一张牌", "弃置一种花色的所有手牌，令" + get.translation(trigger.card) + "对自己无效"])
					.set("ai", function () {
						var player = _status.event.player,
							event = _status.event.getTrigger();
						if (get.attitude(player, event.player) > 0 || event.player.hasSkillTag("nogain")) {
							return 0;
						}
						return 1;
					});
				event.suits = suits;
				suits.removeArray(banned);
				suits.sort();
			} else {
				event._result = { index: 0 };
			}
			"step 2";
			if (result.index == 0) {
				var list = [player, trigger.player].sortBySeat();
				list[0].draw("nodelay");
				list[1].draw();
				event.finish();
			} else {
				if (event.suits.length == 1) {
					event._result = { control: event.suits[0] };
				} else {
					player
						.chooseControl(event.suits)
						.set("prompt", "选择弃置一种花色的所有牌")
						.set("ai", function () {
							var player = _status.event.player,
								list = _status.event.controls.slice(0);
							var gett = function (suit) {
								var cards = player.getCards("h", function (card) {
									return get.suit(card, player) == suit;
								});
								return get.value(cards);
							};
							return list.sort(function (b, a) {
								return gett(b) - gett(a);
							})[0];
						});
				}
			}
			"step 3";
			var cards = player.getCards("h", function (card) {
				return get.suit(card) == result.control;
			});
			if (cards.length) {
				player.discard(cards);
			}
			trigger.targets.remove(player);
			trigger.getParent().triggeredTargets2.remove(player);
			trigger.untrigger();
		},
	},
	holxuanhui: {
		audio: "ext:hh_sp2:2",
		trigger: { player: "phaseZhunbeiBegin" },
		filter(event, player) {
			const targets = lib.skill.holxuanhui.logTarget(event, player);
			return targets && targets.length;
		},
		logTarget(event, player) {
			return game.filterPlayer(target => {
				if (target == player) {
					return false;
				}
				return (player.hasSkill("olfengji_sha") && target.hasSkill("olfengji_sha")) || (player.hasSkill("olfengji_draw") && target.hasSkill("olfengji_draw"));
			});
		},
		check(event, player) {
			const targets = lib.skill.holxuanhui.logTarget(event, player),
				list = ["sha", "draw"];
			let sum = 0;
			for (const target of targets) {
				let eff = 0;
				for (const skill of list) {
					if (typeof player.storage["olfengji_" + skill] == "number") {
						eff += player.storage["olfengji_" + skill];
					}
					if (typeof target.storage["olfengji_" + skill] == "number") {
						eff -= target.storage["olfengji_" + skill];
					}
				}
				if (get.attitude(player, target) <= 0 || target.getSeatNum() < player.getSeatNum()) {
					eff *= -1;
				}
				sum += eff;
			}
			return sum > 0;
		},
		async content(event, trigger, player) {
			for (const target of event.targets) {
				const list = ["draw", "sha"];
				for (const effect of list) {
					const skill = `olfengji_${effect}`;
					if (typeof player.storage[skill] != "number") {
						continue;
					}
					if (typeof target.storage[skill] != "number") {
						continue;
					}
					const num = player.storage[skill];
					player.storage[skill] = target.storage[skill];
					target.storage[skill] = num;
					target.markSkill(skill);
					player.markSkill(skill);
					game.log(player, "与", target, "交换了", `#g【丰积·${effect == "draw" ? "摸牌" : "出杀"}】`, "的数值");
				}
			}
			player.tempBanSkill("holxuanhui", "dieAfter");
		},
		ai: {
			combo: "olfengji",
		},
	},
holfengji: {
		audio: "ext:hh_sp2:2",
		trigger: { global: "roundStart" },
		forced: true,
		locked: false,
		content() {
			"step 0";
			player
				.chooseTarget("丰积：请选择增加摸牌的目标", "令自己本轮摸牌阶段的额定摸牌数-1，且目标本轮摸牌阶段的额定摸牌数+2。或者点击「取消」，令自己本轮摸牌阶段的额定摸牌数+1", lib.filter.notMe)
				.set("ai", function (target) {
					var player = _status.event.player;
					var att = get.attitude(player, target),
						dist = get.distance(player, target, "absolute");
					if (att > 0) {
						if (target.hasJudge("lebu") || target.hasJudge("bingliang")) {
							return 0;
						}
						if (_status.event.goon) {
							return att / dist;
						}
						if (
							game.countPlayer(function (current) {
								return current != player && current != target && get.attitude(player, current) < 0 && get.distance(player, current, "absolute") < dist;
							}) >= target.hp
						) {
							return 0;
						}
						return att / dist;
					}
					if (player.hasSkill("olxuanhui", null, null, false) && !player.isTempBanned("olxuanhui") && att < 0) {
						const first = get.event().getTrigger().player,
							list = ["draw", "sha"];
						if (first == player || get.distance(player, first, "absolute") > dist) {
							const targets = [target.storage["olfengji_" + list[0]] || 0, target.storage["olfengji_" + list[1]] || 0];
							return 1 + targets.reduce((sum, num) => sum + num, 0);
						}
					}
					return 0;
				})
				.set("goon", player.skipList.includes("lebu"));
			"step 1";
			if (!player.storage.olfengji_draw) {
				player.storage.olfengji_draw = 0;
			}
			if (result.bool) {
				var target = result.targets[0];
				player.line(target, "thunder");
				player.storage.olfengji_draw--;
				if (!target.storage.olfengji_draw) {
					target.storage.olfengji_draw = 0;
				}
				target.storage.olfengji_draw += 2;
				target.addTempSkill("olfengji_draw", "roundStart");
				target.markSkill("olfengji_draw");
			} else {
				player.storage.olfengji_draw++;
			}
			player.addTempSkill("olfengji_draw", "roundStart");
			player.markSkill("olfengji_draw");
			"step 2";
			player.chooseTarget("丰积：请选择增加使用杀次数的目标", "令自己本轮使用杀的次数上限-1，且目标本轮使用杀的次数上限+2。或者点击「取消」，令自己本轮使用杀的次数上限+1", lib.filter.notMe).set("ai", function (target) {
				var player = _status.event.player;
				if (target.countMark("olfengji_draw") > 0 && target.getCardUsable("sha") < 2 && get.attitude(player, target) > 0) {
					return get.attitude(player, target);
				}
				if (player.hasSkill("olxuanhui", null, null, false) && !player.isTempBanned("olxuanhui") && get.attitude(player, target) < 0) {
					const first = get.event().getTrigger().player,
						list = ["draw", "sha"];
					if (first == player || get.distance(player, first, "absolute") > get.distance(player, target, "absolute")) {
						const targets = [target.storage["olfengji_" + list[0]] || 0, target.storage["olfengji_" + list[1]] || 0];
						return 1 + targets.reduce((sum, num) => sum + num, 0);
					}
				}
				return 0;
			});
			"step 3";
			if (!player.storage.olfengji_sha) {
				player.storage.olfengji_sha = 0;
			}
			if (result.bool) {
				var target = result.targets[0];
				player.line(target, "fire");
				player.storage.olfengji_sha--;
				if (!target.storage.olfengji_sha) {
					target.storage.olfengji_sha = 0;
				}
				target.storage.olfengji_sha += 2;
				target.addTempSkill("olfengji_sha", "roundStart");
				target.markSkill("olfengji_sha");
			} else {
				player.storage.olfengji_sha++;
			}
			player.addTempSkill("olfengji_sha", "roundStart");
			player.markSkill("olfengji_sha");
		},
		subSkill: {
			sha: {
				charlotte: true,
				onremove: true,
				intro: {
					content(storage) {
						return "使用【杀】的次数上限" + (storage >= 0 ? "+" : "") + storage;
					},
				},
				mod: {
					cardUsable(card, player, num) {
						if (card.name == "sha") {
							return num + player.storage.olfengji_sha;
						}
					},
				},
			},
			draw: {
				charlotte: true,
				onremove: true,
				intro: {
					content(storage) {
						return "额定摸牌数" + (storage >= 0 ? "+" : "") + storage;
					},
				},
				trigger: { player: "phaseDrawBegin2" },
				forced: true,
				filter(event, player) {
					return !event.numFixed;
				},
				content() {
					trigger.num += player.storage.olfengji_draw;
				},
			},
		},
	},
		
		holxianlve: {
		audio: 2,
		trigger: { global: ["phaseBegin", "useCardAfter"] },
		filter(event, player) {
			if (event.name == "useCard") {
				return event.player != player && event.holxianlve_map?.[player.playerid] && event.card.name == player.storage.holxianlve && !player.hasSkill("holxianlve_used", null, null, false);
			}
			return get.info("jsrgzhenglve").isFirst(event.player) && get.inpileVCardList(info => info[0] == "trick").length;
		},
		async cost(event, trigger, player) {
			if (trigger.name == "useCard") {
				event.result = { bool: true };
			} else {
				const list = get.inpileVCardList(info => info[0] == "trick");
				const { bool, links } = await player
					.chooseButton([get.prompt(event.skill), [list, "vcard"]])
					.set("ai", button => {
						switch (button.link[2]) {
							case "wuxie":
								return 0.6 + Math.random();
							case "wuzhong":
							case "dongzhuxianji":
								return 0.5 + Math.random();
							case "guohe":
							case "zhujinqiyuan":
								return 0.4 + Math.random();
							default:
								return Math.random();
						}
					})
					.forResult();
				event.result = {
					bool: bool,
					cost_data: links,
				};
			}
		},
		async content(event, trigger, player) {
			if (trigger.name != "useCard") {
				player.storage[event.name] = event.cost_data[0][2];
				player.markSkill(event.name);
			} else {
				player.addTempSkill(event.name + "_used");
				const result = (await player.draw(2).forResult()).cards;
				const ai_list = [];
				if (get.itemtype(result) == "cards" && player.getCards("h").some(card => result.includes(card))) {
					if (_status.connectMode) {
						game.broadcastAll(() => (_status.noclearcountdown = true));
					}
					let given_map = [];
					let toGive = player.getCards("h").filter(card => result.includes(card));
					while (toGive.some(card => !card.hasGaintag("olsujian_given")) && game.hasPlayer(current => player != current)) {
						const { bool, cards, targets } = await player
							.chooseCardTarget({
								filterCard(card, player) {
									return get.event().cards.includes(card) && !card.hasGaintag("olsujian_given");
								},
								cards: toGive,
								filterTarget: lib.filter.notMe,
								selectCard: [1, toGive.length],
								prompt: "是否将得到的牌分配给其他角色？",
								ai1(card) {
									return !ui.selected.cards.length ? 1 : 0;
								},
								ai2(target) {
									const player = get.player(),
										card = ui.selected.cards[0];
									let val = target.getUseValue(card);
									if (target.isPhaseUsing() && get.type2(card) == "trick") {
										val *= 3;
									}
									if (val > 0) {
										return val * get.attitude(player, target) * 2;
									}
									return get.value(card, target) * get.attitude(player, target);
								},
							})
							.forResult();
						if (bool) {
							const target = targets[0];
							if (given_map.some(i => i[0] == target)) {
								given_map[given_map.indexOf(given_map.find(i => i[0] == target))][1].addArray(cards);
							} else {
								given_map.push([target, cards]);
							}
							player.addGaintag(cards, "olsujian_given");
							toGive.removeArray(cards);
							if (targets[0].isPhaseUsing() && get.type2(cards[0]) == "trick") {
								ai_list.push(cards[0].name);
							}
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
					if (given_map.length) {
						await game
							.loseAsync({
								gain_list: given_map,
								player: player,
								cards: given_map.slice().flatMap(list => list[1]),
								giver: player,
								animate: "giveAuto",
							})
							.setContent("gaincardMultiple");
					}
				}
				const list = get.inpileVCardList(info => info[0] == "trick");
				if (!list.length) {
					return;
				}
				const { bool, links } = await player
					.chooseButton([get.prompt(event.name), [list, "vcard"]])
					.set("ai", button => {
						if (get.event().list.includes(button.link[2])) {
							return 2 + Math.random();
						}
						switch (button.link[2]) {
							case "wuxie":
								return 0.6 + Math.random();
							case "wuzhong":
							case "dongzhuxianji":
								return 0.5 + Math.random();
							case "guohe":
							case "zhujinqiyuan":
								return 0.4 + Math.random();
							default:
								return Math.random();
						}
					})
					.set("list", ai_list)
					.forResult();
				if (bool) {
					player.storage[event.name] = links[0][2];
					player.markSkill(event.name);
				}
			}
		},
		onremove: true,
		intro: {
			content(name, player) {
				return "已声明" + (player.isUnderControl(true) ? "【" + get.translation(name) + "】" : "一个牌名");
			},
		},
		group: "holxianlve_count",
		subSkill: {
			count: {
				trigger: { global: "useCard1" },
				silent: true,
				forced: true,
				popup: false,
				firstDo: true,
				filter(event, player) {
					return event.player != player && event.card.name == player.storage.holxianlve;
				},
				content() {
					if (!trigger.holxianlve_map) {
						trigger.holxianlve_map = {};
					}
					trigger.holxianlve_map[player.playerid] = true;
				},
			},
			used: { charlotte: true },
		},
	},
	holzaowang: {
		audio: 2,
		enable: "phaseUse",
		limited: true,
		skillAnimation: true,
		animationColor: "water",
		filterTarget: true,
		async content(event, trigger, player) {
			const { target } = event;
			player.awakenSkill(event.name);
			await target.gainMaxHp();
			await target.recover();
			await target.draw(3);
			if (get.mode() == "identity" && _status.mode !== "purple") {
				await target.addSkill(event.name + "_effect");
			}
		},
		ai: {
			order: 2,
			result: {
				target(player, target) {
					if (player.hasUnknown(2)) {
						return 0;
					}
					if (get.mode() == "identity" && _status.mode !== "purple") {
						if (target.identity == "zhong") {
							return 20;
						}
						if (target.identity == "zhu") {
							return 10;
						}
						if (target.identity == "nei") {
							return 5;
						}
						if (!target.hasFriend()) {
							return 5;
						}
						return 0;
					}
					return 1;
				},
			},
		},
		subSkill: {
			effect: {
				charlotte: true,
				trigger: { global: "dieBegin" },
				filter(event, player) {
					return event.player.identity == "zhu" && ["zhong", "mingzhong"].includes(player.identity);
				},
				forced: true,
				forceDie: true,
				skillAnimation: true,
				animationColor: "orange",
				async content(event, trigger, player) {
					game.broadcastAll(
						(player, target) => {
							target.identity = player.identity;
							if (player.identity == "mingzhong") {
								game.zhong = target;
							}
							delete target.isZhu;
							player.identity = "zhu";
							game.zhu = player;
							player.showIdentity();
							target.showIdentity();
						},
						player,
						trigger.player
					);
					await event.trigger("zhuUpdate");
				},
				mark: true,
				marktext: "王",
				intro: { content: "造了个王" },
				group: "holzaowang_kill",
			},
			kill: {
				charlotte: true,
				trigger: { player: "die" },
				forced: true,
				forceDie: true,
				skillAnimation: true,
				animationColor: "wood",
				filter(event, player) {
					return player.identity == "fan" && event.source && ["zhu", "zhong", "mingzhong"].includes(event.source.identity);
				},
				content() {
					game.over(["zhu", "zhong", "mingzhong"].includes(game.me.identity));
				},
			},
		},
	},
	holyongzu: {
		audio: 2,
		trigger: { player: "phaseZhunbeiBegin" },
		filter(event, player) {
			return game.hasPlayer(t => t != player);
		},
		async cost(event, trigger, player) {
			event.result = await player
				.chooseTarget(get.prompt2(event.skill), lib.filter.notMe)
				.set("ai", target => {
					const player = get.event().player;
					if (get.attitude(player, target) <= 0) {
						return 0;
					}
					const list = get
						.info("holyongzu")
						.getList(player, target)
						.map(listx => listx[0][1])
						.filter(effect => !effect.filter || effect.filter(player));
					return Math.max(...list.map(effect => effect.ai(player))) + Math.max(...list.map(effect => effect.ai(target)));
				})
				.forResult();
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			let list = get.info("holyongzu").getList(player, target),
				choosed;
			for (const current of [player, target]) {
				const result = await current
					.chooseButton(["拥族：请选择一项执行", [list.filter(effect => choosed !== effect[0][0]), "textbutton"]], true)
					.set("filterButton", button => {
						const effect = button.link[1];
						return !effect.filter || effect.filter(get.player());
					})
					.set("target", target)
					.set("ai", button => {
						const { dialog, player, target } = get.event();
						const effect = button.link[1],
							buttons = dialog.buttons.slice(0).remove(button);
						if (target !== player) {
							const targetButton = buttons.maxBy(buttonx => buttonx.link[1].ai(target));
							if (targetButton) {
								return effect.ai(player) + targetButton.link[1].ai(target) * get.sgnAttitude(player, target);
							}
						}
						return effect.ai(player);
					})
					.forResult();
				if (result.bool) {
					if (!choosed) {
						choosed = result.links[0][0];
					}
					await result.links[0][1].content(current);
				}
			}
		},
		getList(player, target) {
			let list = [
				[
					"摸两张牌",
					{
						async content(player) {
							await player.draw(2);
						},
						ai(player) {
							return get.effect(player, { name: "draw" }, player, player);
						},
					},
				],
				[
					"回复1点体力",
					{
						async content(player) {
							await player.recover();
						},
						ai(player) {
							return get.recoverEffect(player, player, player);
						},
					},
				],
				[
					"复原武将牌",
					{
						async content(player) {
							if (player.isTurnedOver()) {
								await player.turnOver(false);
							}
							if (player.isLinked()) {
								await player.link(false);
							}
						},
						ai(player) {
							return (player.isTurnedOver() ? 3 : 0) + (player.isLinked() ? 2 : 0);
						},
					},
				],
			];
			if (get.mode() == "guozhan" ? target.isFriendOf(player) : target.group == player.group) {
				list.addArray([
					[
						"手牌上限+1",
						{
							async content(player) {
								player.addSkill("olyongzu_hand");
								player.addMark("olyongzu_hand", 1, false);
							},
							ai: () => 1,
						},
					],
					[
						"若为魏/群势力，则获得【奸雄】/【天命】直到你的下个回合开始",
						{
							async content(player) {
								player.addTempSkill("holyongzu_skill", { player: "phaseBegin" });
								const group = player[get.mode() == "guozhan" ? "identity" : "group"];
								const skill = group == "wei" ? "rejianxiong" : "tianming";
								await player.addAdditionalSkills("holyongzu_skill", skill, true);
							},
							filter: player => ["wei", "qun"].includes(player[get.mode() == "guozhan" ? "identity" : "group"]),
							ai(player) {
								return player[get.mode() == "guozhan" ? "identity" : "group"] == "wei" ? 2 : 3;
							},
						},
					],
				]);
			}
			return list.map(listx => [listx, listx[0]]);
		},
		derivation: ["rejianxiong", "tianming"],
		ai: { threaten: 3.5 },
		subSkill: {
			skill: {
				charlotte: true,
			},
			hand: {
				charlotte: true,
				markimage: "image/card/handcard.png",
				intro: { content: "手牌上限+#" },
				mod: {
					maxHandcard(player, num) {
						return num + player.countMark("olyongzu_hand");
					},
				},
			},
		},
	},
	holqingliu: {
		audio: 2,
		trigger: {
			global: "phaseBefore",
			player: ["enterGame", "dyingAfter"],
		},
		filter(event, player) {
			if (event.name == "dying") {
				const group = player.storage.holqingliu;
				if (!group || player.group == group) {
					return false;
				}
				return (
					game
						.getAllGlobalHistory("everything", evt => {
							return (
								evt.name == "dying" &&
								evt.player == player &&
								!game.getAllGlobalHistory("everything", evtx => {
									return evtx.name == "die" && evtx.player == player && evtx.getParent().name == "dying";
								}).length
							);
						})
						.indexOf(event) == 0
				);
			}
			return event.name != "phase" || game.phaseNumber == 0;
		},
		forced: true,
		async content(event, trigger, player) {
			if (trigger.name == "dying") {
				await player.changeGroup(player.storage.holqingliu);
			} else {
				const result = await player
					.chooseControl("wei", "qun")
					.set("ai", () => {
						return get.rand(0, 1);
					})
					.set("prompt", "清流：请选择你的势力")
					.forResult();
				if (result.control) {
					const group = result.control;
					player.popup(group + "2");
					game.log(player, "选择了", "#y" + get.translation(group + "2"));
					player.storage.holqingliu = group == "wei" ? "qun" : "wei";
					if (player.group != group) {
						await player.changeGroup(group);
					}
				}
			}
		},
	},
	holqiejian: {
		audio: 2,
		trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
		getIndex(event, player) {
			return game
				.filterPlayer(current => {
					if (current.countCards("h")) {
						return false;
					}
					const evt = event.getl(current);
					return evt?.hs?.length && !player.getStorage("olqiejian_ban").includes(current);
				})
				.sortBySeat(_status.currentPhase);
		},
		filter: (event, player, name, target) => target?.isIn(),
		logTarget: (event, player, name, target) => target,
		check: (event, player, name, target) =>
			get.attitude(player, target) > 0 ||
			target.hasCard(card => {
				return get.value(card, target) * get.sgnAttitude(player, target) < -6;
			}, "ej"),
		async content(event, trigger, player) {
			const {
				targets: [target],
			} = event;
			await player.draw("nodelay");
			await target.draw();
			const targets = [player, target].filter(i => i.countDiscardableCards(player, "ej"));
			const result = !targets.length
				? { bool: false, targets: [] }
				: await player
						.chooseTarget("切谏：选择一名角色", `弃置你或${get.translation(target)}场上的一张牌；或点击“取消”令你于本轮不能再对其发动此技能`, (card, player, target) => {
							return get.event().targets.includes(target);
						})
						.set("ai", target => {
							const player = get.player();
							const sign = get.sgnAttitude(player, target);
							return (
								6 -
								target
									.getCards("ej")
									.map(i => {
										let val = 0;
										if (get.position(i) == "e") {
											val = get.value(i, target);
										} else {
											val = get.effect(
												player,
												{
													name: i.viewAs || i.name,
													cards: [i],
												},
												target,
												target
											);
										}
										return sign * val;
									})
									.sort((a, b) => a - b)[0]
							);
						})
						.set("targets", targets)
						.forResult();
			if (result.bool) {
				const targetx = result.targets[0];
				if (targetx.countDiscardableCards(player, "ej")) {
					await player.discardPlayerCard(targetx, "ej", true);
				}
			} else {
				player.addTempSkill(event.name + "_ban", "roundStart");
				player.markAuto(event.name + "_ban", [target]);
			}
		},
		subSkill: {
			ban: {
				onremove: true,
				charlotte: true,
				intro: { content: "本轮不能再对$发动〖切谏〗" },
			},
		},
	},
	holnishou: {
		audio: 2,
		trigger: {
			player: "loseAfter",
			global: ["loseAsyncAfter", "equipAfter"],
		},
		forced: true,
		filter(event, player) {
			var phaseName;
			for (var name of lib.phaseName) {
				var evt = event.getParent(name);
				if (!evt || evt.name != name) {
					continue;
				}
				phaseName = name;
			}
			var cards = event.getd(player, "es");
			return (
				cards.length &&
				(cards.some(card => {
					if (get.position(card, true) != "d") {
						return false;
					}
					return player.hasUseTarget(get.autoViewAs({ name: "shandian" }, [card]));
				}) ||
					(phaseName && !player.hasSkill("olnishou_swap")))
			);
		},
		direct: true,
		content() {
			"step 0";
			var cards = trigger.getd(player, "es");
			var choices = [];
			var choiceList = ["将" + (cards.length ? get.translation(cards[0]) : "这些牌中第一张能当【闪电】对你使用的牌") + "当【闪电】使用", "本阶段结束时，你与一名手牌数最少的角色交换手牌"];
			cards = cards.filter(card => {
				if (get.position(card, true) != "d") {
					return false;
				}
				return player.hasUseTarget(get.autoViewAs({ name: "shandian" }, [card]));
			});
			event.cards = cards;
			var phaseName;
			for (var name of lib.phaseName) {
				var evt = trigger.getParent(name);
				if (!evt || evt.name != name) {
					continue;
				}
				phaseName = name;
			}
			if (cards.length) {
				choices.push("选项一");
			} else {
				choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
			}
			if (phaseName && !player.hasSkill("olnishou_swap")) {
				choices.push("选项二");
			} else {
				choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
			}
			event.phaseName = phaseName;
			if (!choices.length) {
				event.finish();
			} else {
				player
					.chooseControl(choices)
					.set("choiceList", choiceList)
					.set("prompt", "泥首：选择一项")
					.set("ai", () => 0);
			}
			"step 1";
			player.logSkill("holnishou");
			game.log(player, "选择了", "#y" + result.control);
			if (result.control == "选项一") {
				var card = cards[0];
				player.chooseUseTarget({ name: "shandian" }, [card], true);
			} else {
				var name = event.phaseName;
				player.storage.olnishou_swap = name;
				player.addTempSkill("olnishou_swap", name + "After");
			}
		},
		ai: {
			neg: true,
		},
		subSkill: {
			swap: {
				audio: 2,
				charlotte: true,
				forced: true,
				direct: true,
				onremove: true,
				trigger: {
					global: ["phaseZhunbeiEnd", "phaseJudgeEnd", "phaseDrawEnd", "phaseUseEnd", "phaseDiscardEnd", "phaseJieshuEnd"],
				},
				content() {
					"step 0";
					if (trigger.name != player.storage.olnishou_swap || !event.player.isIn()) {
						player.removeSkill("olnishou_swap");
						event.finish();
						return;
					}
					player.chooseTarget("泥首：与一名手牌数最少的角色交换手牌", true, (card, player, target) => {
						return target.isMinHandcard();
					});
					"step 1";
					if (result.bool) {
						var target = result.targets[0];
						player.logSkill("olnishou_swap", target);
						if (target != player) {
							player.swapHandcards(target);
						}
					}
					"step 2";
					player.removeSkill("olnishou_swap");
				},
			},
		},
	},
	holgoude: {
		audio: 2,
		trigger: {
			global: "phaseEnd",
		},
		filter(event, player) {
			var list = [];
			game.countPlayer(current => {
				if (current.group != player.group) {
					return false;
				}
				var listx = lib.skill.holgoude.getActed(current);
				list.addArray(listx);
			});
			return list.length && list.length < 4;
		},
		getActed(target) {
			var list = [];
			if (
				target.hasHistory("gain", evt => {
					return evt.getParent().name == "draw" && evt.cards.length == 1;
				})
			) {
				list.push(1);
			}
			if (
				game.hasPlayer2(current => {
					return current.hasHistory("lose", evt => {
						if (evt.type != "discard") {
							return false;
						}
						if ((evt.discarder || evt.getParent(2).player) != target) {
							return false;
						}
						var evtx = evt.getl(current);
						if (!evtx || evtx.hs.length != 1) {
							return false;
						}
						return true;
					});
				})
			) {
				list.push(2);
			}
			if (
				target.hasHistory("useCard", evt => {
					if (evt.card.name == "sha" && evt.cards && !evt.cards.length) {
						return true;
					}
					return false;
				})
			) {
				list.push(3);
			}
			if (
				target.hasHistory("custom", evt => {
					return evt.name == "changeGroup";
				})
			) {
				list.push(4);
			}
			return list;
		},
		direct: true,
		content() {
			"step 0";
			var list = [1, 2, 3, 4];
			game.countPlayer(current => {
				if (current.group != player.group) {
					return false;
				}
				var listx = lib.skill.holgoude.getActed(current);
				list.removeArray(listx);
			});
			var list2 = list.slice();
			var nochai = false,
				nosha = false;
			if (
				!game.hasPlayer(current => {
					return current.countDiscardableCards(player, "h");
				})
			) {
				nochai = true;
				list2.remove(2);
			}
			if (
				!game.hasPlayer(current => {
					return player.canUse({ name: "sha", isCard: true }, current, true, false);
				})
			) {
				nosha = true;
				list2.remove(3);
			}
			var choices = list2.map(i => {
				return "选项" + get.cnNumber(i, true);
			});
			var choiceList = ["摸一张牌", "弃置一名角色的一张手牌", "视为使用一张【杀】", "将势力改为任意一个势力"].map((text, ind) => {
				var hint = "";
				if (list2.includes(ind + 1)) {
					return text;
				} else if (!list.includes(ind + 1)) {
					hint += "已被执行过且";
				}
				if (ind == 1 && nochai && !list2.includes(ind + 1)) {
					hint += "无有手牌角色且";
				}
				if (ind == 2 && nosha && !list2.includes(ind + 1)) {
					hint += "无可选目标且";
				}
				hint = hint.slice(0, -1);
				return '<span style="opacity:0.5">' + text + "（" + hint + "）</span>";
			});
			choices.push("cancel2");
			if (_status.connectMode) {
				game.broadcastAll(function () {
					_status.noclearcountdown = true;
				});
			}
			player
				.chooseControl(choices)
				.set("choiceList", choiceList)
				.set("prompt", get.prompt("holgoude"))
				.set("ai", () => {
					return _status.event.choice;
				})
				.set(
					"choice",
					(function () {
						var fn = function (control) {
							switch (control) {
								case "选项一":
									return player.getUseValue({ name: "draw" });
								case "选项二":
									return Math.max.apply(
										Math,
										game.filterPlayer().map(current => {
											if (current.hasSkillTag("noh")) {
												return -1;
											}
											return -1.5 * get.attitude(player, current) - Math.max(0, current.countCards("h") - 2) / 3;
										})
									);
								case "选项三":
									return player.getUseValue({ name: "sha" });
								case "选项四":
									var myPopulation =
										game.countPlayer(current => {
											return current.group == player.group;
										}) - 1;
									var value = Math.max.apply(
										Math,
										lib.group.map(group => {
											return (
												game.countPlayer(current => {
													return current.group == group && current != player;
												}) - myPopulation
											);
										})
									);
									return 10 * value + 0.1 * (Math.random() - 0.5);
								case "cancel2":
									return 0;
							}
						};
						var choicesx = choices.map(choice => {
							return [choice, fn(choice)];
						});
						choicesx = choicesx.sort((a, b) => {
							return b[1] - a[1];
						});
						var choice = choicesx[0];
						if (choice[1] < 0) {
							return "cancel2";
						}
						return choice[0];
					})()
				);
			"step 1";
			if (result.control == "cancel2") {
				event.finish();
				return;
			}
			var contents = {
				选项一() {
					player.logSkill("holgoude");
					player.draw();
				},
				选项二() {
					"step 0";
					player
						.chooseTarget("苟得：弃置一名角色的一张手牌", true, (card, player, target) => {
							return target.countDiscardableCards(player, "h");
						})
						.set("ai", target => {
							if (target.hasSkillTag("noh")) {
								return 0;
							}
							return -get.attitude(_status.event.player, target);
						});
					"step 1";
					if (result.bool) {
						var target = result.targets[0];
						if (_status.connectMode) {
							game.broadcastAll(function () {
								delete _status.noclearcountdown;
								game.stopCountChoose();
							});
						}
						player.logSkill("holgoude", target);
						player.discardPlayerCard(target, true, "h");
					}
				},
				选项三() {
					player.chooseUseTarget("sha", true, false).set("logSkill", "holgoude").set("prompt", "苟得：选择【杀】的目标");
				},
				选项四() {
					"step 0";
					var list = lib.group.slice();
					var maxGroup = list.slice().sort((a, b) => {
						return (
							game.countPlayer(current => {
								return current.group == b && current != player;
							}) -
							game.countPlayer(current => {
								return current.group == a && current != player;
							})
						);
					})[0];
					player
						.chooseControl(list)
						.set("prompt", "苟得：请选择要变更为的势力")
						.set("ai", () => {
							return _status.event.choice;
						})
						.set("choice", maxGroup);
					"step 1";
					if (_status.connectMode) {
						game.broadcastAll(function () {
							delete _status.noclearcountdown;
							game.stopCountChoose();
						});
					}
					var group = result.control;
					player.logSkill("holgoude");
					player.changeGroup(group);
					player.popup(group + "2", get.groupnature(group, "raw"));
				},
			};
			var next = game.createEvent("olgoude_" + result.control);
			next.player = player;
			next.setContent(contents[result.control]);
		},
		ai: {
			threaten: 3,
			effect: {
				player_use(card, player, target) {
					if (
						typeof card == "object" &&
						card.cards &&
						card.cards.some(card => {
							return get.position(card) == "h";
						}) &&
						!get.tag(card, "draw") &&
						!get.tag(card, "gain") &&
						!get.tag(card, "discard") &&
						player == _status.currentPhase &&
						player.needsToDiscard() == 1 &&
						game.countPlayer(current => {
							return current.group == player.group && current != player;
						}) <= 1 &&
						lib.group.some(group => {
							return (
								game.countPlayer(current => {
									return current.group == group && current != player;
								}) > 2
							);
						})
					) {
						return "zeroplayertarget";
					}
				},
			},
		},
	},},
		translate:{
            "h_gangzhi":"刚直",
            "h_gangzhi_info":"锁定技，当你即将受到伤害时，你防止此伤害，改为失去等量的体力。",
            "h_beizhan":"备战",
            "h_beizhan2":"备战",
            "h_beizhan_info":"结束阶段，你可以令一名角色将手牌摸至体力上限（至多为5）。其下个回合开始时，若其手牌数为全场最多，则其此回合内使用的牌不能指定其他角色为目标。",
            hqingliang: "清靓",
            hqingliang_info: "每回合限一次，当你成为其他角色使用【杀】或伤害类锦囊牌的唯一目标时，你可展示所有手牌，然后选择一项：⒈你与其各摸一张牌，⒉取消此目标，然后弃置你手牌中一种花色的所有牌。",
            hqiaoli: "巧力",
            hqiaoli_info: "出牌阶段各限一次，你可以将一张武器牌/非武器装备牌当作【决斗】使用。若此【决斗】对应的实体牌为武器牌，当你以此【决斗】对目标角色造成伤害后，你摸X张牌（X为此牌的攻击范围），且可以将其中任意张牌分配给其他角色；若此【决斗】对应的实体牌不为武器牌，此牌不可被响应，且你于结束阶段从牌堆中获得一张装备牌。",
            "hchuiti":"垂涕",
            "hchuiti_info":"每回合限一次。当你或拥有〖妆梳〗牌角色的牌因弃置而进入弃牌堆后，你可使用其中的一张牌。",
            "h_shouye":"守邺",
            "h_shouye_info":"每回合限一次。当其他角色使用牌指定你为唯一目标时，你可以与其进行【对策】。若你赢，则你取消此牌的目标，且你于此牌结算完成后获得其对应的所有实体牌。",
            "h_wuniang":"武娘",
            "h_wuniang_info":"当你使用或打出【杀】时，你可以获得一名其他角色的一张牌。若如此做，其摸一张牌。（若你已发动许身，则关索也摸一张牌）",
            "h_xushen":"许身",
            "h_xushen2":"许身",
holfengji: "丰积",
holfengji_info: "每轮开始时，你选择：⒈本轮摸牌阶段的额定摸牌数-1，且令一名其他角色本轮摸牌阶段的额定摸牌数+2；⒉本轮摸牌阶段的额定摸牌数+1。然后你选择：⒈本轮使用【杀】的次数上限-1，且令一名其他角色本轮使用【杀】的次数上限+2；⒉本轮使用【杀】的次数上限+1。",
holxuanhui: "旋回",
holxuanhui_info: "准备阶段，若你有〖丰积〗效果，你可以与所有拥有〖丰积〗效果的其他角色与你交换对应的〖丰积〗效果，且〖旋回〗失效直到有角色死亡。",
            "h_xushen_info":"限定技，当你进入濒死状态后，你可以回复1点体力并获得技能“镇南”，然后如果你脱离濒死状态且“关索”不在场，你可令一名其他角色选择是否用“关索”代替其武将并令其摸三张牌。",
            "h_zhennan":"镇南",
            "h_zhennan_info":"当有角色使用普通锦囊牌指定目标后，若此牌目标数大于1，你可以对一名其他角色造成1点伤害。",
            "h_dianhu":"点虎",
            "h_dianhu_info":"锁定技，①游戏开始时，你选择一名其他角色。②每回合限一次。当其受到来自伤害后或回复体力后，你摸一张牌。③当该角色死亡时你可以重新指定一个新目标。",
            "h_dianhu2":"点虎",
            "h_dianhu2_info":"",
            "h_jianji":"谏计",
            "h_jianji_info":"出牌阶段限一次，你可以令一名其他角色摸一张牌。然后该角色可以使用此牌。",
            "h_daoji":"盗戟",
            "h_daoji2":"盗戟",
            "h_daoji_info":"其他角色第一次使用武器牌时，你可选择一项：①获得此牌。②令其本回合内不能使用或打出【杀】。",
            "h_fuzhong":"负重",
            "h_fuzhong_info":"锁定技，当你于回合外获得牌后，你获得一枚“重”标记。若X：大于0，你的手牌上限+1；大于1，你至其他角色的距离-1；大于2，你于摸牌阶段开始时令额定摸牌数+1；大于3，准备阶段，你对一名其他角色造成1点伤害，然后移去X枚“重”（X为“重”数）。",
            "h_lvli":"膂力",
            "h_lvli_info":"每回合限一次，当你造成伤害后，你可选择：1，若你的体力值大于你的手牌数，你摸Ｘ张牌；2，若你的手牌数大于你的体力值且你已受伤，你回复Ｘ点体力（Ｘ为你的手牌数与体力值之差）。",
            "h_choujue":"仇决",
            "h_choujue_info":"觉醒技，一名角色的回合结束时，若你的手牌数和体力值相差3或更多，你减1点体力上限并获得技能〖背水〗，然后将〖膂力〗改为“在自己的回合时每回合限两次”。",
            "h_beishui":"背水",
            "h_beishui_info":"觉醒技，准备阶段，若你的手牌数或体力值小于2，你减1点体力上限并获得技能〖清剿〗，然后将〖膂力〗改为受到伤害后也可以发动。",
            "hzhuangshu":"妆梳",
            "hzhuangshu_info":"①游戏开始时，你可将{【琼梳】，【犀梳】，【金梳】}中的一张牌置于装备区。②一名角色的回合开始时，若其宝物区为空，则你可以弃置一张牌，并根据此牌的类型，按如下关系将一张宝物牌置入该角色的装备区：{<基本牌,【琼梳】>，<锦囊牌,【犀梳】>，<装备牌,【金梳】>}。",
            "h_qingjiao":"清剿",
            "h_qingjiao_info":"出牌阶段开始时，你可以弃置所有手牌，然后从牌堆或弃牌堆中随机获得八张牌名各不相同且副类别不同的牌。若如此做，结束阶段，你弃置所有牌。",
            "h_cangchu_ai":"h_cangchu_ai",
            "h_cangchu_ai_info":"",
            "h_cangchu":"仓储",
            "h_cangchu_info":"锁定技，游戏开始时，你获得3枚“粮”标记，有“粮”的角色摸牌阶段摸牌数+X然后弃置一枚“粮”（X为该角色“粮”的数量）。",
            "h_shishou":"失守",
            "h_shishou_info":"锁定技，当有粮的角色受到1点火焰伤害后，其失去所有“粮”并失去一点体力，当有粮的角色使用【酒】后失去所有“粮”。",
            "h_liangying":"粮营",
            "h_liangying_info":"出牌阶段结束时若你有“粮”可以选择移去一个“粮”或弃置你“粮”数量的牌，然后令一名没有“粮”的角色获得两个“粮”；若你没有“粮” 该角色是你则改为获得三个“粮”并弃置三张牌（不超过三张则全弃），若该角色不是你则你弃置两张牌（不超过两张则全弃）该角色获得两个“粮”。",
            "h_cangchu2":"仓储",
            "hhpingjian_info":"结束阶段开始时/当你受到伤害后/出牌阶段限一次，你可以令系统随机从剩余武将牌堆中检索出一张拥有发动时机为结束阶段开始时/当你受到伤害后/出牌阶段的技能的武将牌。然后你可以发动其中这个技能。每个技能每局只能选择一次。",
            "hhpingjian_use":"评荐",
            hwuniang: "武娘",
    hwuniang_info: "你可以将一张非基本牌当作无距离限制且不可响应的【杀】使用，然后你可以获得其中一名目标角色的一张牌。若此牌不为基本牌，你可失去1点体力，重置所有角色的〖镇南〗。",
    hzhennan: "镇南",
    hzhennan_info: "限定技，准备阶段，你可以弃置两张牌，视为使用一张指定任意名目标的【南蛮入侵】。然后若你对指定目标：造成了伤害，其随机弃置一张牌，未造成伤害，你本回合对其使用牌无次数限制。",
    hxushen: "许身",
    hxushen_info: "限定技，当你进入濒死状态时，你可以令一名其他角色选择一项：①失去所有技能，获得〖征南〗；②获得〖镇南〗。",
        hjiaowei: "狡威",
    hjiaowei_info: "锁定技。①你的黑色牌不计入手牌上限。②若你的手牌数大于体力值，则你对体力值不大于你的角色使用黑色牌无距离限制，且其无法响应此牌。",
    hbianyu: "鞭御",
    hbianyu_info: "锁定技，当你使用【杀】造成伤害后或受到【杀】造成的伤害后，你选择受伤角色至多X张手牌（X为其已损失的体力值），令这些牌视为无次数限制的【杀】直到其使用非基本牌。然后若你或其手牌均为【杀】，你摸两张牌。",
    hfengyao: "凤瑶",
    hfengyao_info: "锁定技。①有黑桃牌离开装备区后，你回复1点体力。②当你造成伤害时，你弃置你或其场上的一张黑桃牌，令此伤害+1。",
    hyuanzi: "援资",
    hyuanzi_info: "每轮限一次。其他角色的准备阶段开始时，你可将所有手牌交给该角色。若如此做，当该角色于本回合内造成伤害后，若其手牌数不小于你，则你摸两张牌。",
    hliejie: "烈节",
    hliejie_info: "当你受到伤害后，你可以弃置至多三张牌，摸等量的牌，然后可弃置伤害来源的至多X张牌（X为你以此法弃置的红色牌的数量）。",
    holfendi: "分敌",
    holfendi_info: "你使用【杀】指定唯一目标后，可以展示其至多X张手牌（X为你的体力上限）。若如此做，直到此【杀】结算结束，其只能使用或打出对应实体牌全为这些牌的牌，且此【杀】对其造成伤害后，你获得其手牌或弃牌堆中的这些牌。",
    holjuxiang: "拒降",
    holjuxiang_info: "每回合限一次，你于摸牌阶段获得牌后，可以弃置这些牌，令当前回合角色本回合出【杀】次数+X（X为你以此法弃置的牌数）。",
    holcuipo: "摧破",
    holcuipo_info: "锁定技。当你使用牌时，若此牌是你本回合使用的第X张牌（X为此牌牌名的字数），则：{若此牌为【杀】或伤害类锦囊牌，则此牌的伤害值基数+1，否则你摸一张牌}。",
    hzengou: "谮构",
    hzengou_info: "当有角色使用【闪】时，若其在你的攻击范围内，则你可以弃置一张非基本牌或失去1点体力，然后取消此【闪】的目标并获得其对应的实体牌。",
    hqhzhangji: "长姬",
    hqhzhangji_info: "一名角色的回合结束时，若你本回合内：造成过伤害，则你可以令其摸两张牌；受到过伤害，则你可以令其弃置两张牌。",
    hxianying: "贤膺",
    hxianying_info: "准备阶段或当你受到伤害后，你可以摸两张牌并弃置任意张牌（不能为本轮以此法弃置过的张数）。然后若你以此法弃置的牌名相同，你可以于本回合结束时视为使用之。",
    hhuanpei: "环佩",
    hhuanpei_info: "每轮限一次，你需要使用基本牌时，可以调整手牌数至与体力值相同，视为使用之。",
    hwenyi: "温宜",
    hwenyi_info: "每局游戏限一次，一名角色体力值变为1后，你可对其使用一张【桃】或交给其一张装备牌令其使用之，然后其复原武将牌。",
    hmiaoxin: "妙心",
    hmiaoxin_info: "锁定技，你受到1点伤害后，摸两张牌；若〖温宜〗剩余发动次数为0，改为摸一张牌并令〖温宜〗剩余发动次数+1。",
    h_pingduan: "平端",
    h_pingduan_info: "出牌阶段限一次，你可以令一名角色依次执行：1.使用一张基本牌；2.重铸一张锦囊牌；3.交给你其装备区内一张牌。其每以此法执行一项便摸一张牌。",
        
        holxianlve: "先略",
			holxianlve_info: "①一号位的回合开始时，你可声明并记录一个锦囊牌的名称并移除先前的记录。②每回合限一次，其他角色使用〖先略〗记录过的锦囊牌后，你可摸两张牌并可以分配给任意其他角色，然后你可声明并记录一个锦囊牌的名称并移除先前的记录。",
			holzaowang: "造王",
			holzaowang_info: "限定技。出牌阶段，你可以令一名角色加1点体力上限，回复1点体力并摸三张牌。",
			holyongzu: "拥族",
			holyongzu_info: "准备阶段，你可以选择一名其他角色。你与其依次选择不同的一项执行：①摸两张牌；②回复1点体力；③复原武将牌。若你与其势力相同，则额外添加两项：④手牌上限+1；⑤若势力为魏/群，则获得技能〖奸雄〗/〖天命〗直到执行此选项者的下回合开始。",
			holqingliu: "清流",
			holqingliu_info: "锁定技。①游戏开始时，你选择魏国和群雄中的一个，将势力变更至此势力。②当你首次脱离濒死状态后，你将势力变更至〖清流①〗未选择的势力。",
			holqiejian: "切谏",
			holqiejian_info: "当一名角色失去最后的手牌后，你可以摸一张牌，然后令其摸一张牌，你选择一项：1.弃置你或其场上的一张牌；2.你于本轮不能再对其发动此技能。",
			holnishou: "泥首",
			holnishou_info: "锁定技。当你装备区里的牌进入弃牌堆后，你选择一项：1.将这些牌中第一张能当【闪电】对你使用的牌当【闪电】使用；2.本阶段结束时，你与一名手牌数最少的角色交换手牌。",
			holgoude: "苟得",
			holgoude_info: "一名角色的回合结束时，若有与你势力相同的角色执行过以下项，则你可以执行这些角色未执行过的一项：1.摸一张牌；2.弃置一名角色的一张手牌；3.使用一张无对应实体牌的【杀】；4.变更势力。",},
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
    files:{"character":["h_kebineng.jpg","h_hucheer.jpg","h_huangquan.jpg","h_chunyuqiong.jpg","h_baosanniang.jpg","h_wenyang.jpg","h_shenpei.jpg","h_xushao.jpg","h_weizi.jpg","h_zhujun.jpg","h_qinghegongzhu.jpg","h_qinlang.jpg","h_huanshujun.jpg","h_fengfangnv.jpg","h_ruiji.jpg","h_chendeng.jpg","h_dongzhao.jpg","h_caoteng.jpg","h_quhuang.jpg","h_mengda.jpg"],"card":[],"skill":[]}
}}})
