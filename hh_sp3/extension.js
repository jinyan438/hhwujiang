game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_sp3",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_bianfuren":["female","wei",3,["h_yuejian","h_wanwei"],[]],
            "h_zhangwen":["male","wu",3,["h_songshu","h_sibian"],[]],
            "h_sunru":["female","wu",3,["hyingjian","hchishi","hshixin"],[]],
            "h_guozhao":["female","wei",3,["hpianchong","hzunwei"],[]],
            "h_panshu":["female","wu",3,["hweiyi","hjinzhi"],[]],h_huaman: ["female", "shu", 3, ["hmanyi", "hmansi", "hsouying", "hzhanyuan"]],
            h_jiangwan: ["male", "shu", 3, ["hziruo", "hxvfa"]],
            h_feiyi: ["male", "shu", 3, ["hyanru", "hhezhong"]],
            h_wangrong: ["female", "qun", 3, ["hfengzi", "hjizhan", "hfusong"]],
            h_simahui: ["male", "qun", 3, ["hjianjie", "hchenghao", "hyinshi"]],
            h_hujinding: ["female", "shu", 3, ["hqingyuan", "hchongshen"]],
            h_wuxian: ["female", "shu", 3, ["hyirong", "hguixiang", "hmuyin"]],
            h_caoxiancaohua: ["female", "qun", 3, ["hhuamu", "hqianmeng", "hliangyuan", "hjisi"], ["name:曹|宪-曹|华"]],
            h_xuelingyun: ["female", "wei", 3,["hsiqi", "hqiaozhi"]],
            h_lvlingqi: ["female", "qun", 4,["hlvqiwu", "hzhuangrong"]],
            "h_tengfanglan":["female","wu",3,["hluochong", "haichen"],[]],
        },
        translate:{
            "h_bianfuren":"卞夫人",
            "h_zhangwen":"张温",
            "h_sunru":"孙茹",
            "h_guozhao":"郭照",
            "h_panshu":"潘淑",
            "h_huaman":"花鬘",
            "h_jiangwan": "蒋琬",
            "h_feiyi": "费祎",
            "h_wangrong": "王荣",
            h_simahui: "司马徽",
            h_hujinding: "胡金定",
            h_wuxian: "吴苋",
            h_caoxiancaohua: "曹宪曹华",
            h_xuelingyun: "薛灵芸",
            h_lvlingqi: "吕玲绮",
            h_tengfanglan: "滕芳兰",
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
            hluochong: {
        audio: 2,
        trigger: { player: ["phaseZhunbeiBegin", "damageEnd"] },
        filter(event, player) {
            if (event.name == "damage") {
                var history = player.getHistory("damage");
                if (history.indexOf(event) != 0) {
                    return false;
                }
            }
            var storage1 = player.storage.hluochong_round,
                storage2 = player.getStorage("hluochong");
            if (!storage1) {
                storage1 = [[], []];
            }
            for (var i = 0; i < 4; i++) {
                if (
                    !storage1[0].includes(i) &&
                    !storage2.includes(i) &&
                    game.hasPlayer(function (current) {
                        return !storage1[1].includes(current) && lib.skill.hluochong.filterx[i](current);
                    })
                ) {
                    return true;
                }
            }
            return false;
        },
        filterx: [target => target.isDamaged(), () => true, target => target.countCards("he") > 0, () => true],
        onremove: true,
        async cost(event, trigger, player) {
            let choiceList = ["令一名角色回复1点体力。", "令一名角色失去1点体力。", "令一名角色弃置两张牌。", "令一名角色摸两张牌。"],
                list = [];
            let storage1 = player.getStorage("hluochong_round", null),
                storage2 = player.getStorage("hluochong");
            if (!storage1) {
                storage1 = [[], []];
            }
            for (let i = 0; i < 4; i++) {
                if (storage2.includes(i)) {
                    choiceList[i] = ["deleted", `<span style="text-decoration: line-through; opacity:0.5; ">${choiceList[i]}</span>`];
                } else if (
                    storage1[0].includes(i) ||
                    !game.hasPlayer(function (current) {
                        return !storage1[1].includes(current) && lib.skill.hluochong.filterx[i](current);
                    })
                ) {
                    choiceList[i] = ["used", `<span style="opacity:0.5;">${choiceList[i]}</span>`];
                } else {
                    choiceList[i] = [i, choiceList[i]];
                    list.push(i);
                }
            }
            if (!list.length) {
                return;
            }
            list.push("cancel2");
            let gett = choice => {
                if (choice == "cancel2") {
                    return 0.1;
                }
                let max = 0,
                    func = [
                        target => {
                            if (target.isDamaged()) {
                                max = Math.max(max, get.recoverEffect(target, player, player));
                            }
                        },
                        target => {
                            max = Math.max(max, get.effect(target, { name: "losehp" }, player, player));
                        },
                        target => {
                            let num = target.countDiscardableCards(player, "he");
                            if (num > 0) {
                                max = Math.max(max, Math.sqrt(Math.min(2, num)) * get.effect(target, { name: "guohe_copy2" }, player, player));
                            }
                        },
                        target => {
                            max = Math.max(max, 2 * get.effect(target, { name: "draw" }, player, player));
                        },
                    ][choice];
                game.countPlayer(current => {
                    if (!storage1[1].includes(current)) {
                        func(current);
                    }
                });
                return max;
            };
            const choice = list.sort((a, b) => {
                return gett(b) - gett(a);
            })[0];
            const { bool, targets, links } = await player
                .chooseButtonTarget({
                    createDialog: [get.prompt(event.skill), [choiceList, "textbutton"]],
                    filterButton(button) {
                        return typeof button.link == "number";
                    },
                    choice: choice,
                    targetx: storage1[1],
                    complexTarget: true,
                    filterTarget(card, player, target) {
                        const { targetx: targets } = get.event(),
                            buttons = ui.selected.buttons;
                        if (!buttons?.length || typeof buttons[0].link != "number") {
                            return false;
                        }
                        const filter = get.info("hluochong")?.filterx[buttons[0].link];
                        return !targets.includes(target) && filter(target);
                    },
                    ai1(button) {
                        if (button.link == get.event("choice")) {
                            return 1;
                        }
                        return 0;
                    },
                    ai2(target) {
                        const buttons = ui.selected.buttons;
                        if (!buttons?.length || typeof buttons[0].link != "number") {
                            return 0;
                        }
                        let filter = [
                            (player, target) => {
                                return get.recoverEffect(target, player, player);
                            },
                            (player, target) => {
                                return get.effect(target, { name: "losehp" }, player, player);
                            },
                            (player, target) => {
                                return get.effect(target, { name: "guohe_copy2" }, player, player) * Math.sqrt(Math.min(2, target.countCards("he")));
                            },
                            (player, target) => {
                                return 2 * get.effect(target, { name: "draw" }, player, player);
                            },
                        ][buttons[0].link];
                        return filter(get.player(), target);
                    },
                })
                .forResult();
            event.result = {
                bool: bool,
                targets: targets,
                cost_data: links,
            };
        },
        async content(event, trigger, player) {
            const {
                targets: [target],
                cost_data: [index],
            } = event;
            if (player != target) {
                player.addExpose(0.2);
            }
            player.addTempSkill("hluochong_round", "roundStart");
            if (!player.getStorage("hluochong_round", null)) {
                player.setStorage("hluochong_round", [[], []]);
            }
            player.storage.hluochong_round[0].push(index);
            player.storage.hluochong_round[1].push(target);
            switch (index) {
                case 0:
                    await target.recover();
                    break;
                case 1:
                    await target.loseHp();
                    break;
                case 2:
                    await target.chooseToDiscard(true, "he", 2);
                    break;
                case 3:
                    await target.draw(2);
                    break;
            }
        },
        subSkill: {
            round: {
                charlotte: true,
                onremove: true,
            },
        },
    },
    haichen: {
        audio: 2,
        trigger: { player: "dying" },
        forced: true,
        filter(event, player) {
            return player.hasSkill("hluochong", null, null, false) && player.getStorage("hluochong").length < 3;
        },
        content() {
            "step 0";
            //var num=1-player.hp;
            //if(num>0) player.recover(num);
            var list = [];
            var choiceList = ["令一名角色回复1点体力。", "令一名角色失去1点体力。", "令一名角色弃置两张牌。", "令一名角色摸两张牌。"];
            var storage2 = player.getStorage("hluochong");
            for (var i = 0; i < 4; i++) {
                if (storage2.includes(i)) {
                    choiceList[i] = '<span style="text-decoration: line-through; opacity:0.5; ">' + choiceList[i] + "</span>";
                } else {
                    list.push("选项" + get.cnNumber(i + 1, true));
                }
            }
            player
                .chooseControl(list)
                .set("prompt", "哀尘：选择移去一个〖落宠〗的选项")
                .set("choiceList", choiceList)
                .set("ai", function () {
                    var controls = _status.event.controls.slice(0);
                    var list = ["选项三", "选项四", "选项二", "选项一"];
                    for (var i of list) {
                        if (controls.includes(i)) {
                            return i;
                        }
                    }
                    return 0;
                });
            "step 1";
            var index = ["选项一", "选项二", "选项三", "选项四"].indexOf(result.control);
            player.markAuto("hluochong", [index]);
            game.log(player, "移去了", "#g【落宠】", "的", "#y" + ["令一名角色回复1点体力", "令一名角色失去1点体力", "令一名角色弃置两张牌", "令一名角色摸两张牌"][index], "的选项");
        },
        ai: {
            combo: "hluochong",
            neg: true,
        },
    },
                hlvqiwu: {
        audio: 4,
        enable: "phaseUse",
        usable: 1,
        position: "he",
        filter(event, player) {
            if (!player.countCards("he", card => get.info("hlvqiwu").filterCard(card, player))) {
                return false;
            }
            const card = new lib.element.VCard({ name: "sha", storage: { hlvqiwu: true }, isCard: true });
            return player.hasUseTarget(card);
        },
        viewAs: {
            name: "sha",
            storage: {
                hlvqiwu: true,
            },
            suit: "none",
            number: null,
            isCard: true,
        },
        filterCard(card, player) {
            if (!lib.filter.cardDiscardable(card, player, "hlvqiwu")) {
                return false;
            }
            return true; //player.hasSkill("hzhuangrong_awaken") || !get.tag(card, "damage");
        },
        selectCard: [1, Infinity],
        check(card) {
            if (ui.selected.cards.every(cardx => get.suit(card) != get.suit(cardx))) {
                return 6 - get.value(card);
            }
            return 0;
        },
        log: false,
        ignoreMod: true,
        locked: false,
        mod: {
            targetInRange(card, player) {
                if (card?.storage?.hlvqiwu) {
                    return true;
                }
            },
            cardUsable(card, player) {
                if (card?.storage?.hlvqiwu) {
                    return Infinity;
                }
            },
        },
        async precontent(event, trigger, player) {
            const cards = event.result.cards;
            player.logSkill("hlvqiwu");
            await player.modedDiscard(cards);
            event.result.card = get.autoViewAs({ name: "sha", storage: { hlvqiwu: true }, isCard: true });
            event.result.cards = [];
            event.getParent().addCount = false;
            player
                .when("useCard1")
                .filter(evt => evt.getParent() == event.getParent())
                .step(async (event, trigger, player) => {
                    const num = cards?.map(card => get.suit(card)).toUniqued().length;
                    const func = async target => {
                        const numx = Math.min(num, target.countDiscardableCards(target, "he"));
                        let allCards = cards;
                        const result =
                            numx > 0
                                ? await target.chooseToDiscard("he", numx, true).forResult()
                                : {
                                        bool: false,
                                    };
                        if (result?.bool && result.cards?.length) {
                            allCards = [...allCards, ...result.cards];
                        }
                        if (allCards?.some(card => card.name == "shan")) {
                            player.addTempSkill("hlvqiwu_effect");
                            const gains = allCards.filter(card => card.name == "shan" && get.position(card) == "d");
                            if (gains.length) {
                                const next = player.gain(gains, "gain2");
                                next.gaintag.add("hlvqiwu");
                                await next;
                            }
                        } else {
                            trigger.directHit.addArray(game.players);
                        }
                    };
                    await game.doAsyncInOrder(trigger.targets, func);
                });
        },
        ai: {
            order(item, player) {
                player ??= get.player();
                return get.order({ name: "sha" }, player) + 0.1;
            },
        },
        subSkill: {
            effect: {
                charlotte: true,
                onremove(player, skill) {
                    player.removeGaintag("hlvqiwu");
                },
                mod: {
                    ignoredHandcard(card) {
                        if (card.hasGaintag("hlvqiwu")) {
                            return true;
                        }
                    },
                    cardDiscardable(card, player, name) {
                        if (name === "phaseDiscard" && card.hasGaintag("hlvqiwu")) {
                            return false;
                        }
                    },
                },
            },
            rewrite: {},
        },
    },
    hzhuangrong: {
        audio: 2,
        trigger: {
            player: "phaseBegin",
        },
        forced: true,
        getNames: ["shufazijinguan", "linglongshimandai", "hongmianbaihuapao", "wushuangfangtianji"],
        init(player, skill) {
            const map = `${skill}_map`;
            _status[map] ??= new Map();
            if (!_status[map].has(player)) {
                _status[map].set(player, get.info(skill).getNames.slice(0));
            }
            game.broadcastAll(
                (map, list) => {
                    _status[map] = list;
                },
                map,
                _status[map]
            );
        },
        filter(event, player) {
            if (!_status.hzhuangrong_map?.has(player)) {
                get.info("hzhuangrong").init(player, "hzhuangrong");
            }
            return _status.hzhuangrong_map.get(player)?.some(name => player.canEquip(name));
        },
        async content(event, trigger, player) {
            const list = _status.hzhuangrong_map.get(player);
            if (list.length && list.some(name => player.canEquip(name))) {
                const name = list.filter(name => player.canEquip(name)).randomGet();
                const card = game.createCard2(name, lib.suit.randomGet(), get.rand(1, 13));
                game.broadcastAll(
                    (player, list) => {
                        _status.hzhuangrong_map.set(player, list);
                    },
                    player,
                    list.remove(name)
                );
                if (card) {
                    player.$gain2(card);
                    await player.equip(card);
                    await game.delayx();
                }
            }
        },
        group: "hzhuangrong_count",
        subSkill: {
            count: {
                audio: "hzhuangrong",
                trigger: {
                    global: "phaseEnd",
                },
                filter(event, player) {
                    if (player.hasSkill("hzhuangrong_awaken")) {
                        return false;
                    }
                    const evts = player.getAllHistory("useSkill", evt => {
                        const skill = evt.skill.slice(0, -6);
                        return get.info("hzhuangrong").getNames.includes(skill);
                    });
                    return evts.length > 1;
                },
                skillAnimation: true,
                animationColor: "gray",
                forced: true,
                async content(event, trigger, player) {
                    player.addSkill("hzhuangrong_awaken");
                    await player.gainMaxHp();
                    await player.recover();
                },
            },
            awake: {
                trigger: {
                    player: ["loseAfter"],
                    global: ["loseAsyncAfter", "gainAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter"],
                },
                filter(event, player) {
                    if (event.name == "equip" && event.player == player) {
                        if (event.getParent().name == "hzhuangrong" && !_status.hzhuangrong_map?.get(player)?.length) {
                            return true;
                        }
                    }
                    const evts = player.getAllHistory("lose", evt => {
                        if (!evt.es?.length) {
                            return false;
                        }
                        const historys = game.getAllGlobalHistory("everything", evtx => ["lose", "equip"].includes(evtx.name) && evtx.player == player, evt).reverse();
                        if (!historys.length) {
                            return false;
                        }
                        return evt.es.some(card => {
                            for (let i = 0; i < historys.length; i++) {
                                const evtx = historys[i];
                                if (evtx == evt) {
                                    continue;
                                }
                                if (evtx.name == "lose" && evtx.es?.includes(card)) {
                                    return false;
                                }
                                if (evtx.name == "equip" && evtx.cards?.includes(card) && evtx.getParent().name == "hzhuangrong") {
                                    return true;
                                }
                            }
                            return false;
                        });
                    });
                    const loseEvt = evt => (event.name == "lose" ? evt : evt.getParent());
                    return evts.map(loseEvt).indexOf(event) == 1;
                },
                forced: true,
                async content(event, trigger, player) {
                    await player.removeSkills("hzhuangrong");
                    player.addSkill("hzhuangrong_awaken");
                    await player.gainMaxHp();
                    await player.recover();
                },
            },
            awaken: {
                charlotte: true,
            },
        },
        derivation: "hlvqiwu_rewrite",
    },
                hsiqi: {
        audio: 2,
        trigger: { player: "damageEnd" },
        filter(event, player) {
            const cardPile = Array.from(ui.cardPile.childNodes).reverse();
            return cardPile[0] && get.color(cardPile[0]) === "red";
        },
        frequent: true,
        /*
        async cost(event, trigger, player) {
            const cardPile = Array.from(ui.cardPile.childNodes).reverse();
            const redCards = [];
            for (const card of cardPile) {
                if (get.color(card) == "red") {
                    redCards.push(card);
                    if (redCards.length >= 3) break;
                } else break;
            }
            const { result } = await player
                .chooseNumbers(get.prompt2("hsiqi"), [{ prompt: "请选择你要亮出的牌数", min: 1, max: redCards.length }])
                .set("processAI", () => {
                    return [get.event().maxNum];
                })
                .set("maxNum", redCards.length);
            if (result.bool) {
                const number = result.numbers[0];
                event.result = {
                    bool: result.bool,
                    cost_data: number,
                };
            }
        },
        */
        async content(event, trigger, player) {
            let cards = [];
            const cardPile = Array.from(ui.cardPile.childNodes).reverse();
            for (const card of cardPile) {
                if (get.color(card) == "red") {
                    cards.push(card);
                    if (cards.length >= 3 /*event.cost_data*/) {
                        break;
                    }
                } else {
                    break;
                }
            }
            if (!cards.length) {
                return;
            }
            const next = game.cardsGotoOrdering(cards);
            await next;
            cards = next.cards.slice();
            if (!cards.length) {
                return;
            }
            await player.showCards(cards, get.translation(player) + "发动了【思泣】");
            while (cards.length) {
                if (
                    cards.every(card => {
                        const name = ["tao", "wuzhong"];
                        if (name.includes(card.name) || get.type(card) == "equip") {
                            return !game.hasPlayer(target => lib.filter.targetEnabled2(card, player, target));
                        }
                        return true;
                    })
                ) {
                    break;
                }
                const { result: result2 } = await player
                    .chooseCardButton(cards, true, "思泣：请选择要使用的牌")
                    .set("filterButton", button => {
                        const card = button.link;
                        if (["tao", "wuzhong"].includes(card.name) || get.type(card) == "equip") {
                            return game.hasPlayer(target => lib.filter.targetEnabled2(card, get.player(), target));
                        }
                        return false;
                    })
                    .set("ai", button => {
                        return get.player().getUseValue(button.link);
                    });
                if (result2.bool) {
                    const card = result2.links[0];
                    game.broadcastAll(card => {
                        lib.skill.hsiqi_backup.viewAs = card;
                        lib.skill.hsiqi_backup.card = card;
                    }, card);
                    player.addTempSkill("hsiqi_target");
                    const next = player.chooseToUse();
                    next.set("openskilldialog", `思泣：请选择${get.translation(card)}的目标`);
                    next.set("forced", true);
                    next.set("norestore", true);
                    next.set("_backupevent", "hsiqi_backup");
                    next.set("custom", {
                        add: {},
                        replace: { window() {} },
                    });
                    next.backup("hsiqi_backup");
                    next.set("addCount", false);
                    player
                        .when("chooseToUseBegin")
                        .filter(evt => evt === next)
                        .then(() => (trigger.filterCard = () => false));
                    const { result: result3 } = await next;
                    player.removeSkill("hsiqi_target");
                    if (result3.bool) {
                        cards.remove(card);
                        continue;
                    }
                }
                break;
            }
            if (cards.length) {
                await player.draw(cards.length);
            }
        },
        group: "hsiqi_lose",
        subSkill: {
            backup: {
                filterCard: () => false,
                selectCard: -1,
                filterTarget: lib.filter.targetEnabled2,
                log: false,
                async precontent(event, trigger, player) {
                    const { card } = get.info("hsiqi_backup");
                    event.result.cards = [card];
                    event.result.card = get.autoViewAs(card, [card]);
                },
            },
            lose: {
                audio: "hsiqi",
                trigger: {
                    player: "loseAfter",
                    global: ["loseAsyncAfter", "cardsDiscardAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter"],
                },
                filter(event, player) {
                    return event.getd(player, "cards2").some(i => get.color(i, player) === "red");
                },
                forced: true,
                locked: true,
                async content(event, trigger, player) {
                    const list = trigger.getd(player).filter(i => get.color(i, player) === "red");
                    await game.cardsGotoPile(list);
                    game.log(player, "将", list, "置入了牌堆底");
                },
            },
            target: {
                mod: {
                    selectTarget(card, player, range) {
                        if (_status._hsiqi_check) {
                            return;
                        }
                        const event = get.event();
                        if (!event || event.name !== "chooseToUse" || event.getParent().name !== "hsiqi") {
                            return;
                        }
                        _status._hsiqi_check = true;
                        const bool = game.countPlayer(target => lib.filter.targetEnabled2(card, player, target)) > 1;
                        delete _status._hsiqi_check;
                        if (bool) {
                            if (range[0] !== 1) {
                                range[0] = 1;
                            }
                            if (range[1] !== 1) {
                                range[1] = 1;
                            }
                        }
                    },
                    cardEnabled2(card, player) {
                        if (_status._hsiqi_check) {
                            return;
                        }
                        const event = get.event();
                        if (!event || event.name !== "chooseToUse" || event.getParent().name !== "hsiqi") {
                            return;
                        }
                        _status._hsiqi_check = true;
                        const bool = game.hasPlayer(target => lib.filter.targetEnabled2(card, player, target));
                        delete _status._hsiqi_check;
                        if (bool) {
                            return true;
                        }
                    },
                    cardEnabled(card, player) {
                        if (_status._hsiqi_check) {
                            return;
                        }
                        const event = get.event();
                        if (!event || event.name !== "chooseToUse" || event.getParent().name !== "hsiqi") {
                            return;
                        }
                        _status._hsiqi_check = true;
                        const bool = game.hasPlayer(target => lib.filter.targetEnabled2(card, player, target));
                        delete _status._hsiqi_check;
                        if (bool) {
                            return true;
                        }
                    },
                    playerEnabled(card, player, target) {
                        if (_status._hsiqi_check) {
                            return;
                        }
                        const event = get.event();
                        if (!event || event.name !== "chooseToUse" || event.getParent().name !== "hsiqi") {
                            return;
                        }
                        _status._hsiqi_check = true;
                        const bool = lib.filter.targetEnabled2(card, player, target);
                        delete _status._hsiqi_check;
                        if (bool) {
                            return true;
                        }
                    },
                },
                charlotte: false,
            },
        },
    },
    hqiaozhi: {
        audio: 2,
        enable: "phaseUse",
        filter(event, player) {
            if (!player.hasCard(card => lib.filter.cardDiscardable(card, player), "he")) {
                return false;
            }
            return !player.hasCard(card => card.hasGaintag("hqiaozhi"), "h");
        },
        filterCard: lib.filter.cardDiscardable,
        position: "he",
        check(card) {
            const player = get.player();
            return 7 - get.value(card) + (player.hasSkill("olshqi") && get.color(card) === "red" ? 3 : 0);
        },
        async content(event, trigger, player) {
            const next = game.cardsGotoOrdering(get.cards(2));
            await next;
            const cards = next.cards;
            const videoId = lib.status.videoId++;
            game.broadcastAll(
                (player, id, cards) => {
                    const dialog = ui.create.dialog(get.translation(player) + "发动了【巧织】", cards);
                    dialog.videoId = id;
                },
                player,
                videoId,
                cards
            );
            const time = get.utc();
            game.addVideo("showCards", player, [get.translation(player) + "发动了【巧织】", get.cardsInfo(cards)]);
            await game.delay(2.5);
            game.broadcastAll(
                (player, id) => {
                    const dialog = get.idDialog(id);
                    if (player === game.me && !_status.auto) {
                        dialog.content.childNodes[0].textContent = "巧织：选择获得其中一张牌";
                    }
                },
                player,
                videoId
            );
            const {
                result: { links },
            } = await player
                .chooseButton([1, 1], true)
                .set("ai", button => {
                    return Math.max(get.value(button.link), get.useful(button.link));
                })
                .set("dialog", videoId);
            const time2 = 1000 - (get.utc() - time);
            if (time2 > 0) {
                await game.delay(0, time2);
            }
            game.broadcastAll("closeDialog", videoId);
            if (!links?.length) {
                return;
            }
            const next2 = player.gain(links, "gain2");
            next2.gaintag.add("hqiaozhi");
            await next2;
        },
        ai: {
            order: 1,
            result: { player: 1 },
        },
    },
            hhuamu: {
        audio: 6,
        trigger: { player: "useCardAfter" },
        locked: false,
        filter: function (event, player) {
            if (
                !player.hasHistory("lose", function (evt) {
                    return evt.hs.length > 0 && evt.getParent() == event;
                }) ||
                !event.cards.filterInD("oe").length
            )
                return false;
            var history = game.getGlobalHistory("useCard");
            var index = history.indexOf(event);
            if (index < 1) return false;
            return get.color(event.card) != get.color(history[index - 1].card);
        },
        prompt2: event => "将" + get.translation(event.cards.filterInD("oe")) + "置于武将牌上",
        check: function (event, player) {
            if (
                !game.hasPlayer(function (current) {
                    return current.hasSkill("hqianmeng", null, null, false) && get.attitude(player, current) > 0;
                })
            )
                return false;
            var cards = event.cards.filterInD("e");
            if (!cards.length) return true;
            var card = cards[0];
            if (get.owner(card) == player) {
                if (get.value(card, player) <= 0) return true;
                var subtype = get.subtype(card);
                if (
                    player.hasCard("hs", function (card) {
                        return get.subtype(card) == subtype && player.canUse(card, player) && get.effect(player, card, player, player) > 0;
                    })
                )
                    return true;
            }
            return false;
        },
        content: function () {
            var cards = trigger.cards.filterInD("oe");
            player.addToExpansion(cards, "gain2").gaintag.add("hhuamu");
        },
        ai: {
            reverseOrder: true,
            combo: "hqianmeng",
        },
        mod: {
            aiOrder: function (player, card, num) {
                if (typeof card == "object") {
                    var history = game.getGlobalHistory("useCard");
                    if (!history.length) return;
                    var evt = history[history.length - 1];
                    if (evt && evt.card && get.color(evt.card) != get.color(card)) {
                        return num + 4;
                    }
                }
            },
        },
        marktext: "木",
        intro: {
            name: "灵杉&玉树",
            markcount: function (storage, player) {
                var red = [],
                    black = [];
                var cards = player.getExpansions("hhuamu");
                for (var i of cards) {
                    var color = get.color(i, false);
                    (color == "red" ? red : black).push(i);
                }
                return "" + black.length + "/" + red.length;
            },
            content: "expansion",
            mark: function (dialog, storage, player) {
                var red = [],
                    black = [];
                var cards = player.getExpansions("hhuamu");
                for (var i of cards) {
                    var color = get.color(i, false);
                    (color == "red" ? red : black).push(i);
                }
                if (black.length) {
                    dialog.addText("灵杉");
                    dialog.addSmall(black);
                }
                if (red.length) {
                    dialog.addText("玉树");
                    dialog.addSmall(red);
                }
            },
        },
    },
    hqianmeng: {
        audio: 2,
        trigger: {
            global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
        },
        filter: function (event, player) {
            if (event.name == "addToExpansion") {
                if (event.gaintag.includes("hhuamu")) {
                    var cards = event.player.getExpansions("hhuamu"),
                        red = cards.filter(function (i) {
                            return get.color(i, false) == "red";
                        });
                    if (cards.length == red.length || red.length == 0 || cards.length == red.length * 2) return true;
                }
            }
            if (event.name == "lose" && event.getlx !== false) {
                for (var i in event.gaintag_map) {
                    if (event.gaintag_map[i].includes("hhuamu")) {
                        var cards = event.player.getExpansions("hhuamu"),
                            red = cards.filter(function (i) {
                                return get.color(i, false) == "red";
                            });
                        return cards.length == red.length || red.length == 0 || cards.length == red.length / 2;
                    }
                }
                return false;
            }
            return (
                game.getGlobalHistory("cardMove", function (evt) {
                    if (evt.name != "lose" || event != evt.getParent()) return false;
                    for (var i in evt.gaintag_map) {
                        if (evt.gaintag_map[i].includes("hhuamu")) {
                            var cards = evt.player.getExpansions("hhuamu"),
                                red = cards.filter(function (i) {
                                    return get.color(i, false) == "red";
                                });
                            return cards.length == red.length || red.length == 0 || cards.length == red.length / 2;
                        }
                    }
                    return false;
                }).length > 0
            );
        },
        forced: true,
        content: function () {
            player.draw();
        },
        ai: { combo: "hhuamu" },
    },
    hliangyuan: {
        audio: 2,
        enable: "chooseToUse",
        hiddenCard: function (player, name) {
            if (name == "tao") {
                return (
                    !player.hasSkill("hliangyuan_tao", null, null, false) &&
                    game.hasPlayer(function (current) {
                        var storage = current.getExpansions("hhuamu");
                        return (
                            storage.length > 0 &&
                            storage.filter(function (i) {
                                return get.color(i, false) == "red";
                            }).length > 0
                        );
                    })
                );
            } else if (name == "jiu") {
                return (
                    !player.hasSkill("hliangyuan_jiu", null, null, false) &&
                    game.hasPlayer(function (current) {
                        var storage = current.getExpansions("hhuamu");
                        return (
                            storage.length > 0 &&
                            storage.filter(function (i) {
                                return get.color(i, false) == "black";
                            }).length > 0
                        );
                    })
                );
            }
            return false;
        },
        filter: function (event, player) {
            if (event.type == "wuxie") return false;
            if (
                !player.hasSkill("hliangyuan_tao", null, null, false) &&
                event.filterCard(get.autoViewAs({ name: "tao" }, "unsure"), player, event) &&
                game.hasPlayer(function (current) {
                    var storage = current.getExpansions("hhuamu");
                    return (
                        storage.length > 0 &&
                        storage.filter(function (i) {
                            return get.color(i, false) == "red";
                        }).length > 0
                    );
                })
            )
                return true;
            if (
                !player.hasSkill("hliangyuan_jiu", null, null, false) &&
                event.filterCard(get.autoViewAs({ name: "jiu" }, "unsure"), player, event) &&
                game.hasPlayer(function (current) {
                    var storage = current.getExpansions("hhuamu");
                    return (
                        storage.length > 0 &&
                        storage.filter(function (i) {
                            return get.color(i, false) == "black";
                        }).length > 0
                    );
                })
            )
                return true;
            return false;
        },
        chooseButton: {
            dialog: function () {
                return ui.create.dialog("良缘", [["tao", "jiu"], "vcard"], "hidden");
            },
            filter: function (button, player) {
                var evt = _status.event.getParent();
                var name = button.link[2],
                    color = name == "tao" ? "red" : "black";
                if (player.hasSkill("hliangyuan_" + name, null, null, false)) return false;
                var cards = [];
                game.countPlayer(function (current) {
                    cards.addArray(
                        current.getExpansions("hhuamu").filter(function (i) {
                            return get.color(i, false) == color;
                        })
                    );
                });
                if (!cards.length) return false;
                var card = get.autoViewAs({ name: name }, cards);
                return evt.filterCard(card, player, evt);
            },
            check: function (button) {
                if (_status.event.getParent().type != "phase") return 1;
                var player = _status.event.player;
                var name = button.link[2],
                    color = name == "tao" ? "red" : "black";
                var cards = [];
                game.countPlayer(function (current) {
                    cards.addArray(
                        current.getExpansions("hhuamu").filter(function (i) {
                            return get.color(i, false) == color;
                        })
                    );
                });
                var card = get.autoViewAs({ name: name }, cards);
                return player.getUseValue(card, null, true);
            },
            backup: function (links, player) {
                var name = links[0][2],
                    color = name == "tao" ? "red" : "black";
                var cards = [];
                game.countPlayer(function (current) {
                    cards.addArray(
                        current.getExpansions("hhuamu").filter(function (i) {
                            return get.color(i, false) == color;
                        })
                    );
                });
                if (!cards.length) return false;
                var card = get.autoViewAs({ name: name }, cards);
                return {
                    viewAs: card,
                    color: color,
                    selectCard: -1,
                    filterCard: () => false,
                    precontent: function () {
                        player.addTempSkill("hliangyuan_" + event.result.card.name, "roundStart");
                        player.logSkill("hliangyuan");
                        var list = [],
                            color = lib.skill.hliangyuan_backup.color;
                        var cards = [];
                        game.countPlayer(function (current) {
                            var cardsx = current.getExpansions("hhuamu").filter(function (i) {
                                return get.color(i, false) == color;
                            });
                            if (cardsx.length) {
                                cards.addArray(cardsx);
                                list.push([current, cardsx]);
                                current.$throw(cardsx);
                                game.log(current, "将", cardsx, "化作“" + (color == "black" ? "灵杉" : "玉树") + "”良缘");
                            }
                        });
                        event.result.cards = cards;
                        delete event.result.skill;
                        event.result._apply_args = { throw: false };
                        game.loseAsync({
                            lose_list: list,
                        }).setContent("chooseToCompareLose");
                    },
                };
            },
            prompt: function (links, player) {
                var name = links[0][2],
                    color = name == "tao" ? "玉树" : "灵杉";
                return "将场上所有的“" + color + "”当做【" + get.translation(name) + "】使用";
            },
        },
        subSkill: {
            tao: { charlotte: true },
            jiu: { charlotte: true },
        },
        ai: {
            order: function (item, player) {
                if (!player) player = _status.event.player;
                return (
                    get.order({
                        name: lib.skill.hliangyuan.hiddenCard(player, "jiu") ? "jiu" : "tao",
                    }) + 4
                );
            },
            result: {
                player: function (player) {
                    if (_status.event.dying) return get.attitude(player, _status.event.dying);
                    return 1;
                },
            },
            combo: "hhuamu",
            threaten: 3,
        },
    },
    hjisi: {
        audio: 2,
        trigger: { player: "phaseZhunbeiBegin" },
        direct: true,
        limited: true,
        skillAnimation: true,
        animationColor: "metal",
        filter: function (event, player) {
            var skills = player.getStockSkills("一！", "五！").filter(function (skill) {
                if (skill == "hjisi") return false;
                var info = get.info(skill);
                return info && !info.charlotte;
            });
            var history = player.getAllHistory("useSkill");
            for (var i of history) {
                if (skills.includes(i.sourceSkill) || skills.includes(i.skill)) return true;
            }
            return false;
        },
        content: function () {
            "step 0";
            var skills2 = [];
            var skills = player.getStockSkills("只！", "因！").filter(function (skill) {
                if (skill == "hjisi") return false;
                var info = get.info(skill);
                return info && !info.charlotte;
            });
            var history = player.getAllHistory("useSkill");
            for (var i of history) {
                if (skills.includes(i.sourceSkill)) skills2.add(i.sourceSkill);
                if (skills.includes(i.skill)) skills2.add(i.skill);
                if (skills.length == skills2.length) break;
            }
            event.skills2 = skills2;
            var str = "令一名其他角色获得";
            for (var i = 0; i < skills2.length; i++) {
                str += "〖" + get.translation(skills2[i]) + "〗";
                if (i != skills2.length - 1) str += ";";
            }
            if (skills2.length > 1) str += "中的一个技能";
            str += "然后你";
            if (player.countCards("h") > 0) str += "弃置所有手牌，并";
            str += "视为对其使用一张【杀】";
            player
                .chooseTarget(get.prompt("hjisi"), str, lib.filter.notMe)
                .set("ai", function (target) {
                    if (!_status.event.goon) return false;
                    var att = get.attitude(player, target);
                    if (att < 4) return false;
                    var eff = get.effect(target, { name: "sha", isCard: true }, player, player);
                    if (eff >= 0) return att + eff;
                    if (target.hp <= 2) return false;
                    return att / Math.max(1, -eff);
                })
                .set(
                    "goon",
                    (function () {
                        if (player.hasUnknown() || player.identity == "nei") return false;
                        var hs = player.getCards("h");
                        if (!hs.length || get.value(hs, player) <= 9 - player.hp) return true;
                        return false;
                    })()
                );
            "step 1";
            if (result.bool) {
                var target = result.targets[0];
                event.target = target;
                player.logSkill("hjisi", target);
                player.awakenSkill("hjisi");
                var list = event.skills2;
                if (list.length == 0) event._result = { control: list[0] };
                player
                    .chooseControl(list)
                    .set("prompt", "令" + get.translation(target) + "获得一个技能")
                    .set("ai", () => _status.event.choice)
                    .set("choice", list.includes("hqianmeng") ? "hqianmeng" : list.randomGet());
            } else event.finish();
            "step 2";
            target.addSkills(result.control);
            "step 3";
            var num = player.countCards("h");
            if (num > 0) player.chooseToDiscard("h", num, true);
            "step 4";
            if (player.canUse("sha", target, false))
                player.useCard(
                    false,
                    target,
                    {
                        name: "sha",
                        isCard: true,
                    },
                    "noai"
                );
        },
    },
hmuyin: {
        audio: 2,
        clanSkill: true,
        trigger: { player: "phaseBegin" },
        isMax(player) {
            var num = player.getHandcardLimit();
            return !game.hasPlayer(function (current) {
                return current != player && current.getHandcardLimit() > num;
            });
        },
        filter(event, player) {
            return game.hasPlayer(function (current) {
                return current == player && !lib.skill.hmuyin.isMax(current);
            });
        },
        direct: true,
        content() {
            "step 0";
            player
                .chooseTarget(get.prompt("hmuyin"), "令你的手牌上限+1", function (card, player, current) {
                    return current == player && !lib.skill.hmuyin.isMax(current);
                })
                .set("ai", function (target) {
                    return get.attitude(_status.event.player, target);
                });
            "step 1";
            if (result.bool) {
                var target = result.targets[0];
                player.logSkill("hmuyin", target);
                lib.skill.chenliuwushi.change(target, 1);
                game.delayx();
"step 2";
                           var tao = get.cardPile2(function (card) {
                return get.suit(card) == "heart" && get.type(card) == "basic";
            });
            if (tao) {
                player.gain(tao, "gain2");
            } 
            }
        },
    },    
                hyirong: {
        audio: 2,
        enable: "phaseUse",
        usable: 2,
        filter(event, player) {
            var num1 = player.countCards("h"),
                num2 = player.getHandcardLimit();
            return num1 != num2;
        },
        selectCard() {
            var player = _status.event.player;
            var num1 = player.countCards("h"),
                num2 = player.getHandcardLimit();
            if (num1 > num2) return num1 - num2;
            return [0, 1];
        },
        filterCard(card, player) {
            var num1 = player.countCards("h"),
                num2 = player.getHandcardLimit();
            return num1 > num2;
        },
        check(card) {
            var player = _status.event.player;
            if (
                player.countCards("h", function (card) {
                    return lib.skill.hyirong.checkx(card) > 0;
                }) +
                    1 <
                player.countCards("h") - player.getHandcardLimit()
            )
                return 0;
            return lib.skill.hyirong.checkx(card);
        },
        checkx(card) {
            var num = 1;
            if (_status.event.player.getUseValue(card, null, true) <= 0) num = 1.5;
            return (15 - get.value(card)) * num;
        },
        prompt() {
            var player = _status.event.player;
            var num1 = player.countCards("h"),
                num2 = player.getHandcardLimit();
            var str = '<span class="text center">';
            if (num1 > num2) {
                str += "弃置" + get.cnNumber(num1 - num2) + "张牌，然后手牌上限+1。";
            } else {
                str += "摸" + get.cnNumber(num2 - num1) + "张牌，然后手牌上限-1。";
            }
            str += "<br>※当前手牌上限：" + num2;
            var num3 = (_status.event.getParent().phaseIndex || 0) + 1;
            if (num3 > 0) {
                str += "；阶段数：" + num3;
            }
            str += "</span>";
            return str;
        },
        content() {
            "step 0";
            if (cards.length) {
                lib.skill.chenliuwushi.change(player, 1);
                event.finish();
            } else {
                var num1 = player.countCards("h"),
                    num2 = player.getHandcardLimit();
                if (num1 < num2) player.draw(num2 - num1);
            }
            "step 1";
            lib.skill.chenliuwushi.change(player, -1);
        },
        ai: {
            order(item, player) {
                var num = player.getHandcardLimit(),
                    numx = (_status.event.getParent().phaseIndex || 0) + 1;
                if (num == 5 && numx == 4 && player.getStat("skill").hyirong) return 0;
                if (player.countCards("h") == num + 1 && num != 2 && (num <= 4 || (num > 4 && numx > 4))) return 10;
                return 0.5;
            },
            result: { player: 1 },
            threaten: 5,
        },
    },
    hguixiang: {
        audio: 2,
        trigger: {
            player: "phaseChange",
        },
        forced: true,
        filter(event, player) {
            if (event.phaseList[event.num].startsWith("phaseUse")) return false;
            var num1 = player.getHandcardLimit() - 1,
                num2 = event.num - player.getHistory("skipped").length;
            return num1 == num2;
        },
        content() {
            trigger.phaseList[trigger.num] = "phaseUse|hguixiang";
            game.delayx();
        },
    },
            hqingyuan: {
        audio: 2,
        trigger: {
            global: ["phaseBefore", "gainAfter", "loseAsyncAfter"],
            player: ["enterGame", "damageEnd"],
        },
        filter(event, player) {
            const storage = player.getStorage("hqingyuan");
            if (event.name == "gain" || event.name == "loseAsync") {
                if (player.hasSkill("hqingyuan_used")) return false;
                return storage.some(target => event.getg(target).length) && storage.some(target => target.hasCard(card => lib.filter.canBeGained(card, target, player), "h"));
            }
            if (!game.hasPlayer(target => !storage.includes(target) && target != player)) return false;
            if (event.name == "damage" && player.getAllHistory("damage").indexOf(event) != 0) return false;
            return event.name != "phase" || game.phaseNumber == 0;
        },
        forced: true,
        async content(event, trigger, player) {
            if (trigger.name == "gain" || trigger.name == "loseAsync") {
                const target = player
                    .getStorage("hqingyuan")
                    .filter(target => target.hasCard(card => lib.filter.canBeGained(card, target, player), "h"))
                    .randomGet();
                player.line(target);
                player.addTempSkill("hqingyuan_used");
                player.gain(
                    target
                        .getCards("h", card => {
                            return lib.filter.canBeGained(card, target, player);
                        })
                        .randomGet(),
                    target,
                    "giveAuto"
                );
            } else {
                const filterTarget = (card, player, target) => {
                        return target != player && !player.getStorage("hqingyuan").includes(target);
                    },
                    targetsx = game.filterPlayer(current => filterTarget(null, player, current));
                let result;
                if (targetsx.length == 1) result = { bool: true, targets: targetsx };
                else
                    result = await player
                        .chooseTarget(filterTarget, true)
                        .set("prompt2", "每回合限一次，当你以此法选择的角色获得牌后，你随机获得其中一名角色的一张手牌")
                        .set("prompt", "请选择【轻缘】的目标")
                        .set("ai", target => {
                            const player = get.event("player");
                            return get.effect(target, new lib.element.VCard({ name: "shunshou_copy2" }), player, player);
                        })
                        .forResult();
                if (result.bool) {
                    const target = result.targets[0];
                    player.line(target);
                    game.log(player, "选择了", target);
                    player.markAuto("hqingyuan", [target]);
                }
            }
        },
        subSkill: { used: { charlotte: true } },
        intro: { content: "已选择$为目标" },
        ai: {
            expose: 0.3,
        },
    },
    hchongshen: {
        audio: 2,
        locked: false,
        enable: "chooseToUse",
        filterCard(card) {
            return get.itemtype(card) == "card" && card.hasGaintag("hchongshen") && get.color(card) == "red";
        },
        position: "h",
        viewAs: { name: "shan" },
        viewAsFilter(player) {
            if (!player.countCards("h", card => card.hasGaintag("hchongshen") && get.color(card) == "red")) return false;
        },
        prompt: "将本轮得到的红色牌当作【闪】使用",
        check(card) {
            return 7 - get.value(card);
        },
        ai: {
            order: 2,
            respondShan: true,
            skillTagFilter(player, tag, arg) {
                if (arg == "respond" || !player.countCards("h", card => _status.connectMode || (card.hasGaintag("hchongshen") && get.color(card) == "red"))) return false;
            },
            effect: {
                target(card, player, target, current) {
                    if (get.tag(card, "respondShan") && current < 0) return 0.6;
                },
            },
        },
        group: "hchongshen_mark",
        mod: {
            aiValue(player, card, num) {
                if (get.name(card) != "shan" && get.itemtype(card) == "card" && (!card.hasGaintag("hchongshen") || get.color(card) != "red")) return;
                let cards = player.getCards("hs", card => get.name(card) == "shan" || card.hasGaintag("hchongshen"));
                cards.sort((a, b) => (get.name(b) == "shan" ? 1 : 2) - (get.name(a) == "shan" ? 1 : 2));
                const geti = () => {
                    if (cards.includes(card)) return cards.indexOf(card);
                    return cards.length;
                };
                if (get.name(card) == "shan") return Math.min(num, [6, 4, 3][Math.min(geti(), 2)]) * 0.6;
                return Math.max(num, [6.5, 4, 3][Math.min(geti(), 2)]);
            },
            aiUseful() {
                return lib.skill.hchongshen.mod.aiValue.apply(this, arguments);
            },
            // ignoredHandcard(card,player){
            //  if(card.hasGaintag('hchongshen')) return true;
            // },
            // cardDiscardable(card,player,name){
            //  if(name=='phaseDiscard'&&card.hasGaintag('hchongshen')) return false;
            // },
        },
        init(player) {
            if (game.phaseNumber > 0) {
                const hs = player.getCards("h"),
                    history = player.getAllHistory();
                let cards = [];
                for (let i = history.length - 1; i >= 0; i--) {
                    for (const evt of history[i].gain) {
                        cards.addArray(evt.cards);
                    }
                    if (history[i].isRound) break;
                }
                cards = cards.filter(i => hs.includes(i));
                if (cards.length) player.addGaintag(cards, "hchongshen");
            }
        },
        onremove(player) {
            player.removeGaintag("hchongshen");
        },
        subSkill: {
            mark: {
                charlotte: true,
                trigger: { player: "gainBegin", global: "roundStart" },
                filter(event, player) {
                    return event.name == "gain" || game.roundNumber > 1;
                },
                forced: true,
                popup: false,
                content() {
                    if (trigger.name == "gain") trigger.gaintag.add("hchongshen");
                    else player.removeGaintag("hchongshen");
                },
            },
        },
    },
                xinfu_hjianjie: { audio: 3 },
    hjianjie: {
        group: ["hjianjie_use", "hjianjie_die"],
        derivation: ["hjianjie_huoji", "hjianjie_lianhuan", "hjianjie_yeyan"],
        audio: "xinfu_hjianjie",
        trigger: {
            player: "phaseZhunbeiBegin",
        },
        forced: true,
        locked: false,
        filter: function (event, player) {
            return player.phaseNumber <= 1 && game.hasPlayer(current => current != player);
        },
        logAudio: () => ["xinfu_hjianjie1.mp3", "xinfu_hjianjie2.mp3"],
        content: function () {
            "step 0";
            player.chooseTarget("荐杰：选择一名其他角色获得“龙印”", lib.filter.notMe, true).set("ai", target => {
                return get.attitude(get.player(), target);
            });
            "step 1";
            if (result.bool) {
                var target = result.targets[0];
                player.line(target, "fire");
                lib.skill.hjianjie.addMark("huoji", player, target);
                event.target = target;
                game.delayx();
            } else event.finish();
            "step 2";
            if (
                game.hasPlayer(current => {
                    return current != player && current != target;
                })
            ) {
                player
                    .chooseTarget(
                        "荐杰：选择一名其他角色获得“凤印”",
                        function (card, player, target) {
                            return target != player && target != _status.event.getParent().target;
                        },
                        true
                    )
                    .set("ai", target => {
                        return get.attitude(get.player(), target);
                    });
            } else event.finish();
            "step 3";
            if (result.bool) {
                var target = result.targets[0];
                player.line(target, "thunder");
                lib.skill.hjianjie.addMark("lianhuan", player, target);
                game.delayx();
            }
        },
        ai: {
            threaten: 3,
        },
        hasMark: (mark, player, target) => {
            if (!target) return player.getStorage("hjianjie_" + mark).length > 0;
            return target.getStorage("hjianjie_" + mark).includes(player);
        },
        addMark: (mark, player, target) => {
            mark = "hjianjie_" + mark;
            target.addAdditionalSkill(`${mark}_${player.playerid}`, mark);
            target.markAuto(mark, [player]);
            game.log(player, "令", target, "获得了", `#g“${mark == "hjianjie_huoji" ? "龙印" : "凤印"}”`);
        },
        removeMark: (mark, player, target, log) => {
            if (lib.skill.hjianjie.hasMark(mark, player, target, log)) {
                mark = "hjianjie_" + mark;
                target.removeAdditionalSkill(`${mark}_${player.playerid}`);
                target.unmarkAuto(mark, [player]);
                if (log) game.log(target, "移去了", player, "给予的", `#g“${mark == "hjianjie_huoji" ? "龙印" : "凤印"}”`);
                else game.log(player, "移去了", target, "的", `#g“${mark == "hjianjie_huoji" ? "龙印" : "凤印"}”`);
            }
        },
        subSkill: {
            use: {
                audio: "xinfu_hjianjie",
                enable: "phaseUse",
                usable: 1,
                filter: function (event, player) {
                    if (player.phaseNumber <= 1) return false;
                    const skill = lib.skill.hjianjie;
                    return game.hasPlayer(function (current) {
                        return skill.hasMark("huoji", player, current) || skill.hasMark("lianhuan", player, current);
                    });
                },
                filterTarget: function (card, player, target) {
                    if (ui.selected.targets.length == 0) {
                        const skill = lib.skill.hjianjie;
                        return skill.hasMark("huoji", player, target) || skill.hasMark("lianhuan", player, target);
                    }
                    return true;
                },
                logAudio: () => ["xinfu_hjianjie1.mp3", "xinfu_hjianjie2.mp3"],
                selectTarget: 2,
                complexSelect: true,
                complexTarget: true,
                multitarget: true,
                prompt: "移动场上的“龙印”或“凤印”",
                targetprompt: ["失去印", "获得印"],
                content: function () {
                    "step 0";
                    var skill = lib.skill.hjianjie;
                    var bool1 = skill.hasMark("huoji", player, targets[0]),
                        bool2 = skill.hasMark("lianhuan", player, targets[0]);
                    if (bool1 && bool2) {
                        player.chooseControl("龙印", "凤印").set("prompt", "选择要移动的“印”");
                    } else {
                        event._result = { control: bool1 ? "龙印" : "凤印" };
                    }
                    "step 1";
                    var skill = lib.skill.hjianjie,
                        mark = result.control == "龙印" ? "huoji" : "lianhuan";
                    skill.removeMark(mark, player, targets[0]);
                    skill.addMark(mark, player, targets[1]);
                    if (skill.hasMark("huoji", player, targets[1]) && skill.hasMark("lianhuan", player, targets[1])) {
                        game.broadcastAll(function () {
                            if (lib.config.background_speak) game.playAudio("skill", "xinfu_hjianjie3");
                        });
                    }
                    game.delayx();
                },
                ai: {
                    order: 8,
                    result: {
                        target: function (player, target) {
                            if (ui.selected.targets.length == 0) {
                                return get.attitude(player, target) < 0 ? -999 : -3;
                            } else {
                                return target.countCards("h") + 1;
                            }
                        },
                    },
                    expose: 0.4,
                },
            },
            die: {
                audio: "xinfu_hjianjie",
                trigger: { global: "die" },
                filter: function (event, player) {
                    const skill = lib.skill.hjianjie;
                    return skill.hasMark("huoji", player, event.player) || skill.hasMark("lianhuan", player, event.player);
                },
                forced: true,
                logTarget: "player",
                content: function () {
                    "step 0";
                    if (lib.skill.hjianjie.hasMark("huoji", player, trigger.player)) {
                        player.chooseTarget("荐杰：选择一名角色获得“龙印”", true).set("ai", target => {
                            return get.attitude(get.player(), target);
                        });
                    } else event.goto(2);
                    "step 1";
                    if (result.bool) {
                        var target = result.targets[0];
                        player.line(target, "fire");
                        lib.skill.hjianjie.addMark("huoji", player, target);
                        if (lib.skill.hjianjie.hasMark("huoji", player, target) && lib.skill.hjianjie.hasMark("lianhuan", player, target)) {
                            game.broadcastAll(function () {
                                if (lib.config.background_speak) game.playAudio("skill", "xinfu_hjianjie3");
                            });
                        }
                        game.delayx();
                    } else event.finish();
                    "step 2";
                    if (lib.skill.hjianjie.hasMark("lianhuan", player, trigger.player)) {
                        player.chooseTarget("荐杰：选择一名角色获得“凤印”", true).set("ai", target => {
                            return get.attitude(get.player(), target);
                        });
                    } else event.finish();
                    "step 3";
                    if (result.bool) {
                        var target = result.targets[0];
                        player.line(target, "thunder");
                        lib.skill.hjianjie.addMark("lianhuan", player, target);
                        if (lib.skill.hjianjie.hasMark("huoji", player, target) && lib.skill.hjianjie.hasMark("lianhuan", player, target)) {
                            game.broadcastAll(function () {
                                if (lib.config.background_speak) game.playAudio("skill", "xinfu_hjianjie3");
                            });
                        }
                        game.delayx();
                    }
                },
            },
            huoji: {
                marktext: "龙",
                intro: {
                    name: "龙印",
                    content: "<li>出牌阶段限三次。你可以将一张红色牌当作【火攻】使用，且你以此法使用【火攻】的作用效果改为“目标角色随机展示一张手牌A，然后你可以弃置一张与A颜色相同的牌，对目标造成1点火属性伤害”。<br><li>若你同时拥有“凤印”，则你视为拥有技能〖业炎〗。（发动〖业炎〗时，弃置所有“龙印”和“凤印”）",
                },
                inherit: "rehuoji",
                usable: 3,
                charlotte: true,
                viewAsFilter: function (player) {
                    const storage = player.getStorage("hjianjie_huoji");
                    if (
                        !storage.some(source => {
                            return source.isIn() && source.hasSkill("hjianjie");
                        })
                    )
                        return false;
                    return player.hasCard(card => get.color(card) == "red", "she");
                },
                group: ["hjianjie_yeyan", "hjianjie_huoji_effect"],
            },
            huoji_effect: {
                trigger: { player: "huogongBegin" },
                forced: true,
                popup: false,
                charlotte: true,
                filter: function (event, player) {
                    return event.skill == "hjianjie_huoji";
                },
                content: function () {
                    trigger.setContent(lib.skill.olhuoji.huogongContent);
                },
            },
            lianhuan: {
                marktext: "凤",
                intro: {
                    name: "凤印",
                    content: "<li>出牌阶段限三次。你可以将一张♣牌当作【铁索连环】使用或重铸，且你以此法使用【铁索连环】的目标数上限+1。<br><li>若你同时拥有“龙印”，则你视为拥有技能〖业炎〗。（发动〖业炎〗时，弃置所有“龙印”和“凤印”）",
                },
                charlotte: true,
                usable: 3,
                filter: function (event, player) {
                    const storage = player.getStorage("hjianjie_lianhuan");
                    if (
                        !storage.some(source => {
                            return source.isIn() && source.hasSkill("hjianjie");
                        })
                    )
                        return false;
                    if (!player.hasCard(card => get.suit(card) == "club", "she")) return false;
                    return event.type == "phase" || event.filterCard({ name: "tiesuo" }, player, event);
                },
                inherit: "ollianhuan",
                group: ["hjianjie_yeyan", "hjianjie_lianhuan_effect"],
            },
            lianhuan_effect: {
                trigger: { player: "useCard2" },
                filter: function (event, player) {
                    if (event.skill != "hjianjie_lianhuan") return false;
                    var info = get.info(event.card);
                    if (info.allowMultiple == false) return false;
                    if (event.targets && !info.multitarget) {
                        if (
                            game.hasPlayer(current => {
                                return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current);
                            })
                        )
                            return true;
                    }
                    return false;
                },
                charlotte: true,
                forced: true,
                popup: false,
                content: function () {
                    "step 0";
                    player
                        .chooseTarget("是否为" + get.translation(trigger.card) + "额外指定一个目标？", (card, player, target) => {
                            return !_status.event.sourcex.includes(target) && lib.filter.targetEnabled2(_status.event.card, player, target);
                        })
                        .set("sourcex", trigger.targets)
                        .set("ai", function (target) {
                            var player = _status.event.player;
                            return get.effect(target, _status.event.card, player, player);
                        })
                        .set("card", trigger.card);
                    "step 1";
                    if (result.bool) {
                        if (!event.isMine() && !event.isOnline()) game.delayex();
                    } else event.finish();
                    "step 2";
                    if (result.bool) {
                        var targets = result.targets;
                        player.line(targets, "thunder");
                        trigger.targets.addArray(targets);
                        game.log(targets, "也成为了", trigger.card, "的目标");
                    }
                },
            },
            yeyan: {
                inherit: "yeyan",
                filter: function (event, player) {
                    const huoji = player.getStorage("hjianjie_huoji"),
                        lianhuan = player.getStorage("hjianjie_lianhuan");
                    return (
                        huoji.length > 0 &&
                        lianhuan.some(source => {
                            return huoji.includes(source) && source.isIn() && source.hasSkill("hjianjie");
                        })
                    );
                },
                contentBefore: function () {
                    player.awakenSkill("hjianjie_yeyan");
                    var skill = lib.skill.hjianjie;
                    var huoji = player.getStorage("hjianjie_huoji").slice(0),
                        lianhuan = player.getStorage("hjianjie_lianhuan").slice(0);
                    huoji.forEach(source => {
                        skill.removeMark("huoji", source, player, true);
                    });
                    lianhuan.forEach(source => {
                        skill.removeMark("lianhuan", source, player, true);
                    });
                },
            },
        },
    },
    hyinshi: {
        audio: 2,
        trigger: { player: "damageBegin4" },
        forced: true,
        filter: function (event, player) {
            const skill = lib.skill.hjianjie;
            if (skill.hasMark("huoji", player) || skill.hasMark("lianhuan", player)) return false;
            if (!player.hasEmptySlot(2)) return false;
            if (event.hasNature()) return true;
            return get.type(event.card, "trick") == "trick";
        },
        content: function () {
            trigger.cancel();
        },
        ai: {
            notrick: true,
            nofire: true,
            nothunder: true,
            effect: {
                target: function (card, player, target, current) {
                    const skill = lib.skill.hjianjie;
                    if (skill.hasMark("huoji", target) || skill.hasMark("lianhuan", target)) return false;
                    if (player == target && get.subtype(card) == "equip2") {
                        if (get.equipValue(card) <= 8) return 0;
                    }
                    if (!target.hasEmptySlot(2)) return;
                    if (get.tag(card, "natureDamage")) return "zeroplayertarget";
                    if (get.type(card) == "trick" && get.tag(card, "damage")) {
                        return "zeroplayertarget";
                    }
                },
            },
        },
    },
    hchenghao: {
        audio: 2,
        trigger: {
            global: "damageEnd",
        },
        filter: function (event, player) {
            return event.lianhuanable == true && event.player.isIn();
        },
        frequent: true,
        content: function () {
            "step 0";
            event.cards = game.cardsGotoOrdering(
                get.cards(
                    game.countPlayer(function (current) {
                        return current.isLinked();
                    }) + 1
                )
            ).cards;
            if (_status.connectMode)
                game.broadcastAll(function () {
                    _status.noclearcountdown = true;
                });
            event.given_map = {};
            "step 1";
            if (event.cards.length > 1) {
                player.chooseCardButton("称好：请选择要分配的牌", true, event.cards, [1, event.cards.length]).set("ai", function (button) {
                    if (ui.selected.buttons.length == 0) return 1;
                    return 0;
                });
            } else if (event.cards.length == 1) {
                event._result = { links: event.cards.slice(0), bool: true };
            } else {
                event.finish();
            }
            "step 2";
            if (result.bool) {
                event.cards.removeArray(result.links);
                event.togive = result.links.slice(0);
                player
                    .chooseTarget("选择一名角色获得" + get.translation(result.links), true)
                    .set("ai", function (target) {
                        var att = get.attitude(_status.event.player, target);
                        if (_status.event.enemy) {
                            return -att;
                        } else if (att > 0) {
                            return att / (1 + target.countCards("h"));
                        } else {
                            return att / 100;
                        }
                    })
                    .set("enemy", get.value(event.togive[0], player, "raw") < 0);
            }
            "step 3";
            if (result.targets.length) {
                var id = result.targets[0].playerid,
                    map = event.given_map;
                if (!map[id]) map[id] = [];
                map[id].addArray(event.togive);
            }
            if (cards.length > 0) event.goto(1);
            "step 4";
            if (_status.connectMode) {
                game.broadcastAll(function () {
                    delete _status.noclearcountdown;
                    game.stopCountChoose();
                });
            }
            var list = [];
            for (var i in event.given_map) {
                var source = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
                player.line(source, "green");
                list.push([source, event.given_map[i]]);
            }
            game.loseAsync({
                gain_list: list,
                giver: player,
                animate: "draw",
            }).setContent("gaincardMultiple");
        },
    },
            hfengzi: {
        audio: 2,
        trigger: { player: "useCard" },
        direct: true,
        usable: 1,
        filter: function (event, player) {
            if (event.hfengzi_buff || !event.targets.length || !player.isPhaseUsing() || player.hasSkill("hfengzi_buff")) return false;
            var type = get.type(event.card, null, false);
            if (type != "basic" && type != "trick") return false;
            return player.hasCard(function (i) {
                if (_status.connectMode) return true;
                return get.type2(i, player) == type;
            }, "h");
        },
        content: function () {
            "step 0";
            if (player != game.me && !player.isUnderControl() && !player.isOnline()) game.delayx();
            var type = get.type(trigger.card, null, false);
            player
                .chooseToDiscard("h", get.prompt("hfengzi"), "弃置一张" + get.translation(type) + "牌，令" + get.translation(trigger.card) + "结算两次", function (card, player) {
                    return get.type2(card, player) == _status.event.type;
                })
                .set("type", type)
                .set("ai", function (card) {
                    var player = _status.event.player;
                    var trigger = _status.event.getTrigger();
                    if (trigger.card.name == "tiesuo") return 0;
                    var num = 0;
                    for (var i of trigger.targets) num += get.effect(i, trigger.card, player, player);
                    if (num <= 0) return 0;
                    return 7 - get.value(card);
                }).logSkill = "hfengzi";
            "step 1";
            if (result.bool) {
                trigger.effectCount++;
            } else player.storage.counttrigger.hfengzi--;
        },
        /*subSkill:{
            buff:{
                trigger:{global:'useCardToTargeted'},
                forced:true,
                charlotte:true,
                popup:false,
                lastDo:true,
                filter:function(event,player){
                    return (event.parent.hfengzi_buff==player&&event.targets.length==event.parent.triggeredTargets4.length);
                },
                content:function(){
                    trigger.getParent().targets=trigger.getParent().targets.concat(trigger.targets);
                    trigger.getParent().triggeredTargets4=trigger.getParent().triggeredTargets4.concat(trigger.targets);
                },
                onremove:function(player){
                    delete player.storage.counttrigger.olfengji;
                },
            },
        },*/
    },
    hjizhan: {
        audio: 2,
        trigger: { player: "phaseDrawBegin1" },
        filter: function (event, player) {
            return !event.numFixed;
        },
        content: function () {
            "step 0";
            trigger.changeToZero();
            var card = get.cards()[0];
            game.cardsGotoOrdering(card);
            event.cards = [card];
            event.num = get.number(card, false);
            player.showCards(card, get.translation(player) + "发动了【吉占】");
            "step 1";
            var str = get.strNumber(num);
            player
                .chooseControl("大于" + str, "小于" + str, "cancel2")
                .set("prompt", "吉占：猜测下一张牌的点数")
                .set("choice", num < 7 ? 0 : 1)
                .set("ai", () => _status.event.choice);
            "step 2";
            var card = get.cards()[0];
            game.cardsGotoOrdering(card);
            event.cards.push(card);
            var num = get.number(card, false);
            if ((num > event.num && result.index == 0) || (num < event.num && result.index == 1)) {
                event.num = num;
                event.goto(1);
            }
            player.showCards(card);
            "step 3";
            player.gain(cards, "gain2");
        },
    },
    hfusong: {
        audio: 2,
        forceDie: true,
        trigger: { player: "die" },
        skillAnimation: true,
        animationColor: "gray",
        direct: true,
        filter: function (event, player) {
            return game.hasPlayer(function (current) {
                return current.maxHp > player.maxHp;
            });
        },
        content: function () {
            "step 0";
            player
                .chooseTarget(get.prompt("hfusong"), "令一名体力上限大于你的其他角色获得〖丰姿〗或〖吉占〗", function (card, player, target) {
                    return target.maxHp > player.maxHp;
                })
                .set("forceDie", true)
                .set("ai", target => get.attitude(_status.event.player, target));
            "step 1";
            if (result.bool) {
                var target = result.targets[0];
                event.target = target;
                player.logSkill("hfusong", target);
                target
                    .chooseControl("hfengzi", "hjizhan")
                    .set("prompt", "令" + get.translation(target) + "获得其中一个技能")
                    .set("ai", () => (Math.random() > 0.5 ? 0 : 1));
            } else event.finish();
            "step 2";
            target.addSkills(result.control);
        },
    },
            hchishi: {
        audio: 2,
        trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
        filter(event, player) {
            const target = _status.currentPhase;
            if (!target || !target.isIn()) return false;
            const evt = event.getl(target);
            return evt && ["h", "e", "j"].some(pos => (evt[pos + "s"] || []).length > 0 && !target.countCards(pos));
        },
        check(event, player) {
            return get.effect(_status.currentPhase, { name: "draw" }, player, player) > 0;
        },
        usable: 1,
        logTarget: () => _status.currentPhase,
        async content(event, trigger, player) {
            const target = _status.currentPhase;
            await target.draw(2);
            target.addTempSkill("hchishi_effect");
            target.addMark("hchishi_effect", 2, false);
        },
        subSkill: {
            effect: {
                charlotte: true,
                onremove: true,
                markimage: "image/card/handcard.png",
                intro: { content: "手牌上限+#" },
                mod: {
                    maxHandcard(player, num) {
                        return num + player.countMark("hchishi_effect");
                    },
                },
            },
        },
    },
            
            hshixin: {
        audio: 2,
        trigger: { player: "damageBegin4" },
        filter: function (event) {
            return event.hasNature("fire");
        },
        forced: true,
        content: function () {
            trigger.cancel();
        },
        ai: {
            nofire: true,
            effect: {
                target: function (card, player, target, current) {
                    if (get.tag(card, "fireDamage")) return "zeroplayertarget";
                },
            },
        },
    },
            hyingjian: {
        trigger: { player: "phaseZhunbeiBegin" },
        direct: true,
        audio: 2,
        content: function () {
            player.chooseUseTarget("###是否发动【影箭】？###视为使用一张没有距离限制的冰【杀】", {name: "sha",nature: "ice"}, false, "nodistance").logSkill = "hyingjian";
        },
        ai: {
            threaten: function (player, target) {
                return 1.6;
            },
    },
     },           
            
            hyanru: {
        audio: 2,
        enable: "phaseUse",
        filter: function (event, player) {
            if (!player.countCards("h")) return false;
            var num = player.countCards("h") % 2;
            return !player.hasSkill("hyanru_" + num);
        },
        filterCard: function (card, player) {
            if (player.countCards("h") && player.countCards("h") % 2 == 0) return lib.filter.cardDiscardable(card, player);
            return false;
        },
        selectCard: function () {
            var player = _status.event.player;
            if (player.countCards("h") && player.countCards("h") % 2 == 0) return [player.countCards("h") / 2, Infinity];
            return -1;
        },
        prompt: function () {
            var player = _status.event.player;
            return [(player.countCards("h") ? "弃置至少一半的手牌，然后" : "") + "摸三张牌", "摸三张牌，然后弃置至少一半的手牌"][player.countCards("h") % 2];
        },
        check: function (card) {
            var player = _status.event.player;
            if (player.hasSkill("hhezhong") && !(player.hasSkill("hhezhong_0") && player.hasSkill("hhezhong_1"))) {
                if (player.countCards("h") - ui.selected.cards.length > 1) return 1 / (get.value(card) || 0.5);
                return 0;
            }
            if (ui.selected.cards.length < player.countCards("h") / 2) return 5 - get.value(card);
            return 0;
        },
        complexCard: true,
        discard: false,
        lose: false,
        delay: 0,
        content: function () {
            "step 0";
            var bool = player.countCards("h") % 2;
            if (cards) player.discard(cards);
            player.addTempSkill("hyanru_" + bool, "phaseUseAfter");
            player.draw(3);
            if (!bool) event.finish();
            "step 1";
            player.chooseToDiscard("h", "宴如：弃置至少一半手牌", [Math.floor(player.countCards("h") / 2), Infinity], true).set("ai", card => {
                var player = _status.event.player;
                if (player.hasSkill("hhezhong") && !(player.hasSkill("hhezhong_0") && player.hasSkill("hhezhong_1")) && player.countCards("h") - ui.selected.cards.length > 2) return 1 / (get.value(card) || 0.5);
                if (!player.hasSkill("hhezhong") && ui.selected.cards.length < Math.floor(player.countCards("h") / 2)) return 1 / (get.value(card) || 0.5);
                return 0;
            });
        },
        subSkill: {
            0: { charlotte: true },
            1: { charlotte: true },
        },
        ai: {
            order: 3,
            result: { player: 1 },
        },
    },
    hhezhong: {
        audio: 2,
        trigger: {
            player: "loseAfter",
            global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
        },
        filter: function (event, player) {
            if (player.countCards("h") != 1 || typeof get.number(player.getCards("h")[0], player) != "number") return false;
            if (player.hasSkill("hhezhong_0") && player.hasSkill("hhezhong_1")) return false;
            let gain = 0,
                lose = 0;
            if (event.getg) gain = event.getg(player).length;
            if (event.getl) lose = event.getl(player).hs.length;
            return gain != lose;
        },
        prompt2: function (event, player) {
            var str = "展示最后一张手牌并摸一张牌";
            if (!player.hasSkill("hhezhong_0") || !player.hasSkill("hhezhong_0")) {
                str += "，然后令本回合使用点数";
                if (!player.hasSkill("hhezhong_0")) str += "大于";
                if (!player.hasSkill("hhezhong_0") && !player.hasSkill("hhezhong_0")) str += "或";
                if (!player.hasSkill("hhezhong_1")) str += "小于";
                str += get.number(player.getCards("h")[0], player);
                str += "的普通锦囊牌额外结算一次";
            }
            return str;
        },
        frequent: true,
        content: function () {
            "step 0";
            player.showHandcards(get.translation(player) + "发动了【和衷】");
            event.num = get.number(player.getCards("h")[0], player);
            "step 1";
            player.draw();
            "step 2";
            if (player.hasSkill("hhezhong_0")) event._result = { index: 1 };
            else if (player.hasSkill("hhezhong_1")) event._result = { index: 0 };
            else {
                player
                    .chooseControl()
                    .set("choiceList", ["本回合使用点数大于" + num + "的普通锦囊牌额外结算一次", "本回合使用点数小于" + num + "的普通锦囊牌额外结算一次"])
                    .set("ai", () => {
                        var player = _status.event.player;
                        var num = _status.event.player;
                        if (
                            player.getCards("h").reduce(function (num, card) {
                                return num + (get.number(card, player) || 0);
                            }, 0) >
                            num * 2
                        )
                            return 0;
                        return 1;
                    })
                    .set("num", num);
            }
            "step 3";
            var skill = "hhezhong_" + result.index;
            player.addTempSkill(skill);
            player.markAuto(skill, [num]);
        },
        subSkill: {
            0: {
                charlotte: true,
                onremove: true,
                marktext: "＞",
                intro: {
                    markcount: list => {
                        return list.reduce((str, num) => {
                            return str + get.strNumber(num);
                        }, "");
                    },
                    content: "使用的下一张点数大于$的普通锦囊牌额外结算一次",
                },
                audio: "hhezhong",
                trigger: { player: "useCard" },
                filter: function (event, player) {
                    if (get.type(event.card) != "trick") return false;
                    if (!event.targets.length) return false;
                    var num = get.number(event.card, player);
                    return typeof num == "number" && player.getStorage("hhezhong_0").some(numx => num > numx);
                },
                forced: true,
                usable: 1,
                content: function () {
                    player.unmarkSkill("hhezhong_0");
                    trigger.effectCount++;
                    game.log(trigger.card, "额外结算一次");
                },
                ai: {
                    effect: {
                        player_use(card, player, target) {
                            if (card.name == "tiesuo" && (!player.storage.counttrigger || !player.storage.counttrigger.hhezhong_0)) return "zerotarget";
                        },
                    },
                },
            },
            1: {
                charlotte: true,
                onremove: true,
                marktext: "<",
                intro: {
                    markcount: list => {
                        return list.reduce((str, num) => {
                            return str + get.strNumber(num);
                        }, "");
                    },
                    content: "使用的下一张点数小于$的普通锦囊牌额外结算一次",
                },
                audio: "hhezhong",
                trigger: { player: "useCard" },
                filter: function (event, player) {
                    if (get.type(event.card) != "trick") return false;
                    if (!event.targets.length) return false;
                    var num = get.number(event.card, player);
                    return typeof num == "number" && player.getStorage("hhezhong_1").some(numx => num < numx);
                },
                forced: true,
                usable: 1,
                content: function () {
                    player.unmarkSkill("hhezhong_1");
                    trigger.effectCount++;
                    game.log(trigger.card, "额外结算一次");
                },
                ai: {
                    effect: {
                        player_use(card, player, target) {
                            if (card.name == "tiesuo" && (!player.storage.counttrigger || !player.storage.counttrigger.hhezhong_1)) return "zerotarget";
                        },
                    },
                },
            },
        },
    },
            hziruo: {
        audio: 2,
        trigger: { player: "useCard" },
        filter(event, player) {
            if (!event.hziruo || !event.hziruo[player.playerid]) return false;
            return event.hziruo[player.playerid][Boolean(player.storage.hziruo) ? 1 : 0];
        },
        forced: true,
        async content(event, trigger, player) {
            player.changeZhuanhuanji("hziruo");
            await player.draw();
        },
        mark: true,
        marktext: "☯",
        zhuanhuanji: true,
        intro: { content: storage => "当你使用最" + (storage ? "右" : "左") + "侧的卡牌时，你摸一张牌。你以此法摸牌后本回合不能整理手牌。" },
        global: "hziruo_mark",
        mod: {
            aiOrder(player, card, num) {
                if (typeof card == "object") {
                    const cards = player.getCards("h");
                    if (cards.indexOf(card) == (player.storage.hziruo ? cards.length - 1 : 0)) return num + 10;
                }
            },
        },
        group: ["hziruo_gain", "hziruo_sort"],
        subSkill: {
            mark: {
                charlotte: true,
                trigger: { player: "useCardBegin" },
                filter(event, player) {
                    const cards = player.getCards("h");
                    if (!cards.length) return false;
                    return (event.cards || []).some(card => cards[0] == card || cards[cards.length - 1] == card);
                },
                forced: true,
                popup: false,
                content() {
                    const cards = player.getCards("h");
                    if (!trigger.hziruo) trigger.hziruo = {};
                    trigger.hziruo[player.playerid] = [trigger.cards.some(card => cards[0] == card), trigger.cards.some(card => cards[cards.length - 1] == card)];
                },
            },
            gain: {
                trigger: {
                    player: "gainAfter",
                },
                filter(event, player) {
                    if (player.hasSkill("hziruo_ban", null, null, false)) return false;
                    return event.getParent().name == "draw" && event.getParent(2).name == "hziruo";
                },
                forced: true,
                popup: false,
                async content(event, trigger, player) {
                    player.addTempSkill("hziruo_ban");
                },
            },
            ban: {
                charlotte: true,
                mark: true,
                intro: {
                    content: "本回合不能整理手牌",
                },
                ai: { noSortCard: true },
            },
            sort: {
                enable: "chooseToUse",
                filter(event, player) {
                    return player.countCards("h") > 1 && !player.hasSkillTag("noSortCard");
                },
                direct: true,
                lose: false,
                discard: false,
                delay: 0,
                prompt: "整理手牌顺序",
                async content(event, trigger, player) {
                    event.getParent(2).goto(0);
                    if (_status.connectMode || !event.isMine()) {
                        player.tempBanSkill("hziruo_sort", { player: ["useCard1", "useSkillBegin", "chooseToUseEnd"] });
                    }
                    const next = player.chooseToMove("自若：请整理手牌顺序", true);
                    next.set("list", [["手牌", player.getCards("h")]]);
                    next.set("processAI", list => {
                        let player = get.player(),
                            cards = list[0][1].slice(0);
                        cards.sort((a, b) => get.useful(b, player) - get.useful(a, player));
                        if (player.storage.hziruo) cards.reverse();
                        return [cards];
                    });
                    const result = await next.forResult();
                    if (!result || !result.bool) return;
                    let hs = result.moved[0].reverse();
                    game.addVideo("lose", player, [get.cardsInfo(hs), [], [], []]);
                    hs.forEach(i => i.goto(ui.special));
                    player.directgain(hs, false);
                },
                ai: {
                    order: 10,
                    result: { player: 1 },
                },
            },
        },
    },
    hxvfa: {
        audio: 2,
        enable: "phaseUse",
        filter(event, player) {
            return (!player.hasSkill("hxvfa_0") && player.countCards("h")) || (!player.hasSkill("hxvfa_1") && player.getExpansions("hxvfa").length);
        },
        chooseButton: {
            dialog(_, player) {
                let dialog = ui.create.dialog("蓄发：请选择一项", "hidden");
                const list = [
                    ["0", "将至少一半手牌称为“蓄发”置于武将牌上，然后可以将一张牌当作“蓄发”牌中的一张普通锦囊牌使用"],
                    ["1", "移去至少一半“蓄发”牌，然后可以将一张牌当作其中一张普通锦囊牌使用"],
                ].filter(listx => {
                    if (listx[0] == "0") return !player.hasSkill("hxvfa_0") && player.countCards("h");
                    return !player.hasSkill("hxvfa_1") && player.getExpansions("hxvfa").length;
                });
                dialog.add([list, "textbutton"]);
                if (list.length == 1) dialog.direct = true;
                return dialog;
            },
            filter(button, player) {
                if (button.link == "0") return !player.hasSkill("hxvfa_0") && player.countCards("h");
                return !player.hasSkill("hxvfa_1") && player.getExpansions("hxvfa").length;
            },
            check: () => 1 + Math.random(),
            backup: links => get.copy(lib.skill["hxvfa_" + ["put", "remove"][parseInt(links[0])]]),
            prompt(links) {
                if (links[0] == "0") return "###蓄发###将至少一半手牌称为“蓄发”置于武将牌上，然后可以将一张牌当作“蓄发”牌中的一张普通锦囊牌使用";
                return "###蓄发###移去一半“蓄发”牌，然后可以将一张牌当作其中一张普通锦囊牌使用";
            },
        },
        intro: {
            content: "expansion",
            markcount: "expansion",
        },
        onremove(player, skill) {
            const cards = player.getExpansions(skill);
            if (cards.length) player.loseToDiscardpile(cards);
        },
        subSkill: {
            backup: {},
            0: { charlotte: true },
            1: { charlotte: true },
            put: {
                audio: "hxvfa",
                filterCard: true,
                selectCard: () => [Math.ceil(get.event("player").countCards("h") / 2), Infinity],
                position: "h",
                check(card) {
                    const player = get.event("player"),
                        value = player.getUseValue(card, true);
                    if (value > 0) return get.type(card) == "trick" ? 20 + value : 0;
                    return 15 - get.value(card) - get.useful(card);
                },
                lose: false,
                discard: false,
                delay: 0,
                async content(event, trigger, player) {
                    player.addTempSkill("hxvfa_0", "phaseUseAfter");
                    await player.addToExpansion(event.cards, player, "give").set("gaintag", ["hxvfa"]);
                    const cards = player.getExpansions("hxvfa");
                    if (cards.some(card => get.type(card) == "trick" && player.hasCard(cardx => player.hasUseTarget(get.autoViewAs({ name: card.name }, [cardx]), true), "hes"))) {
                        const result = await player
                            .chooseButton(['###蓄发###<div class="text center">是否将一张牌当作一张“蓄发”牌使用？</div>', cards])
                            .set("filterButton", button => {
                                const player = get.event("player"),
                                    card = button.link;
                                return get.type(card) == "trick" && player.hasCard(cardx => player.hasUseTarget(get.autoViewAs({ name: card.name }, [cardx]), true), "hes");
                            })
                            .set("ai", button => {
                                const player = get.event("player"),
                                    card = button.link;
                                return player.getUseValue({ name: card.name, isCard: true }, true);
                            })
                            .forResult();
                        if (result.bool) {
                            const card = result.links[0];
                            game.broadcastAll(function (card) {
                                lib.skill.hxvfa_backupx.viewAs = { name: card.name };
                            }, card);
                            await player
                                .chooseToUse()
                                .set("openskilldialog", "###蓄发###将一张牌当作【" + get.translation(card.name) + "】使用")
                                .set("norestore", true)
                                .set("addCount", false)
                                .set("_backupevent", "hxvfa_backupx")
                                .set("custom", {
                                    add: {},
                                    replace: { window: function () {} },
                                })
                                .backup("hxvfa_backupx");
                        }
                    }
                },
            },
            remove: {
                audio: "hxvfa",
                filterCard: () => false,
                selectCard: -1,
                delay: 0,
                async content(event, trigger, player) {
                    player.addTempSkill("hxvfa_1", "phaseUseAfter");
                    const cards = player.getExpansions("hxvfa"),
                        num = Math.ceil(cards.length / 2);
                    const result = await player
                        .chooseButton(['###蓄发###<div class="text center">请移去至少' + get.cnNumber(num) + "张“蓄发”牌</div>", cards], [num, Infinity], true)
                        .set("ai", button => {
                            const player = get.event("player"),
                                value = player.getUseValue(button.link, true);
                            if (value > 0 && get.type(button.link) == "trick") {
                                if (
                                    !ui.selected.buttons.some(but => {
                                        return get.type(but.link) == "trick" && player.getUseValue(but.link, true) > 0;
                                    })
                                )
                                    return 20 + value;
                                return 0;
                            }
                            return 1 / (get.useful(button.link) || 0.5);
                        })
                        .forResult();
                    if (result.bool) {
                        const cardx = result.links;
                        await player.loseToDiscardpile(cardx);
                        if (cardx.some(card => get.type(card) == "trick" && player.hasCard(cardxx => player.hasUseTarget(get.autoViewAs({ name: card.name }, [cardxx]), true), "hes"))) {
                            const result2 = await player
                                .chooseButton(['###蓄发###<div class="text center">是否将一张牌当作一张移去的“蓄发”牌使用？</div>', cardx])
                                .set("filterButton", button => {
                                    const player = get.event("player"),
                                        card = button.link;
                                    return get.type(card) == "trick" && player.hasCard(cardx => player.hasUseTarget(get.autoViewAs({ name: card.name }, [cardx]), true), "hes");
                                })
                                .set("ai", button => {
                                    const player = get.event("player"),
                                        card = button.link;
                                    return player.getUseValue({ name: card.name, isCard: true }, true);
                                })
                                .forResult();
                            if (result2.bool) {
                                const card = result2.links[0];
                                game.broadcastAll(function (card) {
                                    lib.skill.hxvfa_backupx.viewAs = { name: card.name };
                                }, card);
                                await player
                                    .chooseToUse()
                                    .set("openskilldialog", "###蓄发###将一张牌当作【" + get.translation(card.name) + "】使用")
                                    .set("norestore", true)
                                    .set("addCount", false)
                                    .set("_backupevent", "hxvfa_backupx")
                                    .set("custom", {
                                        add: {},
                                        replace: { window: function () {} },
                                    })
                                    .backup("hxvfa_backupx");
                            }
                        }
                    }
                },
            },
            backupx: {
                filterCard(card) {
                    return get.itemtype(card) == "card";
                },
                position: "hes",
                check(card) {
                    const player = get.event("player");
                    if (player.hasValueTarget(card, true, true)) return 0;
                    if (player.hasSkill("hziruo")) {
                        const cards = player.getCards("h");
                        if (cards.indexOf(card) == (player.storage.hziruo ? cards.length - 1 : 0)) {
                            return 15 - get.value(card);
                        }
                    }
                    return 5 - get.value(card);
                },
                log: false,
                precontent() {
                    delete event.result.skill;
                },
            },
        },
        ai: {
            order: 1,
            result: { player: 1 },
        },
    },
            hmanyi: {
        audio: 2,
        audioname: ["mengyou", "menghuo", "zhurong"],
        trigger: { target: "useCardToBefore" },
        filter: function (event, player) {
            return event.card.name == "nanman";
        },
        forced: true,
        content: function () {
            trigger.cancel();
        },
        ai: {
            effect: {
                target: function (card) {
                    if (card.name == "nanman") return "zeroplayertarget";
                },
            },
        },
        group: "hmanyi_single",
        subSkill: {
            single: {
                trigger: {
                    player: "enterGame",
                    global: "gameDrawAfter",
                },
                filter: function (event, player) {
                    return get.mode() == "single" && _status.mode == "normal";
                },
                direct: true,
                content: function () {
                    player.chooseUseTarget("nanman", get.prompt("hmanyi"), "视为使用一张【南蛮入侵】").logSkill = "hmanyi";
                },
            },
        },
    },
    hmansi: {
        audio: 2,
        group: "hmansi_viewas",
        trigger: { global: "damageEnd" },
        filter: function (event, player) {
            return event.card && event.card.name == "nanman";
        },
        frequent: true,
        content: function () {
            player.draw();
            player.addMark("hmansi", 1, false);
        },
        intro: { content: "已因此技能得到了#张牌" },
    },
    hmansi_viewas: {
        audio: "hmansi",
        position: "h",
        enable: "phaseUse",
        usable: 1,
        filterCard: true,
        selectCard: -1,
        filter: function (event, player) {
            var hs = player.getCards("h");
            if (!hs.length) return false;
            for (var i = 0; i < hs.length; i++) {
                var mod2 = game.checkMod(hs[i], player, "unchanged", "cardEnabled2", player);
                if (mod2 === false) return false;
            }
            return true;
        },
        viewAs: { name: "nanman" },
        ai: {
            order: 0.1,
            nokeep: true,
            skillTagFilter: function (player, tag, arg) {
                if (tag === "nokeep") return (!arg || (arg.card && get.name(arg.card) === "tao")) && player.isPhaseUsing() && !player.getStat("skill").hmansi_viewas && player.hasCard(card => get.name(card) !== "tao", "h");
            },
        },
    },
    hsouying: {
        audio: 2,
        trigger: {
            player: "useCardToPlayered",
            target: "useCardToTargeted",
        },
        direct: true,
        filter: function (event, player, name) {
            if (!player.countCards("he") || player.hasSkill("hsouying2")) return false;
            if (!event.targets || event.targets.length != 1 || event.player == event.target) return false;
            if (event.card.name != "sha" && get.type(event.card) != "trick") return false;
            if (name == "useCardToPlayered") {
                if (!event.cards.filterInD().length) return false;
                var target = event.target;
                return (
                    player
                        .getHistory("useCard", function (evt) {
                            return evt.targets && evt.targets.includes(target);
                        })
                        .indexOf(event.getParent()) > 0
                );
            } else {
                var source = event.player;
                return (
                    source
                        .getHistory("useCard", function (evt) {
                            return evt.targets && evt.targets.includes(player);
                        })
                        .indexOf(event.getParent()) > 0
                );
            }
        },
        content: function () {
            "step 0";
            var next = player.chooseToDiscard("he");
            var prompt;
            if (event.triggername == "useCardToTargeted") {
                event.target = trigger.player;
                prompt = "令" + get.translation(trigger.card) + "对你无效";
                next.set("goon", -get.effect(player, trigger.card, trigger.player, player));
            } else {
                event.target = trigger.targets[0];
                prompt = "弃置一张牌，并获得" + get.translation(trigger.cards.filterInD());
                next.set("goon", get.value(trigger.cards.filterInD()));
            }
            next.set("prompt", get.prompt("hsouying", event.target));
            next.set("prompt2", prompt);
            next.set("ai", function (card) {
                return _status.event.goon - get.value(card);
            });
            next.set("logSkill", ["hsouying", event.target]);
            "step 1";
            if (result.bool) {
                player.addTempSkill("hsouying2");
                if (event.triggername == "useCardToPlayered") player.gain(trigger.cards.filterInD(), "gain2");
                else trigger.excluded.add(player);
            }
        },
        ai: {
            expose: 0.25,
        },
    },
    hsouying2: {},
    hzhanyuan: {
        unique: true,
        audio: 2,
        derivation: "hhmxili",
        skillAnimation: true,
        animationColor: "soil",
        juexingji: true,
        forced: true,
        filter: function (event, player) {
            return player.countMark("hmansi") > 7;
        },
        trigger: { player: "phaseZhunbeiBegin" },
        content: function () {
            "step 0";
            player.awakenSkill("hzhanyuan");
            player.gainMaxHp();
            player.recover();
            "step 1";
            player.chooseTarget("是否失去〖蛮嗣〗，令一名其他男性角色和自己一同获得技能〖系力〗？", function (card, player, target) {
                return target != player && target.hasSex("male");
            }).ai = function (target) {
                return get.attitude(_status.event.player, target);
            };
            "step 2";
            if (result.bool) {
                var target = result.targets[0];
                player.line(target, "fire");
                player.changeSkills(["hhmxili"], ["hmansi"]);
                target.addSkills("hhmxili");
            }
        },
        ai: {
            combo: "hmansi",
        },
    },
    hhmxili: {
        trigger: { global: "damageBegin1" },
        direct: true,
        audio: 2,
        filter: function (event, player) {
            return event.source && event.source != player && event.source == _status.currentPhase && event.source.hasSkill("hhmxili") && !event.player.hasSkill("hhmxili") && player.countCards("he") > 0 && !player.hasSkill("hhmxili2");
        },
        content: function () {
            "step 0";
            player.chooseToDiscard("是否弃置一张牌，令" + get.translation(trigger.source) + "对" + get.translation(trigger.player) + "的伤害+1，且你与其各摸两张牌？", "he").set("logSkill", ["hhmxili", trigger.player]).ai = function (card) {
                return 9 - get.value(card);
            };
            "step 1";
            if (result.bool) {
                game.asyncDraw([trigger.source, player], 2);
                trigger.num++;
                player.addTempSkill("hhmxili2");
            } else event.finish();
            "step 2";
            game.delayx();
        },
    },
    hhmxili2: {},
            hweiyi: {
                audio: 2,
        trigger: { global: "damageEnd" },
        filter: function (event, player) {
            if (player.getStorage("hweiyi").includes(event.player) || !event.player.isIn()) return false;
            return event.player.hp >= player.hp || event.player.isDamaged();
        },
        direct: true,
        content: function () {
            "step 0";
            var list = [];
            if (trigger.player.hp >= player.hp) list.push("失去体力");
            if (trigger.player.hp <= player.hp && trigger.player.isDamaged()) list.push("回复体力");
            list.push("cancel2");
            player
                .chooseControl(list)
                .set("prompt", get.prompt2("hweiyi", trigger.player))
                .set("ai", function () {
                    var player = _status.event.player,
                        target = _status.event.getTrigger().player;
                    var att = get.attitude(player, target),
                        eff = get.recoverEffect(target, player, player);
                    if (target.hp <= player.hp && target.isDamaged() && att > 2 && eff > 0) {
                        if (player == target) {
                            var storage = player.getStorage("hweiyi");
                            if (
                                player.hp >= 2 &&
                                game.hasPlayer(function (current) {
                                    return current.hp == player.hp + 1 && !storage.includes(current) && get.attitude(player, current) < 0;
                                })
                            )
                                return "cancel2";
                        }
                        return "回复体力";
                    }
                    if (target.hp >= player.hp && att < -2 && eff < 0) return "失去体力";
                    return "cancel2";
                });
            "step 1";
            if (result.control != "cancel2") {
                var target = trigger.player;
                player.logSkill("hweiyi", target);
                player.markAuto("hweiyi", [target]);
                target[result.control == "失去体力" ? "loseHp" : "recover"]();
            }
        },
        onremove: true,
        intro: {
            content: "已令$对汝威服",
        },
    },
    hjinzhi: {
        audio: 2,
        enable: ["chooseToUse", "chooseToRespond"],
        hiddenCard: function (player, name) {
            if (get.type(name) == "basic" && lib.inpile.includes(name) && player.countMark("hjinzhi2") < player.countCards("he")) return true;
        },
        filter: function (event, player) {
            if (event.responded || event.hjinzhi || player.countMark("hjinzhi2") >= player.countCards("he")) return false;
            for (var i of lib.inpile) {
                if (get.type(i) == "basic" && event.filterCard({ name: i, isCard: true }, player, event)) return true;
            }
            return false;
        },
        chooseButton: {
            dialog: function (event, player) {
                var list = [];
                for (var i of lib.inpile) {
                    if (get.type(i) == "basic" && event.filterCard({ name: i, isCard: true }, player, event)) {
                        list.push(["基本", "", i]);
                        if (i == "sha") {
                            for (var j of lib.inpile_nature) list.push(["基本", "", "sha", j]);
                        }
                    }
                }
                return ui.create.dialog("锦织", [list, "vcard"], "hidden");
            },
            check: function (button) {
                if (_status.event.getParent().type != "phase") return 1;
                if (button.link[2] == "shan") return 3;
                var player = _status.event.player;
                if (button.link[2] == "jiu") {
                    if (player.getUseValue({ name: "jiu" }) <= 0) return 0;
                    if (player.countCards("h", "sha")) return player.getUseValue({ name: "jiu" });
                }
                return player.getUseValue({ name: button.link[2], nature: button.link[3] }) / 4;
            },
            backup: function (links, player) {
                return {
                    selectCard: player.countMark("hjinzhi2") + 1,
                    filterCard: function (card, player) {
                        if (ui.selected.cards.length) {
                            if (get.color(card) != get.color(ui.selected.cards[0])) return false;
                        }
                        return lib.filter.cardDiscardable.apply(this, arguments);
                    },
                    complexCard: true,
                    viewAs: {
                        name: links[0][2],
                        nature: links[0][3],
                        suit: "none",
                        number: null,
                        isCard: true,
                    },
                    position: "he",
                    ignoreMod: true,
                    check: function (card) {
                        var player = _status.event.player,
                            color = get.color(card, player);
                        if (player.countCards("he", { color: color }) <= player.countMark("hjinzhi2") || (ui.selected.cards.length && get.color(ui.selected.cards[0], player) != color)) return -1;
                        if (
                            lib.skill.hjinzhi_backup.viewAs.name == "jiu" &&
                            !player.countCards("h", function (cardx) {
                                return card != cardx && !ui.selected.cards.includes(cardx) && get.name(cardx, player) == "sha";
                            })
                        )
                            return 0;
                        return Math.min(0.01, 6 - get.value(card));
                    },
                    precontent: function () {
                        player.logSkill("hjinzhi");
                        player.addTempSkill("hjinzhi2", "roundStart");
                        player.addMark("hjinzhi2", 1, false);
                        var cards = event.result.cards;
                        player.discard(cards);
                        player.draw();
                        event.result.card = {
                            name: event.result.card.name,
                            nature: event.result.card.nature,
                            isCard: true,
                        };
                        event.result.cards = [];
                        delete event.result.skill;
                        if (cards.length > 1) {
                            var color = get.color(cards[0], player);
                            for (var i = 1; i < cards.length; i++) {
                                if (get.color(cards[i], player) != color) {
                                    var evt = event.getParent();
                                    evt.set("hjinzhi", true);
                                    evt.goto(0);
                                    return;
                                }
                            }
                        }
                    },
                };
            },
            prompt: function (links, player) {
                var name = links[0][2];
                var nature = links[0][3];
                return "弃置" + get.cnNumber(player.countMark("hjinzhi2") + 1) + "张颜色相同的牌并摸一张牌，然后视为使用" + (get.translation(nature) || "") + get.translation(name);
            },
        },
        ai: {
            order: function (item, player) {
                if (_status.event.type == "phase" && !player.countMark("hjinzhi2") && player.getUseValue({ name: "jiu" }, null, true) > 0 && player.countCards("h", "sha")) return get.order({ name: "jiu" }) + 1;
                return 1;
            },
            respondShan: true,
            respondSha: true,
            skillTagFilter: function (player) {
                if (player.countMark("hjinzhi2") >= player.countCards("he")) return false;
            },
            result: {
                player: function (player) {
                    if (_status.event.dying) return get.attitude(player, _status.event.dying);
                    return 1;
                },
            },
        },
    },
    hjinzhi2: {
        onremove: true,
        intro: {
            content: "本轮已发动过#次",
        },
    },
            hzunwei: {
        audio: "zunwei",
        enable: "phaseUse",
        usable: 1,
        filter(event, player) {
            const storage = player.getStorage("hzunwei");
            return (
                storage.length < 3 &&
                game.hasPlayer(current => {
                    return (player.isDamaged() && current.getHp() > player.getHp() && !storage.includes(2)) || (current.countCards("h") > player.countCards("h") && !storage.includes(0)) || (current.countCards("e") > player.countCards("e") && !storage.includes(1));
                })
            );
        },
        chooseButton: {
            dialog(event, player) {
                const list = ["选择手牌数大于你的一名角色", "选择装备数大于你的一名角色", "选择体力值大于你的一名角色"];
                const choiceList = ui.create.dialog("尊位：请选择一项", "forcebutton", "hidden");
                choiceList.add([
                    list.map((item, i) => {
                        if (player.getStorage("hzunwei").includes(i)) item = `<span style="text-decoration: line-through;">${item}</span>`;
                        return [i, item];
                    }),
                    "textbutton",
                ]);
                return choiceList;
            },
            filter(button) {
                const player = get.player();
                if (player.getStorage("hzunwei").includes(button.link)) return false;
                if (button.link == 2) {
                    if (!player.isDamaged()) return false;
                    return game.hasPlayer(current => {
                        return current.getHp() > player.getHp();
                    });
                }
                if (button.link == 0) {
                    return game.hasPlayer(current => {
                        return current.countCards("h") > player.countCards("h");
                    });
                }
                if (button.link == 1) {
                    return game.hasPlayer(current => {
                        return current.countCards("e") > player.countCards("e");
                    });
                }
            },
            backup(links) {
                const next = get.copy(lib.skill.hzunwei.backups[links[0]]);
                next.audio = "zunwei";
                next.filterCard = function () {
                    return false;
                };
                next.selectCard = -1;
                return next;
            },
            check(button) {
                const player = get.player();
                switch (button.link) {
                    case 2: {
                        const target = game.findPlayer(function (current) {
                            return current.isMaxHp();
                        });
                        return (Math.min(target.hp, player.maxHp) - player.hp) * 2;
                    }
                    case 0: {
                        const target = game.findPlayer(function (current) {
                            return current.isMaxHandcard();
                        });
                        return Math.min(5, target.countCards("h") - player.countCards("h")) * 0.8;
                    }
                    case 1: {
                        const target = game.findPlayer(function (current) {
                            return current.isMaxEquip();
                        });
                        return (target.countCards("e") - player.countCards("e")) * 1.4;
                    }
                }
            },
            prompt(links) {
                return ["选择一名手牌数大于你的其他角色，将手牌数摸至与其相同（至多摸五张）", "选择一名装备区内牌数大于你的其他角色，将其装备区里的牌移至你的装备区，直到你装备数不小于其", "选择一名体力值大于你的其他角色，将体力值回复至与其相同"][links[0]];
            },
        },
        backups: [
            {
                filterTarget(card, player, target) {
                    return target.countCards("h") > player.countCards("h");
                },
                async content(event, trigger, player) {
                    player.draw(Math.min(5, event.target.countCards("h") - player.countCards("h")));
                    if (!player.storage.hzunwei) player.storage.hzunwei = [];
                    player.storage.hzunwei.add(0);
                },
                ai: {
                    order: 10,
                    result: {
                        player: function (player, target) {
                            return Math.min(5, target.countCards("h") - player.countCards("h"));
                        },
                    },
                },
            },
            {
                filterTarget(card, player, target) {
                    return target.countCards("e") > player.countCards("e");
                },
                async content(event, trigger, player) {
                    if (!player.storage.hzunwei) player.storage.hzunwei = [];
                    player.storage.hzunwei.add(1);
                    const target = event.target;
                    do {
                        if (
                            !target.countCards("e", card => {
                                return player.canEquip(card);
                            })
                        )
                            break;
                        const {
                            result: { bool, links },
                        } = await player
                            .chooseButton([`尊位：将${get.translation(target)}的一张装备牌移至你的区域内`, target.getCards("e")], true)
                            .set("filterButton", button => {
                                return get.player().canEquip(button.link);
                            })
                            .set("ai", get.buttonValue);
                        if (bool) {
                            target.$give(links[0], player, false);
                            await player.equip(links[0]);
                        }
                    } while (player.countCards("e") < target.countCards("e"));
                },
                ai: {
                    order: 10,
                    result: {
                        player(player, target) {
                            return target.countCards("e") - player.countCards("e");
                        },
                    },
                },
            },
            {
                filterTarget(card, player, target) {
                    if (player.isHealthy()) return false;
                    return target.hp > player.hp;
                },
                async content(event, trigger, player) {
                    player.recover(event.target.hp - player.hp);
                    if (!player.storage.hzunwei) player.storage.hzunwei = [];
                    player.storage.hzunwei.add(2);
                },
                ai: {
                    order: 10,
                    result: {
                        player: function (player, target) {
                            return Math.min(target.hp, player.maxHp) - player.hp;
                        },
                    },
                },
            },
        ],
        ai: {
            order: 10,
            result: {
                player: 1,
            },
        },
        subSkill: {
            backup: {},
        },
    },
            hpianchong: {
        audio: 2,
        trigger: { player: "phaseDrawBegin1" },
        filter: function (event, player) {
            return !event.numFixed;
        },
        content: function () {
            "step 0";
            trigger.changeToZero();
            var cards = [];
            var card1 = get.cardPile2(function (card) {
                return get.color(card, false) == "red";
            });
            if (card1) cards.push(card1);
            var card2 = get.cardPile2(function (card) {
                return get.color(card, false) == "black";
            });
            if (card2) cards.push(card2);
            if (cards.length) player.gain(cards, "gain2");
            "step 1";
            player
                .chooseControl("red", "black")
                .set("prompt", "偏宠：请选择一种颜色。直至你的下回合开始时，失去该颜色的一张牌后，从牌堆获得另一种颜色的一张牌。")
                .set("ai", function () {
                    var red = 0,
                        black = 0;
                    var player = _status.event.player;
                    var cards = player.getCards("he");
                    for (var i of cards) {
                        var add = 1;
                        var color = get.color(i, player);
                        if (get.position(i) == "e") add = 0.5;
                        else if (get.name(i, player) != "sha" && player.hasValueTarget(i)) add = 1.5;
                        if (color == "red") red += add;
                        else black += add;
                    }
                    if (black > red) return "black";
                    return "red";
                });
            "step 2";
            player.storage.hpianchong2 = result.control;
            player.addTempSkill("hpianchong2", { player: "phaseBeginStart" });
            player.popup(result.control, result.control == "red" ? "fire" : "thunder");
            game.log(player, "声明了", "#y" + get.translation(result.control));
        },
        ai: {
            threaten: 4.8,
        },
    },
    hpianchong2: {
        audio: "hpianchong",
        trigger: {
            player: "loseAfter",
            global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
        },
        forced: true,
        charlotte: true,
        onremove: true,
        filter: function (event, player) {
            var evt = event.getl(player);
            if (!evt || !evt.cards2 || !evt.cards2.length) return false;
            for (var i of evt.cards2) {
                if (get.color(i, player) == player.storage.hpianchong2) return true;
            }
            return false;
        },
        content: function () {
            "step 0";
            var num = trigger.getl(player).cards2.filter(function (card) {
                return get.color(card, player) == player.storage.hpianchong2;
            }).length;
            var cards = [];
            while (num--) {
                var card = get.cardPile2(function (card) {
                    return !cards.includes(card) && get.color(card, false) != player.storage.hpianchong2;
                });
                if (card) cards.push(card);
                else break;
            }
            if (cards.length) player.gain(cards, "gain2");
        },
        mark: true,
        intro: {
            content: "失去一张$牌后，从牌堆中获得一张与此牌颜色不同的牌",
        },
    },

                
            "h_yuejian":{
                trigger:{
                    global:"phaseDiscardBegin",
                },
                audio:"ext:hh_sp3:3",
                filter:function(event,player){
                    return event.player.countUsed()<event.player.maxHp;
                },
                content:function(){
if(trigger.player.countCards('h')>trigger.player.maxHp){
                    trigger.player.addTempSkill('h_yuejian_num');}
else{trigger.player.draw(trigger.player.maxHp-trigger.player.countCards('h'));
trigger.cancel();}
                },
                logTarget:"player",
                check:function(event,player){
                    return get.attitude(player,event.player)>0;
                },
                subSkill:{
                    num:{
                        mod:{
                            maxHandcard:function(player,num){
                                return num+player.maxHp;
                            },
                        },
                        sub:true,
                    },
                },
            },
            "h_wanwei":{
                audio:"ext:hh_sp3:4",
                enable:"chooseToUse",
                filter:function(event,player){
                    if(player.hasSkill('h_wanwei2')||player.hp<1) return false;
                    if(event.type=='dying') return event.dying!=player;
                    if(event.type!='phase') return false;
                    return game.hasPlayer(function(current){
                        return current!=player&&current.isDamaged();
                    });
                },
                filterTarget:function(card,player,target){
                    if(_status.event.type=='dying') return target==_status.event.dying;
                    return player!=target&&target.isDamaged();
                },
                selectTarget:function(){
                    if(_status.event.type=='dying') return -1;
                    return 1;
                },
                content:function(){
                    player.addTempSkill('h_wanwei2','roundStart');
                    target.recover(2);
                    player.loseHp();
                },
                ai:{
                    save:true,
                    skillTagFilter:function(player,tag,target){
                        return player!=target;
                    },
                    expose:0.5,
                    order:6,
                    result:{
                        target:function(player,target){
                            if(_status.event.type!='dying') return 0;
                            if(get.attitude(player,target)<4) return 0;
                            return 1;
                        },
                    },
                },
            },
            "h_wanwei2":{
            },
            "h_sibian":{
                audio:"ext:hh_sp3:2",
                trigger:{
                    player:"phaseDrawBegin1",
                },
                filter:function(event,player){
                    return !event.numFixed;
                },
                content:function(){
                    'step 0'
                    trigger.changeToZero();
                    event.cards=get.cards(4);
                    game.cardsGotoOrdering(event.cards);
                    player.showCards(event.cards);
                    'step 1'
                    cards.sort(function(a,b){
                        return b.number-a.number;
                    });
                    var gains=[];
                    var mx=[cards[0].number,cards[3].number];
                    for(var i=0;i<cards.length;i++){
                        if(mx.contains(cards[i].number)) gains.addArray(cards.splice(i--,1));
                    }
                    player.gain(gains,'gain2');
                    if(cards.length!=2||Math.abs(gains[0].number-gains[1].number)>=game.players.length) event._result={bool:false};
                    else player.chooseTarget('是否令一名手牌数最少的角色获得'+get.translation(cards),function(card,player,target){
                        return target.isMinHandcard();
                    }).ai=function(target){
                        return get.attitude(_status.event.player,target);
                    }
                    'step 2'
                    if(result.bool){
                        var target=result.targets[0];
                        player.line(target);
                        player.addExpose(0.2);
                        target.gain(cards,'gain2');
                    }
                },
            },
            "h_songshu":{
                group:["h_songshu2"],
                audio:"ext:hh_sp3:2",
                trigger:{
                    global:"phaseDrawBegin1",
                },
                logTarget:"player",
                filter:function(event,player){
                    return event.player.hp>player.hp&&player.hp>0&&!event.numFixed&&_status.renku.length>0;
                },
                check:function(event,player){
                    var num=Math.min(5,player.hp,_status.renku.length);
                    if(num<=event.num) return get.attitude(player,event.player)<0;
                    return false;
                },
                content:function(){
                    'step 0'
                    trigger.changeToZero();
                    var num=Math.min(5,player.hp,_status.renku.length);
                    trigger.player.chooseButton(['选择获得'+get.cnNumber(num)+'张牌',_status.renku],true,num);
                    'step 1'
                    if(result.bool){
                        var cards=result.links;
                        _status.renku.removeArray(cards);
                        game.updateRenku();
                        trigger.player.gain(cards,'gain2','fromRenku');
                        trigger.player.addTempSkill('h_songshu_block');
                    }
                },
                init:function(player){
                    player.storage.renku=true;
                },
                subSkill:{
                    block:{
                        mod:{
                            playerEnabled:function(card,player,target){
                                if(player!=target) return false;
                            },
                        },
                        mark:true,
                        intro:{
                            content:"不能对其他角色使用牌",
                        },
                        sub:true,
                    },
                },
            },
            "h_songshu2":{
                audio:"h_songshu",
                trigger:{
                    global:"recoverAfter",
                },
                forced:true,
                content:function(){
                    game.cardsGotoSpecial(get.cards(),'toRenku');
                },
            },
            "h_zhongzuo":{
                audio:"ext:hh_sp3:2",
                trigger:{
                    global:"phaseJieshuBegin",
                },
                direct:true,
                filter:function(event,player){
                    return player.getHistory('damage').length>0||player.getHistory('sourceDamage').length>0;
                },
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt('h_zhongzuo'),'令一名角色摸两张牌。若其已受伤，则你摸一张牌。').set('ai',function(target){
                        if(target.hasSkillTag('nogain')&&target!=_status.currentPhase) return target.isDamaged()?0:1;
                        var att=get.attitude(_status.event.player,target);
                        if(target.isDamaged()) att=att*1.2;
                        return att;
                    });
                    'step 1'
                    if(result.bool){
                        var target=result.targets[0];
                        player.logSkill('h_zhongzuo',target);
                        target.draw(2);
                        if(target.isDamaged()) player.draw();
                    }
                },
            },
            "h_wanlan":{
                audio:"ext:hh_sp3:2",
                trigger:{
                    global:"dying",
                },
                check:function(event,player){
                    if(get.attitude(player,event.player)<4) return false;
                    if(player.countCards('h',function(card){
                        var mod2=game.checkMod(card,player,'unchanged','cardEnabled2',player);
                        if(mod2!='unchanged') return mod2;
                        var mod=game.checkMod(card,player,event.player,'unchanged','cardSavable',player);
                        if(mod!='unchanged') return mod;
                        var savable=get.info(card).savable;
                        if(typeof savable=='function') savable=savable(card,player,event.player);
                        return savable;
                    })>=1-event.player.hp) return false;
                    if(event.player==player||event.player==get.zhu(player)) return true;
                    if(_status.currentPhase&&get.damageEffect(_status.currentPhase,player,player)<0) return false;
                    return !player.hasUnknown();
                },
                limited:true,
                unique:true,
                filter:function(event,player){
                    return event.player.hp<=0;
                },
                skillAnimation:true,
                animationColor:"thunder",
                logTarget:"player",
                content:function(){
                    'step 0'
                    player.awakenSkill('h_wanlan');
                    var hs=player.getCards('h')
                    if(hs.length) player.discard(hs);
                    'step 1'
                    var num=1-trigger.player.hp;
                    if(num) trigger.player.recover(num);
                    'step 2'
                    if(_status.currentPhase&&_status.currentPhase.isAlive()){
                        var next=_status.currentPhase.damage();
                        event.next.remove(next);
                        trigger.after.push(next);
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
            "h_tongqu":{
                audio:"ext:hh_sp3:2",
                trigger:{
                    global:["gameDrawAfter","dying","phaseDrawBegin2"],
                    player:["enterGame","phaseZhunbeiBegin"],
                },
                direct:true,
                filter:function(event,player){
                    if(event.name=='phaseDraw') return event.player.hasMark('h_tongqu');
                    if(event.name=='dying') return event.player.hasMark('h_tongqu');
                    if(event.name=='phaseZhunbei') return game.hasPlayer(function(current){
                        return !current.hasMark('h_tongqu');
                    });
                    return !player.hasMark('h_tongqu');
                },
                content:function(){
                    'step 0'
                    if(trigger.name=='phaseDraw'){
                        player.logSkill('h_tongqu',trigger.player);
                        trigger.player.draw('nodelay');
                        trigger.player.addTempSkill('h_tongqu2','phaseDrawAfter');
                        event.finish();
                    }
                    else if(trigger.name=='dying'){
                        player.logSkill('h_tongqu',trigger.player);
                        trigger.player.removeMark('h_tongqu',1);
                        event.finish();
                    }
                    else if(trigger.name=='phaseZhunbei'){
                        player.chooseTarget(get.prompt2('h_tongqu'),function(card,player,target){
                            return !target.hasMark('h_tongqu');
                        }).set('ai',function(target){
                            if(_status.event.player.hp<3) return 0;
                            return get.attitude(_status.event.player,target);
                        });
                    }
                    else{
                        player.logSkill('h_tongqu');
                        player.addMark('h_tongqu',1);
                        event.finish();
                    }
                    'step 1'
                    if(result.bool){
                        var target=result.targets[0];
                        player.loseHp();
                        player.logSkill('h_tongqu',target);
                        target.addMark('h_tongqu',1);
                    }
                },
                marktext:"渠",
                intro:{
                    content:"mark",
                    "name2":"渠",
                },
            },
            "h_tongqu2":{
                trigger:{
                    player:"phaseDrawEnd",
                },
                forced:true,
                silent:true,
                filter:function(event,player){
                    var bool=game.hasPlayer(function(current){
                        return current!=player&&current.hasMark('h_tongqu');
                    });
                    return player.countCards('he',function(card){
                        if(bool) return true;
                        return lib.filter.cardDiscardable(card,player);
                    })>0;
                },
                content:function(){
                    'step 0'
                    player.chooseCardTarget({
                        forced:true,
                        position:'he',
                        filterCard:true,
                        filterTarget:function(card,player,target){
                            return player!=target&&target.hasMark('h_tongqu');
                        },
                        selectTarget:function(){
                            if(ui.selected.cards.length&&!lib.filter.cardDiscardable(ui.selected.cards[0],_status.event.player)) return [1,1];
                            return [0,1];
                        },
                        prompt:'弃置一张牌，或将一张牌交给一名有“渠”的其他角色',
                        ai1:function(card){
                            var player=_status.event.player;
                            if(get.name(card)=='du') return 20;
                            if(get.position(card)=='e'&&get.value(card)<=0) return 14;
                            if(get.position(card)=='h'&&game.hasPlayer(function(current){
                                return current!=player&&current.hasMark('h_tongqu')&&get.attitude(player,current)>0&&current.getUseValue(card)>player.getUseValue(card)&&current.getUseValue(card)>player.getUseValue(card);
                            })) return 12;
                            if(game.hasPlayer(function(current){
                                return current!=player&&current.hasMark('h_tongqu')&&get.attitude(player,current)>0;
                            })){
                                if(card.name=='wuxie') return 11;
                                if(card.name=='shan'&&player.countCards('h','shan')>1) return 9
                            }
                            return 6/Math.max(1,get.value(card));
                        },
                        ai2:function(target){
                            var player=_status.event.player;
                            var card=ui.selected.cards[0];
                            var att=get.attitude(player,target);
                            if(card.name=='du') return -6*att;
                            if(att>0){
                                if(get.position(card)=='h'&&target.getUseValue(card)>player.getUseValue(card)) return 4*att;
                                if(target.hasUseTarget(card)) return 2*att;
                                return 1.2*att;
                            }
                            return 0;
                        },
                    });
                    'step 1'
                    if(result.bool){
                        if(result.targets.length){
                            event.target=result.targets[0];
                            event.target.gain(result.cards,player,'giveAuto');
                            event.card=result.cards[0];
                        }
                        else{
                            player.discard(result.cards);
                            event.finish();
                        }
                    }
                    'step 2'
                    if(target.getCards('h').contains(card)&&get.type(card)=='equip'){
                        target.chooseUseTarget(card,true);
                    }
                },
                popup:false,
            },
        },
        translate:{
            "h_yuejian":"约俭",
            "h_yuejian_info":"一名角色的弃牌阶段开始时，若其本回合内使用过的牌数小于X且手牌数大于X，则你可以令其本回合的手牌上限+X，若其本回合内使用过的牌数小于X且手牌数小于X，则你可以令其把手牌数补到X并跳过弃牌阶段。(X为其的体力上限)",
            "h_wanwei":"挽危",
            "h_wanwei2":"挽危",
            "h_wanwei_info":"每轮累计限一次。①出牌阶段，你可选择一名其他角色。②当有其他角色处于濒死状态时。你可令该角色回复2点体力，然后你失去1点体力。",
            "h_sibian":"思辩",
            "h_sibian_info":"摸牌阶段，你可以放弃摸牌，改为亮出牌堆顶的四张牌，然后获得其中所有点数最大与点数最小的牌。若获得的牌是两张且点数之差小于存活人数，则你可以将剩余的牌交给手牌数最少的角色。",
            "h_songshu":"颂蜀",
            "h_songshu_info":"锁定技，当有角色回复体力后，你将牌堆顶的一张牌置入仁库；其他角色的摸牌阶段开始时，若其体力值大于你且仁库内有牌，则你可以令其放弃摸牌。其改为获得X张仁（X为你的体力值且至多为5），且本回合内不能使用牌指定其他角色为目标。",
            "h_songshu2":"颂蜀",
            "h_tongqu":"通渠",
            "h_tongqu_info":"游戏开始时，你拥有一个“渠”标记。准备阶段，你可以失去1点体力令一名没有“渠”标记的角色获得“渠”标记。有“渠”的角色摸牌阶段额外摸一张牌，然后将一张牌交给其他有“渠”的角色或弃置。若以此法给出的是装备牌则使用之。当有“渠”的角色进入濒死状态时，移除其“渠”标记。",
            "h_zhongzuo":"忠佐",
            "h_zhongzuo_info":"一名角色的结束阶段开始时，若你于此回合内造成或受到过伤害，则你可以令一名角色摸两张牌。若该角色已受伤，则你摸一张牌。",
            "h_wanlan":"挽澜",
            "h_wanlan_info":"限定技，当一名角色进入濒死状态时，你可以弃置所有手牌并令其回复体力至1点，然后对当前回合角色造成1点伤害。",
            hchishi: "持室",
    hchishi_info: "每回合限一次，当前回合角色失去其一个区域内的最后一张牌后，你可以令其摸两张牌且本回合手牌上限+2。",
    hshixin: "释衅",
    hshixin_info: "锁定技，当你受到火属性伤害时，你防止此伤害。",
    hyingjian: "影箭",
    hyingjian_info: "准备阶段开始时，你可以视为使用一张无距离限制的冰【杀】。",
    hzunwei: "尊位",
    hzunwei_info: "出牌阶段限一次。你可以选择一名其他角色并选择执行一项，然后移除该选项：1.将手牌数摸至与该角色相同（最多摸五张）；2.将其装备牌移至你的装备区，直到你装备区的牌数不少于其；3.将体力值回复至与该角色相同。",
    hpianchong: "偏宠",
    hpianchong2: "偏宠",
    hpianchong_info: "摸牌阶段开始时，你可放弃摸牌。若如此做，你从牌堆中获得一张红色牌和一张黑色牌。然后你选择一种颜色。你的下回合开始前，当你失去该颜色的一张牌后，你从牌堆中获得另一种颜色的一张牌。",
        hweiyi: "威仪",
    hweiyi_info: "每名角色限一次。当有角色受到伤害后，你可选择：①若其体力值不小于你，则其失去1点体力。②若其体力值不大于你且其已受伤，则其回复1点体力。",
    hjinzhi: "锦织",
    hjinzhi2: "锦织",
    hjinzhi_info: "当你需要使用或打出一张基本牌时，你可弃置X+1张颜色相同的牌并摸一张牌，然后视为你使用或打出了此牌。（X为你于本轮内发动此技能的次数）",
    hmanyi: "蛮裔",
    hmanyi_info: "锁定技，【南蛮入侵】对你无效。",
    hmanyi_info_single_normal: "锁定技，【南蛮入侵】对你无效。当你登场时，你可以视为使用一张【南蛮入侵】。",
    hmansi_viewas: "蛮嗣",
    hmansi: "蛮嗣",
    hmansi_info: "出牌阶段限一次，你可以将所有手牌当做【南蛮入侵】使用；当有角色受到【南蛮入侵】的伤害后，你摸一张牌。",
    hsouying: "薮影",
    hsouying_info: "每回合限一次，当你对其他角色（或其他角色对你）使用【杀】或普通锦囊牌指定唯一目标后，若此牌不是本回合你对其（或其对你）使用的第一张【杀】或普通锦囊牌，你可以弃置一张牌，获得此牌对应的所有实体牌（或令此牌对你无效）。",
    hzhanyuan: "战缘",
    hzhanyuan_info: "觉醒技，准备阶段，若你已因蛮嗣累计获得超过七张牌，你加1点体力上限并回复1点体力，并可以选择一名男性角色，你与其获得技能〖系力〗，然后你失去技能〖蛮嗣〗。",
    hhmxili: "系力",
    hhmxili_info: "每回合限一次，你的回合外，当其他拥有【系力】技能的角色在其回合内对没有【系力】技能的角色造成伤害时，你可以弃置一张牌，令此伤害+1，然后你与其各摸两张牌。",
        hziruo: "自若",
    hziruo_info: "转换技，锁定技。①当你使用最{阴：左；阳：右}侧的手牌时，你摸一张牌。②你以此法摸牌后本回合不能整理手牌。",
    hxvfa: "蓄发",
    hxvfa_info: "出牌阶段各限一次，你可以：①将至少一半手牌称为“蓄发”置于武将牌上，然后你可以将一张牌当作“蓄发”牌中的一张普通锦囊牌使用；②移去至少一半“蓄发”牌，然后你可以将一张牌当作其中一张普通锦囊牌使用。",
    hyanru: "宴如",
    hyanru_info: "出牌阶段各限一次，若你的手牌数为：①奇数，你可以摸三张牌，然后弃置至少一半手牌（向下取整）；②偶数，你可以弃置至少一半手牌，然后摸三张牌。",
    hhezhong: "和衷",
    hhezhong_info: "每回合每项限一次，当你的手牌数变为1后，你可以展示唯一手牌并摸一张牌，然后你选择一项：①本回合使用的下一张点数大于此牌的点数的普通锦囊牌额外结算一次；②本回合使用的下一张点数小于此牌的点数的普通锦囊牌额外结算一次。",
    hfengzi: "丰姿",
    hfengzi_info: "出牌阶段限一次。当你使用有目标的基本牌或普通锦囊牌时，你可弃置一张与此牌类型相同的牌，然后令此牌结算两次。",
    hjizhan: "吉占",
    hjizhan_info: "摸牌阶段开始时，你可以放弃摸牌。你亮出牌堆顶的一张牌，并猜测牌堆顶的下一张牌点数大于或小于此牌。若你猜对，你可继续重复此流程。然后你获得以此法展示的所有牌。",
    hfusong: "赋颂",
    hfusong_info: "当你死亡时，你可以选择一名体力上限大于你的其他角色。其选择获得〖吉占〗或〖丰姿〗。",
    xinfu_hjianjie: "荐杰",
    hjianjie: "荐杰",
    hjianjie_info: "①你的第一个准备阶段开始时，你令一名其他角色获得“龙印”，然后令另一名其他角色获得“凤印”。②出牌阶段限一次。若当前回合不是你的第一个回合，则你可以移动场上的“龙印”或“凤印”。③拥有“龙印”或“凤印”的其他角色死亡时，你转移该角色的“龙印”和“凤印”。④拥有“龙印”/“凤印”的角色视为拥有〖火计〗/〖连环〗，且同时拥有这两种标记的角色视为拥有〖业炎〗。",
    hjianjie_huoji: "火计",
    hjianjie_huoji_effect: "火计",
    hjianjie_huoji_info: "出牌阶段限三次。你可以将一张红色牌当作【火攻】使用，且你以此法使用【火攻】的作用效果改为“目标角色随机展示一张手牌A，然后你可以弃置一张与A颜色相同的牌，对目标造成1点火属性伤害”。",
    hjianjie_lianhuan: "连环",
    hjianjie_lianhuan_effect: "连环",
    hjianjie_lianhuan_info: "出牌阶段限三次。你可以将一张♣牌当作【铁索连环】使用或重铸，且你以此法使用【铁索连环】的目标数上限+1。",
    hjianjie_yeyan: "业炎",
    hjianjie_yeyan_info: "限定技。出牌阶段，你可以移去你所有的“龙印”和“凤印”，对一至三名角色造成至多共3点火焰伤害（你可以任意分配每名目标角色受到的伤害点数），若你将对一名角色分配2点或更多的火焰伤害，你须先弃置四张不同花色的手牌再失去3点体力。",
    hyinshi: "隐士",
    hyinshi_info: "锁定技，若你没有“龙印”和“凤印”且防具栏为空，则当你受到属性伤害或锦囊牌造成的伤害时，防止此伤害。",
    hchenghao: "称好",
    hchenghao_info: "当一名角色受到属性伤害后，若其存活且其武将牌横置且是伤害传导的起点，则你可以观看牌堆顶的X张牌并分配给任意角色。（X为横置的角色数量且包含该角色）",
    hjianjie_faq: "关于龙凤印",
    hjianjie_faq_info: "龙印效果：视为拥有〖火计〗。凤印效果：视为拥有〖连环〗。（均一回合限使用三次） 龙凤印齐全：视为拥有〖业炎〗，〖业炎〗发动后移除龙凤印。",
    hqingyuan: "轻缘",
    hqingyuan_info: "锁定技。①游戏开始时，或当你于本局游戏首次受到伤害后，你选择一名未以此法选择过的其他角色。②每回合限一次，你发动〖轻缘①〗选择过的角色得到牌后，你随机获得其中一名角色的随机一张手牌。",
    hchongshen: "重身",
    hchongshen_info: "你可以将本轮得到的红色手牌当作【闪】使用。",
        hyirong: "移荣",
    hyirong_info: "出牌阶段限两次。若你的手牌数：小于X，则你可以将手牌摸至X张，然后X-1；大于X，则你可以将手牌弃置至X张，然后X+1。（X为你的手牌上限）",
    hguixiang: "贵相",
    hguixiang_info: "锁定技。你的非出牌阶段开始前，若此阶段即将成为你本回合内的第X个阶段（X为你的手牌上限），则你终止此阶段，改为进行一个出牌阶段。",
    hmuyin: "穆荫",
    hmuyin_info: "回合开始时，如果你的手牌上限不为全场最多的角色，可以选择让你的手牌上限+1，然后你从牌堆中获得一张红桃基本牌。",
        hhuamu: "化木",
    hhuamu_info: "当你使用手牌后，若此牌和本回合内上一张被使用的牌颜色不同，则你可以将此牌对应的所有{位于处理区或装备区}的实体牌置于你的武将牌上。这些牌中的黑色牌称为“灵杉”，红色牌称为“玉树”。",
    hqianmeng: "前盟",
    hqianmeng_info: "锁定技。当有牌移动事件结算结束后，若有角色的“灵杉”和“玉树”数量发生了变化，且二者数量相等或有一项为0，则你摸一张牌。",
    hliangyuan: "良缘",
    hliangyuan_info: "每轮每项各限一次。你可以将场上所有的“灵杉”/“玉树”置于处理区，然后将这些牌当做【酒】/【桃】使用。",
    hjisi: "羁肆",
    hjisi_info: "限定技。准备阶段，你可以令一名其他角色获得你武将牌上的一个已发动过的其他技能。然后你弃置所有手牌，并视为对其使用一张【杀】（无距离关系的限制）。",
    hsiqi: "思泣",
    hsiqi_info: "你的红色牌进入弃牌堆时，将之置于牌堆底。当你受到伤害后，你可以亮出牌堆底至多三张连续的红色牌，使用其中【桃】、【无中生有】与装备牌（可指定其他角色为目标），然后你摸剩余不可使用的牌数张牌。",
    hqiaozhi: "巧织",
    hqiaozhi_info: "出牌阶段，你可以弃置一张牌并亮出牌堆顶的两张牌，然后获得其中一张，此技能失效直到你失去以此法获得的牌。",
    hlvqiwu: "绮舞",
    hlvqiwu_info: "出牌阶段限一次，你可以弃置任意张牌，视为使用一张无距离次数限制的【杀】并令目标角色弃置X张牌（X为你弃置牌包含的花色数）。若你与其因此弃置的牌：包含【闪】，你获得其中的【闪】且这些牌本回合不计入手牌上限；不包含【闪】，此【杀】不可被响应。",
    hzhuangrong: "妆戎",
    hzhuangrong_info: `①锁定技，回合开始时，将${get.poptip("shufazijinguan")}${get.poptip("linglongshimandai")}${get.poptip("hongmianbaihuapao")}${get.poptip("wushuangfangtianji")}中的随机一件装备从游戏外置入你的对应空置装备栏。②每局游戏限一次，每回合结束时，若你发动过至少两次这些装备的效果，你增加1点体力上限并回复1点体力。`,
    hluochong: "落宠",
    hluochong_info: "准备阶段开始时/当你于一回合内首次受到伤害后，你可选择本轮内未选择过的一项（每名角色每轮限选一次）：⒈令一名角色回复1点体力。⒉令一名角色失去1点体力。⒊令一名角色弃置两张牌。⒋令一名角色摸两张牌。",
    haichen: "哀尘",
    haichen_info: "锁定技。当你进入濒死状态时，若〖落宠〗中的剩余选项数大于1，则你选择移去〖落宠〗中的一个选项。",    
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_zhangwen.jpg","h_bianfuren.jpg","h_jiakui.jpg"],"card":[],"skill":[]}}})