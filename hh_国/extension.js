game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_国",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_tianfeng":["male","qun",3,["h_sijian","h_suishi"],[]],
            "h_zoushi":["female","qun",3,["h_huoshui","h_qingcheng"],[]],
            "h_kongrong":["male","qun",3,["h_mingshi","h_lirang"],[]],
            "h_dingfeng":["male","wu",4,["h_fenxun","h_duanbing"],[]],
            "h_zangba":["male","wei",4,["h_hengjiang"],[]],
            "hh_mateng":["male","qun",4,["h_xiongyi","mashu"],[]],
            "h_zhangren":["male","qun",4,["h_chuanxin","h_zfengshi"],[]],"h_pengyang":["male","shu",3,["hxiaofan","hptuishi","hpcunmu"],[]],
            "hh_liuba":["male","shu",3,["h_tongduo","h_qingyin"],[]],
            "h_wenqin":["male","wei",4,["h_jinfa"],[]],"h_guanhai":["male","qun",4,["hxiewei","hyouque"],[]],
        },
        translate:{
            "h_tianfeng":"田丰",
            "h_zoushi":"邹氏",
            "h_kongrong":"孔融",
            "h_dingfeng":"丁奉",
            "h_zangba":"臧霸",
            "hh_mateng":"马腾",
            "h_zhangren":"张任",
            "h_pengyang":"彭羕",
            "hh_liuba":"刘巴",
            "h_wenqin":"文钦",
            "h_guanhai":"管亥",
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
            hxiewei: {
        audio: 2,
        enable: ["chooseToUse"],
        hiddenCard(player, name) {
            if (["sha", "shan"].includes(name) && player.countCards("h") > 1) {
                return true;
            }
        },
        filter(event, player) {
            if (event.responded || event.hxiewei) {
                return false;
            }
            return player.countCards("h") > 1 && ["sha", "shan"].some(name => event.filterCard({ name: name, isCard: true }, player, event));
        },
        chooseButton: {
            dialog(event, player) {
                const list = [
                    ["基本", "", "sha"],
                    ["基本", "", "shan"],
                ];
                const dialog = ui.create.dialog("卸尾", [list, "vcard"], "hidden");
                dialog.direct = true;
                return dialog;
            },
            filter(button, player) {
                return get.event().getParent().filterCard({ name: button.link[2] }, player, get.event().getParent());
            },
            backup(links, player) {
                return {
                    audio: "hxiewei",
                    selectCard: 2,
                    filterCard: true,
                    viewAs: {
                        name: links[0][2],
                        isCard: true,
                        suit: "none",
                        number: null,
                    },
                    position: "h",
                    ignoreMod: true,
                    check(card) {
                        return 6 - get.value(card);
                    },
                    log: false,
                    precontent() {
                        const skill = "hxiewei",
                            cards = event.result.cards;
                        player.logSkill(skill);
                        if (cards.length < 2) {
                            var evt = event.getParent();
                            evt.set(skill, true);
                            evt.result.cancel = true;
                            return;
                        }
                        player.addToExpansion(cards, player, "give").gaintag.add(skill);
                        event.result.card = {
                            name: event.result.card.name,
                            isCard: true,
                        };
                        event.result.cards = [];
                    },
                };
            },
            prompt(links, player) {
                return "将两张手牌置于武将牌上，然后视为使用" + get.translation(links[0][2]);
            },
        },
        marktext: "饵",
        intro: {
            name: "卸尾（饵）",
            markcount: "expansion",
            content: "expansion",
        },
        ai: {
            order(item, player) {
                player ??= get.player();
                return get.order({ name: "sha" }, player) - 0.1;
            },
            result: {
                player: 1,
            },
        },
    },
    hyouque: {
        audio: 2,
        enable: "phaseUse",
        filter(event, player) {
            return player.getExpansions("hxiewei").length && game.hasPlayer(target => player.canCompare(target, true));
        },
        delay: false,
        lose: false,
        discard: false,
        async precontent(event, trigger, player) {
            const cards = player.getExpansions("hxiewei");
            const result = await player
                .chooseButtonTarget({
                    createDialog: [`###诱阙###${get.skillInfoTranslation("hyouque", null, false)}`, cards],
                    cards: cards,
                    filterButton(button) {
                        return !get.event().cards.some(card => get.number(card) < get.number(button.link));
                    },
                    filterTarget(card, player, target) {
                        return player.canCompare(target, true);
                    },
                    ai2(target) {
                        return -get.attitude(get.player(), target) * target.countCards("h");
                    },
                })
                .forResult();
            if (result?.bool && result.links?.length && result.targets?.length) {
                event.result.targets = result.targets;
                event.result.cards = result.links;
            } else {
                event.getParent().goto(0);
                if (player != game.me && !player.isOnline()) {
                    event.getParent()._aiexclude.add("hyouque");
                }
            }
        },
        async content(event, trigger, player) {
            const card = event.cards[0],
                target = event.targets[0];
            if (!player.canCompare(target, true)) {
                return;
            }
            player.addTempSkill(event.name + "_effect");
            let next = player.chooseToCompare(target);
            //next.small = true;
            if (!next.fixedResult) {
                next.fixedResult = {};
            }
            next.fixedResult[player.playerid] = card;
            const resultx = await next.forResult();
            for (const targetx of [player, target]) {
                if (resultx.winner != targetx) {
                    const card = targetx == player ? resultx.player : resultx.target,
                        num = get.number(card),
                        winner = resultx.winner;
                    await targetx.modedDiscard(targetx.getCards("h", cardx => get.number(cardx, player) > num));
                    if (winner && targetx.canUse({ name: "sha", isCard: true }, winner, false, false)) {
                        const sha = get.autoViewAs({ name: "sha", isCard: true, storage: { hyouque: true } });
                        await targetx.useCard(sha, winner, false);
                    }
                }
            }
        },
        ai: {
            combo: "hxiewei",
            order: 7,
            result: {
                player: 1,
            },
        },
        subSkill: {
            effect: {
                audio: "hyouque",
                trigger: { global: "damageSource" },
                filter(event, player) {
                    return event.card?.storage?.hyouque;
                },
                forced: true,
                async content(event, trigger, player) {
                    await player.draw(2);
                    if (!player.getExpansions("hxiewei").some(card => get.suit(card) == "spade")) {
                        player.tempBanSkill("hyouque", ["phaseChange", "phaseUseAfter"]);
                    }
                },
            },
        },
    },
                        "hpcunmu":{
                trigger:{
                    player:"drawBegin",
                },
                forced:true,
                content:function(){
                    trigger.bottom=true;
                },
            },
            hxiaofan: {
        audio: 2,
        enable: "chooseToUse",
        onChooseToUse(event) {
            if (game.online || !ui.cardPile.childElementCount || Array.isArray(event.hxiaofan_cards)) {
                return;
            }
            const num = lib.skill.hxiaofan.getNum(event.player) + 1;
            event.set("hxiaofan_cards", Array.from(ui.cardPile.childNodes).slice(-num).reverse());
        },
        hiddenCard(player, name) {
            return !player.isTempBanned("hxiaofan") && lib.inpile.includes(name);
        },
        getNum(player) {
            return player.getHistory("useCard").reduce((list, evt) => list.add(get.type2(evt.card)), []).length;
        },
        filter(event, player) {
            if (!Array.isArray(event.hxiaofan_cards) || event.responded || event.hxiaofan) {
                return false;
            }
            return lib.inpile.some(i => event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event));
        },
        chooseButton: {
            dialog(event, player) {
                return ui.create.dialog(lib.translate["hxiaofan"], event.hxiaofan_cards, "hidden");
            },
            filter(button, player) {
                const evt = _status.event.getParent();
                return evt.filterCard(button.link, player, evt);
            },
            check(button) {
                const card = button.link,
                    player = get.player();
                if (player.getHistory("useCard").reduce((list, evt) => list.add(get.type2(evt.card)), [get.type(card)]).length > 2) {
                    return 0;
                }
                return player.getUseValue(card);
            },
            backup(links, player) {
                return {
                    audio: "hxiaofan",
                    filterCard() {
                        return false;
                    },
                    selectCard: -1,
                    viewAs: links[0],
                    card: links[0],
                    async precontent(event, trigger, player) {
                        const card = lib.skill.hxiaofan_backup.card;
                        event.result.cards = [card];
                        event.result.card = get.autoViewAs(card, [card]);
                        event.result.card.hxiaofan = true;
                        player
                            .when("useCardAfter")
                            .filter(evt => evt.card.hxiaofan)
                            .step(async (event, trigger, player) => {
                                let maxNum = Math.min(3, lib.skill.hxiaofan.getNum(player));
                                if (maxNum > 0 && player.countCards("jeh".slice(0, maxNum)) > 0) {
                                    for (let i = 0; i < maxNum; i++){
                                        let pos = "jeh"[i],
                                            hs = player.countCards(pos);
                                        if (hs > 0) {
                                            await player.chooseToDiscard(hs, pos, true);
                                        }
                                    }

                                }
                            });
                    },
                };
            },
            prompt(links, player) {
                return "嚣翻：是否使用" + get.translation(links[0]) + "？";
            },
        },
        ai: {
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
            order: 12,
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
        subSkill: {
            backup: {},
        },
    },
    hptuishi: {
        audio: 2,
        mod: {
            wuxieJudgeEnabled: () => false,
            wuxieEnabled: () => false,
            cardEnabled: card => {
                if (card.name == "wuxie") {
                    return false;
                }
            },
            targetInRange: card => {
                if (card.storage?.hptuishi) {
                    return true;
                }
            },
            aiValue: (player, card, val) => {
                if (card.name == "wuxie") {
                    return 0;
                }
                var num = get.number(card);
                if (typeof get.strNumber(num, false) === "string") {
                    return val * 1.1;
                }
            },
            aiUseful: (player, card, val) => {
                if (card.name == "wuxie") {
                    return 0;
                }
                var num = get.number(card);
                if (typeof get.strNumber(num, false) === "string") {
                    return val * 1.1;
                }
            },
            aiOrder: (player, card, order) => {
                if (get.name(card) == "sha" && player.hasSkill("hptuishi_unlimit")) {
                    order += 9;
                }
                var num = get.number(card);
                if (typeof get.strNumber(num, false) === "string") {
                    order += 3;
                }
                return order;
            },
        },
        trigger: { player: ["useCard", "useCardAfter"] },
        filter(event, player, name) {
            if (name == "useCardAfter") {
                if (player.isTempBanned("hxiaofan")) {
                    return false;
                }
                return (
                    player
                        .getHistory("useCard", evt => {
                            return (
                                !player.getHistory("sourceDamage", evt2 => {
                                    return evt2.card && evt2.card == evt.card;
                                }).length && get.is.damageCard(evt.card)
                            );
                        })
                        .indexOf(event) >= 2
                );
            }
            return typeof get.strNumber(get.number(event.card), false) === "string";
        },
        forced: true,
        content() {
            "step 0";
            if (event.triggername == "useCardAfter") {
                player.tempBanSkill("hxiaofan");
                event.finish();
                return;
            }
            trigger.targets.length = 0;
            trigger.all_excluded = true;
            game.log(trigger.card, "被无效了");
            "step 1";
            player.draw();
            player.addSkill("hptuishi_unlimit");
        },
        init(player) {
            player.addSkill("hptuishi_count");
            const history = player.getHistory("useCard", evt => evt.finished && get.is.damageCard(evt.card) && !player.hasHistory("sourceDamage", evt2 => evt2.card === evt.card));
            history.length > 0 && player.addMark("hptuishi_count", history.length, false);
        },
        onremove(player) {
            player.removeSkill("hptuishi_count");
            player.clearMark("hptuishi_count", false);
        },
        subSkill: {
            count: {
                charlotte: true,
                trigger: {
                    player: "useCardAfter",
                    global: ["phaseBefore", "phaseAfter"],
                },
                filter(event, player) {
                    if (event.name === "useCard") {
                        return get.is.damageCard(event.card) && !player.hasHistory("sourceDamage", evt2 => evt2.card === event.card);
                    }
                    return player.hasMark("hptuishi_count");
                },
                silent: true,
                content() {
                    const list = trigger.name === "useCard" ? ["addMark", event.name, 1, false] : ["clearMark", event.name, false];
                    player[list[0]](...list.slice(1));
                },
                marktext: "失",
                intro: { content: "本回合已有#张伤害牌未造成过伤害" },
            },
            unlimit: {
                charlotte: true,
                mod: {
                    cardUsableTarget: (card, player, target) => {
                        if (target.countCards("h") < player.countCards("h")) {
                            return true;
                        }
                    },
                    targetInRange: (card, player, target) => {
                        if (target.countCards("h") < player.countCards("h")) {
                            return true;
                        }
                    },
                },
                trigger: { player: "useCard1" },
                filter(event, player) {
                    if (!Array.isArray(event.targets) || !event.targets.length) {
                        return false;
                    }
                    let num = 0;
                    if (Array.isArray(event.cards) && event.cards.length) {
                        const history = player.getHistory("lose", evt => {
                            if ((evt.relatedEvent || evt.getParent()) != event) {
                                return false;
                            }
                            return event.cards.some(card => evt.hs.includes(card));
                        });
                        if (history.length) {
                            num += event.cards.filter(card => history[0].hs.includes(card)).length;
                        }
                    }
                    return event.targets.some(target => player.countCards("h") + num > target.countCards("h") + (target == player ? num : 0));
                },
                forced: true,
                popup: false,
                silent: true,
                firstDo: true,
                content() {
                    player.removeSkill(event.name);
                    var card = trigger.card;
                    if (!card.storage) {
                        card.storage = {};
                    }
                    card.storage.hptuishi = true;
                    if (trigger.addCount !== false) {
                        trigger.addCount = false;
                        const stat = player.getStat().card,
                            name = trigger.card.name;
                        if (typeof stat[name] === "number") {
                            stat[name]--;
                        }
                    }
                },
                mark: true,
                marktext: "侻",
                intro: { content: "对手牌数小于你的角色使用的下一张牌无距离次数限制" },
            },
        },
    },
            "h_daming":{
                audio:"ext:hh_国:2",
                trigger:{
                    player:"phaseUseBegin",
                },
                direct:true,
                preHidden:true,
                filter:function(event,player){
                    if(!player.isFriendOf(event.player)||!game.hasPlayer(function(current){
                        return !current.isLinked();
                    })) return false;
                    if(_status.connectMode&&player.hasSkill('h_daming')) return player.countCards('h')>0;
                    return player.countCards('h',function(card){
                        return get.type2(card,player)=='trick';
                    });
                },
                content:function(){
                    'step 0'
                    player.chooseCardTarget({
                        prompt:get.prompt('h_daming'),
                        prompt2:'弃置一张锦囊牌并选择要横置的角色',
                        filterCard:function(card,player){
                            return get.type2(card,player)=='trick'&&lib.filter.cardDiscardable(card,player,'h_daming');
                        },
                        filterTarget:function(card,player,target){
                            return !target.isLinked();
                        },
                        goon:function(){
                            var target=trigger.player;
                            if(player.canUse('tao',target)&&get.effect(target,{name:'tao',isCard:true},player,player)>0) return true;
                            var card={name:'sha',nature:'thunder',isCard:true};
                            if(game.hasPlayer(function(current){
                                return current!=player&&current!=target&&target.canUse(card,current,false)&&get.effect(current,card,target,player)>0;
                            })) return true;
                            return false;
                        }(),
                        ai1:function(card){
                            if(_status.event.goon) return 7-get.value(card);
                            return 0;
                        },
                        ai2:function(target){
                            var player=_status.event.player;
                            return ((target.identity!='unknown'&&!game.hasPlayer(function(current){
                                return current!=target&&current.isFriendOf(target)&&current.isLinked();
                            }))?3:1)*(-get.attitude(target,player,player)+1);
                        },
                    }).setHiddenSkill(event.name);
                    'step 1'
                    if(result.bool){
                        var target=result.targets[0];
                        event.target=target;
                        player.logSkill('h_daming',target);
                        player.discard(result.cards);
                    }
                    else event.finish();
                    'step 2'
                    if(!target.isLinked()) target.link();
                    'step 3'
                    var map={},sides=[],pmap=_status.connectMode?lib.playerOL:game.playerMap,player;
                    for(var i of game.players){
                        if(i.identity=='unknown') continue;
                        var added=false;
                        for(var j of sides){
                            if(i.isFriendOf(pmap[j])){
                                added=true;
                                map[j].push(i);
                                if(i==this) player=j;
                                break;
                            }
                        }
                        if(!added){
                            map[i.playerid]=[i];
                            sides.push(i.playerid);
                            if(i==this) player=i.playerid;
                        }
                    }
                    var num=0;
                    for(var i in map){
                        if(map[i].filter(function(i){
                            return i.isLinked();
                        }).length) num++;
                    }
                    if(num>0) player.draw(num);
                    'step 4'
                    if(trigger.player.isIn()){
                        var target=trigger.player,tao=(lib.filter.cardEnabled({name:'tao',isCard:true},player)&&lib.filter.targetEnabled2({name:'tao',isCard:true},player,target)),sha=game.filterPlayer(function(current){
                            return current!=target&&current!=player&&target.canUse({name:'sha',nature:'thunder',isCard:true},current,false);
                        });
                        if(sha.length){
                            var next=player.chooseTarget('请选择'+get.translation(target)+'使用雷【杀】的目标',function(card,player,target){
                                return _status.event.list.contains(target);
                            });
                            if(tao){
                                next.set('prompt2','或点「取消」并视为对其使用【桃】');
                                next.set('goon',get.effect(target,{name:'tao',isCard:true},player,player));
                            }
                            else{
                                next.set('forced',true);
                                next.set('goon',0);
                            }
                            next.set('list',sha);
                            next.set('ai',function(target){
                                var player=_status.event.player;
                                return get.effect(target,{name:'sha',nature:'thunder',isCard:true},_status.event.getTrigger().player,player)-_status.event.goon;
                            });
                        }
                        else if(tao) event._result={bool:false};
                        else event.finish();
                    }
                    else event.finish();
                    'step 5'
                    if(result.bool){
                        var target=result.targets[0];
                        if(player==trigger.player) player.line(target);
                        else{
                            player.line2([trigger.player,target]);
                            game.delay(0.5);
                        }
                        trigger.player.useCard({name:'sha',nature:'thunder',isCard:true},target,false).animate=false;
                    }
                    else player.useCard({name:'tao',isCard:true},trigger.player);
                },
            },
            "h_xiaoni":{
                audio:"ext:hh_国:2",
                trigger:{
                    player:"useCard",
                    target:"useCardToTargeted",
                },
                forced:true,
                filter:function(event,player){
                    var type=get.type2(event.card);
                    if(type!='trick') return false;
                    if(player.isDamaged()) return false;
                    return true;
                },
                check:()=>false,
                preHidden:true,
                content:function(){
                    if(trigger.name=='useCard') trigger.directHit.addArray(game.players);
                    else trigger.directHit.add(player);
                },
            },
            "h_liangfan2":{
                audio:"h_liangfan",
                mark:true,
                mod:{
                    aiOrder:function(player,card,num){
                        if(get.itemtype(card)=='card'&&card.hasGaintag('h_liangfan')) return num+0.1;
                    },
                },
                intro:{
                    content:"使用“量反”牌造成伤害后，可获得目标角色的一张牌",
                },
                trigger:{
                    source:"damageEnd",
                },
                logTarget:"player",
                charlotte:true,
                onremove:function(player){
                    player.removeGaintag('h_liangfan');
                },
                prompt:(event)=>('量反：是否获得'+get.translation(event.player)+'的一张牌？'),
                filter:function(event,player){
                    var evt=event.getParent(2);
                    if(evt.name!='useCard'||evt.card!=event.card) return false;
                    if(!event.player.countGainableCards(player,'he')) return false;
                    return player.getHistory('lose',function(evt2){
                        if(evt2.getParent()!=evt) return false;
                        for(var i in evt2.gaintag_map){
                            if(evt2.gaintag_map[i].contains('h_liangfan')) return true;
                        }
                        return false;
                    }).length>0;
                },
                marktext:"反",
                content:function(){
                    player.gainPlayerCard(trigger.player,true,'he');
                },
            },
            "h_suishi":{
                audio:"ext:hh_国:true",
                trigger:{
                    global:"dying",
                },
                forced:true,
                content:function(){
                        player.draw();
                },
                group:"h_suishi2",
            },
            "h_suishi2":{
                trigger:{
                    global:"dieAfter",
                },
                audio:"ext:hh_国:true",
                forced:true,
                content:function(){
                        player.chooseToDiscard(1,true);
                },
            },
            "h_sijian":{
                trigger:{
                    player:"loseAfter",
                },
                direct:true,
                audio:"ext:hh_国:2",
                filter:function(event,player){
                    if(player.countCards('h')) return false;
                    return true;
                },
                check:function(event,player){ 
        return get.attitude(player,event.target)<0; 
    },
                content:function(){
        "step 0"; 
        player.chooseTarget(get.prompt('h_sijian')).ai=function(target){  
            return get.damageEffect(target,player,player); 
        }; 
        "step 1" 
            var target=result.targets[0]; 
            player.logSkill('h_sijian',target); 
            target.damage(); 
                },
                ai:{
                    threaten:0.8,
                    effect:{
                        target:function(card){ 
                if(card.name=='guohe'||card.name=='liuxinghuoyu') return 0.5; 
            },
                    },
                    noh:true,
                    skillTagFilter:function(player,tag){ 
            if(tag=='noh'){ 
                if(player.countCards('h')!=1) return false; 
            } 
        },
                },
            },
            "h_huoshui":{
                audio:"ext:hh_国:2",
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                forced:true,
                content:function(){
                    game.countPlayer(function(current){
                        if(current!=player&&!current.hasSkill('fengyin')){
                            player.line(current,'green');
                            current.addTempSkill('fengyin');
                        }
                    });
                },
            },
            "h_qingcheng":{
                audio:"ext:hh_国:2",
                enable:"phaseUse",
                filter:function(event,player){
                    return player.countCards('he',{type:'equip'});
                },
                filterCard:{
                    type:"equip",
                },
                position:"he",
                filterTarget:function(card,player,target){
                    return target!=player;
                },
                check:function(card){
                    var player=_status.event.player;
                    if(game.hasPlayer(function(current){
                        return get.attitude(player,current)>2&&current.isTurnedOver();
                    })){
                        return 10-get.value(card,player);
                    }
                    return 6-get.value(card,player);
                },
                content:function(){
                    'step 0'
                    target.turnOver();
                    'step 1'
                    target.draw(2);
                },
                ai:{
                    order:8,
                    result:{
                        target:function(player,target){
                            if(target.hasSkillTag('noturn')) return 0;
                            if(target.isTurnedOver()) return 2;
                            return -0.5;
                        },
                    },
                },
            },
            "h_mingshi":{
                audio:"ext:hh_国:2",
                trigger:{
                    player:"damageBegin3",
                },
                direct:true,
                filter:function(event,player){
                    return event.source&&event.source.hp>player.hp;
                },
                content:function(){
                    "step 0"
                    var next=player.chooseToDiscard(get.prompt2('h_mingshi'),{color:'black'});
                    next.set('ai',function(card){
                        return 9-get.value(card);
                    });
                    next.set('logSkill','h_mingshi');
                    "step 1"
                    if(result.bool){
                        trigger.num--;
                    }
                },
                ai:{
                    threaten:0.8,
                },
            },
            "h_lirang":{
                audio:"ext:hh_国:2",
                trigger:{
                    player:"loseAfter",
                },
                filter:function(event,player){
                    if(event.type!='discard') return false;
                    for(var i=0;i<event.cards2.length;i++){
                        if(get.position(event.cards2[i])=='d'){
                            return true;
                        }
                    }
                    return false;
                },
                direct:true,
                popup:false,
                content:function(){
                    "step 0"
                    if(trigger.delay==false) game.delay();
                    event.cards=[];
                    event.logged=false;
                    for(var i=0;i<trigger.cards2.length;i++){
                        if(get.position(trigger.cards2[i],true)=='d'){
                            event.cards.push(trigger.cards2[i]);
                            //ui.special.appendChild(trigger.cards[i]);
                        }
                    }
                    "step 1"
                    if(event.cards.length){
                        var goon=false;
                        for(var i=0;i<event.cards.length;i++){
                            if(event.cards[i].name=='du'){
                                goon=true;break;
                            }
                        }
                        if(!goon){
                            goon=game.hasPlayer(function(current){
                                return player!=current&&get.attitude(player,current)>1;
                            });
                        }
                        player.chooseCardButton(get.prompt('h_lirang'),event.cards,[1,event.cards.length]).set('ai',function(button){
                            if(!_status.event.goon||ui.selected.buttons.length) return 0;
                            if(button.link.name=='du') return 2;
                            return 1;
                        }).set('goon',goon);
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    if(result.bool){
                        event.togive=result.links.slice(0);
                        player.chooseTarget('将'+get.translation(result.links)+'交给一名角色',true,function(card,player,target){
                            return target!=player;
                        }).set('ai',function(target){
                            var att=get.attitude(_status.event.player,target);
                            if(_status.event.enemy){
                                return -att;
                            }
                            else{
                                if(att>2) return att/Math.sqrt(1+target.countCards('h'));
                                return att/Math.sqrt(1+target.countCards('h'))/5;
                            }
                        }).set('enemy',get.value(event.togive[0],player,'raw')<0);
                    }
                    else{
                        //game.cardsDiscard(event.cards);
                        event.finish();
                    }
                    "step 3"
                    if(result.bool){
                        if(!event.logged){
                            player.logSkill('h_lirang',result.targets);
                            event.logged=true;
                        }
                        else player.line(result.targets,'green');
                        for(var i=0;i<event.togive.length;i++){
                            event.cards.remove(event.togive[i]);
                        }
                        result.targets[0].gain(event.togive);
                        result.targets[0].$gain2(event.togive);
                        event.goto(1);
                    }
                    else{
                        //game.cardsDiscard(event.cards);
                        event.finish();
                    }
                },
                ai:{
                    expose:0.1,
                    effect:{
                        target:function(card,player,target,current){
                            if(target.hasFriend()&&get.tag(card,'discard')){
                                if(current<0) return 0;
                                return [1,1];
                            }
                        },
                    },
                },
            },
            "h_fenxun":{
                enable:"phaseUse",
                audio:"ext:hh_国:2",
                usable:1,
                position:"he",
                filterTarget:function(card,player,target){
                    return target!=player;
                },
                content:function(){
                    player.storage.h_fenxun2=target;
                    player.addTempSkill('h_fenxun2');
                },
                check:function(card){
                    if(card.name=='sha'&&_status.event.player.countCards('h','sha')<=1) return 0;
                    return 6-get.value(card);
                },
                filterCard:true,
                ai:{
                    order:4,
                    result:{
                        player:function(player,target){
                            if(get.distance(player,target)<=1) return 0;
                            var hs=player.getCards('h','shunshou');
                            if(hs.length&&player.canUse(hs[0],target,false)){
                                return 1;
                            }
                            var geteff=function(current){
                                return player.canUse('sha',current,false,true)&&get.effect(current,{name:'sha'},player,player)>0;
                            }
                            if(player.hasSha()&&geteff(target)){
                                var num=game.countPlayer(function(current){
                                    return current!=player&&get.distance(player,current)<=1&&geteff(current);
                                });
                                if(num==0){
                                    if(game.hasPlayer(function(current){
                                        return player.canUse('sha',current)&&geteff(current)&&current!=target;
                                    })){
                                        return 1;
                                    }
                                }
                                else if(num==1){
                                    return 1;
                                }
                            }
                            return 0;
                        },
                    },
                },
            },
            "h_fenxun2":{
                mark:"character",
                onremove:true,
                intro:{
                    content:"到$的距离视为1",
                },
                mod:{
                    globalFrom:function(from,to){
                        if(to==from.storage.h_fenxun2){
                            return -Infinity;
                        }
                    },
                },
            },
            "h_duanbing":{
                audio:"ext:hh_国:2",
                trigger:{
                    player:"useCard2",
                },
                filter:function(event,player){
                    if(event.card.name!='sha') return false;
                    return game.hasPlayer(function(current){
                        return !event.targets.contains(current)&&get.distance(player,current)<=1&&player.canUse(event.card,current);
                    });
                },
                direct:true,
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt('h_duanbing'),'为'+get.translation(trigger.card)+'增加一个目标',function(card,player,target){
                        return !_status.event.sourcex.contains(target)&&get.distance(player,target)<=1&&player.canUse(_status.event.card,target);
                    }).set('sourcex',trigger.targets).set('ai',function(target){
                        var player=_status.event.player;
                        return get.effect(target,_status.event.card,player,player);
                    }).set('card',trigger.card);
                    'step 1'
                    if(result.bool){
                        if(!event.isMine()&&!_status.connectMode) game.delayx();
                        event.target=result.targets[0];
                                                 
                    }
                    else{
                        event.finish();
                    }
                    'step 2'
                    player.logSkill('h_duanbing',event.target);
                    trigger.targets.push(event.target);
                                         

                },
                ai:{
                    effect:{
                        player:function(card,player,target){
                            if(card.name=='sha'){
                                if(player._h_duanbingtmp) return;
                                player._h_duanbingtmp=true;
                                if(get.effect(target,card,player,player)<=0){
                                    delete player._h_duanbingtmp;
                                    return;
                                }
                                if(game.hasPlayer(function(current){
                                    return current!=target&&get.distance(player,current)<=1&&
                                    player.canUse(card,current)&&get.effect(current,card,player,player)>0;
                                })){
                                    delete player._h_duanbingtmp;
                                    return [1,1];
                                }
                                delete player._h_duanbingtmp;
                            }
                        },
                    },
                },
                group:"h_duanbing2",
            },
            "h_duanbing2":{
                audio:["h_duanbing",2],
                trigger:{
                    player:"useCardToPlayered",
                },
                forced:true,
                logTarget:"target",
                shaRelated:true,
                filter:function(event,player,target){ 
        return event.card&&event.card.name=='sha'&&get.distance(player,event.target)<=1; 
    },
                content:function(){ 
trigger.getParent().directHit.add(trigger.target);
    },
            },
            "h_hengjiang":{
                audio:"ext:hh_国:2",
                trigger:{
                    player:"damageEnd",
                },
                check:function(event,player){
                    return get.attitude(player,_status.currentPhase)<0||!_status.currentPhase.needsToDiscard(2);
                },
                filter:function(event){
                    return _status.currentPhase&&_status.currentPhase.isIn()&&event.num>0;
                },
                logTarget:function(){
                    return _status.currentPhase;
                },
                content:function(){
                    "step 0"
                    event.count=trigger.num;
                    "step 1"
                    event.count--;
                    var source=_status.currentPhase;
                    if(source.hasSkill('h_hengjiang2')){
                        source.storage.h_hengjiang2++;
                        source.storage.h_hengjiang3.push(player);
                        source.storage.h_hengjiang3.sortBySeat(source);
                        source.updateMarks();
                    }
                    else{
                        source.storage.h_hengjiang3=[player];
                        source.storage.h_hengjiang2=1;
                        source.addTempSkill('h_hengjiang2');
                    }
                    "step 2"
                    if(event.count){
                        player.chooseBool(get.prompt2('h_hengjiang',_status.currentPhase)).set('ai',function(){
                            return lib.skill.h_hengjiang.check(_status.event.getTrigger(),_status.event.player);
                        })
                    }
                    else event.finish();
                    "step 3"
                    if(result.bool){
                        player.logSkill('h_hengjiang',_status.currentPhase);
                        event.goto(1);
                    }
                },
                ai:{
                    "maixie_defend":true,
                    notemp:true,
                },
            },
            "h_hengjiang2":{
                mark:true,
                charlotte:true,
                intro:{
                    content:"手牌上限-#",
                },
                mod:{
                    maxHandcard:function(player,num){
                        return num-2*player.storage.h_hengjiang2;
                    },
                },
                onremove:function(player){
                    delete player.storage.h_hengjiang2;
                    delete player.storage.h_hengjiang3;
                },
                trigger:{
                    player:"phaseDiscardEnd",
                },
                filter:function(event,player){
                    if(event.cards&&event.cards.length) return false;
                    var players=player.storage.h_hengjiang3;
                    for(var i=0;i<players.length;i++){
                        if(players[i].isIn()) return true;
                    }
                    return false;
                },
                forced:true,
                popup:false,
                content:function(){
                    var players=player.storage.h_hengjiang3;
                    var list=[];
                    for(var i=0;i<players.length;i++){
                        if(!list.contains(players[i])&&players[i].isIn()){
                            list.push(players[i])
                            players[i].logSkill('h_hengjiang',player);
                        }
                    }
                    game.asyncDraw(list,function(target){
                        return get.numOf(players,target);
                    });
                },
            },
            "h_xiongyi":{
                skillAnimation:true,
                animationColor:"gray",
                unique:true,
                enable:"phaseUse",
                audio:"ext:hh_国:2",
                limited:true,
                filterTarget:function(card,player,target){
                    if(get.mode()=='guozhan'){
                        if(player==target) return true;
                        if(player.identity=='ye') return false;
                        if(player.identity=='unknown'){
                            if(_status.yeidentity.contains(player._group)){
                                return false;
                            }
                            else if(get.zhu(player)||get.population(player._group)+1<=get.population()/2){
                                return player._group==target.identity;
                            }
                            else{
                                return false;
                            }
                        }
                        return player.identity==target.identity;
                    }
                    else{
                        return true;
                    }
                },
                multitarget:true,
                multiline:true,
                selectTarget:function(){
                    if(get.mode()=='guozhan') return -1;
                    return [1,3];
                },
                content:function(){
                    "step 0"
                    player.awakenSkill('h_xiongyi');
                    game.asyncDraw(targets,3);
                     for(var i=0;i<targets.length;i++){
                    targets[i].recover();
                    }
                },
                ai:{
                    order:1,
                    result:{
                        target:function(player){
                            var num=player.countCards('h');
                            if(player.hp==1) return 1;
                            if(player.hp==2&&num<=2) return 1;
                            if(player.hp==3&&num<=1) return 1;
                            if(game.phaseNumber<game.players.length*2) return 0;
                            if(player.hasUnknown()) return 0;
                            return 1;
                        },
                    },
                },
                mark:true,
                intro:{
                    content:"limited",
                },
                init:function(player,skill){
                    player.storage[skill]=false;
                },
            },
            "h_chuanxin":{
                audio:"ext:hh_国:2",
                trigger:{
                    source:"damageBegin2",
                },
                filter:function(event,player){
                    if(_status.currentPhase!=player) return false;
                    if(!_status.event.getParent('phaseUse')) return false;
                    if(event.card&&(event.card.name=='sha'||event.card.name=='juedou')){
                        if(get.mode()=='guozhan'){
                            return (event.player.identity!='qun'||player.identity=='ye')&&
                            !event.player.isUnseen()&&event.player.hasViceCharacter();
                        }
                        else{
                            var info=lib.character[event.player.name];
                            if(!info) return false;
                            var skills=event.player.getSkills();
                            for(var i=0;i<info[3].length;i++){
                                if(lib.skill[info[3][i]].fixed) continue;
                                if(skills.contains(info[3][i])) return true;
                            }
                        }
                    }
                    return false;
                },
                logTarget:"player",
                check:function(event,player){
                    if(get.mode()=='guozhan'){
                        if(!event.player.isUnseen(1)&&get.guozhanRank(event.player.name2)<4) return false;
                    }
                    if(event.player.hasSkill('subplayer')) return false;
                    if(get.attitude(player,event.player)<0){
                        if(event.player.hp==1&&event.player.countCards('e')<2&&event.player.name2!='gz_pangtong') return false;
                        return true;
                    }
                    return false;
                },
                content:function(){
                    'step 0'
                    trigger.cancel();
                    if(trigger.player.countCards('e')){
                        trigger.player.chooseControl(function(event,player){
                            if(get.mode()=='guozhan'&&get.guozhanRank(player.name2)<4) return 1;
                            if(player.hp==1) return 1;
                            if(player.hp==2&&player.countCards('e')>=2) return 1;
                            return 0;
                        }).set('choiceList',['弃置装备区内的所有牌并失去一点体力',get.mode()=='guozhan'?'移除副将牌':'随机移除武将牌上的一个技能']);
                                                
                    }
                    else{
                        event._result={index:1};
                    }
                    'step 1'
                    if(result.index==1){
                        if(get.mode()!='guozhan'){
                            var info=lib.character[trigger.player.name];
                            var skills=trigger.player.getSkills();
                            var list=[];
                            for(var i=0;i<info[3].length;i++){
                                if(lib.skill[info[3][i]].fixed) continue;
                                if(skills.contains(info[3][i])){
                                    list.push(info[3][i]);
                                }
                            }
                            if(list.length){
                                var skill=list.randomGet();
                                trigger.player.popup(skill);
                                trigger.player.disableSkill('h_chuanxin_disable',skill,true);
                                                                player.awakenSkill('h_chuanxin');
                            }
                        }
                        else{
                            trigger.player.removeCharacter(1);
                        }
                    }
                    else{
                        trigger.player.discard(trigger.player.getCards('e'));
                        trigger.player.loseHp();
                    }
                },
            },
            "h_zfengshi":{
                audio:"ext:hh_国:2",
                trigger:{
                    player:"useCardToPlayered",
                },
                filter:function(event,player){
                    return event.card.name=='sha';
                },
                logTarget:"target",
                check:function(event,player){
                    if(event.target.hasSkillTag('noe')) return false;
                    return get.attitude(player,event.target)<0;
                },
                content:function(){
                    trigger.target.chooseToDiscard('he',true);
                },
            },
            "h_tongduo":{
                audio:"ext:hh_国:2",
                trigger:{
                    global:"phaseJieshuBegin",
                },
                preHidden:true,
                check:function(event,player){ 
        return get.attitude(player,event.player)>0; 
    },
                logTarget:"target",
                filter:function(event,player){
                    if(player!=event.player&&!player.hasSkill('h_tongduo')) return false;
                    return event.player.getHistory('lose',function(evt){
                        return evt.type=='discard'&&evt.cards2.length>0&&evt.getParent('phaseDiscard').player==event.player;
                    }).length>0;
                },
                content:function(){
                    'step 0'
                    var num=0;
                    trigger.player.getHistory('lose',function(evt){
                        if(evt.type=='discard'&&evt.getParent('phaseDiscard').player==trigger.player) num+=evt.cards2.length;
                    });
                    num=Math.min(3,num);
                    event.num=num;
                        player.logSkill('h_tongduo',trigger.player);
                        trigger.player.draw(num);
                },
            },
            "h_qingyin":{
                audio:"ext:hh_国:2",
                enable:"phaseUse",
                limited:true,
                delay:false,
                skillAnimation:true,
                animationColor:"orange",
                content:function(){
                    'step 0'
                    player.awakenSkill('h_qingyin');
                    'step 1'
                        player.recover(player.maxHp-player.hp);
                        player.draw(player.maxHp-player.countCards('h'));
                    'step 2'
                    player.turnOver();
                },
                mark:true,
                intro:{
                    content:"limited",
                },
                init:function(player,skill){
                    player.storage[skill]=false;
                },
                ai:{
                    order:9,
                    result:{
                        player:function(player){
                            var num=player.countCards('h');
                            if(player.hp==1) return 1;
                            if(player.hp==2&&num<=1) return 1;
                            if(player.hp==3&&num==0) return 1;
                            return 0;
                        },
                    },
                },
            },
            "h_jinfa":{
                audio:"ext:hh_国:2",
                enable:"phaseUse",
                usable:1,
                filter:function(event,player){
                    return player.countCards('he')>0&&game.hasPlayer(function(current){
                        return current!=player&&current.countCards('he')>0;
                    })
                },
                filterCard:true,
                filterTarget:function(card,player,target){
                    return target!=player&&target.countCards('he')>0;
                },
                check:function(card){
                    return 6-get.value(card);
                },
                content:function(){
                    'step 0'
                    target.chooseCard('he','交给'+get.translation(player)+'一张装备牌，或令其获得你的一张牌',{type:'equip'}).set('ai',function(card){
                        if(_status.event.goon&&get.suit(card)=='spade') return 8-get.value(card);
                        return 5-get.value(card);
                    }).set('goon',target.canUse('sha',player,false)&&get.effect(player,{name:'sha'},target,target)>0);
                    'step 1'
                    if(!result.bool){
                        player.gainPlayerCard(target,'he',true);
                        event.finish();
                    }
                    else player.gain(result.cards,target,'give');
                    'step 2'
                    if(result.bool&&result.cards&&result.cards.length&&
                    target.isIn()&&player.isIn()&&get.suit(result.cards[0],target)=='spade'&&target.canUse('sha',player,false)) target.useCard({name:'sha',isCard:true},false,player);
                },
                ai:{
                    order:6,
                    result:{
                        player:function(player,target){
                            if(target.countCards('e',function(card){
                                return get.suit(card)=='spade'&&get.value(card)<8;
                            })&&target.canUse('sha',player,false)) return get.effect(player,{name:'sha'},target,player);
                            return 0;
                        },
                        target:function(player,target){
                            var es=target.getCards('e').sort(function(a,b){
                                return get.value(b,target)-get.value(a,target);
                            });
                            if(es.length) return -Math.min(2,get.value(es[0]))
                            return -2;
                        },
                    },
                },
            },
        },
        translate:{
            "h_sijian":"死谏",
            "h_suishi":"随势",
            "h_suishi2":"随势",
            "h_sijian_info":"当你失去最后的手牌时，你可以对一名其他角色造成1点伤害。",
            "h_suishi_info":"锁定技，当有角色进入濒死状态时，你摸一张牌；当其他角色死亡时，你弃一张牌",
            "h_huoshui":"祸水",
            "h_huoshui_info":"锁定技，准备阶段，你令所有其他角色的非锁定技失效直到回合结束。",
            "h_qingcheng":"倾城",
            "h_qingcheng_info":"出牌阶段，你可以弃置一张装备牌，然后令一名角色翻面并摸两张牌。",
            "h_mingshi":"名士",
            "h_mingshi_info":"当你受到伤害时，若伤害来源的体力值大于你，你可以弃置一张黑色手牌，令伤害值-1。",
            "h_lirang":"礼让",
            "h_lirang_info":"当你的牌因弃置而置入弃牌堆后，你可以将其中的任意张牌交给其他角色。",
            "h_fenxun":"奋迅",
            "h_fenxun2":"奋迅",
            "h_fenxun_info":"出牌阶段限一次，你可以弃置一张牌并选择一名其他角色，你于本回合内至其的距离视为1。",
            "h_duanbing":"短兵",
            "h_duanbing2":"短兵",
            "h_duanbing_info":"当你使用【杀】选择目标后，你可以令一名距离为1的其他角色也成为此牌的目标。且距离为1的其他角色不可闪避",
            "h_hengjiang":"横江",
            "h_hengjiang2":"横江",
            "h_hengjiang_info":"当你受到1点伤害后，你可以令当前回合角色本回合的手牌上限-2。然后若其弃牌阶段内没有弃牌，则你摸X张牌（X为你本回合内对其发动过〖横江〗的次数）。",
            "h_xiongyi":"雄异",
            "h_xiongyi_info":"限定技，出牌阶段，你可以选择至多三名角色，这些角色各摸三张牌然后回复1点体力",
            "h_chuanxin":"穿心",
            "h_chuanxin_info":"当你于出牌阶段内使用【杀】或【决斗】对目标角色造成伤害时，你可以防止此伤害。若如此做，该角色选择一项：1.弃置装备区里的所有牌，若如此做，其失去1点体力；2.随机移除主武将牌上的一个技能然后你本局对战不能再发动〖穿心〗。",
            "h_zfengshi":"锋矢",
            "h_zfengshi_info":"当你使用【杀】指定目标后，你可以令目标弃置一张牌。",
            "h_qiuan":"求安",
            "h_qiuan_info":"当你受到伤害后，若此伤害的渠道有对应的实体牌且你的武将牌上没有“函”，则你可以防止此伤害并将这些牌置于你的武将牌上，称为“函”。",
            "h_liangfan":"量反",
            "h_liangfan2":"量反",
            "h_liangfan_info":"锁定技，准备阶段开始时，若你的武将牌上有“函”，则你获得这些牌，然后失去1点体力。当你于此回合内因使用实体牌中包含“函”的牌且执行这些牌的效果而对目标角色造成伤害时，你可以获得目标角色的一张牌。",
            "h_daming":"达命",
            "h_daming_info":"你的出牌阶段开始时，你可弃置一张锦囊牌，横置一名角色并摸X张牌（X为拥有横置角色的势力数）。然后你选择一项：①视为对自己使用一张【桃】；②视为你对另一名角色使用一张雷【杀】。",
            "h_xiaoni":"嚣逆",
            "h_xiaoni_info":"锁定技，当你使用锦囊牌时，或成为其他角色使用锦囊牌的目标后，若你未受伤，则目标角色/你不可响应此牌。",
            "h_tongduo":"统度",
            "h_tongduo_info":"一名角色的结束阶段开始时，你可令其可以摸X张牌（X为其本回合弃牌阶段弃置的牌数且至多为3）。 ",
            "h_qingyin":"清隐",
            "h_qingyin_info":"限定技，出牌阶段，你可将体力值回满然后摸至体力值上限，然后翻面。",
            "h_jinfa":"矜伐",
            "h_jinfa_info":"出牌阶段限一次，你可弃置一张牌并令一名其他角色选择一项：①交给你一张装备牌，若你以此法获得了♠牌，则其视为对你使用一张【杀】。②你获得其一张牌。",
            "h_shilu":"嗜戮",
            "h_shilu_info":"①一名角色死亡时，你可以将其所有武将牌置于你的武将牌上，称为“戮”，若杀死其的角色是你，则你从剩余的武将牌堆随机额外获得两张“戮”。②准备阶段，你可以弃置至多X张牌，然后摸等量的牌（X为“戮”数）。",
            "hhxiongnve":"凶虐",
            "hhxiongnve_info":"①出牌阶段开始时，你可以将一张“戮”置入武将牌堆并选择一项：1. 本回合对“戮”对应的势力的角色造成的伤害+1；2. 本回合对“戮”对应的势力的角色造成伤害时，你获得其一张牌；3. 本回合对“戮”对应的势力的角色使用牌无次数限制。②出牌阶段结束时，你可以将两张“戮”置入武将牌堆并获得以下效果直到你的下个回合开始前：当你受到其他角色造成的伤害时,此伤害-1。",
    hxiaofan: "嚣翻",
    hxiaofan_info: "当你需要使用牌时，你可以观看牌堆底的X+1张牌并使用其中的一张。此牌结算结束时，你依次弃置以下前X个区域中的所有牌：⒈判定区、⒉装备区、⒊手牌区（X为本回合你使用过的牌中包含的类型数）。",
    hptuishi: "侻失",
    hptuishi_info: "锁定技。①你不能使用【无懈可击】。②当你使用点数为字母的牌时，你令此牌无效并摸一张牌，且你对手牌数小于你的角色使用的下一张牌无距离和次数限制。③当你使用牌结算完毕后，若此牌为你本回合使用的第三张或以上未造成伤害的伤害类卡牌，则你令〖嚣翻〗于本回合失效。",
               "hpcunmu":"寸目",
            "hpcunmu_info":"锁定技，当你摸牌时，改为从牌堆底摸牌。",
                hxiewei: "卸尾",
    hxiewei_info: "你可以将两张手牌置于武将牌上，称为「饵」，视为使用一张【杀】或【闪】。",
    hyouque: "诱阙",
    hyouque_info: "出牌阶段，你可以用点数最小的「饵」拼点。没赢的角色弃置点数大于其拼点牌的所有手牌，视为对赢的角色使用一张【杀】。此【杀】造成伤害后，你摸两张牌，若「饵」的花色均不为黑桃，此技能本阶段失效。",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_wenqin.jpg","h_tianfeng.jpg","h_dingfeng.jpg","h_mengda.jpg","h_pengyang.jpg","h_kongrong.jpg","h_zoushi.jpg","h_zangba.jpg","h_zhangren.jpg","hh_mateng.jpg","hh_liuba.jpg","h_sunchen.jpg"],"card":[],"skill":[]}}})