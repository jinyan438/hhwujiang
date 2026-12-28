game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_将1",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_fazheng":["male","shu",3,["h_enyuan","hxuanhuo"],[]],
            "h_xushu":["male","shu",4,["h_zhuhai","h_qianxin","h_wuyan"],[]],
            "h_maus":["male","shu",3,["h_xinzhan","h_zhiman","h_huilei"],[]],
            "h_yujin":["male","wei",4,["h_zhenjun","h_yizhong"],[]],
            "h_zhangchunhua":["female","wei",3,["h_jueqing","h_shangshi","holjianmie"],[]],
            "h_lingtong":["male","wu",4,["h_xuanfeng","h_yongjin"],[]],
            "h_chengong":["male","qun",3,["h_mingce","h_zhichi"],[]],
            "h_caozhi":["male","wei",3,["h_jiushi","h_luoying","h_chengzhang"],[]],
            "h_xusheng":["male","wu",4,["h_pojun","h_yicheng"],[]],
            "h_wuguotai":["female","wu",3,["hganlu","hbuyi"],[]],
            "h_gaoshun":["male","qun",4,["h_xianzhen","hjinjiu"],[]],
        },
        translate:{
            "h_fazheng":"法正",
            "h_xushu":"徐庶",
            "h_maus":"马谡",
            "h_yujin":"于禁",
            "h_zhangchunhua":"张春华",
            "h_lingtong":"凌统",
            "h_chengong":"陈宫",
            "h_caozhi":"曹植",
            "h_xusheng":"徐盛",
            "h_wuguotai":"吴国太",
            "h_gaoshun":"高顺",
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
            hhuishi: {
        audio: 2,
        trigger: { player: "phaseDrawBegin1" },
        filter: function (event, player) {
            return ui.cardPile.childElementCount % 10 > 0 && !event.numFixed;
        },
        preHidden: true,
        prompt: function () {
            return get.prompt("hhuishi") + "（当前牌堆尾数：" + (ui.cardPile.childElementCount % 10) + "）";
        },
        check: function (event, player) {
            return ui.cardPile.childElementCount % 10 > 3;
        },
        content: function () {
            "step 0";
            trigger.changeToZero();
            var cards = game.cardsGotoOrdering(get.cards(ui.cardPile.childElementCount % 10)).cards;
            var num = Math.ceil(cards.length / 2);
            var next = player.chooseToMove("慧识：将" + get.cnNumber(num) + "张牌置于牌堆底并获得其余的牌", true);
            next.set("list", [["牌堆顶的展示牌", cards], ["牌堆底"]]);
            next.set("filterMove", function (from, to, moved) {
                if (moved[0].includes(from) && to == 1) return moved[1].length < _status.event.num;
                return true;
            });
            next.set("filterOk", function (moved) {
                return moved[1].length == _status.event.num;
            });
            next.set("num", num);
            next.set("processAI", function (list) {
                var cards = list[0][1].slice(0).sort(function (a, b) {
                    return get.value(b) - get.useful(a);
                });
                return [cards, cards.splice(cards.length - _status.event.num)];
            });
            "step 1";
            if (result.bool) {
                var list = result.moved;
                if (list[0].length) player.gain(list[0], "gain2");
                while (list[1].length) ui.cardPile.appendChild(list[1].shift().fix());
            }
        },
    },
            "h_enyuan":{
                locked:true,
                group:["h_enyuan1","h_enyuan2","h_enyuan3"],
                ai:{
                    "maixie_defend":true,
                    effect:{
                        target:function(card,player,target){ 
                if(player.hasSkillTag('jueqing',false,target)) return [1,-2]; 
                if(!target.hasFriend()) return; 
                if(get.tag(card,'damage')) return [1,0,0,-1]; 
            },
                    },
                },
            },
            "h_enyuan1":{
                trigger:{
                    player:"recoverEnd",
                },
                forced:false,
                audio:"ext:hh_将1:true",
                filter:function(event,player){
                    return event.source&&event.source!=player;
                },
                content:function(){
                    trigger.source.draw(2);
                },
            },
            "h_enyuan2":{
                trigger:{
                    player:"damageEnd",
                },
                forced:false,
                audio:"ext:hh_将1:2",
                filter:function(event,player){
                    return event.source&&event.source!=player;
                },
                check:function(event,player){
                    return get.attitude(player,event.source)<=0;
                },
                content:function(){
                    "step 0"
                    trigger.source.chooseCard('交出一张红桃牌或流失一点体力',function(card){
                        return get.suit(card)=='heart';
                    }).set('ai',function(card){
                        if(get.attitude(_status.event.player,_status.event.getParent().player)>0){
                            return 11-get.value(card);
                        }
                        else{
                            return 7-get.value(card);
                        }
                    });
                    "step 1"
                    if(result.bool){
                        player.gain(result.cards,'giveAuto',trigger.source);
                    }
                    else{
                        trigger.source.loseHp();
                    }
                },
            },
            "h_enyuan3":{
                audio:"ext:hh_将1:true",
                trigger:{
                    player:"gainEnd",
                },
                filter:function(event,player){
                    return event.source&&event.source.isAlive()&&event.source!=player&&event.cards.length>=2;
                },
                logTarget:"source",
                check:function(event,player){
                    return get.attitude(player,event.source)>0;
                },
                content:function(){
                    trigger.source.draw();
                },
            },
            hxuanhuo: {
        audio: 2,
        trigger: { player: "phaseDrawEnd" },
        filter(event, player) {
            return player.countCards("he") > 1 && game.hasPlayer(target => target != player);
        },
        async cost(event, trigger, player) {
            const ai2 = function (target) {
                const player = _status.event.player;
                if (
                    !game.hasPlayer(current => {
                        return current != player && current != target;
                    })
                )
                    return get.effect(target, new lib.element.VCard({ name: "shunshou_copy2" }), player, player);
                if (get.attitude(player, target) <= 0) return 0;
                const num = target.getUseValue(new lib.element.VCard({ name: "sha" }), false);
                if (target.hasSkillTag("nogain")) num /= 4;
                return num;
            };
            event.result = await player
                .chooseCardTarget({
                    prompt: get.prompt2("hxuanhuo"),
                    filterCard: true,
                    selectCard: 2,
                    position: "he",
                    filterTarget: lib.filter.notMe,
                    goon: game.hasPlayer(function (current) {
                        return current != player && ai2(player, current) > 0;
                    }),
                    ai1(card) {
                        if (!_status.event.goon && game.countPlayer(target => target != _status.event.player) > 1) return 0;
                        return 7 - get.value(card);
                    },
                    ai2: ai2,
                })
                .forResult();
        },
        async content(event, trigger, player) {
            const target = event.targets[0];
            await player.give(event.cards, target);
            if (
                game.hasPlayer(function (current) {
                    return current != player && current != target;
                })
            ) {
                const result2 = await player
                    .chooseTarget(
                        function (card, player, target) {
                            return target != player && target != _status.event.target;
                        },
                        "请选择" + get.translation(target) + "使用【杀】的目标",
                        true
                    )
                    .set("target", target)
                    .set("ai", function (target) {
                        const evt = _status.event,
                            card = new lib.element.VCard({ name: "sha" });
                        if (!evt.target.canUse(card, target, false)) return 0;
                        return get.effect(target, card, evt.target, evt.player);
                    })
                    .set("target", target)
                    .forResult();
                if (result2.bool) {
                    const target2 = result2.targets[0];
                    player.line(target2);
                    const result = await target
                        .chooseToUse(function (card, player, event) {
                            if (get.name(card) != "sha") return false;
                            return lib.filter.filterCard.apply(this, arguments);
                        }, "眩惑：对" + get.translation(target2) + "使用一张【杀】，或令" + get.translation(player) + "你的手牌并获得你的两张牌")
                        .set("filterTarget", function (card, player, target) {
                            if (target != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) return false;
                            return lib.filter.targetEnabled.apply(this, arguments);
                        })
                        .set("targetRequired", true)
                        .set("complexSelect", true)
                        .set("sourcex", target2)
                        .forResult();
                    if (result.bool) return;
                }
            }
            await player.gainPlayerCard(target, 2, "he", true, "visible");
        },
        ai: { expose: 0.15 },
    },
            "h_zhuhai":{
                audio:"ext:hh_将1:2",
                trigger:{
                    global:"phaseUseAfter",
                },
                direct:true,
                filter:function(event,player){
        return event.player.isAlive()&&event.player.getStat('damage')&&
        lib.filter.targetEnabled({name:'sha'},player,event.player)&&player.hasSha();
    },
                content:function(){
 player.addSkill("h_zhuhai_effect");
        player.chooseToUse({name:'sha'},'诛害：是否对'+get.translation(trigger.player)+'使用一张杀？').set('logSkill','h_zhuhai').set('complexSelect',true).set('filterTarget',function(card,player,target){
            if(target!=_status.event.sourcex&&!ui.selected.targets.contains(_status.event.sourcex)) return false;
            return lib.filter.targetEnabled.apply(this,arguments);
        }).set('sourcex',trigger.player);
    },
                subSkill:{
                    effect:{
                        trigger:{
                            player:"shaBegin",
                        },
                        forced:true,
                        filter:function (event,player){
return event.card.name=='sha';
            },
                        content:function (){
                trigger.directHit=true; 
        if(!trigger.target.hasSkill('fengyin')){ 
            trigger.target.addTempSkill('fengyin'); 
        } 
                player.removeSkill("h_zhuhai_effect");
            },
                        sub:true,
                    },
                },
            },
            "h_qianxin":{
                skillAnimation:true,
                animationColor:"orange",
                audio:"ext:hh_将1:2",
                unique:true,
                juexingji:true,
                trigger:{
                    source:"damageSource",
                },
                forced:true,
                derivation:"h_jianyan",
                filter:function(event,player){
                    return player.hp<player.maxHp;
                },
                content:function(){
                    player.awakenSkill('h_qianxin');
                    player.addSkill('h_jianyan');
                    player.loseMaxHp();
                },
            },
            "h_jianyan":{
                audio:"ext:hh_将1:2",
                enable:"phaseUse",
                usable:1,
                delay:false,
                filter:function(event,player){
                    return game.hasPlayer(function(current){
                        return current.sex=='male';
                    });
                },
                content:function(){
                    "step 0"
                    player.chooseControl(['red','black','basic','trick','equip']).set('ai',function(){
                        var player=_status.event.player;
                        if(!player.hasShan()) return 'basic';
                        if(player.countCards('e')<=1) return 'equip';
                        if(player.countCards('h')>2) return 'trick';
                        return 'red';
                    });
                    "step 1"
                    event.card=get.cardPile(function(card){
                        if(get.color(card)==result.control) return true;
                        if(get.type(card,'trick')==result.control) return true;
                        return false;
                    },'cardPile');
                    if(!event.card){
                        event.finish();
                        return;
                    }
                    player.showCards([event.card]);
                    "step 2"
                    player.chooseTarget(true,'选择一名男性角色送出'+get.translation(event.card),function(card,player,target){
                        return target.sex=='male';
                    }).set('ai',function(target){
                        var att=get.attitude(_status.event.player,target);
                        if(_status.event.neg) return -att;
                        return att;
                    }).set('neg',get.value(event.card,player,'raw')<0);
                    "step 3"
                    player.line(result.targets,'green');
                    result.targets[0].gain(event.card,'gain2');

                },
                ai:{
                    order:9,
                    result:{
                        player:function(player){
                            if(game.hasPlayer(function(current){
                                return current.sex=='male'&&get.attitude(player,current)>0;
                            })) return 2;
                            return 0;
                        },
                    },
                    threaten:1.2,
                },
            },
            "h_wuyan":{
                audio:"ext:hh_将1:2",
                trigger:{
                    source:"damageBegin2",
                    player:"damageBegin4",
                },
                forced:true,
                check:function(event,player){
                    if(player==event.player) return true;
                    return false;
                },
                filter:function(event,player){
                    return _status.currentPhase!=player&&get.type(event.card,'trick')=='trick';
                },
                content:function(){
                    trigger.cancel();
                },
                ai:{
                    notrick:true,
                    notricksource:true,
                    effect:{
                        target:function(card,player,target,current){
                            if(get.type(card)=='trick'&&get.tag(card,'damage')){
                                return 'zeroplayertarget';
                            }
                        },
                    },
                },
            },
            "h_zhiman":{
                audio:"ext:hh_将1:2",
                audioname:["guansuo","re_masu"],
                trigger:{
                    source:"damageBegin2",
                },
                filter:function(event,player){
                    return player!=event.player;
                },
                check:function(event,player){
                    if(get.damageEffect(event.player,player,player)<0) return true;
                    var att=get.attitude(player,event.player);
                    if(att>0&&event.player.countCards('j')) return true;
                    if(event.num>1){
                        if(att<0) return false;
                        if(att>0) return true;
                    }
                    var cards=event.player.getGainableCards(player,'he');
                    for(var i=0;i<cards.length;i++){
                        if(get.equipValue(cards[i])>=6) return true;
                    }
                    return false;
                },
                logTarget:"player",
                content:function(){
                    if(trigger.player.countGainableCards(player,'hej')){
                        player.gainPlayerCard(trigger.player,'hej',true);
                    }
                    trigger.cancel();
                },
            },
            "h_xinzhan":{
                audio:"ext:hh_将1:2",
                enable:"phaseUse",
                filter:function(event,player){
                    return true;//player.countCards('h')>player.maxHp;
                },
                usable:1,
                content:function(){
                    "step 0"
                    var cards=get.cards(4);
                    event.cards=cards;
                    var next=player.chooseCardButton(cards,'选择获得的红桃牌',[1,Infinity]).set('filterButton',function(button){
                        return get.suit(button.link)=='heart';
                    });
                    "step 1"
                    if(result.bool){
                        player.gain(result.links);
                        player.$draw(result.links);
                        game.delay(2);
                    }
                    for(var i=event.cards.length-1;i>=0;i--){
                        if(!result.bool||!result.links.contains(event.cards[i])){
                            ui.cardPile.insertBefore(event.cards[i],ui.cardPile.firstChild);
                        }
                    }
                },
                ai:{
                    order:11,
                    result:{
                        player:1,
                    },
                },
            },
            "h_huilei":{
                audio:"ext:hh_将1:2",
                trigger:{
                    player:"die",
                },
                forced:true,
                forceDie:true,
                filter:function(event){
                    return event.source!=undefined;
                },
                logTarget:"source",
                skillAnimation:true,
                animationColor:"thunder",
                content:function(){
                    trigger.source.discard(trigger.source.getCards('he'));
                },
                ai:{
                    threaten:0.7,
                },
            },
            "h_zhenjun":{
                audio:"ext:hh_将1:2",
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                filter:function(event,player){
                    return game.hasPlayer(function(current){
                        return current.countCards('he')>current.hp;
                    });
                },
                direct:true,
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt2('h_zhenjun'),function(card,player,target){
                        return target.countCards('he')>target.hp; 
                    }).ai=function(target){
                        return -get.attitude(_status.event.player,target)*(target.countCards('he')+1);
                    };
                    'step 1'
                    if(result.bool){
                        var target=result.targets[0];
                        event.target=target;
                        var num=target.countCards('he')-target.hp;
                        player.line(target,'thunder');
                        player.logSkill('h_zhenjun',target);
                         target.chooseToDiscard(num,true,'he');
                        player.draw(Math.min(num, 5));                 
                    }
                },
            },
            "h_yizhong":{
                trigger:{
                    target:"shaBefore",
                },
                forced:true,
                audio:"ext:hh_将1:2",
                filter:function(event,player){
                    if(player.getEquip(2)) return false;
                    return (event.card.name=='sha'&&get.color(event.card)=='black')
                },
                content:function(){
                    trigger.cancel();
                },
                ai:{
                    effect:{
                        target:function(card,player,target){
                            if(player==target&&get.subtype(card)=='equip2'){
                                if(get.equipValue(card)<=8) return 0;
                            }
                            if(target.getEquip(2)) return;
                            if(card.name=='sha'&&get.color(card)=='black') return 'zerotarget';
                        },
                    },
                },
            },
            "h_shangshi":{
                audio:"ext:hh_将1:6",
                trigger:{
                    player:["loseAfter","changeHp","gainMaxHpAfter","loseMaxHpAfter"],
                    global:["equipAfter","addJudgeAfter","gainAfter","loseAsyncAfter"],
                },
                frequent:true,
                prompt:function(event,player){
                    return '是否发动【伤逝】将手牌摸至'+get.cnNumber(player.getDamagedHp())+'张？'
                },
                "prompt2":false,
                filter:function(event,player){
                    if(event.getl&&!event.getl(player)) return false;
                    return player.countCards('h')<player.getDamagedHp();
                },
                content:function(){
                    player.draw(player.getDamagedHp()-player.countCards('h'));
                },
                ai:{
                    noh:true,
                    skillTagFilter:function(player,tag){
                        if(tag=='noh'&&player.maxHp-player.hp<player.countCards('h')){
                            return false;
                        }
                    },
                },
                group:"h_shangshi_2nd",
            },
            "h_shangshi_2nd":{
                trigger:{
                    player:"damageBegin3",
                },
                direct:true,
                filter:function(event,player){
                    return player.countCards('he')>0;
                },
                content:function(){
                    player.chooseToDiscard('是否发动【伤逝】弃置一张牌？','he').set('logSkill','h_shangshi').set('ai',function(card){
                        var player=_status.event.player;
                        if(player.countCards('h')>player.getDamagedHp()+_status.event.getTrigger().num) return 1;
                        if(player.isPhaseUsing()) return 0.1-player.getUseValue(card,null,true)/Math.max(0.1,get.value(card));
                        return (get.position(card)=='h'?5:0.1)-get.value(card);
                    });
                },
            },
            "h_jueqing":{
                audio:"ext:hh_将1:2",
                trigger:{
                    source:"damageBegin2",
                },
                skillAnimation:true,
                animationColor:"water",
                filter:function(event,player){
                    return player!=event.player&&!player.hasSkill('h_jueqing_1st');
                },
                "prompt2":function(event,player){
                    var num=get.cnNumber(2*event.num);
                    return '防止即将令其造成的伤害，改为令其失去'+num+'点体力并对自己造成'+num+'点伤害';
                },
                check:function(event,player){
                    return player.hp>event.num*2&&event.player.hp>event.num&&event.player.hp<=2*event.num&&get.attitude(player,event.player)<0;
                },
                logTarget:"player",
                content:function(){
                    'step 0'
                    trigger.cancel();
                    trigger.player.loseHp(2*trigger.num);
                    player.damage(2*trigger.num);
                    'step 1'
                    player.addSkill('h_jueqing_1st');
                },
                derivation:"h_jueqing_rewrite",
            },
            "h_jueqing_1st":{
                trigger:{
                    source:"damageBefore",
                },
                forced:true,
                charlotte:true,
                audio:"h_jueqing",
                filter:function(event,player){
                    return player.hasSkill('h_jueqing');
                },
                check:function(){return false;},
                content:function(){
                    trigger.cancel();
                    trigger.player.loseHp(trigger.num);
                },
                ai:{
                    jueqing:true,
                },
            },
            "h_xuanfeng":{
                audio:"ext:hh_将1:2",
                trigger:{
                    player:["loseAfter","phaseDiscardEnd"],
                    global:["equipAfter","addJudgeAfter","gainAfter","loseAsyncAfter"],
                },
                direct:true,
                filter:function(event,player){
                    if(_status.dying.length) return false;
                    if(event.name=='phaseDiscard'){
                        var cards=[];
                        player.getHistory('lose',function(evt){
                            if(evt&&evt.type=='discard'&&evt.getParent('phaseDiscard')==event&&evt.hs) cards.addArray(evt.hs);
                        });
                        return cards.length>1;
                    }
                    else{
                        var evt=event.getl(player);
                        return evt&&evt.es&&evt.es.length>0;
                    }
                },
                content:function(){
                    "step 0"
                    event.count=2;
                    event.targets=[];
                    event.logged=false;
                    "step 1"
                    event.count--;
                    player.chooseTarget(get.prompt('h_xuanfeng'),'弃置一名其他角色的一张牌',function(card,player,target){
                        if(player==target) return false;
                        return target.countDiscardableCards(player,'he');
                    }).set('ai',function(target){
                        return -get.attitude(_status.event.player,target);
                    });
                    "step 2"
                    if(result.bool){
                        if(!event.logged){
                            player.logSkill('h_xuanfeng',result.targets);
                            event.logged=true;
                        }
                        else player.line(result.targets[0],'green');
                        targets.add(result.targets[0]);
                        player.discardPlayerCard(result.targets[0],'he',true);
                        player.logSkill('h_xuanfeng');
                    }
                    else if(!targets.length) event.finish();
                    "step 3"
                    if(event.count) event.goto(1);
                    else if(player==_status.currentPhase){
                        player.chooseTarget('是否对一名目标角色造成1点伤害',function(card,player,target){
                            return _status.event.targets.contains(target);
                        }).set('targets',targets).set('ai',function(target){
                            var player=_status.event.player;
                            return get.damageEffect(target,player,player);
                            player.logSkill('h_xuanfeng');
                        });
                    }
                    else event.finish();
                    "step 4"
                    if(result.bool){
                        player.line(result.targets[0],'thunder');
                        result.targets[0].damage();
                    }
                },
                ai:{
                    effect:{
                        target:function(card,player,target,current){
                            if(get.type(card)=='equip'&&!get.cardtag(card,'gifts')) return [1,3];
                        },
                    },
                    reverseEquip:true,
                    noe:true,
                    expose:0.2,
                },
            },
            "h_yongjin":{
                audio:"ext:hh_将1:2",
                unique:true,
                limited:true,
                skillAnimation:true,
                animationColor:"wood",
                enable:"phaseUse",
                filter:function(event,player,cards){
                    return game.hasPlayer(function(current){
                        var es=current.getCards('e',function(card){
                            return !cards||!cards.contains(card);
                        });
                        for(var i=0;i<es.length;i++){
                            if(game.hasPlayer(function(current2){
                                return current!=current2&&!current2.isMin()&&current2.isEmpty(get.subtype(es[i]));
                            })){
                                return true;
                            }
                        }
                    });
                },
                content:function(){
                    'step 0'
                    player.awakenSkill('h_yongjin');
                    event.count=3;
                    event.cards=[];
                    'step 1'
                    event.count--;
                    if(!lib.skill.h_yongjin.filter(null,player,cards)){
                        event.finish();
                        return;
                    };
                    var next=player.chooseTarget(2,function(card,player,target){
                        if(ui.selected.targets.length){
                            var from=ui.selected.targets[0];
                            if(target.isMin()) return false;
                            var es=from.getCards('e',function(card){
                                return !_status.event.cards.contains(card);
                            });
                            for(var i=0;i<es.length;i++){
                                if(target.isEmpty(get.subtype(es[i]))) return true;
                            }
                            return false;
                        }
                        else{
                            return target.countCards('e',function(card){
                                return !_status.event.cards.contains(card);
                            })>0;
                        }
                    });
                    next.set('ai',function(target){
                        var player=_status.event.player;
                        var att=get.attitude(player,target);
                        var sgnatt=get.sgn(att);
                        if(ui.selected.targets.length==0){
                            if(att>0){
                                if(target.countCards('e',function(card){
                                    return get.value(card,target)<0&&!_status.event.cards.contains(card)&&game.hasPlayer(function(current){
                                        return current!=target&&get.attitude(player,current)<0&&current.isEmpty(get.subtype(card))
                                    });
                                })>0) return 9;
                            }
                            else if(att<0){
                                if(game.hasPlayer(function(current){
                                    if(current!=target&&get.attitude(player,current)>0){
                                        var es=target.getCards('e',function(card){
                                            return !_status.event.cards.contains(card);
                                        });
                                        for(var i=0;i<es.length;i++){
                                            if(get.value(es[i],target)>0&&current.isEmpty(get.subtype(es[i]))&&get.effect(current,es[i],player,current)>0) return true;
                                        }
                                    }
                                })){
                                    return -att;
                                }
                            }
                            return 0;
                        }
                        var es=ui.selected.targets[0].getCards('e',function(card){
                            return !_status.event.cards.contains(card);
                        });
                        var i;
                        var att2=get.sgn(get.attitude(player,ui.selected.targets[0]));
                        for(i=0;i<es.length;i++){
                            if(sgnatt!=0&&att2!=0&&sgnatt!=att2&&
                                get.sgn(get.value(es[i],ui.selected.targets[0]))==-att2&&
                                get.sgn(get.effect(target,es[i],player,target))==sgnatt&&
                                target.isEmpty(get.subtype(es[i]))){
                                return Math.abs(att);
                            }
                        }
                        if(i==es.length){
                            return 0;
                        }
                        return -att*get.attitude(player,ui.selected.targets[0]);
                    });
                    next.set('multitarget',true);
                    next.set('cards',cards);
                    next.set('targetprompt',['被移走','移动目标']);
                    next.set('prompt','移动场上的一张装备牌');
                    'step 2'
                    if(result.bool){
                        player.line2(result.targets,'green');
                        event.targets=result.targets;
                    }
                    else{
                        event.finish();
                    }
                    'step 3'
                    game.delay();
                    'step 4'
                    if(targets.length==2){
                        player.choosePlayerCard('e',true,function(button){
                            var player=_status.event.player;
                            var targets0=_status.event.targets0;
                            var targets1=_status.event.targets1;
                            if(get.attitude(player,targets0)>0&&get.attitude(player,targets1)<0){
                                if(get.value(button.link,targets0)<0&&get.effect(targets1,button.link,player,targets1)>0) return 10;
                                return 0;
                            }
                            else{
                                return get.value(button.link)*get.effect(targets1,button.link,player,player);
                            }
                        },targets[0]).set('nojudge',event.nojudge||false).set('targets0',targets[0]).set('targets1',targets[1]).set('filterButton',function(button){
                            if(_status.event.cards.contains(button.link)) return false;
                            var targets1=_status.event.targets1;
                            return targets1.isEmpty(get.subtype(button.link));
                        }).set('cards',cards);
                    }
                    else{
                        event.finish();
                    }
                    'step 5'
                    if(result.bool&&result.links.length){
                        var link=result.links[0];
                        cards.add(link);
                        event.targets[1].equip(link);
                        event.targets[0].$give(link,event.targets[1])
                        game.delay();
                    }
                    else event.finish();
                    'step 6'
                    if(event.count>0) event.goto(1);
                },
                ai:{
                    order:7,
                    result:{
                        player:function(player){
                            var num=0;
                            var friends=game.filterPlayer(function(current){
                                return get.attitude(player,current)>=4;
                            });
                            var vacancies={
                                equip1:0,
                                equip2:0,
                                equip3:0,
                                equip4:0,
                                equip5:0
                            };
                            for(var i=0;i<friends.length;i++){
                                for(var j=1;j<=5;j++){
                                    if(friends[i].isEmpty(j)){
                                        vacancies['equip'+j]++;
                                    }
                                }
                            }
                            var sources=game.filterPlayer(function(current){
                                return get.attitude(player,current)<0&&current.countCards('e');
                            });
                            for(var i=0;i<sources.length;i++){
                                var es=sources[i].getCards('e');
                                for(var j=0;j<es.length;j++){
                                    var type=get.subtype(es[j]);
                                    if(vacancies[type]&&get.value(es[j])>0){
                                        num++;
                                        if(num>=3){
                                            return 1;
                                        }
                                        vacancies[type]--;
                                    }
                                }
                            }
                            if(num&&player.hp==1){
                                return 0.5;
                            }
                            return 0;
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
            "h_mingce":{
                enable:"phaseUse",
                usable:1,
                audio:"ext:hh_将1:2",
                position:"he",
                filterCard:function(card){
                    return get.name(card)=='sha'||get.type(card)=='equip';
                },
                filter:function(event,player){
                    return player.countCards('h','sha')>0||player.countCards('he',{type:'equip'})>0;
                },
                check:function(card){return 8-get.value(card)},
                selectTarget:2,
                multitarget:true,
                discard:false,
                lose:false,
                targetprompt:["得到牌","出杀目标"],
                filterTarget:function(card,player,target){
                    if(ui.selected.targets.length==0){
                        return player!=target;
                    }
                    else{
                        return ui.selected.targets[0].inRange(target);
                    }
                },
                delay:false,
                content:function(){
                    "step 0"
                    targets[0].gain(cards,player,'give');
                    "step 1"
                    if(!lib.filter.filterTarget({name:'sha',isCard:true},targets[0],targets[1])) event._result={control:'draw_card'};
                    else targets[0].chooseControl('draw_card','出杀',function(){
                        var player=_status.event.player;
                        var target=_status.event.target;
                        if(get.effect(_status.event.target,{name:'sha'},player,player)>0){
                            return 1;
                        }
                        return 0;
                    }).set('target',targets[1]).set('prompt','对'+get.translation(targets[1])+'使用一张杀，或你与其各摸一张牌');
                    "step 2"
                    if(result.control=='draw_card'){
                                                game.asyncDraw([player,targets[0]]);
                    }
                    else{
                        targets[0].useCard({name:'sha',isCard:true},targets[1]);
                    }
                },
                ai:{
                    result:{
                        player:function(player){
                            var players=game.filterPlayer();
                            for(var i=0;i<players.length;i++){
                                if(players[i]!=player&&get.attitude(player,players[i])>1&&get.attitude(players[i],player)>1){
                                    return 1;
                                }
                            }
                            return 0;
                        },
                        target:function(player,target){
                            if(ui.selected.targets.length){
                                return -0.1;
                            }
                            return 1;
                        },
                    },
                    order:8.5,
                    expose:0.2,
                },
            },
            "h_zhichi":{
                audio:"ext:hh_将1:2",
                trigger:{
                    player:"damageEnd",
                },
                forced:true,
                filter:function(event,player){
                    return _status.currentPhase!=player;
                },
                content:function(){
                    player.addTempSkill('h_zhichi2',['phaseAfter','phaseBefore']);
                },
            },
            "h_zhichi2":{
                trigger:{
                    player:"damageBegin4",
                },
                forced:true,
                priority:15,
                filter:function(event,player){
                    return true;
                },
                content:function(){
                    game.log(player,'发动了智迟，所有伤害对',player,'失效')
                    trigger.cancel();
                },
                mark:true,
                intro:{
                    content:"所有伤害对你无效",
                },
                ai:{
                    effect:{
                        target:function(card,player,target,current){
                            if(get.type(card)=='trick'||card.name=='sha') return 'zeroplayertarget';
                        },
                    },
                },
            },
            "h_luoying":{
                audio:"ext:hh_将1:2",
                group:["h_luoying_discard","h_luoying_judge"],
                subfrequent:["judge"],
                subSkill:{
                    discard:{
                        audio:"h_luoying",
                        trigger:{
                            global:"loseAfter",
                        },
                        filter:function(event,player){
                            if(event.type!='discard') return false;
                            if(event.player==player) return false;
                            for(var i=0;i<event.cards2.length;i++){
                                if(get.suit(event.cards2[i],event.player)=='club'&&get.position(event.cards2[i],true)=='d'){
                                    return true;
                                }
                            }
                            return false;
                        },
                        direct:true,
                        content:function(){
                            "step 0"
                            if(trigger.delay==false) game.delay();
                            "step 1"
                            var cards=[];
                            for(var i=0;i<trigger.cards2.length;i++){
                                if(get.suit(trigger.cards2[i],trigger.player)=='club'&&get.position(trigger.cards2[i],true)=='d'){
                                    cards.push(trigger.cards2[i]);
                                }
                            }
                            if(cards.length){
                                player.chooseButton(['落英：选择要获得的牌',cards],[1,cards.length]).set('ai',function(button){
                                    return get.value(button.link,_status.event.player,'raw');
                                });
                            }
                            "step 2"
                            if(result.bool){
                                player.logSkill(event.name);
                                player.gain(result.links,'gain2','log');
                            }
                        },
                        sub:true,
                    },
                    judge:{
                        audio:"h_luoying",
                        trigger:{
                            global:"cardsDiscardAfter",
                        },
                        direct:true,
                        filter:function(event,player){
                            var evt=event.getParent().relatedEvent;
                            if(!evt||evt.name!='judge') return;
                            if(evt.player==player) return false;
                            if(get.position(event.cards[0],true)!='d') return false;
                            return (get.suit(event.cards[0])=='club');
                        },
                        content:function(){
                            "step 0"
                            player.chooseButton(['落英：选择要获得的牌',trigger.cards],[1,trigger.cards.length]).set('ai',function(button){
                                return get.value(button.link,_status.event.player,'raw');
                            });
                            "step 1"
                            if(result.bool){
                                player.logSkill(event.name);
                                player.gain(result.links,'gain2','log');
                            }
                        },
                        sub:true,
                    },
                },
            },
            "h_chengzhang":{
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                derivation:"h_jiushi_mark",
                forced:true,
                unique:true,
                juexingji:true,
                skillAnimation:true,
                animationColor:"water",
                filter:function(event,player){
                    var num=0;
                    player.getAllHistory('sourceDamage',function(evt){
                        num+=evt.num;
                    });
                    if(num>=7) return true;
                    player.getAllHistory('damage',function(evt){
                        num+=evt.num;
                    });
                    return num>7;
                },
                content:function(){
                    player.markSkill('h_jiushi_mark');
                    player.awakenSkill('h_chengzhang');
                    player.storage.h_chengzhang=true;
                    player.recover();
                    player.draw();
                },
            },
            "h_jiushi":{
                audio:"ext:hh_将1:2",
                group:["h_jiushi1","h_jiushi2","h_jiushi3","h_jiushi_gain"],
                subfrequent:["gain"],
                subSkill:{
                    gain:{
                        audio:"h_jiushi",
                        trigger:{
                            player:"turnOverAfter",
                        },
                        frequent:true,
                        filter:function(event,player){
                            return player.storage.h_chengzhang==true;
                        },
                        prompt:"是否发动【酒诗】，获得牌堆中的一张锦囊牌？",
                        content:function(){
                            var card=get.cardPile2(function(card){
                                return get.type2(card)=='trick';
                            });
                            if(card) player.gain(card,'gain2','log');
                        },
                        sub:true,
                    },
                },
            },
            "h_jiushi1":{
                hiddenCard:function(player,name){
                    if(name=='jiu') return !player.isTurnedOver();
                    return false;
                },
                audio:"h_jiushi",
                enable:"chooseToUse",
                filter:function(event,player){
                    if(player.classList.contains('turnedover')) return false;
                    return event.filterCard({name:'jiu',isCard:true},player,event);
                },
                content:function(){
                    if(_status.event.getParent(2).type=='dying'){
                        event.dying=player;
                        event.type='dying';
                    }
                    player.turnOver();
                    player.useCard({name:'jiu',isCard:true},player);
                },
                ai:{
                    order:5,
                    result:{
                        player:function(player){
                            if(_status.event.parent.name=='phaseUse'){
                                if(player.countCards('h','jiu')>0) return 0;
                                if(player.getEquip('zhuge')&&player.countCards('h','sha')>1) return 0;
                                if(!player.countCards('h','sha')) return 0;
                                var targets=[];
                                var target;
                                var players=game.filterPlayer();
                                for(var i=0;i<players.length;i++){
                                    if(get.attitude(player,players[i])<0){
                                        if(player.canUse('sha',players[i],true,true)){
                                            targets.push(players[i]);
                                        }
                                    }
                                }
                                if(targets.length){
                                    target=targets[0];
                                }
                                else{
                                    return 0;
                                }
                                var num=get.effect(target,{name:'sha'},player,player);
                                for(var i=1;i<targets.length;i++){
                                    var num2=get.effect(targets[i],{name:'sha'},player,player);
                                    if(num2>num){
                                        target=targets[i];
                                        num=num2;
                                    }
                                }
                                if(num<=0) return 0;
                                var e2=target.getEquip(2);
                                if(e2){
                                    if(e2.name=='tengjia'){
                                        if(!player.countCards('h',{name:'sha',nature:'fire'})&&!player.getEquip('zhuque')) return 0;
                                    }
                                    if(e2.name=='renwang'){
                                        if(!player.countCards('h',{name:'sha',color:'red'})) return 0;
                                    }
                                    if(e2.name=='baiyin') return 0;
                                }
                                if(player.getEquip('guanshi')&&player.countCards('he')>2) return 1;
                                return target.countCards('h')>3?0:1;
                            }
                            if(player==_status.event.dying||player.isTurnedOver()) return 3;
                        },
                    },
                    effect:{
                        target:function(card,player,target){
                            if(card.name=='guiyoujie') return [0,0.5];
                            if(target.isTurnedOver()){
                                if(get.tag(card,'damage')){
                                    if(player.hasSkillTag('jueqing',false,target)) return [1,-2];
                                    if(target.hp==1) return;
                                    return [1,target.countCards('h')/2];
                                }
                            }
                        },
                    },
                },
            },
            "h_jiushi2":{
                trigger:{
                    player:"damageBegin3",
                },
                silent:true,
                firstDo:true,
                filter:function(event,player){
                    return player.classList.contains('turnedover');
                },
                content:function(){
                    trigger.h_jiushi=true;
                },
                forced:true,
                popup:false,
            },
            "h_jiushi3":{
                audio:"h_jiushi",
                trigger:{
                    player:"damageEnd",
                },
                check:function(event,player){
                    return player.isTurnedOver();
                },
                filter:function(event,player){
                    if(event.h_jiushi){
                        return true;
                    }
                    return false;
                },
                prompt:function(event,player){
                    var str='是否发动【酒诗】，将武将牌翻面';
                    if(!player.storage.h_chengzhang) str+='，并获得牌堆中的一张锦囊牌';
                    str+='？'
                    return str;
                },
                content:function(){
                    delete trigger.h_jiushi;
                    player.turnOver();
                    if(!player.storage.h_chengzhang){
                        var card=get.cardPile2(function(card){
                            return get.type2(card)=='trick';
                        });
                        if(card) player.gain(card,'gain2','log');
                    }
                },
            },
            "h_jiushi_mark":{
                mark:true,
                marktext:"改",
                intro:{
                    content:"当你需要使用【酒】时，若你的武将牌正面向上，你可以翻面，视为使用一张【酒】。当你受到伤害后，若你的武将牌背面向上，你可以翻面。当你翻面时，你获得牌堆中的一张随机锦囊。",
                },
            },
            "h_pojun":{
                shaRelated:true,
                audio:"ext:hh_将1:2",
                trigger:{
                    player:"useCardToPlayered",
                },
                direct:true,
                filter:function(event,player){
                    return event.card.name=='sha'&&event.target.hp>0&&event.target.countCards('he')>0;
                },
                content:function(){
                    'step 0'
                    var next=player.choosePlayerCard(trigger.target,'he',[1,Math.min(trigger.target.hp,trigger.target.countCards('he'))],get.prompt('h_pojun',trigger.target));
                    next.set('ai',function(button){
                        if(!_status.event.goon) return 0;
                        var val=get.value(button.link);
                        if(button.link==_status.event.target.getEquip(2)) return 2*(val+3);
                        return val;
                    });
                    next.set('goon',get.attitude(player,trigger.target)<=0);
                    next.set('forceAuto',true);
                    'step 1'
                    if(result.bool){
                        event.cards=result.cards;
                        var target=trigger.target;
                        player.logSkill('h_pojun',trigger.target);
                        target.addSkill('h_pojun2');
                        target.markAuto('h_pojun2',result.cards);
                        target.lose(result.cards,ui.special,'toStorage');
                        game.log(target,'失去了'+get.cnNumber(result.cards.length)+'张牌');;
                    }
                    else event.finish();
                    'step 2'
                    var discard=false,draw=false;
                    for(var i of cards){
                        var type=get.type2(i);
                        if(type=='equip') discard=true;
                        if(type=='trick') draw=true;
                    }
                    if(discard){
                        event.equip=true;
                        player.chooseButton(['选择一张牌置入弃牌堆',cards.filter(function(card){
                            return get.type(card)=='equip';
                        })],true).set('ai',function(button){
                            return get.value(button.link,_status.event.getTrigger().target);
                        });
                    }
                    if(draw)    event.draw=true;
                    'step 3'
                    if(event.equip&&result.links&&result.links.length){
                        trigger.target.unmarkAuto('h_pojun2',result.links);
                        trigger.target.$throw(result.links,1000);
                        game.log(player,'将',result.links,'置入了弃牌堆');
                        game.cardsDiscard(result.links);
                        if(!event.draw) game.delayx();
                    }
                    if(event.draw) player.draw();
                },
                ai:{
                    "unequip_ai":true,
                    "directHit_ai":true,
                    skillTagFilter:function(player,tag,arg){
                        if(get.attitude(player,arg.target)>0) return false;
                        if(tag=='directHit_ai') return arg.target.hp>=Math.max(1,arg.target.countCards('h')-1);
                        if(arg&&arg.name=='sha'&&arg.target.getEquip(2)) return true;
                        return false;
                    },
                },
                group: "h_pojun3",
            },
            "h_pojun2":{
                init:function(player,skill){
                    if(!player.storage[skill]) player.storage[skill]=[];
                },
                trigger:{
                    global:"phaseEnd",
                },
                forced:true,
                popup:false,
                charlotte:true,
                filter:function(event,player){
                    return player.storage.h_pojun2&&player.storage.h_pojun2.length>0;
                },
                content:function(){
                    game.log(player,'收回了'+get.cnNumber(player.gain(player.storage.h_pojun2,'draw','fromStorage').cards.length)+'张〖破军〗牌');
                    player.storage.h_pojun2.length=0;
                    player.removeSkill('h_pojun2');
                },
                intro:{
                    onunmark:"throw",
                    content:"cardCount",
                },
            },
                h_pojun3: {
        trigger: { source: "damageBegin1" },
        filter: function (event, player) {
            var target = event.player;
            return event.card && event.card.name == "sha" && player.countCards("h") >= target.countCards("h") && player.countCards("e") >= target.countCards("e");
        },
        forced: true,
        locked: false,
        logTarget: "player",
        content: function () {
            trigger.num++;
        },
    },
            "h_yicheng":{
                audio:"ext:hh_将1:2",
                trigger:{
                    global:"useCardToTargeted",
                },
                filter:function(event,player){
        return event.card.name=='sha';
    },
                check:function(event,player){ 
        return get.attitude(player,event.target)>0; 
    },
                logTarget:"target",
                content:function(){
        'step 0'
        trigger.target.draw();
        'step 1'
        trigger.target.addTempSkill('h_yicheng2');
        trigger.target.addMark('h_yicheng2',1,false);

    },
                ai:{
                    expose:0.1,
                },
            },
            "h_yicheng2":{
                trigger:{
                    global:"phaseDiscardAfter",
                },
                forced:true,
                audio:"h_yicheng",
                filter:function(event,player){
                    return player.countMark('h_yicheng2')>0;
                },
                onremove:true,
                content:function(){
                    'step 0'
                    player.chooseToDiscard(player.countMark('h_yicheng2'),'he',true);
                    'step 1'
                    player.removeSkill('h_yicheng2');
                },
                intro:{
                    content:"回合结束时弃#张牌",
                },
            },
            h_ganlu: {
        enable: "phaseUse",
        usable: 1,
        audio: 2,
        selectTarget: 2,
        delay: 0,
        filterTarget: function (card, player, target) {
            if (target.isMin()) return false;
            if (ui.selected.targets.length == 0) return true;
            if (ui.selected.targets[0].countCards("e") == 0 && target.countCards("e") == 0) return false;
            return true;
        },
        multitarget: true,
        multiline: true,
        content: function () {
            "step 0";
            targets[0].swapEquip(targets[1]);
            "step 1";
            game.delayx();
            var num = Math.abs(targets[0].countCards("e") - targets[1].countCards("e"));
            if (num > player.getDamagedHp()) player.chooseToDiscard("h", 2, true);
        },
        ai: {
            order: 10,
            expose: 0.2,
            threaten: function (player, target) {
                return 0.8 * Math.max(1 + target.maxHp - target.hp);
            },
            result: {
                target: function (player, target) {
                    if (!ui.selected.targets.length) return -get.value(target.getCards("e"), target);
                    var target2 = ui.selected.targets[0];
                    var eff_target = get.value(target2.getCards("e"), target) - get.value(target.getCards("e"), target);
                    if (get.sgn(eff_target) == get.sgn(-get.value(target2.getCards("e"), target2))) return 0;
                    return eff_target;
                },
            },
        },
    },
        hganlu: {
            audio: 2,
        inherit: "xinganlu",
        async content(event, trigger, player) {
            const num = Math.abs(event.targets[0].countCards("e") - event.targets[1].countCards("e"));
            await event.targets[0].swapEquip(event.targets[1]);
            await game.delayx();
            if (player.getDamagedHp() < num) await player.chooseToDiscard("he", num, true);
        },
    },
    hbuyi: {
        audio: 2,
        trigger: {
            global: "dying",
        },
        filter(event, player) {
            return event.player.hp <= 0 && event.player.countCards("hej") > 0;
        },
        logTarget: "player",
        async cost(event, trigger, player) {
            const target = trigger.player;
            let check;
            if (trigger.player.isUnderControl(true, player)) {
                check = player.hasCard(card => {
                    return get.type(card) != "basic";
                }, "hej");
            } else {
                check = get.attitude(player, target) > 0;
            }
            event.result = await player
                .choosePlayerCard(target, get.prompt(event.name.slice(0, -5), target), "hej")
                .set("ai", button => {
                    if (!get.event().check) return 0;
                    if (get.event().target.isUnderControl(true, get.player())) {
                        if (get.type(button.link) != "basic") {
                            return 10 - get.value(button.link);
                        }
                        return 0;
                    } else {
                        return Math.random();
                    }
                })
                .set("check", check)
                .set("filterButton", button => {
                    if (get.player() == get.event().target) {
                        return lib.filter.cardDiscardable(button.link, get.player());
                    }
                    return true;
                })
                .forResult();
        },
        async content(event, trigger, player) {
            const target = trigger.player;
            await player.showCards(event.cards, get.translation(player) + "对" + (player == target ? "自己" : get.translation(target)) + "发动了【补益】");
            if (get.type(event.cards[0]) != "basic") {
                await target.recover();
                await target.discard(event.cards[0]);
            }
        },
    },
            "h_xianzhen":{
                audio:"ext:hh_将1:2",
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
                    if(result.player&&get.name(result.player,player)=='sha') player.addTempSkill('h_xianzhen4');
                    if(result.bool){
                        player.storage[event.name]=target;
                        player.addTempSkill(event.name+2);
                    }
                    else{
                        player.addTempSkill(event.name+3);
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
                            if(player.countCards('h','sha')>0) return 0;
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
            "h_xianzhen2":{
                charlotte:true,
                mod:{
                    targetInRange:function(card,player,target){
                        if(target==player.storage.h_xianzhen) return true;
                    },
                    cardUsableTarget:function(card,player,target){
                        if(target==player.storage.h_xianzhen) return true;
                    },
                },
                ai:{
                    unequip:true,
                    skillTagFilter:function(player,tag,arg){
                        if(arg.target!=player.storage.h_xianzhen) return false;
                    },
                },
            },
            "h_xianzhen3":{
                charlotte:true,
                mod:{
                    cardEnabled:function(card){if(card.name=='sha') return false},
                },
            },
            "h_xianzhen4":{
                mod:{
                    ignoredHandcard:function(card,player){
                        if(get.name(card)=='sha'){
                            return true;
                        }
                    },
                    cardDiscardable:function(card,player,name){
                        if(name=='phaseDiscard'&&get.name(card)=='sha'){
                            return false;
                        }
                    },
                },
            },
    hjinjiu: {
        audio: 2,
        inherit: "rejinjiu",
        group: ["hjinjiu_decrease", "hjinjiu_compare"],
        global: "hjinjiu_global",
        subSkill: {
            decrease: {
                audio: "h_jinjiu",
                forced: true,
                trigger: { player: "damageBegin4" },
                filter(event, player) {
                    return event.getParent(2).jiu;
                },
                async content(event, trigger) {
                    trigger.num = 1;
                },
                ai: {
                    filterDamage: true,
                    skillTagFilter(player, tag, arg) {
                        return arg && arg.jiu;
                    },
                },
            },
            global: {
                mod: {
                    cardEnabled(card, player) {
                        if (card.name == "jiu" && _status.currentPhase && _status.currentPhase != player && _status.currentPhase.hasSkill("hjinjiu")) return false;
                    },
                    cardSavable(card, player) {
                        if (card.name == "jiu" && _status.currentPhase && _status.currentPhase != player && _status.currentPhase.hasSkill("hjinjiu")) return false;
                    },
                },
            },
            compare: {
                trigger: {
                    global: "compare",
                },
                filter(event, player) {
                    const participant = [event.player];
                    if (event.targets) participant.addArray(event.targets);
                    else participant.add(event.target);
                    if (!participant.includes(player)) return false;
                    if (event.player !== player && event.card1 && event.card1.name === "jiu") return true;
                    if (event.target !== player && event.card2 && event.card2.name === "jiu") return true;
                    return false;
                },
                forced: true,
                direct: true,
                async content(event, trigger, player) {
                    for (const [role, ind] of [
                        ["player", 1],
                        ["target", 2],
                    ]) {
                        const current = trigger[role],
                            card = trigger[`card${ind}`];
                        if (current !== player && card && card.name === "jiu") {
                            await player.logSkill("hjinjiu_compare", current);
                            game.log(current, "拼点牌点数视为", "#yA");
                            trigger[`num${ind}`] = 1;
                        }
                    }
                },
            },
        },
    },
        
        holjianmie: {
		audio: 2,
		enable: "phaseUse",
		filterTarget: lib.filter.notMe,
		usable: 1,
		async content(event, trigger, player) {
			const target = event.target,
				targets = [player, target];
			const map = await game.chooseAnyOL(targets, get.info(event.name).chooseControl, [targets]).forResult();
			const getColor = result => {
					return result.control == "none2" ? "none" : result.control;
				},
				cards_player = player.getDiscardableCards(player, "h", card => get.color(card) == getColor(map.get(player))),
				cards_target = target.getDiscardableCards(target, "h", card => get.color(card) == getColor(map.get(target)));
			if (cards_player.length && cards_target.length) {
				await game
					.loseAsync({
						lose_list: [
							[player, cards_player],
							[target, cards_target],
						],
					})
					.setContent("discardMultiple");
			} else if (cards_player.length) {
				await player.discard(cards_player);
			} else if (cards_target.length) {
				await target.discard(cards_target);
			}
			if (cards_player.length != cards_target.length) {
				const user = cards_player.length > cards_target.length ? player : target;
				const aim = user == player ? target : player;
				const juedou = new lib.element.VCard({ name: "juedou", isCard: true });
				if (user.canUse(juedou, aim, false)) {
					await user.useCard(juedou, aim, false);
				}
			}
		},
		ai: {
			order: 1,
			result: {
				player(player, target) {
					let num = (player.hasSkill("shangshi") ? Math.max(0, player.getDamagedHp() - player.countCards("h") / 2) : 0) - player.countDiscardableCards(player, "h") / 2;
					return get.effect(player, { name: "juedou" }, target, player) + get.effect(player, { name: "draw" }, player, player) * num;
				},
				target(player, target) {
					return get.effect(target, { name: "juedou" }, player, target) - (get.effect(target, { name: "draw" }, target, target) * target.countDiscardableCards(target, "h")) / 2;
				},
			},
		},
		chooseControl(player, targets, eventId) {
			let colors = ["red", "black"];
			if (player.getDiscardableCards(player, "h").some(card => get.color(card) == "none")) {
				colors.push("none2");
			}
			const str = get.translation(targets[0] == player ? targets[1] : targets[0]);
			return player
				.chooseControl(colors)
				.set("prompt", "翦灭：请选择一个颜色")
				.set("prompt2", "弃置选择颜色的手牌，然后若你/" + str + "弃置的牌更多，则你/" + str + "视为对" + str + "/你使用【决斗】")
				.set("ai", () => {
					const player = get.event().player;
					let controls = get.event().controls.slice();
					return controls.sort((a, b) => {
						return (
							player
								.getDiscardableCards(player, "h")
								.filter(card => {
									return get.color(card) == (a == "none2" ? "none" : a);
								})
								.reduce((sum, card) => sum + get.value(card, player), 0) -
							player
								.getDiscardableCards(player, "h")
								.filter(card => {
									return get.color(card) == (b == "none2" ? "none" : b);
								})
								.reduce((sum, card) => sum + get.value(card, player), 0)
						);
					})[0];
				})
				.set("id", eventId)
				.set("_global_waiting", true);
		},
	},},
        translate:{
            "h_enyuan":"恩怨",
            "h_enyuan_info":"当其他角色令你回复1点体力时，你可以令其摸两张牌，当你获得一名其他角色至少两张牌后，你可以令其摸一张牌，当你受到其他角色造成的伤害后，你可以令其选择一项：1.将一张红桃手牌交给你；2.失去1点体力",
            "h_enyuan3":"恩怨",
            "h_enyuan3_info":"",
            "h_enyuan1":"恩怨",
            "h_enyuan2":"恩怨",
            "hxuanhuo":"眩惑",
            "hxuanhuo_info":"摸牌阶段结束时，你可以交给一名其他角色两张牌，然后其选择一项：1.对你选择的另一名其他角色使用一张【杀】，2.令你观看并获得其两张牌。",
            "h_zhuhai":"诛害",
            "h_zhuhai_info":"一名其他角色的出牌阶段结束后，若该角色本回合造成过伤害，你可以对其使用一张【杀】且使用【杀】前直到回合结束使其所有非锁定技失效并且不能闪避。",
            "h_jianyan":"荐言",
            "h_jianyan_info":"出牌阶段限1次，你可以声明一种牌的类别或颜色，并亮出牌库中第一张符合你声明的牌，然后你令一名男性角色获得此牌",
            "h_qianxin":"潜心",
            "h_qianxin_info":"觉醒技，当你造成一次伤害后，若你已受伤，你须减1点体力上限，并获得技能“荐言”。",
            "h_wuyan":"无言",
            "h_wuyan_info":"锁定技，你的回合外当你受到锦囊牌对你造成的伤害时，你防止此伤害。",
            "h_zhiman":"制蛮",
            "h_zhiman_info":"当你对一名其他角色造成伤害时，你可以防止此伤害，然后获得其区域内的一张牌。",
            "h_xinzhan":"心战",
            "h_xinzhan_info":"出牌阶段限一次，你可以观看牌堆顶的4张牌，然后展示其中任意数量♥的牌并获得之。",
            "h_huilei":"挥泪",
            "h_huilei_info":"锁定技，当你死亡时，杀死你的角色弃置所有的牌。",
            "h_zhenjun":"镇军",
            "h_zhenjun_info":"准备阶段，你可以令一名拥有牌数多于体力值的角色弃置X张牌（X为其拥有牌数和体力值之差），然后你摸X张牌（摸牌数最大为5）",
            "h_yizhong":"毅重",
            "h_yizhong_info":"锁定技，当你的防具栏为空时，黑色的杀对你无效",
            "h_shangshi":"伤逝",
            "h_shangshi_2nd":"伤逝",
            "h_shangshi_info":"当你受到伤害时，你可以弃置一张牌。当你的手牌数小于X时，你可以将手牌摸至X张。（X为你已损失的体力值）",
            "h_jueqing":"绝情",
            "h_jueqing_info":"当你对其他角色造成伤害时，你可以防止此伤害。若如此做，你令其失去2X点体力，修改〖绝情〗并对自己造成2X点伤害。",
            "h_jueqing_1st":"绝情",
            "h_jueqing_rewrite":"绝情·改",
            "h_jueqing_rewrite_info":"锁定技，你即将造成的伤害均视为失去体力。",
            "h_xuanfeng":"旋风",
            "h_xuanfeng_info":"当你于弃牌阶段弃置过至少两张牌，或当你失去装备区里的牌后，若场上没有处于濒死状态的角色，则你可以弃置至多两名其他角色的共计两张牌。若此时处于你的回合内，你可以对其中一名目标角色造成1点伤害。",
            "h_yongjin":"勇进",
            "h_yongjin_info":"限定技，出牌阶段，你可以依次移动场上的至多三张不同的装备牌。",
            "h_mingce":"明策",
            "h_zhichi":"智迟",
            "h_zhichi2":"智迟",
            "h_mingce_info":"出牌阶段，你可以交给一名其他角色一张装备牌或【杀】，然后令该角色选择一项：1. 视为对其攻击范围内的另一名由你指定的角色使用一张【杀】。2. 你与其各摸一张牌。每回合限一次。",
            "h_zhichi_info":"锁定技，当你于回合外受到伤害后，所有伤害对你无效直到回合结束。",
            "h_zhichi2_info":"智迟已发动",
            "h_luoying":"落英",
            "h_luoying_discard":"落英",
            "h_luoying_judge":"落英",
            "h_luoying_info":"当其他角色的梅花牌因弃置或判定而进入弃牌堆时，你可以获得之。",
            "h_jiushi":"酒诗",
            "h_jiushi_info":"当你需要使用【酒】时，若你的武将牌正面向上，你可以翻面，视为使用一张【酒】。当你受到伤害后，若你的武将牌背面向上，你可以翻面并获得牌堆中的一张随机锦囊。",
            "h_jiushi1":"酒诗",
            "h_jiushi3":"酒诗",
            "h_jiushi_mark":"酒诗·改",
            "h_jiushi_mark_info":"当你需要使用【酒】时，若你的武将牌正面向上，你可以翻面，视为使用一张【酒】。当你受到伤害后，若你的武将牌背面向上，你可以翻面。当你翻面时，你获得牌堆中的一张随机锦囊。",
            "h_chengzhang":"成章",
            "h_chengzhang_info":"觉醒技，准备阶段开始时，若你造成伤害与受到伤害值之和累计7点或以上，则你回复1点体力并摸1张牌，然后改写〖酒诗〗。",
            "h_pojun":"破军",
            "h_pojun2":"破军",
            "h_pojun3":"破军",
            "h_pojun_info":"当你使用【杀】指定目标后，你可以将其的至多X张牌置于其武将牌上（X为其体力值）。若这些牌中：有装备牌，你将这些装备牌中的一张置于弃牌堆；有锦囊牌，你摸一张牌。其于回合结束时获得其武将牌上的这些牌。当你使用【杀】对一名角色造成伤害时，若该角色的手牌数和装备区内的牌数均不大于你，则此伤害+1。",
            "h_yicheng":"疑城",
            "h_yicheng_info":"当一名角色成为【杀】的目标后，你可以令该角色摸一张牌增加一个“疑”标记,结束阶段该角色弃置X张牌。(X为“疑”标记的数量)",
            "h_yicheng2":"疑城",
            h_ganlu: "甘露",
    h_ganlu_info: "出牌阶段限一次。你可以令两名角色交换装备区内的牌，然后若这两名角色装备区内牌数差的绝对值大于你已损失的体力值，则你弃置两张手牌。",
    hbuyi: "补益",
    hbuyi_info: "一名角色进入濒死状态时，你可展示其一张手牌。若此牌不为基本牌，则其弃置此牌并回复1点体力。若其以此法弃置的牌移动前为其的唯一一张手牌，则其摸一张牌。",
            "h_xianzhen":"陷阵",
            "h_xianzhen_info":"出牌阶段限一次，你可以和一名其他角色拼点。若你赢，你本回合内对其使用牌没有次数和距离限制且无视其防具。若你没赢，你本回合内不能使用【杀】。若你以此法失去的拼点牌为【杀】，则你的【杀】不计入本回合的手牌上限。",
            hjinjiu: "禁酒",
    hjinjiu_info: "锁定技。①你的【酒】均视为【杀】。②当你受到酒【杀】的伤害时，你令此伤害减至1。③其他角色不能于你的回合内使用【酒】。④当一名其他角色的拼点牌亮出后，若你为发起者或参与者且此牌为【酒】，则此牌的点数视为A。",
    hganlu: "甘露",
    hganlu_info: "出牌阶段限一次，你可以交换两名角色装备区内的牌，然后若你的已损失体力值小于X，你弃置X张牌（X为交换前两者装备区牌数之差）。",
    hbuyi: "补益",
    hbuyi_info: "一名角色进入濒死状态时，你可展示其区域内一张牌。若此牌不为基本牌，则其弃置此牌并回复1点体力。",
        
        holjianmie: "翦灭",
			holjianmie_info: "出牌阶段限一次，你可以选择一名其他角色，你与其同时选择一个颜色，然后弃置各自选择颜色的手牌，若你/其以此法弃置了更多手牌，则你/其视为对其/你使用一张【决斗】。",},
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_yujin.jpg","h_xusheng.jpg","h_xushu.jpg","h_wuguotai.jpg","h_zhangchunhua.jpg","h_caozhi.jpg","h_fazheng.jpg","h_chengong.jpg","h_lingtong.jpg","h_maus.jpg","h_gaoshun.jpg"],"card":[],"skill":[]}}})