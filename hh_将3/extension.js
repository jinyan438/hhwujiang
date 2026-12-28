game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_将3",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_zhuran":["male","wu",4,["h_danshou"],[]],
            "h_guohuai":["male","wei",4,["h_jingce"],[]],
            "h_guanping":["male","shu",4,["h_longyin","h_jiezhong"],[]],
            "h_manchong":["male","wei",3,["h_junxing","h_yuce"],[]],
            "h_fuhuanghou":["female","qun",3,["h_zhuikong","h_qiuyuan"],[]],
            "h_liru":["male","qun",3,["h_mieji","h_juece","hfencheng"],[]],
            "h_caochong":["male","wei",3,["h_renxin","hchengxiang"],[]],
            "h_jianyong":["male","shu",3,["h_qiaoshui","h_jyzongshi"],[]],
            "h_yufan":["male","wu",3,["hzongxuan","hzhiyan"],[]],
            "h_panzhangmazhong":["male","wu",4,["h_duodao","h_anjian"],[]],
        },
        translate:{
            "h_zhuran":"朱然",
            "h_guohuai":"郭淮",
            "h_guanping":"关平",
            "h_manchong":"满宠",
            "h_fuhuanghou":"伏皇后",
            "h_liru":"李儒",
            "h_caochong":"曹冲",
            "h_jianyong":"简雍",
            "h_yufan":"虞翻",
            "h_panzhangmazhong":"潘璋马忠",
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
            "h_danshou":{
                audio:"ext:hh_将3:2",
                trigger:{
                    player:"shaBegin",
                },
                forced:true,
                content:function(){ 
         game.countPlayer(function(current){ 
            if(current!=player&&!current.hasSkill('chaofengyin')){ 
                current.addTempSkill('chaofengyin'); 
            } 
        }); 
    },
                group:["h_danshou2","h_danshou3"],
            },
            "h_danshou3":{
                audio:"ext:hh_将3:2",
                trigger:{
                    target:"useCardToTargeted",
                },
                direct:true,
                filter:function(event,player,name){ 
        return ((event.targets&&event.targets.contains(player)&&['basic'].contains(get.type(event.card,'trick')))); 
    },
                content:function(){ 
        'step 0' 
            var num=0; 
            game.countPlayer2(function(current){ 
                var history=current.getHistory('useCard'); 
                for(var j=0;j<history.length;j++){ 
                    if(['basic'].contains(get.type(history[j].card,'trick'))&&history[j].targets&&history[j].targets.contains(player)) num++; 
                } 
            }); 
            event.num=num; 
                player.draw(num); 
player.logSkill('h_danshou'); 
    },
            },
            "h_danshou2":{
                audio:"ext:hh_将3:2",
                trigger:{
                    player:"shaAfter",
                },
                forced:true,
                content:function(){ 
         game.countPlayer(function(current){ 
            if(current!=player&&current.hasSkill('chaofengyin')){ 
   
                current.removeSkill('chaofengyin'); 
            } 
        }); 
    },
            },
            chaofengyin:{
                init:function (player,skill){
                    var skills=player.getSkills(true,false);
                    for(var i=0;i<skills.length;i++){
                        if(get.skills[i]||lib.skill[skills[i]].charlotte){
                            skills.splice(i--,1);
                        }
                    }
                    player.disableSkill(skill,skills);
                },
                onremove:function (player,skill){
                    player.enableSkill(skill);
                },
                mark:true,
                locked:true,
                charlotte:true,
                intro:{
                    content:function (storage,player,skill){
                        var list=[];
                        for(var i in player.disabledSkills){
                            if(player.disabledSkills[i].contains(skill)){
                                list.push(i)
                            }
                        }
                        if(list.length){
                            var str='失效技能：';
                            for(var i=0;i<list.length;i++){
                                if(lib.translate[list[i]+'_info']){
                                    str+=get.translation(list[i])+'、';
                                }
                            }
                            return str.slice(0,str.length-1);
                        }
                    },
                },
            },
            "h_jingce":{
                audio:"ext:hh_将3:2",
                trigger:{
                    player:"phaseUseEnd",
                },
                frequent:true,
                filter:function(event,player){
                    return player.getHistory('useCard',function(evt){
                        return evt.getParent('phaseUse')==event;
                    }).length>0;
                },
                content:function(){
                    var list=[];
                    player.getHistory('useCard',function(evt){
                        if(evt.getParent('phaseUse')==trigger) list.add(get.type2(evt.card));
                    });
                    player.draw(list.length);
                },
                group:"h_jingce_add",
            },
            "h_jingce_add":{
                trigger:{
                    player:"loseEnd",
                },
                silent:true,
                firstDo:true,
                filter:function(event,player){
                    if(event.getParent().name!='useCard'||player!=_status.currentPhase) return false;
                    var list=player.getStorage('h_jingce2');
                    for(var i of event.cards){
                        if(!list.contains(get.suit(i,player))) return true;
                    }
                    return false;
                },
                content:function(){
                    if(!player.storage.h_jingce2) player.storage.h_jingce2=[];
                    for(var i of trigger.cards) player.storage.h_jingce2.add(get.suit(i,player));
                    player.storage.h_jingce2.sort();
                    player.addTempSkill('h_jingce2');
                    player.markSkill('h_jingce2');
                },
                forced:true,
                popup:false,
            },
            "h_jingce2":{
                onremove:true,
                intro:{
                    content:"当前已使用花色：$",
                },
                mod:{
                    maxHandcard:function(player,num){
                        return num+player.getStorage('h_jingce2').length;
                    },
                },
            },
            "h_longyin":{
                audio:"ext:hh_将3:2",
                shaRelated:true,
                trigger:{
                    global:"useCard",
                },
                direct:true,
                filter:function(event,player){
                    return event.card.name=='sha'&&player.countCards('he')>0&&event.player.isPhaseUsing();
                },
                content:function(){
                    'step 0'
                    var go=false;
                    if(get.attitude(player,trigger.player)>0){
                        if(get.color(trigger.card)=='red'){
                            go=true;
                        }
                        else if(trigger.addCount===false||!trigger.player.isPhaseUsing()) go=false;
                        else if(!trigger.player.hasSkill('paoxiao')&&
                            !trigger.player.hasSkill('tanlin3')&&
                            !trigger.player.hasSkill('zhaxiang2')&&
                            !trigger.player.hasSkill('fengnu')&&
                            !trigger.player.getEquip('zhuge')){
                            var nh=trigger.player.countCards('h');
                            if(player==trigger.player){
                                go=(player.countCards('h','sha')>0);
                            }
                            else if(nh>=4){
                                go=true;
                            }
                            else if(player.countCards('h','sha')){
                                if(nh==3){
                                    go=Math.random()<0.8;
                                }
                                else if(nh==2){
                                    go=Math.random()<0.5;
                                }
                            }
                            else if(nh>=3){
                                if(nh==3){
                                    go=Math.random()<0.5;
                                }
                                else if(nh==2){
                                    go=Math.random()<0.2;
                                }
                            }
                        }
                    }
                    var next=player.chooseToDiscard(get.prompt('h_longyin'),'弃置一张牌'+(get.color(trigger.card)=='red'?'并摸一张牌':'')+'，令'+get.translation(trigger.player)+'本次使用的【杀】不计入使用次数','he');
                    next.logSkill=['h_longyin',trigger.player];
                    next.set('ai',function(card){
                        if(_status.event.go){
                            return 6-get.value(card);
                        }
                        return 0;
                    });
                    next.set('go',go);
                    'step 1'
                    if(result.bool){
                        if(trigger.addCount!==false){
                            trigger.addCount=false;
                            trigger.player.getStat().card.sha--;
                        }
                        if(get.color(trigger.card)=='red'){
                            player.draw();
                        }
                        if(get.number(result.cards[0])==get.number(trigger.card)) player.restoreSkill('h_jiezhong');
                    }
                },
                ai:{
                    expose:0.2,
                },
            },
            "h_jiezhong":{
                audio:"ext:hh_将3:2",
                trigger:{
                    player:"phaseUseBegin",
                },
                limited:true,
                skillAnimation:true,
                animationColor:"orange",
                filter:function(event,player){
                    return player.countCards('h')<player.maxHp;
                },
                content:function(){
                    player.awakenSkill('h_jiezhong');
                    player.draw(Math.min(5,player.maxHp-player.countCards('h')));
                },
                mark:true,
                intro:{
                    content:"limited",
                },
                init:function(player,skill){
                    player.storage[skill]=false;
                },
            },
            "h_junxing":{
                enable:"phaseUse",
                audio:"ext:hh_将3:2",
                usable:1,
                filterCard:true,
                selectCard:[1,Infinity],
                filter:function(event,player){
                    return player.countCards('h')>0;
                },
                check:function(card){
                    if(ui.selected.cards.length) return -1;
                    return 6-get.value(card);
                },
                filterTarget:function(card,player,target){
                    return player!=target;
                },
                content:function(){
                    "step 0"
                    target.chooseToDiscard(cards.length,'弃置'+get.cnNumber(cards.length)+'张手牌并失去1点体力，或点取消将武将牌翻面并摸'+get.cnNumber(cards.length)+'张牌').set('ai',function(card){
                        var player=_status.event.player;
                        if(player.isTurnedOver()) return -1;
                        return (player.hp*player.hp)-get.value(card);
                    });
                    "step 1"
                    if(!result.bool){
                        target.turnOver();
                        target.draw(cards.length);
                    }
                    else target.loseHp();
                },
                ai:{
                    order:2,
                    expose:0.3,
                    threaten:1.8,
                    result:{
                        target:function(player,target){
                            if(target.hasSkillTag('noturn')) return 0;
                            if(target.isTurnedOver()) return 2;
                            return -1/(target.countCards('h')+1);
                        },
                    },
                },
            },
            "h_yuce":{
                audio:"ext:hh_将3:2",
                audioname:["re_manchong"],
                trigger:{
                    player:"damageEnd",
                },
                direct:true,
                filter:function(event,player){
                    return player.countCards('h')>0&&player.isDamaged();
                },
                content:function(){
                    "step 0"
                    var next=player.chooseCard(get.prompt2('h_yuce'));
                    next.set('ai',function(card){
                        if(get.type(card)=='basic') return 1;
                        return Math.abs(get.value(card))+1;
                    });
                    "step 1"
                    if(result.bool){
                        player.logSkill('h_yuce');
                        player.showCards(result.cards);
                        var type=get.type(result.cards[0],'trick');
                        if(trigger.source){
                            trigger.source.chooseToDiscard('弃置一张不为'+get.translation(type)+'牌的牌或令'+get.translation(player)+'回复一点体力',function(card){
                                return get.type(card,'trick')!=_status.event.type;
                            }).set('ai',function(card){
                                if(get.recoverEffect(_status.event.getParent().player,_status.event.player,_status.event.player)<0){
                                    return 7-get.value(card);
                                }
                                return 0;
                            }).set('type',type);
                        }
                        else{
                            event.recover=true;
                        }
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    if(event.recover){
                        player.recover();
                    }
                    else if(result.bool){
                        //player.draw();
                    }
                    else{
                        player.recover();
                    }
                },
                ai:{
                    effect:{
                        target:function(card,player,target){
                            if(get.tag(card,'damage'&&target.countCards('h'))){
                                return 0.8
                            }
                        },
                    },
                },
            },
            "h_zhuikong":{
                audio:"ext:hh_将3:2",
                trigger:{
                    global:"phaseZhunbeiBegin",
                },
                check:function(event,player){
                    if(get.attitude(player,event.player)<-2){
                        var cards=player.getCards('h');
                        if(cards.length>player.hp) return true;
                        for(var i=0;i<cards.length;i++){
                            var useful=get.useful(cards[i]);
                            if(useful<5) return true;
                            if(cards[i].number>7&&useful<7) return true;
                        }
                    }
                    return false;
                },
                logTarget:"player",
                filter:function(event,player){
                    return player.hp<player.maxHp&&player.canCompare(event.player);
                },
                content:function(){
                    "step 0"
                    player.chooseToCompare(trigger.player).set('small',(player.hp>1&&get.effect(player,{name:'sha'},trigger.player,player)>0&&Math.random()<0.9));
                    "step 1"
                    if(result.bool){
                        trigger.player.addTempSkill('zishou2');
                        event.finish();
                    }
                    else if(result.target&&get.position(result.target)=='d') player.gain(result.target,'gain2','log');
                    "step 2"
                    var card={name:'sha',isCard:true};
                    if(trigger.player.canUse(card,player,false)) trigger.player.useCard(card,player,false);
                },
            },
            "h_qiuyuan":{
                audio:"ext:hh_将3:2",
                trigger:{
                    target:"useCardToTarget",
                },
                direct:true,
                filter:function(event,player){
                    return event.card.name=='sha';
                },
                content:function(){
                    "step 0"
                    player.chooseTarget(get.prompt2('h_qiuyuan'),function(card,player,target){
                        return target!=player&&!_status.event.targets.contains(target)&&_status.event.playerx.canUse('sha',target,false)&&target.countCards('h');
                    }).set('ai',function(target){
                        var trigger=_status.event.getTrigger();
                        var player=_status.event.player;
                        return get.effect(target,trigger.card,trigger.player,player)+0.1;
                    }).set('targets',trigger.targets).set('playerx',trigger.player);
                    "step 1"
                    if(result.bool){
                        var target=result.targets[0];
                        player.logSkill('h_qiuyuan',target);
                        event.target=target;
                        target.chooseCard('交给'+get.translation(player)+
                        '一张牌，若此牌不为【闪】，则也成为此杀的额外目标',true).set('ai',function(card){
                            return -get.value(card,player,'raw');
                        }).set('sourcex',player);
                        game.delay();
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    if(result.bool){
                        player.gain(result.cards,event.target,'give');
                        if(get.name(result.cards[0])!='shan'){
                            trigger.getParent().targets.push(event.target);
                            trigger.getParent().triggeredTargets2.push(event.target);
                            game.log(event.target,'成为了额外目标');
                        }
                        game.delay();
                    }
                },
            },
            "h_juece":{
                audio:"ext:hh_将3:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                direct:true,
                filter:function(event,player){
                    return game.hasPlayer(function(current){
                        return current!=player&&current.getHistory('lose').length>0;
                    });
                },
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt('h_juece'),'对一名本回合失去过牌的其他角色造成1点伤害',function(card,player,target){
                        return _status.event.targets.contains(target);
                    }).set('targets',game.filterPlayer(function(current){
                        return current!=player&&current.getHistory('lose').length>0;
                    })).set('ai',function(target){
                        var player=_status.event.player;
                        return get.damageEffect(target,player,player);
                    });
                    'step 1'
                    if(result.bool){
                        var target=result.targets[0];
                        player.logSkill('h_juece',target);
                        target.damage('ice');
                    }
                },
            },
            "h_mieji":{
                audio:"ext:hh_将3:2",
                enable:"phaseUse",
                usable:1,
                filter:function(event,player){
                    return player.countCards('h',{type:['trick','delay'],color:'black'});
                },
                filterCard:function(card){
                    return get.color(card)=='black'&&get.type(card,'trick')=='trick';
                },
                filterTarget:function(card,player,target){
                    return target!=player&&target.countCards('he')>0;
                },
                discard:false,
                delay:false,
                check:function(card){
                    return 8-get.value(card);
                },
                content:function(){
                    'step 0'
                    player.showCards(cards);
                    'step 1'
                    cards[0].fix();
                    ui.cardPile.insertBefore(cards[0],ui.cardPile.firstChild);
                    game.updateRoundNumber();
                    'step 2'
                    target.chooseCard('he',true).set('prompt','选择交给'+get.translation(player)+'一张锦囊牌，或依次弃置两张非锦囊牌。');
                    'step 3'
                    if(result.cards&&result.cards.length){
                        if(get.type2(result.cards[0])=='trick'){
                            player.gain(result.cards,target,'giveAuto');
                            event.finish();
                        }
                        else target.discard(result.cards);
                    }
                    else event.finish();
                    'step 4'
                    if(target.countCards('he',function(card){
                        return get.type2(card)!='trick';
                    })) target.chooseToDiscard('he',true,function(card){
                        return get.type2(card)!='trick';
                    });
                },
                ai:{
                    order:9,
                    result:{
                        target:-1,
                    },
                },
            },
                hfencheng: {
        audio: 2,
        audioname: ["h_liru"],
        audioname2: {
            h_dongzhuo: "hfencheng_h_dongzhuo",
        },
        enable: "phaseUse",
        filterTarget: lib.filter.notMe,
        limited: true,
        line: "fire",
        skillAnimation: "epic",
        animationColor: "fire",
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            let targets = game.filterPlayer(current => current != player);
            targets.sortBySeat(event.target);
            let num = 1;
            if (targets.length) {
                for (const target of targets) {
                    if (target.isIn()) {
                        player.line(target, "fire");
                        const { result } = await target
                            .chooseToDiscard("he", "焚城：弃置至少" + get.cnNumber(num) + "张牌，或受到2点火焰伤害", [num, Infinity], "allowChooseAll")
                            .set("ai", card => {
                                if (ui.selected.cards.length >= get.event("num")) {
                                    return -1;
                                }
                                if (get.player().hasSkillTag("nofire")) {
                                    return -1;
                                }
                                if (get.event().res >= 0) {
                                    return 6 - get.value(card);
                                }
                                if (get.type(card) != "basic") {
                                    return 10 - get.value(card);
                                }
                                return 8 - get.value(card);
                            })
                            .set("num", num)
                            .set("res", get.damageEffect(target, player, target, "fire"));

                        if (!result.bool) {
                            await target.damage(2, "fire");
                            num = 1;
                        } else {
                            num = result.cards.length + 1;
                        }
                    }
                }
            }
        },
        subSkill: { h_dongzhuo: { audio: 1 } },
        ai: {
            order: 1,
            result: {
                player(player, target) {
                    if (player.hasUnknown(2)) {
                        return 0;
                    }
                    let num = 0,
                        eff = 0,
                        players = game
                            .filterPlayer(current => {
                                return current != player;
                            })
                            .sortBySeat(target);
                    for (const target of players) {
                        if (get.damageEffect(target, player, target, "fire") >= 0) {
                            num = 0;
                            continue;
                        }
                        let shao = false;
                        num++;
                        if (
                            target.countCards("he", card => {
                                if (get.type(card) != "basic") {
                                    return get.value(card) < 10;
                                }
                                return get.value(card) < 8;
                            }) < num
                        ) {
                            shao = true;
                        }
                        if (shao) {
                            eff -= 4 * (get.realAttitude || get.attitude)(player, target);
                            num = 0;
                        } else {
                            eff -= (num * (get.realAttitude || get.attitude)(player, target)) / 4;
                        }
                    }
                    if (eff < 4) {
                        return 0;
                    }
                    return eff;
                },
            },
        },
    },
            "h_renxin":{
                trigger:{
                    global:"dying",
                },
                audio:"ext:hh_将3:2",
                filter:function(event,player){
                    return event.player!=player&&event.player.hp<=0&&player.countCards('h')>0;
                },
                check:function(event,player){
                    if(get.attitude(player,event.player)<0) return false;
                    if(player.countCards('h',{name:['tao','jiu']})+event.player.hp<0) return false;
                    return true;
                },
                content:function(){
                    'step 0'
                    player.turnOver();
                    'step 1'
                    trigger.player.gain(player.getCards('h'),'give',player);
                    'step 2'
                    trigger.player.recoverTo(1);
                },
            },
            hchengxiang: {
        audio: 2,
        filter(event, player) {
            return event.num > 0;
        },
        getIndex(event, player) {
            return event.num;
        },
        trigger: { player: "damageEnd" },
        frequent: true,
        intro: {
            content: "下次发动【称象】多亮出$张牌",
        },
        content: function () {
            "step 0";
            let mark = player.countMark("hchengxiang");
            player.removeMark("hchengxiang", mark, false);
            event.cards = get.cards(4 + mark);
            game.cardsGotoOrdering(event.cards);
            event.videoId = lib.status.videoId++;
            game.broadcastAll(
                function (player, id, cards, num) {
                    var str;
                    if (player == game.me && !_status.auto) {
                        str = "称象：选择任意张点数不大于" + num + "的牌";
                    } else {
                        str = "称象";
                    }
                    var dialog = ui.create.dialog(str, cards);
                    dialog.videoId = id;
                },
                player,
                event.videoId,
                event.cards,
                event.name == "oldchengxiang" ? 12 : 13
            );
            event.time = get.utc();
            game.addVideo("showCards", player, ["称象", get.cardsInfo(event.cards)]);
            game.addVideo("delay", null, 2);
            "step 1";
            var next = player.chooseButton([0, 4]);
            next.set("dialog", event.videoId);
            next.set("filterButton", function (button) {
                var num = 0;
                for (var i = 0; i < ui.selected.buttons.length; i++) {
                    num += get.number(ui.selected.buttons[i].link);
                }
                return num + get.number(button.link) <= _status.event.maxNum;
            });
            next.set("maxNum", event.name == "oldchengxiang" ? 12 : 13);
            next.set("ai", function (button) {
                let player = _status.event.player,
                    name = get.name(button.link),
                    val = get.value(button.link, player);
                if (name === "tao") return val + 2 * Math.min(3, 1 + player.getDamagedHp());
                if (name === "jiu" && player.hp < 3) return val + 2 * (2.8 - player.hp);
                if (name === "wuxie" && player.countCards("j") && !player.hasWuxie()) return val + 5;
                if (player.hp > 1 && player.hasSkill("renxin") && player.hasFriend() && get.type(button.link) === "equip") return val + 4;
                return val;
            });
            "step 2";
            if (result.bool && result.links) {
                var cards2 = [];
                for (var i = 0; i < result.links.length; i++) {
                    cards2.push(result.links[i]);
                    cards.remove(result.links[i]);
                }
                event.cards2 = cards2;
            } else {
                event.finish();
            }
            var time = 1000 - (get.utc() - event.time);
            if (time > 0) {
                game.delay(0, time);
            }
            "step 3";
            game.broadcastAll("closeDialog", event.videoId);
            var cards2 = event.cards2;
            player.gain(cards2, "log", "gain2");
            let num = cards2.reduce((num, i) => {
                return num + get.number(i, player);
            }, 0);
            if (num == 13) player.addMark("hchengxiang", 1, false);
        },
        ai: {
            maixie: true,
            maixie_hp: true,
            effect: {
                target: function (card, player, target) {
                    if (get.tag(card, "damage")) {
                        if (player.hasSkillTag("jueqing", false, target)) return [1, -2];
                        if (!target.hasFriend()) return;
                        if (target.hp >= 4) return [1, 2];
                        if (target.hp == 3) return [1, 1.5];
                        if (target.hp == 2) return [1, 0.5];
                    }
                },
            },
        },
    },
            "h_qiaoshui":{
                audio:"ext:hh_将3:2",
                enable:"phaseUse",
                filterTarget:function(card,player,target){
                    return player.canCompare(target);
                },
                filter:function(event,player){
                    return player.countCards('h')>0;
                },
                content:function(){
                    'step 0'
                    player.chooseToCompare(target);
                    'step 1'
                    if(result.bool) player.addTempSkill('qiaoshui3','phaseUseEnd');
                    else{
                        player.addTempSkill('qiaoshui4');
                        event.getParent(3).skipped=true;
                    }
                },
                ai:{
                    order:function(item,player){
                        if(player.countCards('h',function(card){
                            return player.hasValueTarget(card);
                        })) return 10;
                        return 1;
                    },
                    result:{
                        target:function(player,target){
                            if(player.countCards('h',function(card){
                                return player.hasValueTarget(card);
                            })){
                                if(player.hasSkill('qiaoshui3')) return 0;
                                var nd=!player.needsToDiscard();
                                if(player.hasCard(function(card){
                                    if(get.position(card)!="h") return false;
                                    var val=get.value(card)
                                    if(nd&&val<0) return true;
                                    if(val<=5){
                                        return card.number>=12;
                                    }
                                    if(val<=6){
                                        return card.number>=13;
                                    }
                                    return false;
                                })) return -1;
                                return 0;
                            }
                            return -1;
                        },
                    },
                },
            },
            "h_jyzongshi":{
                audio:"ext:hh_将3:2",
                audioname:["re_jianyong"],
                trigger:{
                    player:["chooseToCompareAfter","compareMultipleAfter"],
                    target:["chooseToCompareAfter","compareMultipleAfter"],
                },
                filter:function(event,player){
                    if(event.preserve) return false;
                    if(player==event.player){
                        if(event.num1>event.num2){
                            return !get.owner(event.card2);
                        }
                        else{
                            return !get.owner(event.card1);
                        }
                    }
                    else{
                        if(event.num1<event.num1){
                            return !get.owner(event.card1);
                        }
                        else{
                            return !get.owner(event.card2);
                        }
                    }
                },
                check:function(event,player){
                    if(player==event.player){
                        if(event.num1>event.num2){
                            return event.card2.name!='du';
                        }
                        else{
                            return event.card1.name!='du';
                        }
                    }
                    else{
                        if(event.num1<event.num2){
                            return event.card1.name!='du';
                        }
                        else{
                            return event.card2.name!='du';
                        }
                    }
                },
                content:function(){
                    if(player==trigger.player){
                        if(trigger.num1>trigger.num2){
                            player.gain(trigger.card2,'gain2','log');
                        }
                        else{
                            player.gain(trigger.card1,'gain2','log');
                        }
                    }
                    else{
                        if(trigger.num1<trigger.num2){
                            player.gain(trigger.card1,'gain2','log');
                        }
                        else{
                            player.gain(trigger.card2,'gain2','log');
                        }
                    }
                },
            },
            hzongxuan: {
        audio: 2,
        trigger: { global: ["loseAfter", "loseAsyncAfter"] },
        filter(event, player) {
            if (event.type != "discard" || event.getlx === false) return false;
            return get.info("hzongxuan").getCards(event, player).length;
        },
        check(event, player) {
            if (event.getParent(3).name != "phaseDiscard") return false;
            const cards = get.info("hzongxuan").getCards(event, player);
            return game.hasPlayer(target => {
                if (cards.some(i => get.type(i, null, target) == "equip") && (get.attitude(player, target) > 0 || get.recoverEffect(target, player, player) > 0)) return true;
                if (cards.some(i => get.type(i, null, target) != "equip") && target.getHp() >= player.getHp() && get.effect(target, { name: "losehp" }, player, player) > 0) return true;
                return false;
            });
        },
        async content(event, trigger, player) {
            const {
                result: { bool, moved },
            } = await player
                .chooseToMove("纵玄：将任意张牌置于牌堆顶", true)
                .set("list", [["本次弃置的牌", get.info("hzongxuan").getCards(trigger, player)], ["牌堆顶"]])
                .set("filterOk", moved => moved[1].length)
                .set("processAI", list => {
                    const player = get.event("player");
                    const cards = list[0][1].slice(),
                        cards2 = cards.filter(card => {
                            return game.hasPlayer(target => {
                                if (get.type(card, null, target) == "equip" && (get.attitude(player, target) > 0 || get.recoverEffect(target, player, player) > 0)) return true;
                                if (get.type(card, null, target) != "equip" && target.getHp() >= player.getHp() && get.effect(target, { name: "losehp" }, player, player) > 0) return true;
                                return false;
                            });
                        }),
                        cards3 = cards2.length ? cards2.randomGet() : cards.randomGet();
                    return [[], [cards3]];
                });
            if (bool) {
                let cards = moved[1].slice();
                game.log(player, "将", cards, "置于了牌堆顶");
                while (cards.length) {
                    ui.cardPile.insertBefore(cards.pop().fix(), ui.cardPile.firstChild);
                }
            }
        },
        getCards(event, player) {
            let cards = [];
            for (const target of [player, player.getPrevious()]) {
                const evt = event.getl(target);
                if (evt && evt.cards2 && evt.cards2.some(i => get.position(i) == "d")) {
                    if (
                        target == player ||
                        target
                            .getHistory("lose", evt => {
                                return evt.type == "discard" && evt.getlx !== false;
                            })
                            .indexOf(event) == 0
                    ) {
                        cards.addArray(evt.cards2.filter(i => get.position(i) == "d"));
                    }
                }
            }
            return cards;
        },
    },
    hzhiyan: {
        audio: "zhiyan",
        audioname: ["re_yufan"],
        trigger: { global: "phaseJieshuBegin" },
        filter(event, player) {
            return event.player == player || event.player == player.getPrevious();
        },
        direct: true,
        async content(event, trigger, player) {
            const {
                result: { bool, targets },
            } = await player
                .chooseTarget(get.prompt2("hzhiyan"))
                .set("ai", target => {
                    const player = get.event("player"),
                        cards = get.event("cards");
                    if (!cards.length) return 0;
                    const card = cards[0],
                        att = get.attitude(player, target);
                    if (get.type(card, null, target) == "equip" && (get.attitude(player, target) > 0 || get.recoverEffect(target, player, player) > 0)) return get.recoverEffect(target, player, player) * 20 + att / 114514;
                    if (get.type(card, null, target) != "equip") {
                        if (target.getHp() !== player.getHp()) return get.effect(target, { name: "losehp" }, player, player) * 20 - att / 114514;
                        return get.effect(target, { name: "draw" }, player, player);
                    }
                    return 0;
                })
                .set("cards", Array.from(ui.cardPile.childNodes || []) || []);
            if (bool) {
                const target = targets[0];
                player.logSkill("hzhiyan", target);
                const { result } = await target.draw("visible");
                if (result) {
                    const card = result[0];
                    if (get.type(card, null, target) == "equip") {
                        if (target.getCards("h").includes(card) && target.hasUseTarget(card)) {
                            const {
                                result: { bool },
                            } = await target.chooseUseTarget(card, true, "nopopup");
                            if (bool) await target.recover();
                        }
                    } else if (target.getHp() !== player.getHp()) await target.loseHp();
                }
            }
        },
        ai: { expose: 0.2 },
    },
            "h_anjian":{
                trigger:{
                    player:"useCardToPlayered",
                },
                forced:true,
                audio:"ext:hh_将3:2",
                filter:function(event,player){
                    return event.card.name=='sha'&&!event.target.inRange(player);
                },
                logTarget:"target",
                content:function(){
                    trigger.getParent().h_anjian_buffed=true;
                    var map=trigger.customArgs;
                    var id=trigger.target.playerid;
                    if(!map[id]) map[id]={};
                    if(!map[id].extraDamage) map[id].extraDamage=0;
                    map[id].extraDamage++;
                    trigger.target.addTempSkill('h_anjian2');
                    trigger.target.addTempSkill('h_anjian4');
                    trigger.target.storage.h_anjian2.add(trigger.card);
                },
                ai:{
                    "unequip_ai":true,
                    skillTagFilter:function(player,tag,arg){
                        if(arg&&arg.name=='sha'&&arg.target&&!arg.target.inRange(player)) return true;
                        return false;
                    },
                },
            },
            "h_anjian2":{
                firstDo:true,
                ai:{
                    "unequip2":true,
                },
                init:function(player,skill){
                    if(!player.storage[skill]) player.storage[skill]=[];
                },
                onremove:true,
                trigger:{
                    player:["damage","damageCancelled","damageZero"],
                    target:["shaMiss","useCardToExcluded"],
                },
                charlotte:true,
                filter:function(event,player){
                    return player.storage.h_anjian2&&event.card&&player.storage.h_anjian2.contains(event.card);
                },
                silent:true,
                forced:true,
                popup:false,
                priority:12,
                content:function(){
                    player.storage.h_anjian2.remove(trigger.card);
                    if(!player.storage.h_anjian2.length) player.removeSkill('h_anjian2');
                },
            },
            "h_anjian3":{
                mod:{
                    cardSavable:function(card){
                        if(card.name=='tao') return false;
                    },
                },
            },
            "h_anjian4":{
                trigger:{
                    player:"dyingBegin",
                },
                forced:true,
                silent:true,
                firstDo:true,
                filter:function(event,player){
                    return event.getParent(2).h_anjian_buffed=true;
                },
                content:function(){
                    player.addTempSkill('h_anjian3',{global:['dyingEnd','phaseEnd']});
                },
                popup:false,
            },
            "h_duodao":{
                trigger:{
                    target:"useCardToTargeted",
                },
                filter:function(event,player){
                    return event.card.name=='sha'&&(get.color(event.card)=='red'?event.player.getEquip(1):player.countCards('he')>0);
                },
                direct:true,
                audio:"ext:hh_将3:2",
                content:function(){
                    'step 0'
                    var prompt='弃置一张牌'
                    if(trigger.player.getEquip(1)) prompt+=('，然后获得'+get.translation(trigger.player)+'装备区中的'+get.translation(trigger.player.getEquip(1)));
                    var next=player.chooseToDiscard('he',get.prompt('h_duodao',trigger.player),prompt);
                    next.logSkill=['h_duodao',trigger.player];
                    next.set('ai',function(card){
                        if(!_status.event.getTrigger().player.getEquip(1)) return 0;
                        if(get.attitude(_status.event.player,_status.event.getTrigger().player)*get.value(_status.event.getTrigger().player.getEquip(1))<=0){
                            return 6-get.value(card);
                        }
                        return 0;
                    });
                    'step 1'
                    if(result.bool&&trigger.player.getEquip(1)){
                        if(!result.cards||!result.cards.length) player.logSkill('h_duodao',trigger.player);
                        player.gain(trigger.player.getEquip(1),trigger.player,'give','bySelf');
                    }
                },
            },
        },
        translate:{
            "h_danshou":"胆守",
            "h_danshou_info":"锁定技，当你使用杀前，直到杀结算完除你以外所有角色技能失效；当你成为基本牌的目标后，你摸X张牌（X为你本回合内成为过基本牌的目标的次数）。",
            "h_danshou3":"胆守",
            "h_danshou3_info":"",
            "h_danshou2":"胆守",
            "h_danshou2_info":"",
            chaofengyin:"终结",
            "chaofengyin_info":"",
            "h_jingce":"精策",
            "h_jingce2":"精策",
            "h_jingce_add":"精策",
            "h_jingce_info":"当你于一回合内首次使用某种花色的手牌时，你的手牌上限+1。出牌阶段结束时，你可以摸X张牌（X为你本阶段内使用过的牌的类型数）。",
            "h_longyin":"龙吟",
            "h_longyin_info":"当一名角色于其出牌阶段使用【杀】时，你可弃置一张牌令此【杀】不计入出牌阶段使用次数。若此【杀】为红色，则你摸一张牌；若你以此法弃置的牌与此【杀】点数相同，则你重置“竭忠”。",
            "h_jiezhong":"竭忠",
            "h_jiezhong_info":"限定技，出牌阶段开始时，你可以将手牌补至手牌上限（至多摸五张）。",
            "h_yuce":"御策",
            "h_yuce_info":"当你受到伤害后，你可以展示一张手牌，并令伤害来源选择一项：弃置一张与此牌类型不同的手牌，或令你回复一点体力。",
            "h_junxing":"峻刑",
            "h_junxing_info":"出牌阶段限一次，你可以弃置任意张手牌并选择一名其他角色。该角色选择一项：1.弃置X张牌并失去1点体力。2.翻面并摸X张牌。（X为你弃置的牌数）",
            "h_zhuikong":"惴恐",
            "h_zhuikong_info":"其他角色的回合开始时，若你已受伤，你可与其拼点：若你赢，本回合该角色只能对自己使用牌；若你没赢，你获得其拼点的牌，然后其视为对你使用一张【杀】。",
            "h_qiuyuan":"求援",
            "h_qiuyuan_info":"当你成为【杀】的目标时，你可以令一名有手牌的其他角色正面朝上交给你一张牌。若此牌不为【闪】，则该角色也成为此【杀】的额外目标。",
            "h_juece":"绝策",
            "h_juece_info":"结束阶段，你可以对一名本回合内失去过牌的角色造成1点寒冰伤害。",
            "h_mieji":"灭计",
            "h_mieji_info":"出牌阶段限一次，你可以将一张黑色锦囊牌置于牌堆顶，然后令一名有牌的其他角色选择一项：交给你一张锦囊牌，或依次弃置两张非锦囊牌。",
            "hfencheng":"焚城",
            "hfencheng_info":"限定技。出牌阶段，你可以指定一名其他角色，令从其开始的其他角色依次选择一项：⒈弃置至少X张牌（X为上一名角色弃置的牌数+1）。⒉你对其造成2点火焰伤害。",
            "h_renxin":"仁心",
            "h_renxin_info":"其他角色进入濒死状态时，你可以将所有手牌交给该角色并翻面，然后该角色回复至1点体力。",
            "hchengxiang":"称象",
            "hchengxiang_info":"当你受到1点伤害后，你可以亮出牌堆顶的四张牌，然后获得其中任意张点数之和不大于13的牌；若获得的牌点数之和刚好为13，下次发动【称象】额外亮出一张牌。",
            "h_jyzongshi":"纵适",
            "h_jyzongshi_info":"当你拼点赢时，你可以获得对方此次拼点的牌；当你拼点没赢时，你可以收回你此次拼点的牌。",
            "h_qiaoshui":"巧说",
            "h_qiaoshui_info":"出牌阶段，你可与一名其他角色拼点。若你赢，你使用的下一张基本牌或普通锦囊牌可以额外指定任意一名其他角色为目标或减少指定一个目标；若你没赢，你结束出牌阶段且本回合内锦囊牌不计入手牌上限。",
            "hzongxuan":"纵玄",
            "hzongxuan_place":"纵玄",
            "hzongxuan_info":"当你弃置而失去牌后，或你的上家每回合因弃置首次失去牌后，你可以将位于弃牌堆的这些牌中的任意牌以任意顺序置于牌堆顶。",
            "hzhiyan":"直言",
            "hzhiyan_info":"你或你的上家的结束阶段，你可以令一名角色正面朝上摸一张牌，然后若此牌：为装备牌，则其使用此牌并回复1点体力；不为装备牌且其体力值不等于你，则其失去1点体力。",
            "h_duodao":"夺刀",
            "h_duodao_info":"当你成为【杀】的目标后，你可以弃置一张牌。然后你获得此【杀】使用者装备区里的武器牌。",
            "h_anjian":"暗箭",
            "h_anjian2":"暗箭",
            "h_anjian3":"暗箭",
            "h_anjian4":"暗箭",
            "h_anjian_info":"锁定技，当你使用【杀】指定目标后，若你不在其攻击范围内，则此杀伤害+1且无视其防具。若其因执行此【杀】的效果受到伤害而进入濒死状态，则其不能使用【桃】直到此濒死事件结算结束。",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_yufan.jpg","h_guohuai.jpg","h_liru.jpg","h_zhuran.jpg","h_guanping.jpg","h_manchong.jpg","h_jianyong.jpg","h_fuhuanghou.jpg","h_caochong.jpg","h_panzhangmazhong.jpg"],"card":[],"skill":[]}}})