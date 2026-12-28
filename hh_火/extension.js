game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_火",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_dianwei":["male","wei",4,["h_qiangxi"],[]],
            "h_xunyu":["male","wei",3,["h_quhu","hjieming"],[]],
            "h_taishici":["male","wu",4,["h_tianyi","hdouchan","hdulie","h_hanzhan"],[]],
            "h_pangde":["male","wei",4,["h_jianchupd","h_juesi","mashu"],[]],
            "h_yanwen":["male","qun",4,["h_shuangxiong"],[]],
            "h_yuanshao":["male","qun",4,["hhetao","hshenli","olsbyufeng","hshishou"],["zhu"]],
            "h_pangtong":["male","shu",3,["hhongtu","h_lianhuan","h_niepan"],[]],
        },
        translate:{
            "h_dianwei":"典韦",
            "h_xunyu":"荀彧",
            "h_taishici":"太史慈",
            "h_pangde":"庞德",
            "h_yanwen":"颜良文丑",
            "h_yuanshao":"袁绍",
            "h_pangtong":"庞统",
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
            hdulie: {
        audio: 2,
        trigger: { target: "useCardToTarget" },
        filter(event, player) {
            if (event.player == player || !event.isFirstTarget || event.targets.length != 1) {
                return false;
            }
            if (player.getAttackRange() <= 0) {
                return;
            }
            return ["basic", "trick"].includes(get.type(event.card));
        },
        prompt2(event, player) {
            return "令" + get.translation(event.card) + "额外结算一次，此牌结算完毕后，你摸等同于你攻击范围的牌";
        },
        check(event, player) {
            const num = Math.min(5, player.getAttackRange());
            if (get.effect(player, event.card, event.player, player) > 0) {
                return true;
            }
            if (event.card.name == "guohe" || event.card.name == "shunshou" || event.card.name == "zhujinqiyuan") {
                return num > (event.effectCount || 0);
            }
            if (!get.tag(event.card, "damage")) {
                return true;
            }
            return num > 1;
        },
        usable: 1,
        async content(event, trigger, player) {
            trigger.getParent().effectCount++;
            player
                .when({ global: "useCardAfter" })
                .filter(evt => evt == trigger.getParent())
                .step(async () => {
                    const num = Math.min(5, player.getAttackRange());
                    if (num > 0) {
                        await player.draw(num);
                    }
                });
        },
    },
    hdouchan: {
        audio: 2,
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        async content(event, trigger, player) {
            const card = get.cardPile2(card => card.name == "juedou");
            if (card) {
                player.gain(card, "gain2");
            } else if (player.countMark("hdouchan") < game.players.length + game.dead.length) {
                player.addMark("hdouchan", 1, false);
            }
        },
        mod: {
            attackRange(player, num) {
                return num + player.countMark("hdouchan");
            },
            cardUsable(card, player, num) {
                if (card.name == "sha") {
                    return num + player.countMark("hdouchan");
                }
            },
        },
        intro: { content: "<li>攻击距离+#<br><li>使用【杀】的次数上限+#" },
    },
            hhetao: {
        audio: 3,
        audioname: ["h_yuanshao_shadow"],
        trigger: { global: "useCardToPlayered" },
        filter(event, player) {
            return (
                event.player != player &&
                event.isFirstTarget &&
                event.targets.length > 1 &&
                player.countCards("he", card => {
                    if (get.position(card) == "h" && _status.connectMode) return true;
                    return get.color(card) == get.color(event.card) && lib.filter.cardDiscardable(card, player);
                })
            );
        },
        direct: true,
        async content(event, trigger, player) {
            const {
                result: { bool, cards, targets },
            } = await player
                .chooseCardTarget({
                    prompt: get.prompt("hhetao"),
                    filterCard(card, player) {
                        return get.color(card) == get.color(get.event().getTrigger().card) && lib.filter.cardDiscardable(card, player);
                    },
                    position: "he",
                    filterTarget(card, player, target) {
                        return get.event().getTrigger().targets.includes(target);
                    },
                    ai1(card) {
                        return 7.5 - get.value(card);
                    },
                    ai2(target) {
                        const player = get.event("player"),
                            trigger = get.event().getTrigger();
                        const att = get.attitude(player, target),
                            eff = get.effect(target, trigger.card, trigger.player, player);
                        if (trigger.card.name == "tiesuo") return eff > 0 ? 0 : get.sgn(att) * (2 + get.sgn(att));
                        const sum = trigger.targets.reduce((i, j) => i + get.effect(j, trigger.card, trigger.player, player), 0);
                        return eff * 2 - sum;
                    },
                })
                .set("prompt2", "弃置一张" + get.translation(get.color(trigger.card)) + "牌，令" + get.translation(trigger.card) + "改为对其中一个目标结算两次");
            if (bool) {
                const target = targets[0];
                player.logSkill("hhetao", target);
                player.changeSkin({ characterName: "h_yuanshao" }, "h_yuanshao");
                player.discard(cards);
                trigger.getParent().effectCount++;
                trigger.getParent().excluded.addArray(game.filterPlayer(i => trigger.targets.includes(i) && target != i));
            }
        },
        ai: { threaten: 3.5 },
        global: "hhetao_ai",
        subSkill: {
            ai: {
                ai: {
                    effect: {
                        player_use(card, player) {
                            if (
                                typeof card != "object" ||
                                !game.hasPlayer(target => {
                                    return target.hasSkill("hhetao") && (get.attitude(player, target) < 0 || get.attitude(target, player) < 0);
                                }) ||
                                game.countPlayer(target => {
                                    return player.canUse(card, target);
                                }) < 2
                            )
                                return;
                            const select = get.info(card).selectTarget;
                            let range;
                            if (select == undefined) range = [1, 1];
                            else if (typeof select == "number") range = [select, select];
                            else if (get.itemtype(select) == "select") range = select;
                            else if (typeof select == "function") range = select(card, player);
                            game.checkMod(card, player, range, "selectTarget", player);
                            if (range[1] == -1 || (range[1] > 1 && ui.selected.targets && ui.selected.targets.length)) return "zeroplayertarget";
                        },
                    },
                },
            },
        },
    },
    hshenli: {
        audio: 3,
        audioname: ["h_yuanshao_shadow"],
        trigger: { player: "useCardToPlayered" },
        filter(event, player) {
            if (!player.isPhaseUsing() || player.hasSkill("hshenli_used")) return false;
            return (
                event.card.name == "sha" &&
                game.hasPlayer(target => {
                    return !event.targets.includes(target) && player.canUse(event.card, target, false);
                }) &&
                event.isFirstTarget
            );
        },
        check(event, player) {
            const targets = game.filterPlayer(target => player.canUse(event.card, target, false));
            const num1 = event.targets.reduce((sum, target) => sum + get.effect(target, event.card, player, player), 0);
            const num2 = targets.reduce((sum, target) => sum + get.effect(target, event.card, player, player), 0);
            if (num2 >= num1) return true;
            let num = event.baseDamage || 1;
            if (event.extraDamage) num += event.extraDamage;
            let extra_num = 0;
            for (const target of targets) {
                if (
                    target.mayHaveShan(
                        player,
                        "use",
                        target.getCards("h", i => {
                            return i.hasGaintag("sha_notshan");
                        })
                    ) &&
                    !player.hasSkillTag(
                        "directHit_ai",
                        true,
                        {
                            target: target,
                            card: event.card,
                        },
                        true
                    )
                ) {
                    if (player.hasSkillTag("jueqing", false, target)) extra_num--;
                    else if (
                        target.hasSkillTag("filterDamage", null, {
                            player: event.player,
                            card: event.card,
                        })
                    )
                        extra_num++;
                } else extra_num += num;
            }
            const sum = targets.length + extra_num;
            return num2 + (sum > player.countCards("h") ? Math.min(5, sum) : 0) + (sum > player.getHp() ? num2 : 0) >= num1;
        },
        async content(event, trigger, player) {
            player.changeSkin({ characterName: "h_yuanshao" }, "h_yuanshao_shadow");
            player.addTempSkill("hshenli_used", "phaseUseAfter");
            trigger.getParent().targets.addArray(
                game.filterPlayer(target => {
                    return !trigger.targets.includes(target) && player.canUse(trigger.card, target, false);
                })
            );
            player
                .when("useCardAfter")
                .filter(evt => evt == trigger.getParent())
                .then(() => {
                    const sum = player
                        .getHistory("sourceDamage", evt => evt.card && evt.card == trigger.card)
                        .reduce((num, evt) => {
                            return num + evt.num;
                        }, 0);
                    const bool = sum > player.countCards("h"),
                        goon = sum > player.getHp();
                    if (bool) player.draw(Math.min(5, sum));
                    if (goon) {
                        const targets = game.filterPlayer(target => trigger.targets.includes(target) && player.canUse(trigger.card, target, false));
                        if (
                            targets.length &&
                            (!trigger.cards ||
                                !trigger.cards.length ||
                                trigger.cards.every(card => {
                                    return !get.owner(card);
                                }))
                        )
                            player.useCard(trigger.card, targets, false);
                    }
                });
        },
        ai: { threaten: 3.5 },
        subSkill: { used: { charlotte: true } },
    },
    
    hshishou: {
        unique: true,
        audio: 3,
        audioname: ["h_yuanshao_shadow"],
        trigger: {
            global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
        },
        filter(event, player) {
            if (player.getEquip(1)) return false;
            const card = get.cardPile("sizhaojian", "field") || game.createCard2("sizhaojian", "diamond", 6);
            if (!player.canEquip(card, true)) return false;
            return game.hasPlayer(target => {
                if (target == player || target.group != "qun") return false;
                const evt = event.getl(target);
                return evt && evt.player == target && evt.es && evt.es.length > 0;
            });
        },
        direct: true,
        zhuSkill: true,
        async content(event, trigger, player) {
            const targets = game
                .filterPlayer(target => {
                    if (target == player || target.group != "qun") return false;
                    const evt = trigger.getl(target);
                    return evt && evt.player == target && evt.es && evt.es.length > 0;
                })
                .sortBySeat();
            const card = get.cardPile("sizhaojian", "field") || game.createCard2("sizhaojian", "diamond", 6);
            for (const target of targets) {
                const {
                    result: { bool },
                } = await target.chooseBool(get.prompt("hshishou", player), "将" + get.translation(card) + "置入" + get.translation(player) + "的装备区中").set("choice", get.attitude(target, player) > 0);
                if (bool) {
                    target.logSkill("hshishou", player);
                    if (get.owner(card)) get.owner(card).$give(card, player, false);
                    else {
                        player.$gain2(card, false);
                        await game.delayx();
                    }
                    player.equip(card);
                    break;
                }
            }
        },
    },
            hhongtu: {
        audio: 6,
        trigger: {
            global: ["phaseZhunbeiEnd", "phaseJudgeEnd", "phaseDrawEnd", "phaseUseEnd", "phaseDiscardEnd", "phaseJieshuEnd"],
        },
        filter(event, player) {
            let count = 0;
            player.checkHistory("gain", evt => {
                if (evt.getParent(event.name) !== event) return;
                count += evt.cards.length;
            });
            return count >= 2;
        },
        derivation: ["nzry_feijun", "qianxi"],
        prompt2: "你可以摸三张牌，展示三张手牌，令一名其他角色选择是否使用其中一张牌并令你随机弃置其中另一张牌。若使用牌的点数于三张牌中满足以下条件，其获得如下技能或效果直到其下一个回合的回合结束：唯一最大：〖飞军〗；不为最大且不为最小：〖潜袭〗；唯一最小：手牌上限+2。若其未以此法使用牌，你对其与你各造成1点火焰伤害。",
        check(event, player) {
            if (
                game.hasPlayer(current => {
                    return current !== player && get.attitude(player, current) > 0;
                })
            )
                return true;
            const eff = get.damageEffect(player, player, player, "fire");
            if (
                game.hasPlayer(current => {
                    return (
                        get.damageEffect(current, player, player, "fire") > eff &&
                        player.countCards("h", card => {
                            return !current.hasUseTarget(card);
                        }) >=
                        2 + (player.getHp() > 1)
                    );
                })
            )
                return true;
            return false;
        },
        async content(event, trigger, player) {
            await player.draw(3);
            if (player.countCards("h") < 3) return;
            const [cards, targets] = await player
                .chooseCardTarget({
                    prompt: "鸿图：请展示三张手牌并选择一名角色",
                    prompt2: "你选择的角色须选择是否使用其中的一张牌，并令你随机弃置其中的另一张牌。",
                    position: "h",
                    filterCard: true,
                    selectCard: 3,
                    filterTarget: lib.filter.notMe,
                    forced: true,
                    hasFriend: game.hasPlayer(current => {
                        return current !== player && get.attitude(player, current) > 0;
                    }),
                    ai1(card) {
                        const player = get.player(),
                            val = player.getUseValue(card);
                        if (get.event("hasFriend")) {
                            if (
                                ui.selected.cards.some(cardx => {
                                    return player.getUseValue(cardx) > 5;
                                })
                            )
                                return -val - get.value(card);
                            return val - 5;
                        }
                        if (
                            game.hasPlayer(current => {
                                return get.attitude(get.player(), current) < 0 && !current.hasUseTarget(card);
                            })
                        )
                            return 100 - val;
                        return -val;
                    },
                    ai2(target) {
                        const att = get.attitude(get.player(), target);
                        if (!ui.selected.cards.length) return 0;
                        if (ui.selected.cards.every(card => !target.hasUseTarget(card))) {
                            return 10 * (get.damageEffect(target, player, player, "fire") - get.damageEffect(player, player, player, "fire"));
                        }
                        return Math.max(...ui.selected.cards.map(card => target.getUseValue(card) * att));
                    },
                })
                .forResult("cards", "targets");
            if (!cards || !cards.length || !targets || !targets.length) return;
            const [target] = targets;
            player.line(target, "green");
            await player.showCards(cards, `${get.translation(player)}对${get.translation(target)}发动了【鸿图】`);
            const links = await target
                .chooseButton([`鸿图：是否使用${get.translation(player)}展示的其中一张牌？`, cards])
                .set("filterButton", button => {
                    const player = get.player(),
                        card = button.link;
                    const cardx = get.autoViewAs(
                        {
                            name: get.name(card),
                            nature: get.nature(card),
                        },
                        [card]
                    );
                    return player.hasUseTarget(cardx, null, false);
                })
                .set("ai", button => {
                    return get.player().getUseValue(button.link);
                })
                .forResultLinks();
            if (!links || !links.length) {
                for (const current of [target, player]) {
                    if (!current.isIn()) continue;
                    player.line(current, "fire");
                    await current.damage("fire");
                }
            } else {
                const [card] = links;
                cards.remove(card);
                const cardx = get.autoViewAs(
                    {
                        name: get.name(card),
                        nature: get.nature(card),
                    },
                    [card]
                );
                const owner = get.owner(card);
                const next = target
                    .chooseUseTarget(cardx, [card], true, false)
                    .set("throw", false)
                    .set("owner", owner)
                    .set("oncard", card => {
                        const owner = get.event().getParent().owner;
                        if (owner) owner.$throw(card.cards);
                    });
                if (card.name === cardx.name && get.is.sameNature(card, cardx, true)) next.set("viewAs", false);
                await next;
                const restCards = cards.filter(card => {
                    return get.owner(card) === player && get.position(card) === "h" && lib.filter.cardDiscardable(card, player, "hhongtu");
                });
                if (restCards.length) {
                    player.discard(restCards.randomGet());
                }
                const num = get.number(card, player);
                let skill = null;
                if (
                    cards.every(cardx => {
                        if (cardx === card) return true;
                        return get.number(cardx) < num;
                    })
                ) {
                    skill = "nzry_feijun";
                } else if (
                    cards.every(cardx => {
                        if (cardx === card) return true;
                        return get.number(cardx) > num;
                    })
                ) {
                    target.addSkill("hhongtu_limit");
                    if (!target.storage.hhongtu_limit) target.storage.hhongtu_limit = [0, 0];
                    target.storage.hhongtu_limit[0] += 2;
                } else {
                    skill = "qianxi";
                }
                if (skill) {
                    let skillName = `hhongtu_${player.playerid}`;
                    target.addAdditionalSkills(skillName, [skill]);
                    delete target.storage.hhongtu_phased;
                    target.when({ player: "phaseBegin" }).then(() => {
                        player.storage.hhongtu_phased = true;
                    });
                    target
                        .when({ player: "phaseEnd" })
                        .filter(() => {
                            return target.storage.hhongtu_phased;
                        })
                        .assign({
                            firstDo: true,
                            priority: Infinity,
                        })
                        .vars({
                            skillName,
                        })
                        .then(() => {
                            delete player.storage.hhongtu_phased;
                            player.removeAdditionalSkills(skillName);
                        });
                }
            }
        },
        subSkill: {
            limit: {
                markimage: "image/card/handcard.png",
                intro: {
                    content(storage, player) {
                        return "手牌上限+" + storage;
                    },
                },
                charlotte: true,
                mod: {
                    maxHandcard(player, num) {
                        return num + player.storage.hhongtu_limit[0];
                    },
                },
                trigger: {
                    player: "phaseEnd"
                },
                silent: true,
                lastDo: true,
                content() {
                    player.storage.hhongtu_limit = [player.storage.hhongtu_limit[1], 0];
                    if (!player.storage.hhongtu_limit[0]) player.removeSkill("hhongtu_limit");
                }
            },
        },
    },
            "h_qiangxi":{
                usable:1,
                audio:"ext:hh_火:2",
                enable:"phaseUse",
                filterTarget:function (card,player,target){
                    if(player==target) return false;
                    return player.inRange(target);
                },
                check:function(event,player){ 
        return get.attitude(player,event.target)<0; 
    },
                content:function (){       
                                          if(!player.isDisabled(5))  return target.disableEquip('equip5')&&player.disableEquip('equip5')&&target.damage('nocard');
if(player.isDisabled(5)&&!player.isDisabled(3)) return target.disableEquip('equip3')&&player.disableEquip('equip3')&&target.damage('nocard'); 
if(player.isDisabled(3)&&!player.isDisabled(2)) return target.disableEquip('equip2')&&player.disableEquip('equip2')&&target.damage('nocard');
if(player.isDisabled(2)&&!player.isDisabled(4)) return target.disableEquip('equip4')&&player.disableEquip('equip4')&&target.damage('nocard'); 
if(player.isDisabled(4)&&!player.isDisabled(1)) return target.disableEquip('equip1')&&player.disableEquip('equip1')&&target.damage('nocard');   
if(player.isDisabled(1)&&player.isDisabled(2)&&player.isDisabled(3)&&player.isDisabled(4)&&player.isDisabled(5)) return player.loseHp()&&target.damage('nocard'); 
                    
                },
                ai:{
                    damage:true,
                    order:8.5,
                    result:{
                        target:function(player,target){
                            if(!player.hasSkill('h_qiangxi')){
                                if(player.hp<99) return true;

                            }
                            return get.damageEffect(target,player);
                        },
                    },
                },
                threaten:1.5,
            },
                hjieming: {
        audio: 2,
        trigger: { player: ["damageEnd", "die"] },
        direct: true,
        forceDie: true,
        filter: function (event, player) {
            if (event.name == "die") return true;
            return player.isIn();
        },
        content: function () {
            "step 0";
            event.count = trigger.num || 1;
            "step 1";
            event.count--;
            player
                .chooseTarget(get.prompt2("hjieming"), function (card, player, target) {
                    return target.maxHp > 0;
                })
                .set("ai", function (target) {
                    var att = get.attitude(_status.event.player, target);
                    var draw = Math.min(5, target.maxHp) - target.countCards("h");
                    if (draw >= 0) {
                        if (target.hasSkillTag("nogain")) att /= 6;
                        if (att > 2) {
                            return Math.sqrt(draw + 1) * att;
                        }
                        return att / 3;
                    }
                    if (draw < -1) {
                        if (target.hasSkillTag("nogain")) att *= 6;
                        if (att < -2) {
                            return -Math.sqrt(1 - draw) * att;
                        }
                    }
                    return 0;
                });
            "step 2";
            if (result.bool) {
                var target = result.targets[0];
                event.target = target;
                player.logSkill("hjieming", target);
                target.draw(Math.min(5, target.maxHp));
            } else event.finish();
            "step 3";
            var num = target.countCards("h") - Math.min(5, target.maxHp);
            if (num > 0) target.chooseToDiscard("h", true, num);
            "step 4";
            if (event.count > 0 && player.isIn() && player.hasSkill("hjieming")) event.goto(1);
        },
        ai: {
            expose: 0.2,
            maixie: true,
            maixie_hp: true,
            effect: {
                target: function (card, player, target, current) {
                    if (get.tag(card, "damage") && target.hp > 1) {
                        if (player.hasSkillTag("jueqing", false, target)) return [1, -2];
                        var max = 0;
                        var players = game.filterPlayer();
                        for (var i = 0; i < players.length; i++) {
                            if (get.attitude(target, players[i]) > 0) {
                                max = Math.max(Math.min(5, players[i].hp) - players[i].countCards("h"), max);
                            }
                        }
                        switch (max) {
                            case 0:
                                return 2;
                            case 1:
                                return 1.5;
                            case 2:
                                return [1, 2];
                            default:
                                return [0, max];
                        }
                    }
                    if ((card.name == "tao" || card.name == "caoyao") && target.hp > 1 && target.countCards("h") <= target.hp) return [0, 0];
                },
            },
        },
    },
            "h_quhu":{
                audio:"ext:hh_火:2",
                enable:"phaseUse",
                usable:1,
                filter:function(event,player){
                    if(player.countCards('h')==0) return false;
                    return game.hasPlayer(function(current){
                        return current.hp>player.hp&&current.countCards('h');
                    });
                },
                filterTarget:function(card,player,target){
                    return target.hp>player.hp&&player.canCompare(target);
                },
                content:function(){
                    "step 0"
                    player.chooseToCompare(target);
                    "step 1"
                    if(result.bool){
                        if(game.hasPlayer(function(player){
                            return player!=target&&target.inRange(player);
                        })){
                            player.chooseTarget(function(card,player,target){
                                var source=_status.event.source;
                                return target!=source&&source.inRange(target);
                            },true).set('ai',function(target){
                                return get.damageEffect(target,_status.event.source,player);
                            }).set('source',target);
                        }
                        else{
                            event.finish();
                        }
                    }
                    else{
                        player.damage(target);
                        event.finish();
                    }
                    "step 2"
                    if(result.bool&&result.targets&&result.targets.length){
                        target.line(result.targets[0],'green');
                        result.targets[0].damage(target);
                    }
                },
                ai:{
                    order:0.5,
                    result:{
                        target:function(player,target){
                            var att=get.attitude(player,target);
                            var oc=(target.countCards('h')==1);
                            if(att>0&&oc) return 0;
                            var players=game.filterPlayer();
                            for(var i=0;i<players.length;i++){
                                if(players[i]!=target&&players[i]!=player&&
                                    target.inRange(players[i])){
                                    if(get.damageEffect(players[i],target,player)>0){
                                        return att>0?att/2:att-(oc?5:0);
                                    }
                                }
                            }
                            return 0;
                        },
                        player:function(player,target){
                            if(target.hasSkillTag('jueqing',false,target)) return -10;
                            var mn=1;
                            var hs=player.getCards('h');
                            for(var i=0;i<hs.length;i++){
                                mn=Math.max(mn,hs[i].number);
                            }
                            if(mn<=11&&player.hp<2) return -20;
                            var max=player.maxHp-hs.length;
                            var players=game.filterPlayer();
                            for(var i=0;i<players.length;i++){
                                if(get.attitude(player,players[i])>2){
                                    max=Math.max(Math.min(5,players[i].hp)-players[i].countCards('h'),max);
                                }
                            }
                            switch(max){
                                case 0:return mn==13?0:-20;
                                case 1:return mn>=12?0:-15;
                                case 2:return 0;
                                case 3:return 1;
                                default:return max;
                            }
                        },
                    },
                    expose:0.2,
                },
            },
            "h_hanzhan":{
                audio:"ext:hh_火:2",
                trigger:{
                    global:"chooseToCompareBegin",
                },
                filter:function(event,player){
                    if(player==event.player) return true;
                    if(event.targets) return event.targets.contains(player);
                    return player==event.target;
                },
                logTarget:function(event,player){
                    if(player!=event.player) return event.player;
                    return event.targets||event.target;
                },
                "prompt2":function(event,player){
                    return '令其改为使用随机的手牌进行拼点'
                },
                check:function(trigger,player){
                    var num=0;
                    var targets=player==trigger.player?(trigger.targets?trigger.targets.slice(0):[trigger.target]):[trigger.player];
                    while(targets.length){
                        var target=targets.shift();
                        if(target.getCards('h').length>1) num-=get.attitude(player,target);
                    }
                    return num>0;
                },
                content:function(){
                    var targets=player==trigger.player?(trigger.targets?trigger.targets.slice(0):[trigger.target]):[trigger.player];
                    if(!trigger.fixedResult) trigger.fixedResult={};
                    while(targets.length){
                        var target=targets.shift();
                        var hs=target.getCards('h');
                        if(hs.length) trigger.fixedResult[target.playerid]=hs.randomGet();
                    }
                },
                group:"h_hanzhan_gain",
                subfrequent:["gain"],
            },
            "h_hanzhan_gain":{
                trigger:{
                    player:["chooseToCompareAfter","compareMultipleAfter"],
                    target:["chooseToCompareAfter","compareMultipleAfter"],
                },
                audio:"ext:hh_火:2",
                filter:function(event,player){
                    if(event.preserve) return false;
                    return [event.card1,event.card2].filter(function(card){
                        return card.name=='sha'&&get.position(card,true)=='o';
                    }).length>0;
                },
                frequent:true,
                "prompt2":function(trigger,player){
                    var cards=[trigger.card1,trigger.card2].filter(function(card){
                        return card.name=='sha'&&get.position(card,true)=='o';
                    });
                    cards.sort(function(a,b){
                        return b.number-a.number;
                    });
                    if(cards.length>1&&cards[0].number>cards[1].number) cards.splice(1);
                    return '获得'+get.translation(cards);
                },
                content:function(){
                    var cards=[trigger.card1,trigger.card2].filter(function(card){
                        return card.name=='sha'&&get.position(card,true)=='o';
                    });
                    cards.sort(function(a,b){
                        return b.number-a.number;
                    });
                    if(cards.length>1&&cards[0].number>cards[1].number) cards.splice(1);
                    player.gain(cards,'gain2');
                },
            },
            "h_tianyi":{
                audio:"ext:hh_火:2",
                enable:"phaseUse",
                usable:1,
                filterTarget:function(card,player,target){
                    return player.canCompare(target);
                },
                filter:function(event,player){
                    return player.countCards('h')>0;
                },
                content:function(){
                    "step 0"
                    player.chooseToCompare(target);
                    "step 1"
                    if(result.bool){
                        player.addTempSkill('h_tianyi2');
                    }
                    else{
                        player.addTempSkill('h_tianyi3');
                    }
                },
                ai:{
                    order:function(name,player){
                        var cards=player.getCards('h');
                        if(player.countCards('h','sha')==0){
                            return 1;
                        }
                        for(var i=0;i<cards.length;i++){
                            if(cards[i].name!='sha'&&cards[i].number>11&&get.value(cards[i])<7){
                                return 9;
                            }
                        }
                        return get.order({name:'sha'})-1;
                    },
                    result:{
                        player:function(player){
                            if(player.countCards('h','sha')>0) return 0.6;
                            var num=player.countCards('h');
                            if(num>player.hp) return 0;
                            if(num==1) return -2;
                            if(num==2) return -1;
                            return -0.7;
                        },
                        target:function(player,target){
                            var num=target.countCards('h');
                            if(num==1) return -1;
                            if(num==2) return -0.7;
                            return -0.5
                        },
                    },
                    threaten:1.3,
                },
            },
            "h_tianyi2":{
                mod:{
                    targetInRange:function(card,player,target,now){
                        if(card.name=='sha') return true;
                    },
                    selectTarget:function(card,player,range){
                        if(card.name=='sha'&&range[1]!=-1) range[1]++;
                    },
                    cardUsable:function(card,player,num){
                        if(card.name=='sha') return num+1;
                    },
                },
            },
            "h_tianyi3":{
                mod:{
                    cardEnabled:function(card){if(card.name=='sha') return false},
                },
            },
            "h_jianchupd":{
                shaRelated:true,
                audio:"ext:hh_火:2",
                trigger:{
                    player:"useCardToPlayered",
                },
                filter:function(event,player){
                    return event.card.name=='sha'&&event.target.countDiscardableCards(player,'he')>0;
                },
                direct:true,
                content:function(){
                    'step 0'
                    player.discardPlayerCard(trigger.target,get.prompt('h_jianchupd',trigger.target)).set('ai',function(button){
                        if(!_status.event.att) return 0;
                        if(get.position(button.link)=='e'){
                            if(get.subtype(button.link)=='equip2')  return 2*get.value(button.link);
                            return get.value(button.link);
                        }
                        return 1;
                    }).set('logSkill',['h_jianchupd',trigger.target]).set('att',get.attitude(player,trigger.target)<=0);
                    'step 1'
                    if(result.bool&&result.links&&result.links.length){
                        if(get.type(result.links[0],null,result.links[0].original=='h'?player:false)!='basic'){
                            trigger.getParent().directHit.add(trigger.target);
                            player.addTempSkill('h_jianchupd2');
                            player.addMark('h_jianchupd2',1,false);
                        }
                        else if(trigger.cards){
                            var list=[];
                            for(var i=0;i<trigger.cards.length;i++){
                                if(get.position(trigger.cards[i],true)=='o') list.push(trigger.cards[i]);
                            }
                            if(list.length) trigger.target.gain(list,'gain2','log');
                        }
                    }
                },
                ai:{
                    "unequip_ai":true,
                    "directHit_ai":true,
                    skillTagFilter:function(player,tag,arg){
                        if(tag=='directHit_ai') return arg.card.name=='sha'&&arg.target.countCards('e',function(card){
                            return get.value(card)>1;
                        })>0;
                        if(arg&&arg.name=='sha'&&arg.target.getEquip(2)) return true;
                        return false;
                    },
                },
            },
            "h_jianchupd2":{
                mod:{
                    cardUsable:function(card,player,num){
                        if(card.name=='sha') return num+player.countMark('h_jianchupd2');
                    },
                },
                onremove:true,
            },
            "h_juesi":{
                audio:"ext:hh_火:2",
                enable:"phaseUse",
                filter:function(event,player){
                    return player.countCards('h','sha')>0;
                },
                filterTarget:function(card,player,target){
                    return target!=player&&target.countCards('he')>0;
                },
                filterCard:{
                    name:"sha",
                },
                content:function(){
                    'step 0'
                    target.chooseToDiscard('he',true);
                    'step 1'
                    if(target.hp>=player.hp&&result.bool&&result.cards[0].name!='sha'){
                        player.useCard({name:'juedou',isCard:true},target);
                    }
                },
                ai:{
                    order:2,
                    result:{
                        target:function(player,target){
                            if(get.effect(target,{name:'juedou'},player,player)<=0){
                                return 0;
                            }
                            if(target.hp<player.hp){
                                if(player.countCards('h')>player.hp) return -0.1;
                                return 0;
                            }
                            var hs1=target.getCards('h','sha');
                            var hs2=player.getCards('h','sha');
                            if(hs1.length>hs2.length){
                                return 0;
                            }
                            var hsx=target.getCards('h');
                            if(hsx.length>2&&hs2.length<=1&&hsx[0].number<6){
                                return 0;
                            }
                            if(hsx.length>3&&hs2.length<=1){
                                return 0;
                            }
                            if(hs1.length>hs2.length-1&&hs1.length>0&&(hs2.length<=1||hs1[0].number>hs2[0].number)){
                                return 0;
                            }
                            return -1;
                        },
                    },
                },
            },
            "h_shuangxiong":{
                trigger:{
                    player:"phaseDrawBegin1",
                },
                group:"h_shuangxiong2",
                audio:"ext:hh_火:true",
                check:function (event,player){
                    if(player.countCards('h')>player.hp) return true;
                    if(player.countCards('h')>3) return true;
                    return false;
                },
                filter:function(event,player){
                    return !event.numFixed;
                },
                content:function (){
                    "step 0"
                    trigger.changeToZero();
                    event.cards=get.cards(2);
                    event.videoId=lib.status.videoId++;
                    game.broadcastAll(function(player,id,cards){
                        var str;
                        if(player==game.me&&!_status.auto){
                            str='【双雄】选择获得其中一张牌';
                        }
                        else{
                            str='双雄';
                        }
                        var dialog=ui.create.dialog(str,cards);
                        dialog.videoId=id;
                    },player,event.videoId,event.cards);
                    event.time=get.utc();
                    game.addVideo('showCards',player,['双雄',get.cardsInfo(event.cards)]);
                    game.addVideo('delay',null,2);
                    "step 1"
                    var next=player.chooseButton([1,1],true);
                    next.set('dialog',event.videoId);
                    next.set('ai',function(button){
                        var player=_status.event.player;
                        var color=get.color(button.link);
                        var value=get.value(button.link,player);
                        if(player.countCards('h',{color:color})>player.countCards('h',['red','black'].remove(color)[0])) value+=5;
                        return value;
                    });
                    "step 2"
                    if(result.bool&&result.links){
                        var cards2=[];
                        for(var i=0;i<result.links.length;i++){
                            cards2.push(result.links[i]);
                            cards.remove(result.links[i]);
                        }
                        game.cardsDiscard(cards);
                        event.card2=cards2[0];
                    }
                    var time=1000-(get.utc()-event.time);
                    if(time>0){
                        game.delay(0,time);
                    }
                    "step 3"
                    game.broadcastAll('closeDialog',event.videoId);
                    var card2=event.card2;
                    player.gain(card2,'gain2');
                    player.addTempSkill('h_shuangxiong3');
                    player.storage.shuangxiong=get.color(card2);
                },
            },
            "h_shuangxiong2":{
                trigger:{
                    player:"damageEnd",
                },
                direct:true,
                filter:function (event,player){
                    var evt=event.getParent();
                    return (evt&&evt.name=='juedou'&&evt[player==evt.player?'targetCards':'playerCards'].length)>0;
                },
                content:function (){
                    "step 0"
                    var evt=trigger.getParent();
                    var cards=evt[player==evt.player?'targetCards':'playerCards'].slice(0);
                    for(var i=0;i<cards.length;i++){
                        if(get.position(cards[i])!='d') cards.remove(cards[i--]);
                    }
                    if(!cards.length) event.finish();
                    else{
                        event.cards=cards;
                        player.chooseBool('是否发动【双雄】，获得'+get.translation(event.cards)+'?').ai=function(){
                            return true;
                        };
                    }
                    "step 1"
                    if(result.bool){
                        player.logSkill('h_shuangxiong');
                        player.gain(cards,'gain2');
                    }
                },
            },
            "h_shuangxiong3":{
                audio:"ext:hh_火:2",
                audioname:["re_yanwen"],
                enable:"phaseUse",
                prompt:function(){
                    var player=_status.event.player;
                    var str='将一张'+(player.storage.shuangxiong!='red'?'红':'黑')+'色手牌当做【决斗】使用';
                    return str;
                },
                viewAs:{
                    name:"juedou",
                },
                onremove:true,
                filterCard:function(card,player){
                    return get.color(card)!=player.storage.shuangxiong;
                },
                check:function(card){
                    return 8-get.value(card);
                },
                ai:{
                    basic:{
                        order:10,
                        useful:1,
                        value:5.5,
                    },
                    wuxie:function(target,card,player,viewer){
                        if(player==game.me&&get.attitude(viewer,player)>0){
                            return 0;
                        }
                    },
                    result:{
                        target:-1.5,
                        player:function(player,target,card){
                            if(player.hasSkillTag('directHit_ai',true,{
                                target:target,
                                card:card,
                            },true)){
                                return 0;
                            }
                            if(get.damageEffect(target,player,target)>0&&get.attitude(player,target)>0&&get.attitude(target,player)>0){
                                return 0;
                            }
                            var hs1=target.getCards('h','sha');
                            var hs2=player.getCards('h','sha');
                            if(hs1.length>hs2.length+1){
                                return -2;
                            }
                            var hsx=target.getCards('h');
                            if(hsx.length>2&&hs2.length==0&&hsx[0].number<6){
                                return -2;
                            }
                            if(hsx.length>3&&hs2.length==0){
                                return -2;
                            }
                            if(hs1.length>hs2.length&&(!hs2.length||hs1[0].number>hs2[0].number)){
                                return -2;
                            }
                            return -0.5;
                        },
                    },
                    tag:{
                        respond:2,
                        respondSha:2,
                        damage:1,
                    },
                },
            },
            "h_luanji":{
                audio:"ext:hh_火:2",
                enable:"phaseUse",
                viewAs:{
                    name:"wanjian",
                },
                filterCard:function (card,player){
        if(!player.storage.h_luanji) return true;
        return !player.storage.h_luanji.contains(get.suit(card));
    },
                selectCard:2,
                check:function (card){
        var player=_status.event.player;
        var targets=game.filterPlayer(function(current){
            return player.canUse('wanjian',current);
        });
        var num=0;
        for(var i=0;i<targets.length;i++){
            var eff=get.sgn(get.effect(targets[i],{name:'wanjian'},player,player));
            if(targets[i].hp==1){
                eff*=1.5;
            }
            num+=eff;
        }
        if(!player.needsToDiscard(-1)){
            if(targets.length>=7){
                if(num<2) return 0;
            }
            else if(targets.length>=5){
                if(num<1.5) return 0;
            }
        }
        return 6-get.value(card);
    },
                group:["h_luanji_count","h_luanji_reset","h_luanji_respond"],
                subSkill:{
                    reset:{
                        trigger:{
                            player:"phaseAfter",
                        },
                        silent:true,
                        filter:function (event,player){
                return player.storage.h_luanji?true:false;
            },
                        content:function (){
                delete player.storage.h_luanji;
            },
                        sub:true,
                        forced:true,
                        popup:false,
                    },
                    count:{
                        trigger:{
                            player:"useCard",
                        },
                        silent:true,
                        filter:function (event){
                return event.skill=='h_luanji';
            },
                        content:function (){
                if(!player.storage.h_luanji){
                    player.storage.h_luanji=[];
                }
                for(var i=0;i<trigger.cards.length;i++){
                    player.storage.h_luanji.add(get.suit(trigger.cards[i]));
                }
            },
                        sub:true,
                        forced:true,
                        popup:false,
                    },
                    respond:{
                        trigger:{
                            global:"respond",
                        },
                        silent:true,
                        filter:function (event){
                if(event.player.isUnseen()) return false;
                return event.getParent(2).skill=='h_luanji';
            },
                        content:function (){
game.asyncDraw([player,trigger.player]);
            },
                        sub:true,
                        forced:true,
                        popup:false,
                    },
                },
                ai:{
                    effect:{
                        player:function(card,player){
if(card.name=='wanjian') return [1,3];
},
                    },
                    wuxie:function(target,card,player,viewer){
            if(get.attitude(viewer,target)>0&&target.countCards('h','shan')){
                if(!target.countCards('h')||target.hp==1||Math.random()<0.7) return 0;
            }
        },
                    basic:{
                        order:9,
                        useful:1,
                        value:5,
                    },
                    result:{
                        target:function(player,target){
                if(player.hasUnknown(2)&&get.mode()!='guozhan') return 0;
                var nh=target.countCards('h');
                if(get.mode()=='identity'){
                    if(target.isZhu&&nh<=2&&target.hp<=1) return -100;
                }
                if(nh==0) return -2;
                if(nh==1) return -1.7
                return -1.5;
            },
                        "target_use":function(player,target){
                            if(player.hasUnknown(2)&&get.mode()!='guozhan') return 0;
                            var nh=target.countCards('h');
                            if(get.mode()=='identity'){
                                if(target.isZhu&&nh<=2&&target.hp<=1) return -100;
                            }
                            if(nh==0) return -2;
                            if(nh==1) return -1.7
                            return -1.5;
                        },
                    },
                    tag:{
                        respond:1,
                        respondShan:1,
                        damage:1,
                        multitarget:1,
                        multineg:1,
                    },
                },
            },
            "h_xueyi":{
                audio:"ext:hh_火:2",
                trigger:{
                    global:"phaseBefore",
                },
                forced:true,
                zhuSkill:true,
                unique:true,
                filter:function(event,player){
                    return !player.storage.h_xueyi_inited&&player.hasZhuSkill('h_xueyi');
                },
                content:function(){
                    player.storage.h_xueyi_inited=true;
                    var num=game.countPlayer(function(current){
                        return  current.group=='qun';
                    })
                    if(num) player.addMark('h_xueyi',num)
                },
                marktext:"裔",
                intro:{
                    "name2":"裔",
                    content:"mark",
                },
                mod:{
                    maxHandcard:function(player,num){
                        if(player.hasZhuSkill('h_xueyi')) return num+2*player.countMark('h_xueyi');
                    },
                },
                group:"h_xueyi_draw",
            },
            "h_xueyi_draw":{
                audio:"h_xueyi",
                trigger:{
                    player:"phaseBegin",
                },
                "prompt2":"弃置一枚「裔」标记，然后摸一张牌",
                check:function(event,player){
                    return !player.hasJudge('lebu')&&player.getUseValue('wanjian')>0;
                },
                filter:function(event,player){
                    return player.hasZhuSkill('h_xueyi')&&player.hasMark('h_xueyi');
                },
                content:function(){
                    player.removeMark('h_xueyi',1);
                    player.draw();
                },
            },
            
            "h_guolun":{
                audio:"ext:hh_火:2",
                enable:"phaseUse",
                usable:1,
                filter:function (event,player){
                    return player.countCards('h')>0;
                },
                filterTarget:function (card,player,target){
                    return target!=player&&target.countCards('h');
                },
                content:function (){
                    'step 0'
                    event.cardt=target.getCards('h').randomGet();
                    target.showCards(event.cardt);
                    player.chooseCard('he').ai=function(card){
                        var numt=event.cardt.number;
                        var att=get.attitude(player,target);
                        var value=get.value(event.cardt);
                        if(card.number<numt||att>2) return value+6-get.value(card);
                        else if(card.number==numt) return value-get.value(card);
                        return -1;
                    };
                    'step 1'
                    if(!result.bool) event.finish();
                    else{
                        player.showCards(result.cards);
                        event.cardp=result.cards;
                    }
                    'step 2'
                    player.$giveAuto(event.cardp,target);
                    target.gain(event.cardp,player);
                    target.give(event.cardt,player);
                    'step 3'
                    var nump=event.cardp[0].number;
                    var numt=event.cardt.number;
                    if(nump<numt){
                        player.draw();
                    }
                    else if(nump>numt){
                        target.draw();
                    }
                },
                ai:{
                    threaten:1.5,
                    order:8,
                    result:{
                        player:function (player,target){
                            if(get.attitude(player,target)>0) return 1.5;
                            return 0.5;
                        },
                    },
                },
            },
            "h_zhanji":{
                audio:"ext:hh_火:2",
                trigger:{
                    player:"gainAfter",
                },
                forced:true,
                filter:function (event,player){
                    if(!player.isPhaseUsing()) return false;
                    return event.getParent().name=='draw'&&event.getParent(2).name!='h_zhanji';
                },
                content:function (){
                    player.draw('nodelay');
                },
            },
    "h_lianhuan":{
                group:["h_lianhuan3","h_lianhuan5","h_lianhuan4"],
            },
            "h_lianhuan5":{
                inherit:"lianhuan2",
                audio:2,
                usable:2,
                popup:"lianhuan",
                enable:"phaseUse",
                filter:function(event,player){
                    return player.countCards('h',{suit:'club'})>0;
                },
                filterCard:function(card){
                    return get.suit(card)=='club';
                },
                check:function(card){
                    return 5-get.useful(card);
                },
                content:function(){
                    player.draw();
                },
                discard:false,
                visible:true,
                loseTo:"discardPile",
                prompt:"将一张梅花牌置入弃牌堆并摸一张牌",
                delay:0.5,
                prepare:function(cards,player){
                    player.$throw(cards,1000);
                    game.log(player,'将',cards,'置入了弃牌堆');
                },
                ai:{
                    basic:{
                        order:1,
                    },
                    result:{
                        player:1,
                    },
                },
            },
            "h_lianhuan3":{
                audio:2,
                enable:"chooseToUse",
                filter:function(event,player){
                    return player.countCards('h',{suit:'club'})>0;
                },
                filterCard:{
                    suit:"club",
                },
                viewAs:{
                    name:"tiesuo",
                },
                prompt:"将一张梅花牌当铁锁连环使用",
                check:function(card){return 6-get.value(card)},
                ai:{
                    wuxie:function(target,card,player,viewer){
                        if(_status.event.getRand()<0.5) return 0;
                        if(player==game.me&&get.attitude(viewer,player)>0){
                            return 0;
                        }
                    },
                    basic:{
                        useful:4,
                        value:4,
                        order:7,
                    },
                    result:{
                        target:function(player,target){
                            if(target.isLinked()){
                                if(target.hasSkillTag('link')) return 0;
                                var f=target.hasSkillTag('nofire');
                                var t=target.hasSkillTag('nothunder');
                                if(f&&t) return 0;
                                if(f||t) return 0.5;
                                return 2;
                            }
                            if(get.attitude(player,target)>=0) return -0.9;
                            if(ui.selected.targets.length) return -0.9;
                            if(game.hasPlayer(function(current){
                                return get.attitude(player,current)<=-1&&current!=target&&!current.isLinked();
                            })){
                                return -0.9;
                            }
                            return 0;
                        },
                    },
                    tag:{
                        multitarget:1,
                        multineg:1,
                        norepeat:1,
                    },
                },
            },
            "h_lianhuan4":{
                mod:{
                    selectTarget:function(card,player,range){
                        if(card.name=='tiesuo'&&range[1]!=-1) range[1]++;
                    },
                },
            },
    "h_niepan":{
                audio:"ext:hh_火:2",
                unique:true,
                enable:"chooseToUse",
                mark:true,
                skillAnimation:true,
                animationStr:"涅盘",
                limited:true,
                animationColor:"orange",
                init:function(player){
                    player.storage.h_niepan=false;
                },
                filter:function(event,player){
                    if(player.storage.h_niepan) return false;
                    if(event.type=='dying'){
                        if(player!=event.dying) return false;
                        return true;
                    }
                    return false;
                },
                content:function(){
                    'step 0'
                    player.awakenSkill('h_niepan');
                    player.storage.h_niepan=true;
                    player.discard(player.getCards('hej'));
                    'step 1'
                    player.link(false);
                    'step 2'
                    player.turnOver(false);
                    'step 3'
                    player.draw(3);
                    'step 4'
                    if(player.hp<3){
                        player.recover(3-player.hp);
                    }
                    'step 5'
                     player.addSkill('hqiwu');
                     player.awakenSkill('h_lianhuan');
                },
                ai:{
                    order:1,
                    skillTagFilter:function(player){
                        if(player.storage.h_niepan) return false;
                        if(player.hp>0) return false;
                    },
                    save:true,
                    result:{
                        player:function(player){
                            if(player.hp<=0) return 10;
                            if(player.hp<=2&&player.countCards('he')<=1) return 10;
                            return 0;
                        },
                    },
                    threaten:function(player,target){
                        if(!target.storage.h_niepan) return 0.6;
                    },
                },
                intro:{
                    content:"limited",
                },
            },
            hqiwu: {
        audio: 6,
        trigger: { player: "damageBegin4" },
        filter(event, player) {
            if (!event.source) {
                return false;
            }
            if (event.source !== player && !event.source.inRangeOf(player)) {
                return false;
            }
            return (
                game
                    .getGlobalHistory(
                        "everything",
                        evt => {
                            return evt.name == "damage" && evt.player == player;
                        },
                        event
                    )
                    .indexOf(event) === 0
            );
        },
        async cost(event, trigger, player) {
            event.result = await player
                .chooseToDiscard(get.prompt(event.skill), `你可以弃置一张红色牌，防止${get.translation(trigger.source)}对你造成的${trigger.num}点伤害。`, "chooseonly", { color: "red" }, "he")
                .set("ai", card => {
                    if (get.event("goon")) {
                        return 6 - get.value(card);
                    }
                    return 0;
                })
                .set("goon", get.damageEffect(player, trigger.source, player) < 0)
                .forResult();
        },
        async content(event, trigger, player) {
            await player.discard(event.cards);
            trigger.cancel();
        },
    },
        },
        translate:{
            "h_qiangxi":"强袭",
            "h_qiangxi_info":"出牌阶段对一名你攻击范围内的其他角色限一次，你可以以装备栏53241的顺序废除一个装备栏对其造成一点伤害并废除该角色对应的装备栏，如果你的装备栏全被废除，则改为你失去一点体力对其造成一点伤害。",
            "hjieming":"节命",
            "hjieming_info":"当你受到1点伤害后或死亡时，你可令一名角色摸X张牌。然后若其手牌数大于X，则其将手牌弃置至X张（X为其体力上限且至多为5）。",
            "h_quhu":"驱虎",
            "h_quhu_info":"出牌阶段限一次，你可以与一名体力值大于你的角色拼点，若你赢，则该角色对其攻击范围内另一名由你指定的角色造成1点伤害。若你没赢，该角色对你造成一点伤害。",
            "h_hanzhan":"酣战",
            "h_hanzhan_gain":"酣战",
            "h_hanzhan_info":"当你发起拼点时，或成为拼点的目标时，你可以令对方选择拼点牌的方式改为随机选择一张手牌。当你拼点结束后，你可以获得双方拼点牌中点数最大的【杀】。",
            "h_tianyi":"天义",
            "h_tianyi_info":"出牌阶段限一次，你可以和一名其他角色拼点。若你赢，你获得以下技能效果直到回合结束：你使用【杀】没有距离限制；可额外使用一张【杀】；使用【杀】时可额外指定一个目标。若你没赢，你不能使用【杀】直到回合结束。",
            "h_jianchupd":"鞬出",
            "h_jianchupd_info":"当你使用【杀】指定一名角色为目标后，你可以弃置其一张牌，若以此法弃置的牌不为基本牌，此【杀】不可被【闪】响应且你本回合使用【杀】的次数上限+1，为基本牌，该角色获得此【杀】",
            "h_juesi":"决死",
            "h_juesi_info":"出牌阶段，你可以弃置一张【杀】并选择攻击范围内的一名有牌的其他角色，该角色弃置一张牌，然后若弃置的牌不是【杀】且你的体力值不大于该角色，你视为对其使用【决斗】。",
            "h_shuangxiong":"双雄",
            "h_shuangxiong_info":"摸牌阶段，你可以放弃摸牌。若如此做，你展示牌堆顶的两张牌并选择获得其中的一张。然后，你本回合内可以将与此牌颜色不同的一张手牌当做【决斗】使用。当你受到【决斗】造成的伤害时，你可以获得对方于此决斗中打出的所有【杀】",
            "h_shuangxiong2":"双雄",
            "h_shuangxiong2_info":"",
            "h_shuangxiong3":"双雄",
            "h_luanji":"乱击",
            "h_luanji_info":"你可以将两张与你本回合以此法转化的花色均不相同的手牌当【万箭齐发】使用。当一名角色因响应此牌而打出【闪】时，你与该角色各摸一张牌。",
            "h_xueyi":"血裔",
            "h_xueyi_info":"主公技，锁定技，游戏开始时，你获得X个“裔”标记。回合开始时，你可以移去一个“裔”标记，然后摸一张牌。你每有一个“裔”标记，手牌上限便+2。（X为场上群势力角色的数目）",
            "h_xueyi_draw":"血裔",
            "h_lianhuan": "连环",
            "h_lianhuan3": "连环",
            "h_lianhuan5": "连环",
            "h_lianhuan_info": "你可以将一张♣牌当【铁索连环】使用或重铸。你使用【铁索连环】选择目标后，可以给此牌增加一个目标。",
            "h_guolun":"过论",
            "h_guolun_info":"出牌阶段限一次，你可以展示一名其他角色的手牌，然后展示你的一张牌。你与其交换这两张牌，然后展示的牌点数较小的角色摸一张牌。",
            "h_zhanji":"展骥",
            "h_zhanji_info":"锁定技，你的出牌阶段内，当你因摸牌且不是因为此技能效果而获得牌时，你额外摸一张牌。",
                        "h_niepan":"涅槃",
            "h_niepan_info":"限定技，当你处于濒死状态时，你可以弃置你区域内的所有牌并复原你的武将牌，然后摸三张牌并将体力回复至3点。然后你失去技能〖连环〗并获得技能〖栖梧〗",
                hhongtu: "鸿图",
    hhongtu_info: "一名角色的阶段结束时，若你于此阶段得到过至少两张牌，你可以摸三张牌，展示三张手牌，令一名其他角色选择是否使用其中一张牌并令你随机弃置其中另一张牌。若使用牌的点数于三张牌中满足以下条件，其获得如下技能或效果直到其下一个回合的回合结束：唯一最大，其获得〖飞军〗；不为唯一最大且不为唯一最小，其获得〖潜袭〗；唯一最小，其手牌上限+2。若其未以此法使用牌，你对其与你各造成1点火焰伤害。",
                hqiwu: "栖梧",
    hqiwu_info: "当你每回合首次受到伤害时，若伤害来源为你或在你的攻击范围内，你可以弃置一张红色牌，防止此伤害。",
            hhetao: "合讨",
    hhetao_info: "其他角色使用牌指定第一个目标后，若此牌指定的目标数大于1，则你可以弃置一张与此牌颜色相同的牌并令此牌改为对其中一名目标角色结算两次。",
    hshenli: "神离",
    hshenli_info: "出牌阶段限一次，当你使用【杀】指定目标后，你可以令所有可成为此牌目标的其他角色均成为此牌目标，此牌结算完毕后，若你因此牌造成的伤害值X：大于你的手牌数，你摸X张牌（至多摸五张）；大于你的体力值，你再次对所有目标角色中可以成为此牌目标的角色使用此牌。",
    hshishou: "士首",
    hshishou_info: "主公技，其他群势力角色失去装备区的牌后，若你的装备区中没有武器牌，其可将【思召剑】置入你的装备区。",
        hdulie: "笃烈",
    hdulie_info: "每回合限一次，当你成为其他角色使用基本牌或普通锦囊牌的唯一目标时，你可以令此牌额外结算一次。若如此做，此牌结算完毕后，你摸X张牌（X为你的攻击范围且至多为5）。",
    hdouchan: "斗缠",
    hdouchan_info: "锁定技，准备阶段，你从牌堆中获得一张【决斗】，若牌堆没有【决斗】，则你的攻击范围和出牌阶段使用【杀】的次数上限+1（增加次数不超过本局游戏人数）。",

        },
    },
    intro:"",
    author:"hh",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_dianwei.jpg","h_xunyu.jpg","h_pangtong.jpg","h_taishici.jpg","h_pangde.jpg","h_yanwen.jpg","h_yuanshao.jpg"],"card":[],"skill":[]}}})


        const dynamicTranslates = {
    hlianhuan(player) {
        var str = "①出牌阶段，你可以重铸一张♣手牌。②出牌阶段限一次。你可以将一张♣手牌当【铁索连环】使用。";
        if (!player.storage.sblianhuan) str += "③当你使用【铁索连环】时，你可以失去1点体力，然后当此牌指定第一个目标后，你随机弃置每名不处于连环状态的目标角色一张手牌。";
        else str += "③当你使用【铁索连环】时，你可以额外指定任意名角色为目标。④当你使用【铁索连环】指定第一个目标后，你随机弃置每名不处于连环状态的目标角色一张手牌。";
        return str;
    },
};