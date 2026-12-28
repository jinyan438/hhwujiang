game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_林",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "hh_caopi":["male","wei",3,["h_fangzhu","h_xingshang","h_songwei"],["zhu"]],
            "h_sunjian":["male","wu",4,["hhulie","h_yinghun","hyipo"],[]],
            "h_zhurong":["female","shu",4,["h_juxiang","h_lieren"],[]],
            "h_jiaxu":["male","qun",3,["hluanwu","hwansha","hweimu"],[]],
            "h_lusu":["male","wu",3,["hsanfen","hhaoshi","hdimeng"],[]],
            "h_dongzhuo":["male","qun",4,["hguanbian","hxiongni","hfengshang","h_roulin","hzhibin"],["zhu"]],
            "h_xuhuang":["male","wei",4,["h_duanliang","h_jiezi"],[]],
            "h_menghuo":["male","shu",4,["h_huoshou","h_zaiqi"],["hiddenSkill"]],
        },
        translate:{
            "hh_caopi":"曹丕",
            "h_sunjian":"孙坚",
            "h_zhurong":"祝融",
            "h_jiaxu":"贾诩",
            "h_lusu":"鲁肃",
            "h_dongzhuo":"董卓",
            "h_xuhuang":"徐晃",
            "h_menghuo":"孟获",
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

            hguanbian: {
        audio: 2,
        trigger: {
            global: ["phaseBefore", "roundEnd"],
            player: ["enterGame", "hxiongniAfter", "hfengshangAfter"],
        },
        filter(event, player, name) {
            if (name == "roundEnd") {
                return game.roundNumber == 1;
            }
            return event.name != "phase" || game.phaseNumber == 0;
        },
        forced: true,
        async content(event, trigger, player) {
            if (event.triggername == "roundEnd" || ["hxiongni", "hfengshang"].includes(trigger.name)) {
                await player.removeSkills(event.name);
            } else {
                player.addMark(event.name, game.players.length + game.dead.length, false);
            }
        },
        mod: {
            maxHandcard(player, num) {
                return num + player.countMark("hguanbian");
            },
            globalFrom(from, to, current) {
                return current + from.countMark("hguanbian");
            },
            globalTo(from, to, current) {
                return current + to.countMark("hguanbian");
            },
        },
        intro: {
            content: "<li>手牌上限+#<br><li>计算与其他角色的距离+#<br><li>其他角色计算与你的距离+#",
        },
    },
    hxiongni: {
        audio: 6,
        trigger: {
            player: "phaseUseBegin",
        },
        filter(event, player) {
            if (!game.hasPlayer(target => target != player)) {
                return false;
            }
            return player.countCards("he", card => _status.connectMode || lib.filter.cardDiscardable(card, player));
        },
        async cost(event, trigger, player) {
            const skillName = event.name.slice(0, -5);
            event.result = await player
                .chooseToDiscard(get.prompt2(skillName), "he")
                .set("ai", card => {
                    const player = get.player();
                    if (!game.hasPlayer(target => player != target && get.damageEffect(target, player, player) > 0)) {
                        return 0;
                    }
                    if (get.suit(card, player) == "heart") {
                        return 8 - get.value(card);
                    }
                    return 7.5 - get.value(card);
                })
                .set("logSkill", [skillName, get.info(skillName).logTarget(trigger, player)])
                .forResult();
        },
        popup: false,
        logTarget: (event, player) => game.filterPlayer(target => target != player).sortBySeat(),
        async content(event, trigger, player) {
            player.changeSkin({ characterName: "h_dongzhuo" }, "h_dongzhuo_shadow1");
            const suit = get.suit(event.cards[0]);
            for (const target of event.targets) {
                if (event.finished || _status.over) break;
                if (!target.isIn()) continue;
                const result = await target
                    .chooseToDiscard(`弃置一张${get.translation(suit)}牌，否则${get.translation(player)}对你造成1点伤害`, "he", (card, player) => {
                        return get.event().suit == get.suit(card);
                    })
                    .set("ai", card => {
                        const player = get.player(),
                            target = get.event().getParent().player;
                        if (get.damageEffect(player, target, player) > 0) {
                            return 0;
                        }
                        return 7.5 - get.value(card);
                    })
                    .set("suit", suit)
                    .forResult();
                // 弃牌可能触发其他技能；选择被跳过时也可能没有返回结果。
                if (event.finished || _status.over) break;
                if (!target.isIn()) continue;
                if (!result?.bool) {
                    await target.damage(player);
                }
            }
        },
    },
    hfengshang: {
        audio: 6,
        getCards(player) {
            const cards = [];
            game.checkGlobalHistory("cardMove", evt => {
                if (evt.name != "cardsDiscard" && (evt.name != "lose" || evt.position != ui.discardPile)) {
                    return;
                }
                cards.addArray(evt.cards.filter(card => !player.getStorage("hfengshang_clear").includes(get.suit(card))));
            });
            return cards.filterInD("d");
        },
        enable: "phaseUse",
        trigger: { global: "dying" },
        filter(event, player) {
            const cards = event.name == "chooseToUse" ? event.hfengshang_cards || [] : get.info("hfengshang").getCards(player);
            if (
                !cards
                    .map(i => get.suit(i))
                    .unique()
                    .some(suit => cards.filter(card => get.suit(card) == suit).length > 1)
            ) {
                return false;
            }
            return !player.hasSkill("hfengshang_" + (event.name === "chooseToUse" ? "used" : "round"), null, null, false);
        },
        onChooseToUse(event) {
            if (!game.online && !event.hfengshang_cards) {
                event.set("hfengshang_cards", get.info("hfengshang").getCards(event.player));
            }
        },
        prompt: event => (event.name === "chooseToUse" ? get.info("hfengshang").prompt2() : get.prompt("hfengshang")),
        prompt2: () => lib.translate["hfengshang_info"].split("你可以")[1],
        async content(event, trigger, player) {
            player.addTempSkill(event.name + (trigger ? "_round" : "_used"), trigger ? "phaseAfter" : "phaseUseAfter");
            if (_status.connectMode) {
                game.broadcastAll(() => (_status.noclearcountdown = true));
            }
            player.changeSkin({ characterName: "ol_sb_dongzhuo" }, "ol_sb_dongzhuo_shadow2");
            const cards = !trigger ? event.getParent(2).hfengshang_cards : get.info(event.name).getCards(player);
            const result = await player
                .chooseButtonTarget({
                    createDialog: ["封赏：选择两张牌依次分配给两名角色", cards],
                    forced: true,
                    selectButton: 2,
                    cardx: cards,
                    filterButton(button) {
                        const { link } = button;
                        if (!ui.selected.buttons?.length) {
                            return get.event().cardx.filter(card => get.suit(card) == get.suit(link)).length > 1;
                        }
                        return get.suit(link) == get.suit(ui.selected.buttons[0].link);
                    },
                    ai1(button) {
                        return get.buttonValue(button);
                    },
                    complexSelect: true,
                    filterTarget: true,
                    selectTarget: 2,
                    ai2(target) {
                        const player = get.player(),
                            att = get.attitude(player, target);
                        let button = ui.selected.buttons[ui.selected.targets.length];
                        if (!button?.link) {
                            return 0;
                        }
                        if (get.value(button.link, player, "raw") < 0) {
                            return Math.max(0.01, 100 - att);
                        } else if (att > 0) {
                            if (player.getUseValue({ name: "jiu" }) && player != target) {
                                return 10;
                            }
                            return Math.max(0.1, att / Math.sqrt(1 + target.countCards("h")));
                        } else {
                            return Math.max(0.01, (100 + att) / 200);
                        }
                    },
                })
                .forResult();
            if (_status.connectMode) {
                game.broadcastAll(() => {
                    delete _status.noclearcountdown;
                    game.stopCountChoose();
                });
            }
            player.addTempSkill("hfengshang_clear", "roundStart");
            player.markAuto("hfengshang_clear", [get.suit(result.links[0])]);
            player.storage["hfengshang_clear"].sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
            player.addTip("hfengshang_clear", ["hfengshang", ...player.getStorage("hfengshang_clear")].map(i => get.translation(i)).join(""));
            const gain_list = [];
            for (let i = 0; i < result.links.length; i++) {
                const source = result.targets[i];
                player.line(source, "green");
                game.log(source, "获得了", result.links[i]);
                gain_list.push([source, result.links[i]]);
            }
            await game
                .loseAsync({
                    gain_list,
                    giver: player,
                    animate: "gain2",
                })
                .setContent("gaincardMultiple");
            await game.delayx();
            if (!player.hasHistory("gain", evt => evt.getParent(2) == event) && player.hasUseTarget({ name: "jiu", isCard: true }, true, false)) {
                await player.chooseUseTarget({ name: "jiu", isCard: true }, true, false);
            }
        },
        ai: {
            order: 7,
            result: { player: 1 },
        },
        subSkill: {
            used: { charlotte: true },
            round: { charlotte: true },
            clear: {
                marktext: "赏",
                charlotte: true,
                onremove(player, skill) {
                    player.removeTip(skill);
                    delete player.storage[skill];
                },
                intro: { content: "本轮已赏赐过$花色的牌" },
            },
        },
    },
    hzhibin: {
        audio: 6,
        getNum(player) {
            let num = 0;
            game.countPlayer2(current => {
                if (current != player && current.group == "qun") {
                    num += current.getAllHistory("useCard", evt => get.color(evt.card) == "black").length;
                }
            });
            return num;
        },
        trigger: {
            player: "phaseZhunbeiBegin",
        },
        filter(event, player) {
            const num = get.info("hzhibin").getNum(player);
            return get.info("hzhibin").filterx(player, num) || get.info("hzhibin").filtery(player, num) || get.info("hzhibin").filterz(player, num);
        },
        filterx(player, num) {
            return num >= 3 && !game.getAllGlobalHistory("everything", evt => evt.name == "gainMaxHp" && evt.player == player && evt.getParent().name == "hzhibin").length;
        },
        filtery(player, num) {
            return num >= 6 && !player.hasSkill("hfencheng", null, null, false) && !game.getAllGlobalHistory("everything", evt => evt.name == "changeSkills" && evt.player == player && evt.getParent().name == "hzhibin" && evt.addSkill.includes("hfencheng")).length;
        },
        filterz(player, num) {
            return num >= 9 && !player.hasSkill("benghuai", null, null, false) && !game.getAllGlobalHistory("everything", evt => evt.name == "changeSkills" && evt.player == player && evt.getParent().name == "hzhibin" && evt.addSkill.includes("benghuai")).length;
        },
        zhuSkill: true,
        forced: true,
        async content(event, trigger, player) {
            const skillName = event.name,
                num = get.info(skillName).getNum(player);
            if (get.info(skillName).filterx(player, num)) {
                await player.gainMaxHp();
                await player.recover();
            }
            if (get.info(skillName).filtery(player, num)) {
                await player.addSkills("hfencheng");
            }
            if (get.info(skillName).filterz(player, num)) {
                await player.addSkills("benghuai");
            }
        },
        derivation: ["hfencheng", "benghuai"],
    },
                hhulie: {
        audio: 3,
        trigger: {
            player: "useCardToPlayered",
        },
        filter(event, player) {
            if (event.targets.length != 1 || !["sha", "juedou"].includes(event.card.name)) return false;
            return !player.getStorage("hhulie_used").includes(event.card.name);
        },
        check(event, player) {
            return get.attitude(player, event.targets[0]) <= 0;
        },
        logTarget: event => event.targets[0],
        async content(event, trigger, player) {
            const evt = trigger.getParent();
            if (typeof evt.baseDamage != "number") evt.baseDamage = 1;
            evt.baseDamage++;
            player.addTempSkill("hhulie_used");
            player.markAuto("hhulie_used", trigger.card.name);
            const target = trigger.targets[0],
                sha = get.autoViewAs({ name: "sha", isCard: true });
            player
                .when("useCardAfter")
                .filter(
                    evt =>
                        evt == trigger.getParent() &&
                        target.canUse(sha, player, false) &&
                        target.isIn() &&
                        !game.hasPlayer2(current => {
                            return current.hasHistory("damage", evtx => evtx.card === evt.card);
                        })
                )
                .step(async (event, trigger, player) => {
                    const bool = await player
                        .chooseBool("虎烈", `是否令${get.translation(target)}视为对你使用一张杀？`)
                        .set("choice", get.effect(player, sha, target, player) > 0)
                        .forResultBool();
                    if (bool) await target.useCard(sha, player, false);
                });
        },
        subSkill: {
            used: {
                charlotte: true,
                onremove: true,
            },
        },
    },
    hyipo: {
        audio: 3,
        trigger: {
            player: "changeHp",
        },
        filter(event, player) {
            const hp = player.getHp();
            if (hp <= 0) return false;
            return !player
                .getAllHistory("custom", evt => evt.hyipo_num)
                .map(evt => evt.hyipo_num)
                .includes(hp);
        },
        async cost(event, trigger, player) {
            player.getHistory("custom").push({
                hyipo_num: player.getHp(),
            });
            event.result = await player
                .chooseTarget(get.prompt2(event.name.slice(0, -5)))
                .set("ai", target => {
                    const player = get.player();
                    if (player.getDamagedHp() == 1 && target.countCards("he") == 0) {
                        return 0;
                    }
                    if (get.attitude(player, target) > 0) {
                        return 10 + get.attitude(player, target);
                    }
                    if (player.getDamagedHp() == 1) {
                        return -1;
                    }
                    return 1;
                })
                .forResult();
        },
        async content(event, trigger, player) {
            const num = Math.max(player.getDamagedHp(), 1);
            const [target] = event.targets;
            let directcontrol = num == 1;
            if (!directcontrol) {
                const str1 = "摸" + get.cnNumber(num, true) + "弃一";
                const str2 = "摸一弃" + get.cnNumber(num, true);
                directcontrol =
                    str1 ==
                    (await player
                        .chooseControl(str1, str2, function (event, player) {
                            return _status.event.choice;
                        })
                        .set("choice", get.attitude(player, target) > 0 ? str1 : str2)
                        .set("prompt", "毅魄：请选择一项")
                        .forResultControl());
            }
            if (directcontrol) {
                await target.draw(num);
                await target.chooseToDiscard(true, "he");
            } else {
                await target.draw();
                await target.chooseToDiscard(num, true, "he");
            }
        },
    },
hsanfen: {
        audio: 2,
        trigger: {
            global: "phaseBefore",
            player: "enterGame",
        },
        filter(event, player) {
            return (
                (event.name != "phase" || game.phaseNumber == 0) &&
                game.countPlayer(current => {
                    if (get.mode() === "doudizhu") return current.getSeatNum() !== 3;
                    return !current.isZhu2();
                }) > 1
            );
        },
        direct: true,
        changeSeat: true,
        derivation: "hsanfen_faq",
        async content(event, trigger, player) {
            const toSortPlayers = game.filterPlayer(current => {
                if (get.mode() === "doudizhu") return current.getSeatNum() !== 3;
                return !current.isZhu2();
            });
            toSortPlayers.sortBySeat(game.findPlayer2(current => current.getSeatNum() == 1, true));
            const next = player.chooseToMove("榻谟：是否分配" + (get.mode() != "doudizhu" ? (game.hasPlayer(cur => cur.isZhu2()) ? "除主公外" : "") : "除三号位外") + "所有角色的座次？");
            next.set("list", [
                [
                    "（以下排列的顺序即为发动技能后角色的座次顺序）",
                    [
                        toSortPlayers.map(i => `${i.getSeatNum()}|${i.name}`),
                        (item, type, position, noclick, node) => {
                            const info = item.split("|"),
                                _item = item;
                            const seat = parseInt(info[0]);
                            item = info[1];
                            if (node) {
                                node.classList.add("button");
                                node.classList.add("character");
                                node.style.display = "";
                            } else {
                                node = ui.create.div(".button.character", position);
                            }
                            node._link = item;
                            node.link = item;

                            const func = function (node, item) {
                                const currentPlayer = game.findPlayer(current => current.getSeatNum() == seat);
                                if (currentPlayer.classList.contains("unseen_show")) node.setBackground("hidden_image", "character");
                                else if (item != "unknown") node.setBackground(item, "character");
                                if (node.node) {
                                    node.node.name.remove();
                                    node.node.hp.remove();
                                    node.node.group.remove();
                                    node.node.intro.remove();
                                    if (node.node.replaceButton) node.node.replaceButton.remove();
                                }
                                node.node = {
                                    name: ui.create.div(".name", node),
                                    group: ui.create.div(".identity", node),
                                    intro: ui.create.div(".intro", node),
                                };
                                const infoitem = [currentPlayer.sex, currentPlayer.group, `${currentPlayer.hp}/${currentPlayer.maxHp}/${currentPlayer.hujia}`];
                                node.node.name.innerHTML = get.slimName(item);
                                if (lib.config.buttoncharacter_style == "default" || lib.config.buttoncharacter_style == "simple") {
                                    if (lib.config.buttoncharacter_style == "simple") {
                                        node.node.group.style.display = "none";
                                    }
                                    node.classList.add("newstyle");
                                    node.node.name.dataset.nature = get.groupnature(get.bordergroup(infoitem));
                                    node.node.group.dataset.nature = get.groupnature(get.bordergroup(infoitem), "raw");
                                }
                                node.node.name.style.top = "8px";
                                if (node.node.name.querySelectorAll("br").length >= 4) {
                                    node.node.name.classList.add("long");
                                    if (lib.config.buttoncharacter_style == "old") {
                                        node.addEventListener("mouseenter", ui.click.buttonnameenter);
                                        node.addEventListener("mouseleave", ui.click.buttonnameleave);
                                    }
                                }
                                node.node.intro.innerHTML = lib.config.intro;
                                if (!noclick) {
                                    lib.setIntro(node);
                                }
                                node.node.group.innerHTML = `<div>${get.cnNumber(seat, true)}号</div>`;
                                node.node.group.style.backgroundColor = get.translation(`${get.bordergroup(infoitem)}Color`);
                            };
                            node.refresh = func;
                            node.refresh(node, item);

                            node.link = _item;
                            node.seatNumber = seat;
                            node._customintro = uiintro => {
                                uiintro.add(`${get.translation(node._link)}(原${get.cnNumber(node.seatNumber, true)}号位)`);
                            };
                            return node;
                        },
                    ],
                ],
            ]);
            next.set("processAI", list => {
                const listx = list[0][1][0];
                const me = listx.find(info => parseInt(info.split("|")[0]) == get.player().getSeatNum());
                listx.randomSort();
                if (me) {
                    listx.remove(me);
                    listx.unshift(me);
                }
                return [listx];
            });
            const { result } = await next;
            if (!result.bool) return;
            await player.logSkill("hsanfen");
            const resultList = result.moved[0].map(info => {
                return parseInt(info.split("|")[0]);
            });
            const toSwapList = [];
            const cmp = (a, b) => {
                return resultList.indexOf(a) - resultList.indexOf(b);
            };
            for (let i = 0; i < toSortPlayers.length; i++) {
                for (let j = 0; j < toSortPlayers.length; j++) {
                    if (cmp(toSortPlayers[i].getSeatNum(), toSortPlayers[j].getSeatNum()) < 0) {
                        toSwapList.push([toSortPlayers[i], toSortPlayers[j]]);
                        [toSortPlayers[i], toSortPlayers[j]] = [toSortPlayers[j], toSortPlayers[i]];
                    }
                }
            }
            game.broadcastAll(toSwapList => {
                for (const list of toSwapList) {
                    game.swapSeat(list[0], list[1], false);
                }
            }, toSwapList);
            if (trigger.name === "phase" && !trigger.player.isZhu2() && trigger.player !== toSortPlayers[0] && !trigger._finished) {
                trigger.finish();
                trigger._triggered = 5;
                const evt = toSortPlayers[0].insertPhase();
                delete evt.skill;
                const evt2 = trigger.getParent();
                if (evt2.name == "phaseLoop" && evt2._isStandardLoop) {
                    evt2.player = toSortPlayers[0];
                }
                //跳过新回合的phaseBefore
                evt.pushHandler("onPhase", (event, option) => {
                    if (event.step === 0 && option.state === "begin") {
                        event.step = 1;
                    }
                });
            }
            await game.asyncDelay();
        },
    },
                h_fangzhu: {
        audio: 2,
        trigger: { player: "damageEnd" },
        preHidden: true,
        async cost(event, trigger, player) {
            const draw = player.getDamagedHp();
            event.result = await player
                .chooseTarget(get.prompt(event.skill), "令一名其他角色翻面" + (draw > 0 ? "并摸" + get.cnNumber(draw) + "张牌" : ""), function (card, player, target) {
                    return player != target;
                })
                .setHiddenSkill(event.skill)
                .set("ai", target => {
                    if (target.hasSkillTag("noturn")) {
                        return 0;
                    }
                    const player = _status.event.player;
                    const current = _status.currentPhase;
                    const dis = current ? get.distance(current, target, "absolute") : 1;
                    const draw = player.getDamagedHp();
                    const att = get.attitude(player, target);
                    if (att == 0) {
                        return target.hasJudge("lebu") ? Math.random() / 3 : Math.sqrt(get.threaten(target)) / 5 + Math.random() / 2;
                    }
                    if (att > 0) {
                        if (target.isTurnedOver()) {
                            return att + draw;
                        }
                        if (draw < 4) {
                            return -1;
                        }
                        if (current && target.getSeatNum() > current.getSeatNum()) {
                            return att + draw / 3;
                        }
                        return (10 * Math.sqrt(Math.max(0.01, get.threaten(target)))) / (3.5 - draw) + dis / (2 * game.countPlayer());
                    } else {
                        if (target.isTurnedOver()) {
                            return att - draw;
                        }
                        if (draw >= 5) {
                            return -1;
                        }
                        if (current && target.getSeatNum() <= current.getSeatNum()) {
                            return -att + draw / 3;
                        }
                        return (4.25 - draw) * 10 * Math.sqrt(Math.max(0.01, get.threaten(target))) + (2 * game.countPlayer()) / dis;
                    }
                })
                .forResult();
        },
        async content(event, trigger, player) {
            const draw = player.getDamagedHp();
            if (draw > 0) {
                await event.targets[0].draw(draw);
            }
            await event.targets[0].turnOver();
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
                        if (target.hp <= 1) {
                            return;
                        }
                        if (!target.hasFriend()) {
                            return;
                        }
                        let hastarget = false;
                        let turnfriend = false;
                        const players = game.filterPlayer();
                        for (let i = 0; i < players.length; i++) {
                            if (get.attitude(target, players[i]) < 0 && !players[i].isTurnedOver()) {
                                hastarget = true;
                            }
                            if (get.attitude(target, players[i]) > 0 && players[i].isTurnedOver()) {
                                hastarget = true;
                                turnfriend = true;
                            }
                        }
                        if (get.attitude(player, target) > 0 && !hastarget) {
                            return;
                        }
                        if (turnfriend || target.hp == target.maxHp) {
                            return [0.5, 1];
                        }
                        if (target.hp > 1) {
                            return [1, 0.5];
                        }
                    }
                },
            },
        },
    },
            "h_xingshang":{
                audio:"ext:hh_林:2",
                trigger:{
                    global:"die",
                },
                filter:function(event,player){
                    return player.isDamaged()||event.player.countCards('he')>0;
                },
                direct:true,
                content:function(){
                    "step 0"
                    var choice=[];
                    if(player.isDamaged()) choice.push('回复体力');
                    if(trigger.player.countCards('he')) choice.push('获得牌');
                    choice.push('cancel2');
                    player.chooseControl(choice).set('prompt',get.prompt2('h_xingshang')).set('ai',function(){
                        if(choice.length==2) return 0;
                        if(get.value(trigger.player.getCards('he'))>8) return 1;
                        return 0;
                    });
                    "step 1"
                    if(result.control!='cancel2'){
                        player.logSkill(event.name,trigger.player);
                        if(result.control=='获得牌'){
                            event.togain=trigger.player.getCards('he');
                            player.gain(event.togain,trigger.player,'giveAuto');
                        }
                        else player.recover();
                    }
                },
            },
            "h_songwei":{
                unique:true,
                group:"h_songwei2",
                audio:"h_songwei2",
                zhuSkill:true,
            },
            "h_songwei2":{
                audio:"ext:hh_林:2",
                audioname:["re_caopi"],
                forceaudio:true,
                trigger:{
                    global:"judgeEnd",
                },
                filter:function(event,player){
                    if(event.player==player||event.player.group!='wei') return false;
                    if(event.result.color!='black') return false;
                    return player.hasZhuSkill('h_songwei',event.player);
                },
                direct:true,
                content:function(){
                    'step 0'
                    trigger.player.chooseBool('是否发动【颂威】，令'+get.translation(player)+'摸一张牌？').set('choice',get.attitude(trigger.player,player)>0);
                    'step 1'
                    if(result.bool){
                        player.logSkill('h_songwei2');
                        trigger.player.line(player,'green');
                        player.draw();
                    }
                },
            },
            "h_yinghun":{
                audio:"ext:hh_林:2",
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                filter:function(event,player){
                    return player.hp<player.maxHp;
                },
                direct:true,
                content:function(){
                    "step 0"
                    player.chooseTarget(get.prompt2('h_yinghun'),function(card,player,target){
                        return player!=target;
                    }).set('ai',function(target){
                        var player=_status.event.player;
                        if(player.maxHp-player.hp==1&&target.countCards('he')==0){
                            return 0;
                        }
                        if(get.attitude(_status.event.player,target)>0){
                            return 10+get.attitude(_status.event.player,target);
                        }
                        if(player.maxHp-player.hp==1){
                            return -1;
                        }
                        return 1;
                    });
                    "step 1"
                    if(result.bool){
                        event.num=player.maxHp-player.hp;
                        if(player.countCards('e')>=player.hp){
                            event.num=player.maxHp;
                        }
                        player.logSkill('h_yinghun',result.targets);
                        event.target=result.targets[0];
                        if(event.num==1){
                            event.directcontrol=true;
                        }
                        else{
                            var str1='摸'+get.cnNumber(event.num,true)+'弃一';
                            var str2='摸一弃'+get.cnNumber(event.num,true);
                            player.chooseControl(str1,str2,function(event,player){
                                return _status.event.choice;
                            }).set('choice',get.attitude(player,event.target)>0?str1:str2);
                            event.str=str1;
                        }
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    if(event.directcontrol||result.control==event.str){
                        event.target.draw(event.num);
                        event.target.chooseToDiscard(true,'he');
                    }
                    else{
                        event.target.draw();
                        event.target.chooseToDiscard(event.num,true,'he');
                    }
                },
                ai:{
                    threaten:function(player,target){
                        if(target.hp==1||target.countCards('e')>=target.hp) return 2;
                        if(target.hp==target.maxHp) return 0.5;
                        if(target.hp==2) return 1.5;
                        return 0.5;
                    },
                    maixie:true,
                    effect:{
                        target:function(card,player,target){
                            if(target.maxHp<=3) return;
                            if(get.tag(card,'damage')){
                                if(target.hp==target.maxHp) return [0,1];
                            }
                            if(get.tag(card,'recover')&&player.hp>=player.maxHp-1) return [0,0];
                        },
                    },
                },
            },
            "h_wulie":{
                trigger:{
                    player:"phaseJieshuBegin",
                },
                audio:"ext:hh_林:2",
                direct:true,
                limited:true,
                skillAnimation:true,
                animationColor:"wood",
                unique:true,
                filter:function(event,player){
                    return player.hp>0;
                },
                content:function(){
                    'step 0'
                    player.chooseTarget([1,player.hp],get.prompt2('h_wulie'),lib.filter.notMe).set('ai',function(){return 0});
                    'step 1'
                    if(result.bool){
                        var targets=result.targets.sortBySeat();
                        player.logSkill('h_wulie',targets);
                        player.awakenSkill('h_wulie');
                        player.loseHp(targets.length);
                        while(targets.length){
                            targets[0].addSkill('h_wulie2');
                            targets.shift().addMark('h_wulie2');
                        }
                    }
                },
                mark:true,
                intro:{
                    content:"limited",
                },
                init:function(player,skill){
                    player.storage[skill]=false;
                },
            },
            "h_wulie2":{
                marktext:"烈",
                intro:{
                    "name2":"烈",
                    content:"mark",
                },
                trigger:{
                    player:"damageBegin3",
                },
                forced:true,
                content:function(){
                    trigger.cancel();
                    player.removeMark('h_wulie2',1);
                    if(!player.storage.h_wulie2) player.removeSkill('h_wulie2');
                },
            },
            "h_polu":{
                audio:"ext:hh_林:2",
                trigger:{
                    source:"dieAfter",
                    player:"die",
                },
                forceDie:true,
                filter:function(event,player,name){
                    return name=='die'||player.isAlive();
                },
                direct:true,
                content:function(){
                    'step 0'
                    if(!player.storage.h_polu) player.storage.h_polu=0;
                    event.num=player.storage.h_polu+1;
                    player.chooseTarget([1,Infinity],get.prompt('h_polu'),'令任意名角色摸'+get.cnNumber(event.num)+'张牌').set('forceDie',true).ai=function(target){
                        return get.attitude(_status.event.player,target);
                    };
                    'step 1'
                    if(result.bool){
                        player.storage.h_polu++;
                        result.targets.sortBySeat();
                        player.logSkill('h_polu',result.targets);
                        game.asyncDraw(result.targets,num);
                    }
                    else event.finish();
                    'step 2'
                    game.delay();
                },
            },
            "h_juxiang":{
                locked:true,
                audio:"h_juxiang1",
                audioname:["re_zhurong"],
                group:["h_juxiang1","h_juxiang2"],
                ai:{
                    effect:{
                        target:function(card){
                            if(card.name=='nanman') return [0,1];
                        },
                    },
                },
            },
            "h_juxiang1":{
                audio:"ext:hh_林:2",
                audioname:["re_zhurong"],
                trigger:{
                    target:"useCardToBefore",
                },
                forced:true,
                priority:15,
                filter:function(event,player){
                    return (event.card.name=='nanman');
                },
                content:function(){
                    trigger.cancel();
                },
            },
            "h_juxiang2":{
                audio:"h_juxiang1",
                audioname:["re_zhurong"],
                trigger:{
                    global:"useCardAfter",
                },
                forced:true,
                filter:function(event,player){
                    return (event.card.name=='nanman'&&event.player!=player&&get.itemtype(event.cards)=='cards'&&get.position(event.cards[0],true)=='o');
                },
                content:function(){
                    player.gain(trigger.cards,'gain2');
                },
            },
            "h_lieren":{
                shaRelated:true,
                audio:"ext:hh_林:2",
                trigger:{
                    player:"useCardToPlayered",
                },
                filter:function(event,player){
                    return event.card.name=='sha'&&player.canCompare(event.target);
                },
                check:function(event,player){
                    return get.attitude(player,event.target)<0;
                },
                content:function(){
                    "step 0"
                    player.chooseToCompare(trigger.target).clear=false;
                    "step 1"
                    if(result.bool){
                        if(trigger.target.countGainableCards(player,'he')) player.gainPlayerCard(trigger.target,true,'he');
                        ui.clear();
                    }
                    else{
                        var card1=result.player;
                        var card2=result.target;
                        if(get.position(card1)=='d') trigger.target.gain(card1,'gain2');
                        if(get.position(card2)=='d') player.gain(card2,'gain2');
                    }
                },
            },
            hwansha: {
        audio: 2,
        global: "hwansha_global",
        trigger: { global: "dyingBegin" },
        forced: true,
        logTarget: "player",
        filter: function (event, player) {
            return player == _status.currentPhase;
        },
        content: function () {
            game.countPlayer(function (current) {
                if (current != player && current != trigger.player) current.addSkillBlocker("hwansha_fengyin");
            });
            player.addTempSkill("hwansha_clear");
        },
        subSkill: {
            global: {
                mod: {
                    cardEnabled: function (card, player) {
                        var source = _status.currentPhase;
                        if (card.name == "tao" && source && source != player && source.hasSkill("hwansha") && !player.isDying()) return false;
                    },
                    cardSavable: function (card, player) {
                        var source = _status.currentPhase;
                        if (card.name == "tao" && source && source != player && source.hasSkill("hwansha") && !player.isDying()) return false;
                    },
                },
            },
            fengyin: {
                inherit: "fengyin",
            },
            clear: {
                trigger: { global: "dyingAfter" },
                forced: true,
                charlotte: true,
                popup: false,
                filter: function (event, player) {
                    return !_status.dying.length;
                },
                content: function () {
                    player.removeSkill("hwansha_clear");
                },
                onremove: function () {
                    game.countPlayer2(function (current) {
                        current.removeSkillBlocker("hwansha_fengyin");
                    });
                },
            },
        },
    },
    hluanwu: {
        audio: 2,
        unique: true,
        enable: "phaseUse",
        limited: true,
        skillAnimation: "epic",
        animationColor: "thunder",
        filterTarget: function (card, player, target) {
            return target != player;
        },
        selectTarget: -1,
        multiline: true,
        contentBefore: function () {
            player.awakenSkill("hluanwu");
        },
        content: function () {
            "step 0";
            target
                .chooseToUse(
                    "乱武：使用一张杀或失去1点体力",
                    function (card) {
                        if (get.name(card) != "sha") return false;
                        return lib.filter.filterCard.apply(this, arguments);
                    },
                    function (card, player, target) {
                        if (player == target) return false;
                        var dist = get.distance(player, target);
                        if (dist > 1) {
                            if (
                                game.hasPlayer(function (current) {
                                    return current != player && get.distance(player, current) < dist;
                                })
                            ) {
                                return false;
                            }
                        }
                        return lib.filter.filterTarget.apply(this, arguments);
                    }
                )
                .set("ai2", function () {
                    return get.effect_use.apply(this, arguments) - _status.event.effect;
                })
                .set("effect", get.effect(target, { name: "losehp" }, target, target));
            "step 1";
            if (result.bool == false) {
                target.loseHp();
            }
        },
        contentAfter: function () {
            player.chooseUseTarget("sha", "是否使用一张【杀】？", false, "nodistance");
        },
        ai: {
            order: 1,
            result: {
                player: function (player) {
                    if (lib.config.mode == "identity" && game.zhu.isZhu && player.identity == "fan") {
                        if (game.zhu.hp == 1 && game.zhu.countCards("h") <= 2) return 1;
                    }
                    var num = 0;
                    var players = game.filterPlayer();
                    for (var i = 0; i < players.length; i++) {
                        var att = get.attitude(player, players[i]);
                        if (att > 0) att = 1;
                        if (att < 0) att = -1;
                        if (players[i] != player && players[i].hp <= 3) {
                            if (players[i].countCards("h") == 0) num += att / players[i].hp;
                            else if (players[i].countCards("h") == 1) num += att / 2 / players[i].hp;
                            else if (players[i].countCards("h") == 2) num += att / 4 / players[i].hp;
                        }
                        if (players[i].hp == 1) num += att * 1.5;
                    }
                    if (player.hp == 1) {
                        return -num;
                    }
                    if (player.hp == 2) {
                        return -game.players.length / 4 - num;
                    }
                    return -game.players.length / 3 - num;
                },
            },
        },
    },
    hweimu: {
        audio: 2,
        mod: {
            targetEnabled: function (card) {
                if (get.type2(card) == "trick" && get.color(card) == "black") return false;
            },
        },
        trigger: { player: "damageBegin4" },
        forced: true,
        filter: function (event, player) {
            return player == _status.currentPhase;
        },
        content: function () {
            trigger.cancel();
            var num = trigger.num;
            player.draw(2 * num);
        },
        ai: {
            effect: {
                target: function (card, player, target) {
                    if (target == _status.currentPhase && get.tag(card, "damage")) return [0, 2, 0, 0];
                },
            },
        },
    },
            "h_yongdi":{
                audio:"ext:hh_林:2",
                unique:true,
                limited:true,
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                animationColor:"thunder",
                skillAnimation:"legend",
                filter:function(event,player){
                    return !player.storage.h_yongdi;
                },
                init:function(player){
                    player.storage.h_yongdi=false;
                },
                mark:true,
                intro:{
                    content:"limited",
                },
                direct:true,
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt2('h_yongdi'),function(card,player,target){
                        return (target.sex=='male'||target.name=='key_yuri')&&target!=player;
                    }).set('ai',function(target){
                        if(!_status.event.goon) return 0;
                        var player=_status.event.player;
                        var att=get.attitude(player,target);
                        if(att<=1) return 0;
                        var mode=get.mode();
                        if(mode=='identity'||(mode=='versus'&&_status.mode=='four')){
                            if(target.name&&lib.character[target.name]){
                                for(var i=0;i<lib.character[target.name][3].length;i++){
                                    if(lib.skill[lib.character[target.name][3][i]].zhuSkill){
                                        return att*2;
                                    }
                                }
                            }
                        }
                        return att;
                    }).set('goon',!player.hasUnknown());
                    'step 1'
                    if(result.bool){
                        player.awakenSkill('h_yongdi');
                        player.storage.h_yongdi=true;
                        player.logSkill('h_yongdi',result.targets);
                        var target=result.targets[0];
                        target.gainMaxHp(true);
                        target.recover();
                        var mode=get.mode();
                        if(mode=='identity'||(mode=='versus'&&_status.mode=='four')){
                            if(target.name&&lib.character[target.name]){
                                var skills=lib.character[target.name][3];
                                target.storage.zhuSkill_h_yongdi=[];
                                for(var i=0;i<skills.length;i++){
                                    var info=lib.skill[skills[i]];
                                    if(info.zhuSkill){
                                        target.storage.zhuSkill_h_yongdi.push(skills[i]);
                                        if(info.init){
                                            info.init(target);
                                        }
                                        if(info.init2){
                                            info.init2(target);
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                ai:{
                    expose:0.2,
                },
            },
            hhaoshi: {
        audio: 2,
        trigger: { player: "phaseDrawBegin2" },
        filter: function (event, player) {
            return !event.numFixed;
        },
        check: function (event, player) {
            return (
                player.countCards("h") + 2 + event.num <= 5 ||
                game.hasPlayer(function (target) {
                    return (
                        player !== target &&
                        !game.hasPlayer(function (current) {
                            return current !== player && current !== target && current.countCards("h") < target.countCards("h");
                        }) &&
                        get.attitude(player, target) > 0
                    );
                })
            );
        },
        content: function () {
            trigger.num += 2;
            player.addTempSkill("hhaoshi_give", "phaseDrawAfter");
        },
        subSkill: {
            give: {
                trigger: { player: "phaseDrawEnd" },
                forced: true,
                charlotte: true,
                popup: false,
                filter: function (event, player) {
                    return player.countCards("h") > 5;
                },
                content: function () {
                    "step 0";
                    var targets = game.filterPlayer(function (target) {
                            return (
                                target != player &&
                                !game.hasPlayer(function (current) {
                                    return current != player && current != target && current.countCards("h") < target.countCards("h");
                                })
                            );
                        }),
                        num = Math.floor(player.countCards("h") / 2);
                    player.chooseCardTarget({
                        position: "h",
                        filterCard: true,
                        filterTarget: function (card, player, target) {
                            return _status.event.targets.includes(target);
                        },
                        targets: targets,
                        selectTarget: targets.length == 1 ? -1 : 1,
                        selectCard: num,
                        prompt: "将" + get.cnNumber(num) + "张手牌交给一名手牌数最少的其他角色",
                        forced: true,
                        ai1: function (card) {
                            var goon = false,
                                player = _status.event.player;
                            for (var i of _status.event.targets) {
                                if (get.attitude(i, player) > 0 && get.attitude(player, i) > 0) goon = true;
                                break;
                            }
                            if (goon) {
                                if (
                                    !player.hasValueTarget(card) ||
                                    (card.name == "sha" &&
                                        player.countCards("h", function (cardx) {
                                            return cardx.name == "sha" && !ui.selected.cards.includes(cardx);
                                        }) > player.getCardUsable("sha"))
                                )
                                    return 2;
                                return Math.max(2, get.value(card) / 4);
                            }
                            return 1 / Math.max(1, get.value(card));
                        },
                        ai2: function (target) {
                            return get.attitude(_status.event.player, target);
                        },
                    });
                    "step 1";
                    if (result.bool) {
                        var target = result.targets[0];
                        player.line(target, "green");
                        player.give(result.cards, target);
                        player.markAuto("hhaoshi_help", [target]);
                        player.addTempSkill("hhaoshi_help", { player: "phaseBeginStart" });
                    }
                },
            },
            help: {
                trigger: { target: "useCardToTargeted" },
                direct: true,
                charlotte: true,
                onremove: true,
                filter: function (event, player) {
                    if (!player.storage.hhaoshi_help || !player.storage.hhaoshi_help.length) return false;
                    if (event.card.name != "sha" && get.type(event.card) != "trick") return false;
                    for (var i of player.storage.hhaoshi_help) {
                        if (i.countCards("h") > 0) return true;
                    }
                    return false;
                },
                content: function () {
                    "step 0";
                    if (!event.targets) event.targets = player.storage.hhaoshi_help.slice(0).sortBySeat();
                    event.target = event.targets.shift();
                    event.target
                        .chooseCard("h", "好施：是否将一张手牌交给" + get.translation(player) + "？")
                        .set("ai", function (card) {
                            var player = _status.event.player,
                                target = _status.event.getTrigger().player;
                            if (!_status.event.goon) {
                                if (get.value(card, player) < 0 || get.value(card, target) < 0) return 1;
                                return 0;
                            }
                            var cardx = _status.event.getTrigger().card;
                            if (card.name == "shan" && get.tag(cardx, "respondShan") && target.countCards("h", "shan") < player.countCards("h", "shan")) return 2;
                            if (card.name == "sha" && (cardx.name == "juedou" || (get.tag(card, "respondSha") && target.countCards("h", "sha") < player.countCards("h", "sha")))) return 2;
                            if (get.value(card, target) > get.value(card, player) || target.getUseValue(card) > player.getUseValue(card)) return 1;
                            if (player.hasSkillTag("noh")) return 0.5 / Math.max(1, get.value(card, player));
                            return 0;
                        })
                        .set("goon", get.attitude(event.target, player) > 0);
                    "step 1";
                    if (result.bool) {
                        target.logSkill("hhaoshi_help", player);
                        target.give(result.cards, player);
                    }
                    if (targets.length) event.goto(0);
                },
            },
        },
    },
    hdimeng: {
        audio: 2,
        enable: "phaseUse",
        usable: 1,
        filter: function (event, player) {
            return game.hasPlayer(current => lib.skill.hdimeng.filterTarget(null, player, current));
        },
        selectTarget: 2,
        complexTarget: true,
        filterTarget: function (card, player, target) {
            if (target == player) return false;
            var ps = player.countCards("he");
            if (!ui.selected.targets.length) {
                var hs = target.countCards("h");
                return game.hasPlayer(function (current) {
                    if (current == player || current == target) return false;
                    var cs = current.countCards("h");
                    return (hs > 0 || cs > 0) && Math.abs(hs - cs) <= ps;
                });
            }
            var current = ui.selected.targets[0],
                hs = target.countCards("h"),
                cs = current.countCards("h");
            return (hs > 0 || cs > 0) && Math.abs(hs - cs) <= ps;
        },
        multitarget: true,
        multiline: true,
        content: function () {
            targets[0].swapHandcards(targets[1]);
            var num = Math.abs(targets[0].countCards("h") - targets[1].countCards("h"));
            if (num > 0) {
                player.addMark("hdimeng_discard", num, false);
                player.addTempSkill("hdimeng_discard", "phaseUseAfter");
            }
        },
        ai: {
            threaten: 4.5,
            pretao: true,
            nokeep: true,
            order: 1,
            expose: 0.2,
            result: {
                target: function (player, target) {
                    if (!ui.selected.targets.length) return -Math.sqrt(target.countCards("h"));
                    var h1 = ui.selected.targets[0].getCards("h"),
                        h2 = target.getCards("h");
                    if (h2.length > h1.length) return 0;
                    var delval = get.value(h2, target) - get.value(h1, ui.selected.targets[0]);
                    if (delval >= 0) return 0;
                    return -delval * (h1.length - h2.length);
                },
            },
        },
        subSkill: {
            discard: {
                trigger: { player: "phaseUseEnd" },
                forced: true,
                charlotte: true,
                onremove: true,
                filter: function (event, player) {
                    return player.countCards("he") > 0;
                },
                content: function () {
                    player.chooseToDiscard("he", true, player.countMark("hdimeng_discard"));
                },
            },
        },
    },
            "h_jiuchi":{
                mod:{
                    cardUsable:function(card,player,num){
                        if(card.name=='jiu') return Infinity;
                    },
                },
                audio:"ext:hh_林:2",
                enable:"chooseToUse",
                filterCard:function(card){
                    return get.suit(card)=='spade';
                },
                viewAs:{
                    name:"jiu",
                },
                viewAsFilter:function(player){
                    if(!player.countCards('h',{suit:'spade'})) return false;
                    return true;
                },
                prompt:"将一张黑桃手牌当酒使用",
                check:function(cardx,player){
                    if(player&&player==cardx.player) return true;
                    if(_status.event.type=='dying') return 1;
                    var player=_status.event.player;
                    var shas=player.getCards('h',function(card){
                        return card!=cardx&&get.name(card,player)=='sha';
                    });
                    if(!shas.length) return -1;
                    if(shas.length>1&&(player.getCardUsable('sha')>1||player.countCards('h','zhuge'))){
                        return 0;
                    }
                    shas.sort(function(a,b){
                        return get.order(b)-get.order(a);
                    });
                    var card=false;
                    if(shas.length){
                        for(var i=0;i<shas.length;i++){
                            if(shas[i]!=cardx&&lib.filter.filterCard(shas[i],player)){
                                card=shas[i];break;
                            }
                        }
                    }
                    if(card){
                        if(game.hasPlayer(function(current){
                            return (get.attitude(player,current)<0&&
                            !current.hasShan()
                            &&current.hp+current.countCards('h',{name:['tao','jiu']})>1+(player.storage.jiu||0)
                            &&player.canUse(card,current,true,true)&&
                            !current.hasSkillTag('filterDamage',null,{
                                player:player,
                                card:card,
                                jiu:true,
                            })&&
                            get.effect(current,card,player)>0);
                        })){
                            return 4-get.value(cardx);
                        }
                    }
                    return -1;
                },
                ai:{
                    threaten:1.5,
                    basic:{
                        useful:function(card,i){
                            if(_status.event.player.hp>1){
                                if(i==0) return 4;
                                return 1;
                            }
                            if(i==0) return 7.3;
                            return 3;
                        },
                        value:function(card,player,i){
                            if(player.hp>1){
                                if(i==0) return 5;
                                return 1;
                            }
                            if(i==0) return 7.3;
                            return 3;
                        },
                    },
                    order:function(){
                        return get.order({name:'sha'})+0.2;
                    },
                    result:{
                        target:function(player,target){
                            if(target&&target.isDying()) return 2;
                            if(target&&!target.isPhaseUsing()) return 0;
                            if(lib.config.mode=='stone'&&!player.isMin()){
                                if(player.getActCount()+1>=player.actcount) return 0;
                            }
                            var shas=player.getCards('h','sha');
                            if(shas.length>1&&(player.getCardUsable('sha')>1||player.countCards('h','zhuge'))){
                                return 0;
                            }
                            shas.sort(function(a,b){
                                return get.order(b)-get.order(a);
                            })
                            var card;
                            if(shas.length){
                                for(var i=0;i<shas.length;i++){
                                    if(lib.filter.filterCard(shas[i],target)){
                                        card=shas[i];break;
                                    }
                                }
                            }
                            else if(player.hasSha()&&player.needsToDiscard()){
                                if(player.countCards('h','hufu')!=1){
                                    card={name:'sha'};
                                }
                            }
                            if(card){
                                if(game.hasPlayer(function(current){
                                    return (get.attitude(target,current)<0&&
                                        target.canUse(card,current,true,true)&&
                                        !current.hasSkillTag('filterDamage',null,{
                                            player:player,
                                            card:card,
                                            jiu:true,
                                        })&&
                                        get.effect(current,card,target)>0);
                                })){
                                    return 1;
                                }
                            }
                            return 0;
                        },
                    },
                    tag:{
                        save:1,
                    },
                },
                trigger:{
                    source:"damageEnd",
                },
                locked:true,
                direct:true,
                filter:function(event,player){
                    if(event.name=='chooseToUse') return player.countCards('h',{suit:'spade'})>0;
                    return event.card&&event.card.name=='sha'&&event.getParent(2).jiu==true&&!player.hasSkill('h_jiuchi_air');
                },
                content:function(){
                    player.logSkill('h_jiuchi');
                    player.addTempSkill('h_jiuchi_air');
                },
                subSkill:{
                    air:{
                        sub:true,
                    },
                },
            },
            "h_roulin":{
                audio:"ext:hh_林:2",
                audioname:["re_dongzhuo","ol_dongzhuo"],
                trigger:{
                    player:"useCardToPlayered",
                    target:"useCardToTargeted",
                },
                forced:true,
                filter:function(event,player){
                    if(event.card.name!='sha') return false;
                    if(player==event.player){
                        return event.target.sex=='female';
                    }
                    return event.player.sex=='female';
                },
                check:function(event,player){
                    return player==event.player;
                },
                content:function(){
                    var id=(player==trigger.player?trigger.target:player).playerid;
                    var map=trigger.getParent().customArgs;
                    if(!map[id]) map[id]={};
                    if(typeof map[id].shanRequired=='number'){
                        map[id].shanRequired++;
                    }
                    else{
                        map[id].shanRequired=2;
                    }
                },
                ai:{
                    "directHit_ai":true,
                    skillTagFilter:function(player,tag,arg){
                        if(arg.card.name!='sha'||arg.target.sex!='female'||arg.target.countCards('h','shan')>1) return false;
                    },
                },
            },
            "h_benghuai":{
                audio:"ext:hh_林:2",
                audioname:["zhugedan","re_dongzhuo","ol_dongzhuo"],
                trigger:{
                    player:"phaseJieshuBegin",
                },
                forced:true,
                check:function(){
                    return false;
                },
                filter:function(event,player){
                    return !player.isMinHp()&&!player.hasSkill('rejiuchi_air')&&!player.hasSkill('h_jiuchi_air');
                },
                content:function(){
                    "step 0"
                    player.chooseControl('baonue_hp','baonue_maxHp',function(event,player){
                        if(player.hp==player.maxHp) return 'baonue_hp';
                        if(player.hp<player.maxHp-1||player.hp<=2) return 'baonue_maxHp';
                        return 'baonue_hp';
                    }).set('prompt','崩坏：失去1点体力或减1点体力上限');
                    "step 1"
                    if(result.control=='baonue_hp'){
                        player.loseHp();
                    }
                    else{
                        player.loseMaxHp(true);
                    }
                },
                ai:{
                    threaten:0.5,
                    neg:true,
                },
            },
            "h_baonue":{
                audio:"ext:hh_林:2",
                unique:true,
                zhuSkill:true,
                trigger:{
                    global:"damageSource",
                },
                filter:function(event,player){
                    if(player==event.source||!event.source||event.source.group!='qun') return false;
                    return player.hasZhuSkill('h_baonue',event.source);
                },
                direct:true,
                content:function(){
                    'step 0'
                    event.count=trigger.num;
                    'step 1'
                    event.count--;
                    trigger.source.chooseBool('是否对'+get.translation(player)+'发动【暴虐】？').set('choice',get.attitude(trigger.source,player)>0);
                    'step 2'
                    if(result.bool){
                        player.logSkill('h_baonue');
                        trigger.source.line(player,'green')
                        player.judge(function(card){
                            if(get.suit(card)=='spade') return 4;
                            return 0;
                        });
                    }
                    else{
                        event.finish();
                    }
                    'step 3'
                    if(result.suit=='spade'){
                        player.recover();
                        if(get.position(result.card)=='d') player.gain(result.card,'gain2','log')
                    }
                    if(event.count) event.goto(1);
                },
            },
            "h_hengzheng":{
                audio:"ext:hh_林:2",
                trigger:{
                    player:"phaseDrawBegin1",
                },
                filter:function(event,player){
                    return !event.numFixed&&(player.hp==1||player.countCards('h')==0);
                },
                check:function(event,player){
                    var num=game.countPlayer(function(current){
                        if(current.countCards('he')&&current!=player&&get.attitude(player,current)<=0){
                            return true;
                        }
                        if(current.countCards('j')&&current!=player&&get.attitude(player,current)>0){
                            return true;
                        }
                    });
                    return num>=2;
                },
                content:function(){
                    "step 0"
                    var targets=game.filterPlayer();
                    targets.remove(player);
                    targets.sort(lib.sort.seat);
                    event.targets=targets;
                    event.num=0;
                    trigger.changeToZero();
                    player.line(targets,'green');
                    "step 1"
                    if(num<event.targets.length){
                        if(event.targets[num].countCards('hej')){
                            player.gainPlayerCard(event.targets[num],'hej',true);
                        }
                        event.num++;
                        event.redo();
                    }
                },
                ai:{
                    noh:true,
                    skillTagFilter:function(player,tag){
                        if(tag=='noh'){
                            if(player.countCards('h')!=1) return false;
                        }
                    },
                    threaten:function(player,target){
                        if(target.hp==1) return 2.5;
                        return 1;
                    },
                },
            },
            "h_duanliang":{
                audio:"h_duanliang1",
                group:["h_duanliang1","h_duanliang3"],
                ai:{
                    threaten:1.2,
                },
            },
            "h_duanliang1":{
                audio:"ext:hh_林:2",
                enable:"chooseToUse",
                filterCard:function(card){
                    if(get.type(card)!='basic'&&get.type(card)!='equip') return false;
                    return get.color(card)=='black';
                },
                filter:function(event,player){
                    return player.countCards('he',{type:['basic','equip'],color:'black'})
                },
                position:"he",
                viewAs:{
                    name:"bingliang",
                },
                prompt:"将一黑色的基本牌或装备牌当兵粮寸断使用",
                check:function(card){return 6-get.value(card)},
                ai:{
                    order:9,
                    basic:{
                        order:1,
                        useful:1,
                        value:4,
                    },
                    result:{
                        target:function(player,target){
                            if(target.hasJudge('caomu')) return 0;
                            return -1.5/Math.sqrt(target.countCards('h')+1);
                        },
                    },
                    tag:{
                        skip:"phaseDraw",
                    },
                },
            },
            "h_duanliang3":{
                mod:{
                    targetInRange:function(card,player,target){
                        if(card.name=='bingliang'){
                            if(target.countCards('h')>=player.countCards('h')) return true;
                        }
                    },
                },
            },
            "h_jiezi":{
                trigger:{
                    global:["phaseDrawSkipped","phaseDrawCancelled"],
                },
                audio:"ext:hh_林:2",
                forced:true,
                filter:function(event,player){
                    return event.player!=player;
                },
                content:function(){
                    player.draw();
                },
            },
            "h_huoshou":{
                audio:"h_huoshou1",
                audioname:["re_menghuo"],
                locked:true,
                group:["h_huoshou1","h_huoshou2","h_huoshou3"],
                ai:{
                    effect:{
                        target:function(card,player,target){
                            if(card.name=='nanman') return 0;
                        },
                    },
                },
            },
            "h_huoshou1":{
                audio:"ext:hh_林:2",
                trigger:{
                    target:"useCardToBefore",
                },
                forced:true,
                priority:15,
                filter:function(event,player){
                    return (event.card.name=='nanman');
                },
                content:function(){
                    trigger.cancel();
                },
            },
            "h_huoshou2":{
                audio:"h_huoshou1",
                trigger:{
                    global:"useCard",
                },
                forced:true,
                filter:function(event,player){
                    return (event.card&&event.card.name=='nanman'&&event.player!=player);
                },
                content:function(){
                    trigger.customArgs.default.customSource=player;
                },
            },
            "h_huoshou3":{
                audio:"ext:hh_林:2",
                trigger:{
                    player:"showCharacterAfter",
                },
                forced:true,
                filter:function(event,player){
        return event.toShow&&event.toShow.contains('h_menghuo');
    },
                content:function(){
player.chooseUseTarget('nanman',true);
    },
            },
            "h_zaiqi":{
                count:function(){
                    var num=0;
                    game.countPlayer2(function(current){
                        current.getHistory('lose',function(evt){
                            if(evt.position==ui.discardPile){
                                for(var i=0;i<evt.cards.length;i++){
                                    if(get.color(evt.cards[i])=='red') num++;
                                }
                            }
                        })
                    });
                    game.getGlobalHistory('cardMove',function(evt){
                    if(evt.name=='cardsDiscard'){
                            for(var i=0;i<evt.cards.length;i++){
                                if(get.color(evt.cards[i])=='red') num++;
                            }
                        }
                    })
                    return num;
                },
                audio:"ext:hh_林:2",
                direct:true,
                filter:function(event,player){
                    return lib.skill.h_zaiqi.count()>0;
                },
                trigger:{
                    player:"phaseDiscardEnd",
                },
                content:function(){
                    'step 0'
                    player.chooseTarget([1,lib.skill.h_zaiqi.count()],get.prompt2('h_zaiqi')).ai=function(target){
                        return get.attitude(_status.event.player,target);
                    };
                    'step 1'
                    if(result.bool){
                        var targets=result.targets;
                        targets.sortBySeat();
                        player.line(targets,'fire');
                        player.logSkill('h_zaiqi',targets);
                        event.targets=targets;
                    }
                    else event.finish();
                    'step 2'
                    event.current=targets.shift();
                    if(player.isHealthy()) event._result={index:0};
                    else event.current.chooseControl().set('choiceList',[
                        '摸一张牌',
                        '令'+get.translation(player)+'回复一点体力',
                    ]).set('ai',function(){
                        if(get.attitude(event.current,player)>0) return 1;
                        return 0;
                    });
                    'step 3'
                    if(result.index==1){
                        event.current.line(player);
                        player.recover();
                    }
                    else event.current.draw();
                    game.delay();
                    if(targets.length) event.goto(2);
                },
                group:"h_zaiqi_count",
            },
            "h_zaiqi_count":{
                trigger:{
                    global:["loseEnd","cardsDiscardEnd"],
                    player:"phaseAfter",
                },
                silent:true,
                forced:true,
                popup:false,
                filter:function (event,player,name){
                    if(name=='phaseAfter') return true;
                    if(_status.currentPhase!=player) return false;
                    var evt=event.getParent();
                    if(evt&&evt.name=='useCard'&&evt.card&&['equip','delay'].contains(get.type(evt.card))) return false;
                    var cards=event.cards;
                    for(var i=0;i<cards.length;i++){
                        if(get.color(cards[i])=='red'&&get.position(cards[i],true)=='d') return true;
                    }
                    return false;
                },
                content:function(){
                    if(event.triggername=='phaseAfter') player.storage.h_zaiqi=0;
                    else{
                        var cards=trigger.cards;
                        for(var i=0;i<cards.length;i++){
                        if(get.color(cards[i])=='red'&&get.position(cards[i],true)=='d') player.storage.h_zaiqi++;
                        }
                    }
                },
            },
            
        },
        translate:{
            "h_fangzhu":"放逐",
            "h_fangzhu_info":"当你受到伤害后，你可令一名其他角色摸X张牌（X为你已损失的体力值），然后该角色将武将牌翻面。",
            "h_xingshang":"行殇",
            "h_xingshang_info":"当其他角色死亡后，你可以选择一项：回复1点体力，或获得其所有牌。",
            "h_songwei":"颂威",
            "h_songwei2":"颂威",
            "h_songwei_info":"主公技，其他魏势力的角色的判定牌结果为黑色且生效后，其可以令你摸一张牌。",
            "h_yinghun":"英魂",
            "h_yinghun_info":"准备阶段开始时，若你已受伤，你可令一名其他角色执行一项：摸X张牌，然后弃置一张牌；或摸一张牌，然后弃置X张牌（X为你已损失的体力值，若你装备区里牌的数量不小于你的体力值，则X改为你的体力上限）",
            "h_wulie":"武烈",
            "h_wulie2":"武烈",
            "h_wulie_info":"限定技，结束阶段，你可以失去任意点体力并指定等量的其他角色。这些角色各获得一枚「烈」。有「烈」的角色受到伤害时，其移去一枚「烈」，然后防止此伤害。",
            "h_polu":"破虏",
            "h_polu_info":"当你杀死一名角色/死亡时，你可以令任意名角色摸X+1张牌。（X为你此前发动过【破虏】的次数）",
            "h_juxiang":"巨象",
            "h_juxiang1":"巨象",
            "h_juxiang2":"巨象",
            "h_juxiang_info":"锁定技，【南蛮入侵】对你无效。其他角色使用的【南蛮入侵】结算后进入弃牌堆时，你获得之。",
            "h_lieren":"烈刃",
            "h_lieren_info":"当你使用【杀】指定目标后，你可以和目标角色进行拼点。若你赢，你获得其一张牌。若你没赢，你获得对方的拼点牌，其获得你的拼点牌。",
            hwansha: "完杀",
    hwansha_info: "锁定技。①你的回合内，不处于濒死状态的其他角色不能使用【桃】。②当有角色于你的回合内进入濒死状态时，你令其以外的所有其他角色的非锁定技失效直到此濒死状态结算结束。",
    hluanwu: "乱武",
    hluanwu_info: "限定技，出牌阶段，你可令所有其他角色依次选择一项：①对距离最近（或之一）的角色使用一张【杀】；②失去1点体力。结算完成后，你可视为使用一张【杀】（无距离限制）。",
    hweimu: "帷幕",
    hweimu_info: "锁定技。①你不能成为黑色锦囊牌的目标。②当你于回合内受到伤害时，你防止此伤害并摸2X张牌（X为伤害值）。",
            "h_yongdi":"拥嫡",
            "h_yongdi_info":"限定技，准备阶段开始时，你可令一名其他男性角色增加一点体力上限并回复1点体力，然后若该角色的武将牌上有主公技且其不为主公，其获得此主公技。",
            hhaoshi: "好施",
    hhaoshi_info: "摸牌阶段开始时，你可以多摸两张牌。然后摸牌阶段结束时，若你的手牌数大于5，则你将手牌数的一半（向下取整）交给一名手牌最少其他角色并获得如下效果直到你下回合开始：当你成为【杀】或普通锦囊牌的目标后，其可以交给你一张手牌。",
    hdimeng: "缔盟",
    hdimeng_info: "出牌阶段限一次，你可令两名满足X≤Y的其他角色交换手牌并获得如下效果：出牌阶段结束时，你弃置X张牌（X为这两名角色手牌数之差的绝对值；Y为你的牌数）。",
            "h_jiuchi":"酒池",
            "h_jiuchi_info":"你可以将一张黑桃手牌当做【酒】使用。锁定技，你使用【酒】无次数限制，且当你于回合内使用带有【酒】效果的【杀】造成伤害后，你令你的【崩坏】失效直到回合结束。",
            "h_roulin":"肉林",
            "h_roulin_info":"锁定技。你对女性角色、女性角色对你使用【杀】时，都需连续使用两张【闪】才能抵消。",
            "h_benghuai":"崩坏",
            "h_benghuai_info":"结束阶段，若你的体力不是全场最少的(或之一)，你须减1点体力或体力上限。",
            "h_baonue":"暴虐",
            "h_baonue_info":"主公技，其他群雄角色造成1点伤害后，其可进行判定，若为♠，你回复1点体力并获得判定牌。",
            "h_hengzheng":"横征",
            "h_hengzheng_info":"摸牌阶段开始时，若你的体力值为1或你没有手牌，则你可以放弃摸牌，改为获得每名其他角色区域内的一张牌。",
            "h_duanliang":"断粮",
            "h_duanliang1":"断粮",
            "h_jiezi":"截辎",
            "h_jiezi_info":"锁定技，其他角色跳过摸牌阶段后，你摸一张牌。",
            "h_duanliang_info":"你可以将一张黑色基本牌或装备牌当做【兵粮寸断】使用；若一名角色的手牌数大于或等于你的手牌数，则你对其使用【兵粮寸断】没有距离限制。",
            "h_huoshou":"祸首",
            "h_huoshou1":"祸首",
            "h_huoshou2":"祸首",
            "h_huoshou3":"祸首",
            "h_huoshou_info":"登场技，当你登场时视为使用一张【南蛮入侵】；【南蛮入侵】对你无效；你视为所有【南蛮入侵】的伤害来源。",
            "h_zaiqi":"再起",
            "h_zaiqi_info":"弃牌阶段结束时，你可以令至多X名角色选择一项：1.摸一张牌，2.令你回复1点体力（X为本回合进入弃牌堆的红色牌数）",
                hsanfen: "三分",
    hsanfen_info: "游戏开始时，你可以重新分配除主公外所有角色的座次。",
        hhulie: "虎烈",
    hhulie_info: "每回合各限一次，当你使用【杀】或【决斗】指定唯一目标后，你可以令此牌伤害值基数+1。若此牌未造成伤害，你可以令目标角色视为对你使用一张【杀】。",
    hyipo: "毅魄",
    hyipo_info: "你的体力值变化后，若你体力值大于0且为你首次达到，你可以选择一名角色并选择一项：1.令其摸X张牌，然后弃置一张牌；2.令其摸一张牌，然后其弃置X张牌（X为你已损失体力值且至少为1）。",
    hguanbian: "观变",
    hguanbian_info: "锁定技。①游戏开始时，你的手牌上限、其他角色计算与你的距离、你计算与其他角色的距离+X（X为游戏人数）。②首轮结束时，或当你发动〖凶逆〗或〖封赏〗后，你失去〖观变〗。",
    hxiongni: "凶逆",
    hxiongni_info: "出牌阶段开始时，你可以弃置一张牌，然后所有其他角色选择一项：1.弃置一张与此牌花色相同的牌；2.受到你的1点伤害。",
    hfengshang: "封赏",
    hfengshang_info: "出牌阶段限一次或有角色进入濒死状态时（每回合限一次），你可以将两张本回合进入弃牌堆中的本轮未以此法选择过的相同花色的牌分配给等量角色。若你未以此法获得牌，你视为使用一张不计入次数的【酒】。",
    hzhibin: "执柄",
    hzhibin_info: `主公技，锁定技。准备阶段，若其他群势力角色累计使用黑色牌的次数达到：三张，你增加1点体力上限并回复1点体力；六张，你获得${get.poptip("hfencheng")}；九张：你获得${get.poptip("benghuai")}。`,
            
        },
    },
    intro:"",
    author:"hh",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_sunjian.jpg","h_dongzhuo.jpg","h_xuhuang.jpg","h_menghuo.jpg","h_zhurong.jpg","h_lusu.jpg","hh_caopi.jpg","h_jiaxu.jpg"],"card":[],"skill":[]}}})