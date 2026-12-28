game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_将5",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_sunxiu":["male","wu",3,["h_yanzhu","h_xingxue","h_zhaofu"],[]],
            "h_caoxiu":["male","wei",4,["h_qingxi","h_qianju"],[]],
            "h_guotufengji":["male","qun",3,["h_jigong","h_shifei"],[]],
            "h_zhangyi":["male","shu",4,["h_wurong","h_shizhi"],[]],
            "h_quancong":["male","wu",4,["h_yaoming"],[]],
            "h_gongsunyuan":["male","qun",4,["h_huaiyi"],[]],
            "h_xiahoushi":["female","shu",3,["h_qiaoshi","h_yanyu"],[]],
            "h_zhongyao":["male","wei",3,["hhuomo","hzuoding"],[]],
            "h_zhuzhi":["male","wu",4,["hanguo"],[]],
            h_caorui: ["male", "wei", 3, ["hhuituo", "hmingjian", "hxingshuai"], ["zhu"]],
        },
        translate:{
            "h_sunxiu":"孙休",
            "h_caoxiu":"曹休",
            "h_guotufengji":"郭图逢纪",
            "h_zhangyi":"张嶷",
            "h_quancong":"全琮",
            "h_gongsunyuan":"公孙渊",
            "h_xiahoushi":"夏侯氏",
            h_zhongyao: "钟繇",
            h_zhuzhi: "朱治",
            h_caorui: "曹叡",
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
            hhuituo: {
        audio: 2,
        trigger: { player: "damageEnd" },
        direct: true,
        content: function () {
            "step 0";
            var forced = event.forced === undefined ? false : event.forced;
            var info = get.skillInfoTranslation("hhuituo", player);
            var str = `###${forced ? "恢拓：请选择一名角色" : get.prompt("hhuituo")}###令一名角色判定。若结果为红色，其回复1点体力；若结果为黑色，其摸${get.cnNumber(trigger.num)}张牌`;
            player.chooseTarget(str, event.forced).set("ai", function (target) {
                var player = _status.event.player;
                if (get.attitude(player, target) > 0) {
                    return get.recoverEffect(target, player, player) + 1;
                }
                return 0;
            });
            "step 1";
            if (result.bool) {
                player.logSkill("hhuituo", result.targets);
                var target = result.targets[0];
                event.target = target;
                target.judge(function (card) {
                    if (target.hp == target.maxHp) {
                        if (get.color(card) == "red") return -1;
                    }
                    if (get.color(card) == "red") return 1;
                    return 0;
                });
            } else {
                event.finish();
            }
            "step 2";
            switch (result.color) {
                case "red":
                    if (event.target.hp < event.target.maxHp) event.target.recover();
                    break;
            
                case "black":
                    event.target.draw(trigger.num);
                    break;
                    
                default:
                    break;
            }
        },
        ai: {
            maixie: true,
            maixie_hp: true,
        },
    },
            hhmingjian: {
        audio: 2,
        enable: "phaseUse",
        usable: 1,
        filterTarget: function (card, player, target) {
            return player != target;
        },
        filter: function (event, player) {
            return player.countCards("h") > 0;
        },
        filterCard: true,
        selectCard: -1,
        discard: false,
        lose: false,
        delay: false,
        content: function () {
            player.give(cards, target);
            target.addTempSkill("hhmingjian2", { player: "phaseAfter" });
            target.storage.hhmingjian2++;
            target.updateMarks("hhmingjian2");
        },
        ai: {
            order: 1,
            result: {
                target: function (player, target) {
                    if (target.hasSkillTag("nogain")) return 0;
                    if (player.countCards("h") == player.countCards("h", "du")) return -1;
                    if (target.hasJudge("lebu")) return 0;
                    if (get.attitude(player, target) > 3) {
                        var basis = get.threaten(target);
                        if (
                            player == get.zhu(player) &&
                            player.hp <= 2 &&
                            player.countCards("h", "shan") &&
                            !game.hasPlayer(function (current) {
                                return get.attitude(current, player) > 3 && current.countCards("h", "tao") > 0;
                            })
                        )
                            return 0;
                        if (target.countCards("h") + player.countCards("h") > target.hp + 2) return basis * 0.8;
                        return basis;
                    }
                    return 0;
                },
            },
        },
    },
    hhmingjian2: {
        charlotte: true,
        mark: true,
        intro: {
            content: "手牌上限+#，出杀次数+#",
        },
        init: function (player, skill) {
            if (!player.storage[skill]) player.storage[skill] = 0;
        },
        onremove: true,
        mod: {
            maxHandcard: function (player, num) {
                return num + player.storage.hhmingjian2;
            },
            cardUsable: function (card, player, num) {
                if (card.name == "sha") return num + player.storage.hhmingjian2;
            },
        },
    },
            hmingjian: {
                audio: 2,
        inherit: "mingjian",
        content: function () {
            player.give(cards, target);
            target.addTempSkill("hmingjian_buff", { player: "phaseAfter" });
            if (!target.storage.hmingjian_buff) target.storage.hmingjian_buff = [];
            target.storage.hmingjian_buff.push(player);
            target.markSkill("hmingjian_buff");
        },
        subSkill: {
            buff: {
                charlotte: true,
                mark: true,
                marktext: "鉴",
                intro: {
                    content: (storage, player) => {
                        const num = storage.length;
                        return `<li>被${get.translation(storage.toUniqued())}鉴识<li>手牌上限+${num}，出杀次数+${num}`;
                    },
                },
                onremove: true,
                trigger: {
                    source: "damageSource",
                },
                filter: function (event, player) {
                    if (_status.currentPhase != player) return false;
                    return player.getHistory("sourceDamage").indexOf(event) == 0 && player.getStorage("hmingjian_buff").some(i => i.isIn());
                },
                direct: true,
                content: function* (event, map) {
                    const player = map.player;
                    const masters = player
                        .getStorage("hmingjian_buff")
                        .filter(i => i.isIn())
                        .toUniqued()
                        .sortBySeat(_status.currentPhase);
                    while (masters.length) {
                        const master = masters.shift();
                        if (!master.isIn()) continue;
                        const next = game.createEvent("hhuituo");
                        next.setContent(lib.skill.hhuituo.content);
                        next.player = master;
                        next.forced = true;
                        next._trigger = map.trigger;
                        yield next;
                    }
                },
                mod: {
                    maxHandcard: function (player, num) {
                        return num + player.getStorage("hmingjian_buff").length;
                    },
                    cardUsable: function (card, player, num) {
                        if (card.name == "sha") return num + player.getStorage("hmingjian_buff").length;
                    },
                },
            },
        },
    },
    hxingshuai: {
        audio: 2,
        skillAnimation: true,
        animationColor: "thunder",
        trigger: { player: "dying" },
        zhuSkill: true,
        filter: function (event, player) {
            if (player.hp > 0) return false;
            if (!player.hasZhuSkill("hxingshuai")) return false;
            return game.hasPlayer(function (current) {
                return current != player && current.group == "wei";
            });
        },
        limited: true,
        mark: true,
        content: function () {
            "step 0";
            player.awakenSkill("hxingshuai");
            var targets = game.filterPlayer();
            targets.sortBySeat(_status.currentPhase);
            targets.remove(player);
            event.targets = targets;
            event.damages = [];
            player.addSkill("hxingshuai_restore");
            "step 1";
            if (event.targets.length) {
                var current = event.targets.shift();
                if (current.group == "wei") {
                    current
                        .chooseBool("是否令" + get.translation(player) + "回复1点体力？")
                        .set("ai", function () {
                            return get.attitude(_status.event.player, _status.event.target) > 2;
                        })
                        .set("target", player);
                    event.current = current;
                } else {
                    event.redo();
                }
            } else {
                event.goto(3);
            }
            "step 2";
            if (result.bool) {
                event.damages.push(event.current);
                event.current.line(player, "green");
                game.log(event.current, "令", player, "回复1点体力");
                player.recover();
            }
            if (event.targets.length) {
                event.goto(1);
            }
            "step 3";
            if (event.damages.length) {
                var next = game.createEvent("hxingshuai_next");
                event.next.remove(next);
                trigger.after.push(next);
                next.targets = event.damages;
                next.setContent(function () {
                    targets.shift().damage();
                    if (targets.length) event.redo();
                });
            }
        },
        subSkill: {
            restore: {
                trigger: {
                    global: "dieAfter",
                },
                charlotte: true,
                forced: true,
                filter: function (event, player) {
                    return event.source && event.source.isIn() && event.source.hasSkill("hmingjian_buff");
                },
                content: function () {
                    player.restoreSkill("hxingshuai");
                    game.log(player, "重置了", "#g【兴衰】");
                },
            },
        },
    },
            hanguo: {
        audio: 2,
        enable: "phaseUse",
        usable: 1,
        filterTarget: lib.filter.notMe,
        content: function () {
            "step 0";
            if (target.isMinHandcard()) {
                target.draw();
                event.h = true;
            }
            "step 1";
            if (target.isMinHp() && target.isDamaged()) {
                target.recover();
                event.hp = true;
            }
            "step 2";
            var equip = get.cardPile(function (card) {
                return get.type(card) == "equip" && target.hasUseTarget(card);
            });
            if (target.isMinEquip() && equip) {
                target.chooseUseTarget(equip, "nothrow", "nopopup", true);
                event.e = true;
            }
            "step 3";
            game.updateRoundNumber();
            if (!event.h && player.isMinHandcard()) {
                player.draw();
                event.h = true;
            }
            "step 4";
            if (!event.hp && player.isMinHp() && player.isDamaged()) {
                player.recover();
                event.hp = true;
            }
            "step 5";
            if (!event.e && player.isMinEquip()) {
                var equip = get.cardPile(function (card) {
                    return get.type(card) == "equip" && player.hasUseTarget(card);
                });
                if (equip) {
                    player.chooseUseTarget(equip, "nothrow", "nopopup", true);
                    event.e = true;
                }
            }
            "step 6";
            if (event.h && event.hp && event.e) {
                player.chooseCard("安国：是否重铸任意张牌？", [1, Infinity], lib.filter.cardRecastable, "he").set("ai", card => {
                    return 6 - get.value(card);
                });
            } else event.finish();
            "step 7";
            if (result.bool) {
                player.recast(result.cards);
            }
        },
        ai: {
            threaten: 1.65,
            order: 9,
            result: {
                player: function (player, target) {
                    if (get.attitude(player, target) <= 0) {
                        if (target.isMinHandcard() || target.isMinEquip() || target.isMinHp()) return -1;
                    }
                    var num = 0;
                    if (player.isMinHandcard() || target.isMinHandcard()) num++;
                    if (player.isMinEquip() || target.isMinEquip()) num++;
                    if ((player.isMinHp() && player.isDamaged()) || (target.isMinHp() && target.isDamaged())) num += 2.1;
                    return num;
                },
            },
        },
    },
            hzuoding: {
        audio: 2,
        trigger: { global: "useCardToPlayered" },
        filter: function (event, player) {
            if (event.getParent().triggeredTargets3.length > 1) return false;
            return (
                get.suit(event.card) == "spade" &&
                _status.currentPhase == event.player &&
                event.targets &&
                event.targets.length
            );
        },
        direct: true,
        content: function () {
            "step 0";
            player
                .chooseTarget(get.prompt("hzuoding"), "令一名目标角色摸一张牌", function (card, player, target) {
                    return _status.event.targets.includes(target);
                })
                .set("ai", function (target) {
                    return get.attitude(_status.event.player, target);
                })
                .set("targets", trigger.targets);
            "step 1";
            if (result.bool) {
                player.logSkill("hzuoding", result.targets);
                result.targets[0].draw();
            }
        },
        ai: {
            expose: 0.2,
        },
        //group:'hzuoding3'
    },
            hhuomo: {
        getUsed: player =>
            player
                .getHistory("useCard", evt => ["basic", "trick"].includes(get.type(evt.card, null, false)))
                .map(evt => get.name(evt.card))
                .toUniqued(),
        hiddenCard(player, name) {
            if (get.type(name) != "basic" && get.type(name) != "trick") return false;
            if (get.info("hhuomo").getUsed(player).includes(name)) return false;
            return player.countCards("hs") > 1 && lib.inpile.includes(name);
        },
        audio: 2,
        enable: "chooseToUse",
        filter(event, player) {
            if (player.countCards("hs") < 2) return false;
            return get
                .inpileVCardList(info => {
                    const name = info[2];
                    if (get.type(name) != "basic" && get.type(name) != "trick") return false;
                    return !(event.hhuomo || []).includes(name);
                })
                .some(card => event.filterCard({ name: card[2], nature: card[3] }, player, event));
        },
        onChooseToUse(event) {
            if (!game.online && !event.hhuomo) {
                const player = event.player;
                event.set("hhuomo", get.info("hhuomo").getUsed(player));
            }
        },
        chooseButton: {
            dialog(event, player) {
                const list = get
                    .inpileVCardList(info => {
                        const name = info[2];
                        if (get.type(name) != "basic" && get.type(name) != "trick") return false;
                        return !(event.hhuomo || []).includes(name);
                    })
                    .filter(card => event.filterCard({ name: card[2], nature: card[3] }, player, event));
                return ui.create.dialog("承启", [list, "vcard"]);
            },
            check(button) {
                if (get.event().getParent().type != "phase") return 1;
                return get.event("player").getUseValue({
                    name: button.link[2],
                    nature: button.link[3],
                });
            },
            backup(links, player) {
                return {
                    audio: "hhuomo",
                    filterCard: true,
                    complexCard: true,
                    selectCard: [2, Infinity],
                    popname: true,
                    viewAs: {
                        name: links[0][2],
                        nature: links[0][3],
                    },
                    filterOk() {
                        return (
                            (ui.selected.cards || []).reduce((sum, card) => {
                                return sum + get.cardNameLength(card);
                            }, 0) >= get.cardNameLength(lib.skill.hhuomo_backup.viewAs.name)
                        );
                    },
                    ai1(card) {
                        const player = get.event("player");
                        const name = lib.skill.hhuomo_backup.viewAs.name;
                        if (ui.selected.cards.length > 1 || card.name == name) return 0;
                        if (
                            ui.selected.cards.length &&
                            game.hasPlayer(target => {
                                return get.effect(target, { name: "draw" }, player, player) > 0;
                            })
                        ) {
                            if (get.cardNameLength(name) <= get.cardNameLength(card) + get.cardNameLength(ui.selected.cards[0])) {
                                return 10 / (get.value(card) || 0.5);
                            }
                        }
                        return 1 / (get.value(card) || 0.5);
                    },
                    position: "hs",
                    precontent() {
                        player.addTempSkill("hhuomo_effect");
                    },
                };
            },
            prompt(links, player) {
                return "将至少两张手牌当作" + get.translation(links[0][3] || "") + "【" + get.translation(links[0][2]) + "】使用";
            },
        },
        ai: {
            order(item, player) {
                if (player && get.event().type == "phase") {
                    let list = get
                        .inpileVCardList(info => {
                            const name = info[2];
                            if (get.type(name) != "basic" && get.type(name) != "trick") return false;
                            return !get.info("hhuomo").getUsed(player).includes(name);
                        })
                        .map(card => {
                            return { name: card[2], nature: card[3] };
                        })
                        .filter(card => player.getUseValue(card, true, true) > 0);
                    if (!list.length) return 0;
                    list.sort((a, b) => (player.getUseValue(b, true, true) || 0) - (player.getUseValue(a, true, true) || 0));
                    return get.order(list[0], player) * 0.99;
                }
                return 0.001;
            },
            respondSha: true,
            respondShan: true,
            skillTagFilter(player, tag, arg) {
                if (arg == "respond") return false;
                const name = tag == "respondSha" ? "sha" : "shan";
                return get.info("hhuomo").hiddenCard(player, name);
            },
            result: { player: 1 },
        },
        subSkill: {
            backup: { audio: "hhuomo" },
            effect: {
                charlotte: true,
                trigger: { player: "useCard" },
                filter(event, player) {
                    return (
                        event.skill == "hhuomo_backup" &&
                        get.cardNameLength(event.card) ==
                        (event.cards || []).reduce((sum, card) => {
                            return sum + get.cardNameLength(card);
                        }, 0)
                    );
                },
                async cost(event, trigger, player) {
                    event.result = await player
                        .chooseTarget("承启：是否令一名角色摸一张牌？")
                        .set("ai", target => {
                            const player = get.event("player");
                            return get.effect(target, { name: "draw" }, player, player);
                        })
                        .forResult();
                },
                popup: false,
                content() {
                    player.line(event.targets);
                    event.targets[0].draw();
                },
            },
        },
    },
            "h_yanzhu":{
                audio:"ext:hh_将5:2",
                enable:"phaseUse",
                usable:1,
                filterTarget:function(card,player,target){
                    return target.countCards('he')>0&&target!=player;
                },
                content:function(){
                    'step 0'
                    if(target.countCards('e')){
                        target.chooseBool('是否将装备区内的所有牌交给'+get.translation(player)+'？').set('ai',function(){
                            if(_status.event.player.countCards('e')>=3) return false;
                            return true;
                        });
                    }
                    else{
                         target.addTempSkill('h_yanzhu2',{player:'phaseBegin'});
                        target.addMark('h_yanzhu2',1,false);
                        if(target.countCards('he')>0) target.chooseToDiscard('he',true);
                        event.finish();
                    }
                    'step 1'
                    if(result.bool){
                        var es=target.getCards('e');
                        player.gain(es,target,'give');
                                                player.gainMaxHp();
                                                player.recover();
                        player.removeSkill('h_yanzhu');

                    }
                    else{
                        target.addTempSkill('h_yanzhu2',{player:'phaseBegin'});
                        target.addMark('h_yanzhu2',1,false);
                        if(target.countCards('he')>0) target.chooseToDiscard('he',true);
                    }
                },
                ai:{
                    order:6,
                    result:{
                        target:function(player,target){
                            var ne=target.countCards('e');
                            if(!ne) return -2;
                            if(ne>=2) return -ne;
                            return 0;
                        },
                    },
                },
            },
            "h_yanzhu2":{
                trigger:{
                    player:"damageBegin3",
                },
                forced:true,
                onremove:true,
                content:function(){
                    trigger.num+=player.countMark('h_yanzhu2');
                    game.log(player,'受到的伤害+'+player.countMark('h_yanzhu2'));
                    player.removeSkill('h_yanzhu2');
                },
                intro:{
                    content:"下次受到的伤害+#直到下回合开始",
                },
            },
            "h_xingxue":{
                audio:"ext:hh_将5:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                direct:true,
                content:function(){
                    'step 0'
                    var num=player.hp;
                    if(!player.hasSkill('h_yanzhu')){
                        num=player.maxHp;
                    }
                    player.chooseTarget([1,num],get.prompt2('h_xingxue')).set('ai',function(target){
                        var att=get.attitude(_status.event.player,target);
                        if((get.attitude(_status.event.player,target)>=0)&&(target.maxHp-target.hp!=0)&&(target!=player)) return 99;
                                                if((get.attitude(_status.event.player,target)<0)&&(target.maxHp-target.hp==0)&&(target!=player)&&(target.countCards('he')>0)) return 99;
                                                if((target==player)&&(target.maxHp-target.hp==0)) return 0;

                        return att/10;
                    });
                    'step 1'
                    if(result.bool){
                        player.logSkill('h_xingxue',result.targets);
                        event.targets=result.targets;
                        event.targets.sort(lib.sort.seat);
                    }
                    else{
                        event.finish();
                    }
                    'step 2'
                    if(event.targets.length){
                        var target=event.targets.shift();
                        target.draw(target.maxHp-target.hp,'bottom'); 
                        event.current=target;
                    }
                    else{
                        event.finish();
                    }
                    'step 3'
                    if(event.current&&event.current.countCards('he')){
                        event.current.chooseCard('选择一张牌置于牌堆顶','he',true);
                    }
                    else{
                        event.goto(2);
                    }
                    'step 4'
                    if(result&&result.cards){
                        event.card=result.cards[0];
                        event.current.lose(result.cards,ui.special);
                        game.broadcastAll(function(player){
                            var cardx=ui.create.card();
                            cardx.classList.add('infohidden');
                            cardx.classList.add('infoflip');
                            player.$throw(cardx,1000,'nobroadcast');
                        },event.current);
                    }
                    else{
                        event.card=null;
                    }
                    'step 5'
                    if(event.current==game.me) game.delay(0.5);
                    'step 6'
                    if(event.card){
                        event.card.fix();
                        ui.cardPile.insertBefore(event.card,ui.cardPile.firstChild);
                    }
                    event.goto(2);
                },
            },
            "h_zhaofu":{
                unique:true,
                global:"h_zhaofu2",
                zhuSkill:true,
            },
            "h_zhaofu2":{
                mod:{
                    inRangeOf:function(from,to){
                        if(from.group!='wu') return;
                        var players=game.filterPlayer();
                        for(var i=0;i<players.length;i++){
                            if(from!=players[i]&&to!=players[i]&&
                                players[i].hasZhuSkill('h_zhaofu',from)){
                                if(get.distance(players[i],to)<=1) return true;
                            }
                        }
                    },
                },
            },
            "h_qingxi":{
                audio:"ext:hh_将5:2",
                usable:1,
                trigger:{
                    source:"damageBegin1",
                },
                check:function(event,player){ 
        return get.attitude(player,event.player)<0; 
    },
                filter:function(event,player){ 
        return event.getParent(); 
    },
                content:function(){ 
        'step 0' 
        var num=player.getAttackRange(); 
        if(trigger.player.countCards('h')<num){ 
            event.directfalse=true; 
        } 
        else{ 
            trigger.player.chooseToDiscard(num,'弃置'+get.cnNumber(num)+'张手牌，或令杀的伤害+1').set('ai',function(card){ 
                var player=_status.event.player; 
                if(player.hp==1){ 
                    if(get.type(card)=='basic'){ 
                        return 8-get.value(card); 
                    } 
                    else{ 
                        return 10-get.value(card); 
                    } 
                } 
                else{ 
                    if(num>2){ 
                        return 0; 
                    } 
                    return 8-get.value(card); 
                } 
            }); 
        } 
        'step 1' 
        if(!event.directfalse&&result.bool){ 
        } 
        else{ 
            trigger.num++; 
        } 
    },
            },
            "h_qianju":{
                mod:{
                    globalFrom:function(from,to,distance){
                        return distance-(from.getDamagedHp());
                    },
                },
            },
            "h_jigong":{
                audio:"ext:hh_将5:2",
                trigger:{
                    player:"phaseUseBegin",
                },
                check:function(event,player){
                    var nh=player.countCards('h')-player.countCards('h',{type:'equip'});
                    if(nh<=1) return true;
                    if(player.countCards('h','tao')) return false;
                    if(nh<=2) return Math.random()<0.7;
                    if(nh<=3) return Math.random()<0.4;
                    return false;
                },
                content:function(){
                    player.gain(get.cardPile(function(card){ 
            return get.type(card,'basic' )=='basic'; 
        }),'gain2'); 
                    player.gain(get.cardPile(function(card){ 
            return get.type(card,'equip' )=='equip'; 
        }),'gain2'); 
                    player.gain(get.cardPile(function(card){ 
            return get.type(card,'trick' )=='trick'; 
        }),'gain2'); 
                    player.addTempSkill('h_jigong2');
                },
            },
            "h_jigong2":{
                mod:{
                    maxHandcardBase:function(player,num){
                        var damage=player.getStat().damage;
                        if(typeof damage=='number') return damage;
                        return 0;
                    },
                },
            },
            "h_shifei":{
                audio:"ext:hh_将5:2",
                trigger:{
                    player:["chooseToRespondBegin","chooseToUseBegin"],
                },
                filter:function(event,player){
                    if(!_status.currentPhase) return false;
                    if(event.responded) return false;
                    if(!event.filterCard({name:'shan'},player,event)) return false;
                    if(event.name!='chooseToUse'&&!lib.filter.cardRespondable({name:'shan'},player,event)) return false;
                    return true;
                },
                check:function(event,player){
                    if(get.attitude(player,_status.currentPhase)>0) return true;
                    var nh=_status.currentPhase.countCards('h')+1;
                    var players=game.filterPlayer();
                    for(var i=0;i<players.length;i++){
                        if(players[i].countCards('h')>nh){
                            if(!player.hasShan()||get.attitude(player,players[i])<=0) return true;
                        }
                    }
                    return false;
                },
                content:function(){
                    'step 0'
                    player.line(_status.currentPhase,'green');
                    _status.currentPhase.draw();
                    'step 1'
                    if(_status.currentPhase.isMaxHandcard(true)){
                        event.finish();
                        return;
                    }
                    var targets=game.filterPlayer(function(current){
                        return current.isMaxHandcard();
                    })
                    if(targets.length==1){
                        event.onlytarget=targets[0];
                    }
                    else if(targets.length){
                        player.chooseTarget('选择一名角色弃置其一张牌',true,function(card,player,target){
                            return _status.event.targets.contains(target);
                        }).set('ai',function(target){
                            return -get.attitude(_status.event.player,target);
                        }).set('targets',targets);
                    }
                    else{
                        event.finish();
                    }
                    'step 2'
                    var target;
                    if(event.onlytarget){
                        target=event.onlytarget;
                    }
                    else if(result.targets&&result.targets.length){
                        target=result.targets[0];
                    }
                    if(target){
                        player.line(target,'green');
                        player.discardPlayerCard(target,'he',true);
                        trigger.untrigger();
                        trigger.responded=true;
                        trigger.result={bool:true,card:{name:'shan',isCard:true}}
                    }
                },
                ai:{
                    respondShan:true,
                    effect:{
                        target:function(card,player,target,current){
                            if(get.tag(card,'respondShan')&&current<0){
                                var nh=player.countCards('h');
                                var players=game.filterPlayer();
                                for(var i=0;i<players.length;i++){
                                    if(players[i].countCards('h')>nh) return 0.4;
                                }
                            }
                        },
                    },
                },
            },
            "h_wurong":{
                audio:"ext:hh_将5:2",
                enable:"phaseUse",
                usable:1,
                filter:function(event,player){
                    return player.countCards('h')>0;
                },
                filterTarget:function(card,player,target){
                    return target!=player&&target.countCards('h')>0;
                },
                content:function(){
                    "step 0"
                    if(target.countCards('h')==0||player.countCards('h')==0){
                        event.finish();
                        return;
                    }
                    "step 1"
                    var sendback=function(){
                        if(_status.event!=event){
                            return function(){
                                event.resultOL=_status.event.resultOL;
                            };
                        }
                    };
                    if(player.isOnline()){
                        player.wait(sendback);
                        event.ol=true;
                        player.send(function(){
                            game.me.chooseCard(true).set('glow_result',true).ai=function(){
                                return Math.random();
                            };
                            game.resume();
                        });
                    }
                    else{
                        event.localPlayer=true;
                        var hasShan=!target.countCards('h','shan');
                        player.chooseCard(true).set('glow_result',true).ai=function(card){
                            if(hasShan&&get.name(card)=='sha') return 1;
                            return Math.random();
                        }
                    }
                    if(target.isOnline()){
                        target.wait(sendback);
                        event.ol=true;
                        target.send(function(){
                            var rand=Math.random()<0.4;
                            game.me.chooseCard(true).set('glow_result',true).ai=function(card){
                                if(rand) return card.name=='shan'?1:0;
                                return card.name=='shan'?0:1;
                            };
                            game.resume();
                        });
                    }
                    else{
                        event.localTarget=true;
                    }
                    "step 2"
                    if(event.localPlayer){
                        event.card1=result.cards[0];
                    }
                    if(event.localTarget){
                        var rand=Math.random()<0.4;
                        target.chooseCard(true).set('glow_result',true).ai=function(card){
                            if(rand) return card.name=='shan'?1:0;
                            return card.name=='shan'?0:1;
                        };
                    }
                    "step 3"
                    if(event.localTarget){
                        event.card2=result.cards[0];
                    }
                    if(!event.resultOL&&event.ol){
                        game.pause();
                    }
                    "step 4"
                    try{
                        if(!event.card1) event.card1=event.resultOL[player.playerid].cards[0];
                        if(!event.card2) event.card2=event.resultOL[target.playerid].cards[0];
                        if(!event.card1||!event.card2){
                            throw('err');
                        }
                    }
                    catch(e){
                        console.log(e);
                        event.finish();
                        return;
                    }
                    if(event.card2.number>=10||event.card2.number<=4){
                        if(target.countCards('h')>2){
                            event.addToAI=true;
                        }
                    }
                    game.broadcastAll(function(card1,card2){
                        card1.classList.remove('glow');
                        card2.classList.remove('glow');
                    },event.card1,event.card2);
                    "step 5"
                    game.broadcastAll(function(){
                        ui.arena.classList.add('thrownhighlight');
                    });
                    game.addVideo('thrownhighlight1');
                    player.$compare(event.card1,target,event.card2);
                    game.delay(4);
                    "step 6"
                    game.log(player,'展示了',event.card1);
                    game.log(target,'展示了',event.card2);
                    var name1=get.name(event.card1);
                    var name2=get.name(event.card2);
                    if(name1=='sha'&&name2!='shan'){
                        //player.discard(event.card1).set('animate',false);
                        target.$gain2(event.card2);
                        var clone=event.card1.clone;
                        if(clone){
                            clone.style.transition='all 0.5s';
                            clone.style.transform='scale(1.2)';
                            clone.delete();
                            game.addVideo('deletenode',player,get.cardsInfo([clone]));
                        }
                        game.broadcast(function(card){
                            var clone=card.clone;
                            if(clone){
                                clone.style.transition='all 0.5s';
                                clone.style.transform='scale(1.2)';
                                clone.delete();
                            }
                        },event.card1);
                        target.damage('nocard');
                    }
                    else if(name1!='sha'&&name2=='shan'){
                        //player.discard(event.card1).set('animate',false);
                        target.$gain2(event.card2);
                        var clone=event.card1.clone;
                        if(clone){
                            clone.style.transition='all 0.5s';
                            clone.style.transform='scale(1.2)';
                            clone.delete();
                            game.addVideo('deletenode',player,get.cardsInfo([clone]));
                        }
                        game.broadcast(function(card){
                            var clone=card.clone;
                            if(clone){
                                clone.style.transition='all 0.5s';
                                clone.style.transform='scale(1.2)';
                                clone.delete();
                            }
                        },event.card1);
                        player.gainPlayerCard(target,true,'he');
                    }
                    else{
                        player.$gain2(event.card1);
                        target.$gain2(event.card2);
                    }
                    game.broadcastAll(function(){
                        ui.arena.classList.remove('thrownhighlight');
                    });
                    game.addVideo('thrownhighlight2');
                },
                ai:{
                    order:6,
                    result:{
                        target:-1,
                    },
                },
            },
            "h_shizhi":{
                mod:{
                    cardname:function(card,player){
                        if(card.name=='shan'&&player.hp==1) return 'sha';
                    },
                },
                trigger:{
                    source:"damageEnd",
                },
                forced:true,
                filter:function(event,player){
                    return event.card&&event.card.name=='sha'&&player.hp==1&&
                    event.cards&&event.cards.length==1&&event.cards[0].name=='shan';
                },
                content:function(){
                    player.recover();
                },
            },
            "h_yaoming":{
                audio:"ext:hh_将5:2",
                trigger:{
                    player:"damageEnd",
                    source:"damageSource",
                },
                filter:function(event,player){
                    return player.storage.h_yaoming.length<3;
                },
                direct:true,
                init:function(player){
                    player.storage.h_yaoming=[];
                },
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt2('h_yaoming'),function(card,player,target){
                        var s=player.storage.h_yaoming;
                        var pe=player.countCards('h');
                        var te=target.countCards('h');
                        if(s.contains('大于')&&pe>te) return false;
                        if((s.contains('等于')||target.countCards('he')==0)&&pe==te) return false;
                        if(s.contains('小于')&&pe<te) return false;
                        return true;
                    }).ai=function(target){
                        var player=_status.event.player;
                        return -get.sgn(target.countCards('h')-player.countCards('h'))*get.attitude(player,target);
                    };
                    'step 1'
                    if(result.bool){
                        var target=result.targets[0];
                        event.target=target;
                        player.logSkill('h_yaoming',target);
                        var ph=player.countCards('h');
                        var th=target.countCards('h');
                        if(ph>th){
                            player.storage.h_yaoming.push('大于');
                            target.draw();
                            event.finish();
                        }
                        else if(ph==th){
                            player.storage.h_yaoming.push('等于');
                            target.chooseToDiscard('he','弃置一到两张牌，然后摸等量的牌',true,[1,2]).ai=lib.skill.zhiheng.check;
                        }
                        else{
                            player.storage.h_yaoming.push('小于');
                            player.discardPlayerCard(target,'h',true);
                            event.finish();
                        }
                    }
                    else event.finish();
                    'step 2'
                    if(result.bool) target.draw(result.cards.length);
                },
                group:"h_yaoming_kanon",
                subSkill:{
                    kanon:{
                        trigger:{
                            global:"phaseAfter",
                        },
                        silent:true,
                        sub:true,
                        content:function(){lib.skill.h_yaoming.init(player)},
                        forced:true,
                        popup:false,
                    },
                },
            },
            "h_huaiyi":{
                audio:"ext:hh_将5:2",
                enable:"phaseUse",
                usable:2,
                delay:false,
                filter:function(event,player){
                    return player.countCards('h')>0&&(!player.getStat('skill').h_huaiyi||player.hasSkill('h_huaiyi2'));
                },
                content:function(){
                    'step 0'
                    player.showHandcards();
                    if(get.color(player.getCards('h'))!='none'){
                        player.draw();
                        player.addTempSkill('h_huaiyi2','phaseUseEnd');
                        event.finish();
                    }
                    'step 1'
                    player.chooseControl('红色','黑色').set('ai',function(){
                        var player=_status.event.player;
                        if(player.countCards('h',{color:'red'})==1&&
                        player.countCards('h',{color:'black'})>1) return '红色';
                        return '黑色';
                    });
                    'step 2'
                    event.control=result.control;
                    var cards;
                    if(event.control=='红色'){
                        cards=player.getCards('h',{color:'red'});
                    }
                    else{
                        cards=player.getCards('h',{color:'black'});
                    }
                    player.discard(cards);
                    event.num=cards.length;
                    'step 3'
                    player.chooseTarget('请选择至多'+get.cnNumber(event.num)+'名有牌的其他角色，获得这些角色的各一张牌。',[1,event.num],function(card,player,target){
                        return target!=player&&target.countCards('he')>0;
                    }).set('ai',function(target){
                        return -get.attitude(_status.event.player,target)+0.5;
                    });
                    'step 4'
                    if(result.bool&&result.targets){
                        player.line(result.targets,'green');
                        event.targets=result.targets;
                        event.targets.sort(lib.sort.seat);
                        event.gained=0;
                    }
                    else{
                        event.finish();
                    }
                    'step 5'
                    if(player.isAlive()&&event.targets.length){
                        player.gainPlayerCard(event.targets.shift(),'he',true);
                    }
                    else event.finish();
                    'step 6'
                    if(result.bool){
                        event.gained+=result.cards.length;
                    }
                    if(event.targets.length) event.goto(5);
                    'step 7'
                    if(event.gained>1) player.loseHp();
                },
                ai:{
                    order:function(item,player){
                        if(player.countCards('h',{color:'red'})==0) return 10;
                        if(player.countCards('h',{color:'black'})==0) return 10;
                        return 1;
                    },
                    result:{
                        player:1,
                    },
                },
            },
            "h_huaiyi2":{
            },
            "h_qiaoshi":{
                audio:"ext:hh_将5:2",
                trigger:{
                    global:["phaseJieshuBegin","phaseBegin"],
                },
                filter:function(event,player){
                    return event.player!=player&&event.player.countCards('h')==player.countCards('h')&&event.player.isAlive();
                },
                check:function(event,player){
                    return get.attitude(player,event.player)>=0;
                },
                logTarget:"player",
                content:function(){
                    game.asyncDraw([trigger.player,player]);
                },
                ai:{
                    expose:0.1,
                },
            },
            "h_yanyu":{
                audio:"ext:hh_将5:2",
                enable:"phaseUse",
                filter:function(event,player){
                    return player.countCards('h','sha')>0;
                },
                filterCard:{
                    name:"sha",
                },
                prepare:function(cards,player){
                    player.$throw(cards,1000);
                    game.log(player,'将',cards,'置入了弃牌堆');
                },
                discard:false,
                loseTo:"discardPile",
                visible:true,
                delay:0.5,
                content:function(){
                    player.draw();
                },
                ai:{
                    basic:{
                        order:1,
                    },
                    result:{
                        player:1,
                    },
                },
                group:"h_yanyu2",
            },
            "h_yanyu2":{
                trigger:{
                    player:"phaseUseEnd",
                },
                direct:true,
                filter:function(event,player){
                    return player.getStat().skill.h_yanyu>=2;
                },
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt('h_yanyu'),'令一名男性角色摸两张牌',function(card,player,target){
                        return target.sex=='male'&&target!=player;
                    }).set('ai',function(target){
                        return get.attitude(_status.event.player,target);
                    });
                    'step 1'
                    if(result.bool){
                        player.logSkill('h_yanyu',result.targets);
                        result.targets[0].draw(2);
                                                player.recover();
                    }
                },
            },
        },
        translate:{
            "h_yanzhu":"宴诛",
            "h_yanzhu2":"宴诛",
            "h_yanzhu_info":"出牌阶段限一次，你可以令一名有牌的其他角色选择一项：令你获得其装备区里所有的牌，然后你失去技能〖宴诛〗并增加一点体力上限回复一点体力值；或弃置一张牌并令下一次受到的伤害+1直到其下回合开始。",
            "h_xingxue":"兴学",
            "h_xingxue_info":"结束阶段开始时，你可以令至多X名角色依次从牌底摸Y张牌并将一张牌置于牌堆顶（X为你的体力值，若你已失去技能〖宴诛〗，则将X改为你的体力上限,Y为该角色已损失的体力值）。",
            "h_zhaofu":"诏缚",
            "h_zhaofu_info":"主公技，锁定技，你距离为1的角色视为在其他吴势力角色的攻击范围内。",
            "h_qianju":"千驹",
            "h_qianju_info":"锁定技，若你已受伤，你计算与其他角色的距离时-X（X为你已损失的体力值）。",
            "h_qingxi":"倾袭",
            "h_qingxi_info":"一回合限一次，当你对目标角色造成伤害时，你可以令其选择一项：1、弃置X张手牌（X为你的攻击范围）；2、令伤害值+1",
            "h_jigong":"急攻",
            "h_jigong_info":"出牌阶段开始时，你可以从牌堆获得三张不同种类的牌。若如此做，你本回合的手牌上限改为X（X为你此阶段造成的伤害点数之和）。",
            "h_shifei":"饰非",
            "h_shifei_info":"当你需要使用或打出【闪】时，你可以令当前回合角色摸一张牌，然后若其手牌数不为全场最多，则你弃置全场手牌数最多（或之一）角色的一张牌，视为你使用或打出了一张【闪】。",
            "h_wurong":"怃戎",
            "h_wurong_info":"出牌阶段限一次，你可以令一名其他角色与你同时展示一张手牌：若你展示的是【杀】且该角色展示的不是【闪】，则你对其造成1点伤害；若你展示的不是【杀】且该角色展示的是【闪】，则你获得其一张牌",
            "h_shizhi":"矢志",
            "h_shizhi_info":"锁定技，若你的体力值为1，则你的【闪】视为【杀】，且当你使用对应的实体牌为一张【闪】的非转化普通杀造成伤害后，你回复1点体力。",
            "h_yaoming":"邀名",
            "h_yaoming_info":"每回合每个选项限一次，当你造成或受到伤害后，你可以选择一项：1. 弃置手牌数大于你的一名角色的一张手牌；2. 令手牌数小于你的一名角色摸一张牌；3.令手牌数等于你的角色弃置至多两张牌，然后摸等量的牌。",
            "h_huaiyi":"怀异",
            "h_huaiyi2":"怀异",
            "h_huaiyi_info":"出牌阶段限一次，你可以展示所有手牌，若这些牌的颜色：全部相同，你摸一张牌，并将此技能于本阶段内改为“限两次”，然后终止此技能的结算流程；不全部相同，则你选择一种颜色并弃置该颜色的所有手牌，然后你可以获得至多X名角色的各一张牌（X为你以此法弃置的手牌数）。若你以此法获得的牌不少于两张，则你失去1点体力。",
            "h_qiaoshi":"樵拾",
            "h_qiaoshi_info":"其他角色的回合开始阶段和结束阶段开始时，若你的手牌数与其相等，则你可以与其各摸一张牌。",
            "h_yanyu":"燕语",
            "h_yanyu2":"燕语",
            "h_yanyu_info":"出牌阶段，你可以重铸【杀】。出牌阶段结束时，若你于此阶段以此法重铸了至少两张【杀】，则你可以令一名男性角色摸两张牌，然后你回复一点体力。",
        hhuomo: "活墨",
    hhuomo_info: "你可以将至少两张手牌当作本回合未使用过的基本牌或普通锦囊牌使用，且你以此法转化的牌名字数须不大于以此法转化的所有实体牌牌名字数之和，若你以此法转化的牌名字数等于以此法转化的所有实体牌牌名字数之和，则你使用此牌时可以令一名角色摸一张牌。",
hzuoding: "佐定",
    hzuoding_info: "当有角色于其回合内使用♠牌指定目标后，你可以令其中一名目标角色摸一张牌。",
hanguo: "安国",
    hanguo_info: "出牌阶段限一次。你可以选择一名其他角色，若其：手牌数为全场最少，其摸一张牌；体力值为全场最低，其回复1点体力；装备区内牌数为全场最少，其随机使用一张装备牌。然后若该角色有未执行的效果且你满足条件，你执行之。若你与其执行了全部分支，你可以重铸任意张牌。",
        hmingjian: "明鉴",
    hmingjian_info: "出牌阶段限一次。你可以将所有手牌交给一名其他角色，然后该角色于其下个回合获得如下效果：1.手牌上限与使用【杀】的次数上限+1；2.当该角色首次造成伤害后，你发动一次〖恢拓〗。",
    hxingshuai: "兴衰",
    hxingshuai_info: "主公技，限定技。当你进入濒死状态时，你可令其他魏势力角色依次选择是否令你回复1点体力。然后这些角色依次受到1点伤害。有〖明鉴〗效果的角色于其回合内杀死角色后，你重置〖兴衰〗。",
        hhmingjian: "明鉴",
    hhmingjian2: "明鉴",
    hhmingjian_info: "出牌阶段限一次。你可以将所有手牌交给一名其他角色，然后该角色于其下个回合的手牌上限+1，且使用【杀】的次数上限+1。",
    hhuituo: "恢拓",
    hhuituo_info: "当你受到伤害后，你可以令一名角色进行一次判定，若结果为红色，该角色回复1点体力；若结果为黑色，该角色摸X张牌（X为此次伤害的伤害点数）。",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_gongsunyuan.jpg","h_sunxiu.jpg","h_guotufengji.jpg","h_caoxiu.jpg","h_zhangyi.jpg","h_quancong.jpg","h_xiahoushi.jpg"],"card":[],"skill":[]}}})