game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_风",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_caoren":["male","wei",4,["h_jushou","h_jiewei","h_lizhan"],[]],
            "h_huangzhong":["male","shu",4,["h_liegong"],[]],
            "h_xiaoqiao":["female","wu",3,["hjueyan","h_tianxiang","h_hongyan","h_piaoling"],[]],
            "h_zhangjiao":["male","qun",3,["h_leiji","h_guidao","h_huangtian"],["zhu"]],
            "h_weiyan":["male","shu",4,["h_kuanggu","h_qimou"],[]],
            "h_zhoutai":["male","wu",4,["h_buqu","h_fenji"],[]],
            "h_xiahouyuan":["male","wei",4,["h_xshensu","h_shebian"],[]],
            "h_yuji":["male","qun",3,["h_guhuo"],[]],
        },
        translate:{
            "h_caoren":"曹仁",
            "h_huangzhong":"黄忠",
            "h_xiaoqiao":"小乔",
            "h_zhangjiao":"张角",
            "h_weiyan":"魏延",
            "h_zhoutai":"周泰",
            "h_xiahouyuan":"夏侯渊",
            "h_yuji":"于吉",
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
                hjueyan: {
        audio: 2,
        enable: "chooseToUse",
        hiddenCard(player, name) {
            const storage = player.getStorage("hjueyan_round");
            return player.hasCard(card => {
                const type = get.type(card, player);
                const color = get.color(card, player);
                if (type == "trick" || (type == "basic" && color == "red")) {
                    return !storage.includes(type) && get.name(card, player) == name;
                }
                return false;
            }, "h");
        },
        filter(event, player) {
            const storage = player.getStorage("hjueyan_round");
            return player.hasCard(card => {
                const type = get.type(card, player);
                const color = get.color(card, player);
                if (type == "trick" || (type == "basic" && color == "red")) {
                    return (
                        event.filterCard(
                            get.autoViewAs({
                                name: get.name(card, player),
                                suit: "none",
                                nature: get.nature(card, player),
                                number: null,
                                isCard: true,
                            }),
                            player,
                            event
                        ) && !storage.includes(type)
                    );
                }
                return false;
            }, "h");
        },
        filterCard(card, player, event) {
            event = event || _status.event;
            const storage = player.getStorage("hjueyan_round");
            const type = get.type(card, player);
            if (type == "trick" || (type == "basic" && get.color(card, player) == "red")) {
                return (
                    event._backup.filterCard(
                        get.autoViewAs({
                            name: get.name(card, player),
                            suit: "none",
                            nature: get.nature(card, player),
                            number: null,
                            isCard: true,
                        }),
                        player,
                        event
                    ) && !storage.includes(type)
                );
            }
            return false;
        },
        ignoreMod: true,
        position: "h",
        viewAs(cards, player) {
            if (cards.length) {
                const card = cards[0];
                return {
                    name: get.name(card, player),
                    suit: "none",
                    nature: get.nature(card, player),
                    number: null,
                    isCard: true,
                };
            }
            return null;
        },
        prompt: "展示并视为使用手牌中一张普通锦囊牌或红色基本牌",
        async precontent(event, trigger, player) {
            const cards = event.result.cards;
            const type = get.type(event.result.card);
            player.addTempSkill("hjueyan_round", "roundStart");
            player.markAuto("hjueyan_round", type);
            await player.showCards(cards, `${get.translation(player)}发动了【绝颜】`);
            delete event.result.cards;
        },
        ai: {
            order: 7,
            result: {
                player: 1,
            },
        },
        group: ["hjueyan_draw"],
        subSkill: {
            round: {
                charlotte: true,
                onremove: true,
                intro: {
                    content: "已使用过 $",
                },
            },
            draw: {
                audio: "hjueyan",
                trigger: {
                    player: "showCardsAfter",
                },
                filter(event, player) {
                    const map = lib.skill.hjueyan_draw.getFirstShow(player);
                    return (
                        event.getShown(player, "hs").length &&
                        Object.values(map)
                            .flat()
                            .some(evt => evt == event)
                    );
                },
                getFirstShow(player) {
                    const history = game.getAllGlobalHistory(),
                        map = {};
                    if (history.length <= 1) {
                        return map;
                    }
                    for (let i = history.length - 1; i >= 0; i--) {
                        history[i]["everything"]
                            .slice()
                            .reverse()
                            .forEach(evt => {
                                if (evt.name !== "showCards") {
                                    return false;
                                }
                                const cards = evt.getShown(player, "hs");
                                if (cards.length) {
                                    cards
                                        .map(card => get.suit(card))
                                        .unique()
                                        .forEach(suit => (map[suit] = evt));
                                }
                            });
                        if (history[i].isRound) {
                            break;
                        }
                    }
                    return map;
                },
                forced: true,
                locked: false,
                async content(event, trigger, player) {
                    const map = lib.skill.hjueyan_draw.getFirstShow(player),
                        num = Object.values(map)
                            .flat()
                            .filter(evt => evt == trigger).length,
                        skill = "hjueyan",
                        str = Object.keys(map)
                            .sort((a, b) => lib.suit.indexOf(a) - lib.suit.indexOf(b))
                            .map(i => get.translation(i))
                            .join("");
                    player.addTip(skill, `${get.translation(skill)} ${str}`, "roundStart");
                    await player.draw(num);
                },
            },
        },
    },
            "h_jushou":{
                audio:"ext:hh_风:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                content:function(){
                    'step 0'
                    player.draw(4);
                    player.turnOver();
                    'step 1'
                    player.chooseCard('h',true,'弃置一张手牌，若以此法弃置的是装备牌，则你改为使用之').set('ai',function(card){
                        if(get.type(card)=='equip'){
                            return 5-get.value(card);
                        }
                        return -get.value(card);
                    }).set('filterCard',lib.filter.cardDiscardable);
                    'step 2'
                    if(result.bool&&result.cards.length){
                        if(get.type(result.cards[0])=='equip'&&!player.isDisabled(get.subtype(result.cards[0]))){
                            player.chooseUseTarget(result.cards[0],true,'nopopup');
                        }
                        else{
                            player.discard(result.cards[0]);
                        }
                    }
                },
                ai:{
                    effect:{
                        target:function(card,player,target){
                            if(card.name=='guiyoujie') return [0,1];
                        },
                    },
                },
            },
            "h_jiewei":{
                audio:"ext:hh_风:2",
                enable:"chooseToUse",
                filterCard:true,
                position:"e",
                viewAs:{
                    name:"wuxie",
                },
                filter:function(event,player){
                    return player.countCards('e')>0;
                },
                viewAsFilter:function(player){
                    return player.countCards('e')>0;
                },
                prompt:"将一张装备区内的牌当无懈可击使用",
                check:function(card){return 8-get.equipValue(card)},
                threaten:1.2,
                group:"h_jiewei_move",
                subSkill:{
                    move:{
                        trigger:{
                            player:"turnOverEnd",
                        },
                        direct:true,
                        audio:"jiewei",
                        filter:function(event,player){
                            return !player.isTurnedOver()&&player.canMoveCard();
                        },
                        content:function(){
                            "step 0"
                            player.chooseToDiscard('he',get.prompt('h_jiewei'),'弃置一张牌并移动场上的一张牌',lib.filter.cardDiscardable).set('ai',function(card){
                                if(!_status.event.check) return 0;
                                return 7-get.value(card);
                            }).set('check',player.canMoveCard(true)).set('logSkill','h_jiewei');
                            "step 1"
                            if(result.bool){
                                player.moveCard(true);
                            }
                            else{
                                event.finish();
                            }
                        },
                        sub:true,
                    },
                },
                ai:{
                    basic:{
                        useful:[6,4],
                        value:[6,4],
                    },
                    result:{
                        player:1,
                    },
                    expose:0.2,
                },
            },
            "h_lizhan":{
                audio:"yanzheng",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                direct:true,
                filter:function(event,player){
                    for(var i=0;i<game.players.length;i++){
                        if(game.players[i].isDamaged()){
                            return true;
                        }
                    }
                    return false;
                },
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt('h_lizhan'),'令任意名已受伤的角色各摸一张牌',[1,Infinity],function(card,player,target){
                        return target.isDamaged();
                    }).set('ai',function(target){
                        return get.attitude(player,target);
                    });
                    'step 1'
                    if(result.bool){
                        player.logSkill('h_lizhan',result.targets);
                        game.asyncDraw(result.targets);
                    }
                },
                ai:{
                    expose:0.3,
                    threaten:1.3,
                },
            },
            "h_liegong":{
                shaRelated:true,
                mod:{
                    targetInRange:function(card,player,target){
                        if(card.name=='sha'&&typeof get.number(card)=='number'){
                            if(get.distance(player,target)<=get.number(card)) return true;
                        }
                    },
                },
                audio:"ext:hh_风:2",
                trigger:{
                    player:"useCardToTargeted",
                },
                logTarget:"target",
                check:function(event,player){
                    return get.attitude(player,event.target)<=0;
                },
                filter:function(event,player){
                    if(event.card.name!='sha') return false;
                    if(event.target.countCards('h')<=player.countCards('h')) return true;
                    if(event.target.hp>=player.hp) return true;
                    return false;
                },
                content:function(){
                    if(trigger.target.countCards('h')<=player.countCards('h')) trigger.getParent().directHit.push(trigger.target);
                    if(trigger.target.hp>=player.hp){
                        var id=trigger.target.playerid;
                        var map=trigger.getParent().customArgs;
                        if(!map[id]) map[id]={};
                        if(typeof map[id].extraDamage!='number'){
                            map[id].extraDamage=0;
                        }
                        map[id].extraDamage++;
                    }
                },
                ai:{
                    threaten:0.5,
                    "directHit_ai":true,
                    skillTagFilter:function(player,tag,arg){
                        if(get.attitude(player,arg.target)<=0&&arg.card.name=='sha'&&player.countCards('h',function(card){
                            return card!=arg.card&&(!arg.card.cards||!arg.card.cards.contains(card));
                        })>=arg.target.countCards('h')) return true;
                        return false;
                    },
                },
            },
            "h_tianxiang":{
                audio:"ext:hh_风:2",
                trigger:{
                    player:"damageBegin4",
                },
                direct:true,
                filter:function(event,player){
                    return player.countCards('he',function(card){
                        if(_status.connectMode&&get.position(card)=='h') return true;
                        return get.suit(card,player)=='heart';
                    })>0&&event.num>0;
                },
                content:function(){
                    "step 0"
                    player.chooseCardTarget({
                        filterCard:function(card,player){
                            return get.suit(card)=='heart'&&lib.filter.cardDiscardable(card,player);
                        },
                        filterTarget:function(card,player,target){
                            return player!=target;
                        },
                        position:'he',
                        ai1:function(card){
                            return 10-get.value(card);
                        },
                        ai2:function(target){
                            var att=get.attitude(_status.event.player,target);
                            var trigger=_status.event.getTrigger();
                            var da=0;
                            if(_status.event.player.hp==1){
                                da=10;
                            }
                            var eff=get.damageEffect(target,trigger.source,target);
                            if(att==0) return 0.1+da;
                            if(eff>=0&&att>0){
                                return att+da;
                            }
                            if(att>0&&target.hp>1){
                                if(target.maxHp-target.hp>=3) return att*1.1+da;
                                if(target.maxHp-target.hp>=2) return att*0.9+da;
                            }
                            return -att+da;
                        },
                        prompt:get.prompt('h_tianxiang'),
                        prompt2:lib.translate.h_tianxiang_info
                    });
                    "step 1"
                    if(result.bool){
                        player.discard(result.cards);
                        var target=result.targets[0];
                        player.chooseControlList(true,function(event,player){
                            var target=_status.event.target;
                            var att=get.attitude(player,target);
                            if(target.hasSkillTag('maihp')) att=-att;
                            if(att>0){
                                return 0;
                            }
                            else{
                                return 1;
                            }
                        },
                            ['令'+get.translation(target)+'受到伤害来源对其造成的1点伤害，然后摸X张牌（X为其已损失体力值且至多为5）',
                            '令'+get.translation(target)+'失去1点体力，然后获得'+get.translation(result.cards)]).set('target',target);
                        player.logSkill(event.name,target);
                        trigger.cancel();
                        event.target=target;
                        event.card=result.cards[0];
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    if(typeof result.index=='number'){
                        event.index=result.index;
                        if(result.index){
                            event.related=event.target.loseHp();
                        }
                        else{
                            event.related=event.target.damage(trigger.source||'nosource','nocard');
                        }
                    }
                    else event.finish();
                    "step 3"
                    if(event.related.cancelled||target.isDead()) return;
                    if(event.index&&card.isInPile()) target.gain(card,'gain2');
                    else if(target.getDamagedHp()) target.draw(Math.min(5,target.getDamagedHp()));
                },
                ai:{
                    "maixie_defend":true,
                    effect:{
                        target:function(card,player,target){
                            if(player.hasSkillTag('jueqing',false,target)) return;
                            if(get.tag(card,'damage')&&target.countCards('he')>1) return 0.7;
                        },
                    },
                },
            },
            "h_hongyan":{
                audio:"ext:hh_风:2",
                mod:{
                    suit:function(card,suit){
                        if(suit=='spade') return 'heart';
                    },
                    maxHandcardBase:function(player,num){
                        if(player.countCards('e',function(card){
                            return get.suit(card,player)=='heart';
                        })) return player.maxHp;
                    },
                },
            },
            "h_piaoling":{
                audio:"ext:hh_风:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                frequent:true,
                content:function(){
                    'step 0'
                    player.judge(function(card){
                        return get.suit(card)=='heart'?2:0;
                    });
                    'step 1'
                    event.card=result.card;
                    if(result.bool&&get.position(event.card,true)=='d'){
                        player.chooseTarget('令一名角色获得'+get.translation(event.card)+'，或点【取消】将其置于牌堆顶').set('ai',function(target){
                            var player=_status.event.player;
                            var att=get.attitude(player,target);
                            if(player==target) att/=2;
                            return att;
                        });
                    }
                    else event.finish();
                    'step 2'
                    if(result.targets&&result.targets.length){
                        var target=result.targets[0];
                        player.line(target,'green');
                        target.gain(card,'gain2','log');
                        if(player==target) player.chooseToDiscard('he',true);
                    }
                    else{
                        card.fix();
                        ui.cardPile.insertBefore(card,ui.cardPile.firstChild);
                        game.updateRoundNumber();
                    }
                },
            },
            "h_leiji":{
                group:"h_leiji_misa",
                audio:"ext:hh_风:2",
                derivation:"h_leiji_faq",
                audioname:["boss_qinglong"],
                trigger:{
                    player:["useCard","respond"],
                },
                filter:function(event,player){
                    return event.card.name=='shan'||event.name=='useCard'&&event.card.name=='shandian';
                },
                judgeCheck:function(card,bool){
                    var suit=get.suit(card);
                    if(suit=='spade'){
                        if(bool&&card.number>1&&card.number<10) return 5;
                        return 4;
                    }
                    if(suit=='club') return 2;
                    return 0;
                },
                content:function(){
                    player.judge(lib.skill.h_leiji.judgeCheck);
                },
                ai:{
                    useShan:true,
                    effect:{
                        target:function(card,player,target,current){
                            if(get.tag(card,'respondShan')&&!player.hasSkillTag('directHit_ai',true,{
                                target:target,
                                card:card,
                            },true)){
                                var hastarget=game.hasPlayer(function(current){
                                    return get.attitude(target,current)<0;
                                });
                                var be=target.countCards('e',{color:'black'});
                                if(target.countCards('h','shan')&&be){
                                    if(!target.hasSkill('h_guidao')) return 0;
                                    return [0,hastarget?target.countCards('he')/2:0];
                                }
                                if(target.countCards('h','shan')&&target.countCards('h')>2){
                                    if(!target.hasSkill('h_guidao')) return 0;
                                    return [0,hastarget?target.countCards('h')/4:0];
                                }
                                if(target.countCards('h')>3||(be&&target.countCards('h')>=2)){
                                    return [0,0];
                                }
                                if(target.countCards('h')==0){
                                    return [1.5,0];
                                }
                                if(target.countCards('h')==1&&!be){
                                    return [1.2,0];
                                }
                                if(!target.hasSkill('h_guidao')) return [1,0.05];
                                return [1,Math.min(0.5,(target.countCards('h')+be)/4)];
                            }
                        },
                    },
                },
            },
            "h_leiji_misa":{
                audio:"h_leiji",
                trigger:{
                    player:"judgeAfter",
                },
                direct:true,
                disableReason:["暴虐","助祭","弘仪","孤影"],
                filter:function(event,player){
                    return !lib.skill.h_leiji_misa.disableReason.contains(event.judgestr)&&['spade','club'].contains(event.result.suit);
                },
                content:function(){
                    'step 0'
                    event.num=1+['club','spade'].indexOf(trigger.result.suit);
                    event.logged=false;
                    if(event.num==1&&player.isDamaged()){
                        event.logged=true;
                        player.logSkill('h_leiji');
                        player.recover();
                    }
                    player.chooseTarget('雷击：是否对一名角色造成'+event.num+'点雷电伤害？',lib.filter.notMe).ai=function(target){
                        var player=_status.event.player;
                        return get.damageEffect(target,player,player,'thunder');
                    };
                    'step 1'
                    if(result.bool&&result.targets&&result.targets.length){
                        if(!event.logged) player.logSkill('h_leiji',result.targets);
                        else player.line(result.targets,'thunder');
                        result.targets[0].damage(event.num,'thunder');
                    }
                },
            },
            "h_guidao":{
                audio:"ext:hh_风:2",
                trigger:{
                    global:"judge",
                },
                filter:function(event,player){
                    return player.countCards('he',{color:'black'})>0;
                },
                direct:true,
                content:function(){
                    "step 0"
                    player.chooseCard(get.translation(trigger.player)+'的'+(trigger.judgestr||'')+'判定为'+
                    get.translation(trigger.player.judging[0])+'，'+get.prompt('h_guidao'),'he',function(card){
                        if(get.color(card)!='black') return false;
                        var player=_status.event.player;
                        var mod2=game.checkMod(card,player,'unchanged','cardEnabled2',player);
                        if(mod2!='unchanged') return mod2;
                        var mod=game.checkMod(card,player,'unchanged','cardRespondable',player);
                        if(mod!='unchanged') return mod;
                        return true;
                    }).set('ai',function(card){
                        var trigger=_status.event.getTrigger();
                        var player=_status.event.player;
                        var judging=_status.event.judging;
                        var result=trigger.judge(card)-trigger.judge(judging);
                        var attitude=get.attitude(player,trigger.player);
                        if(attitude==0||result==0){
                            if(trigger.player!=player) return 0;
                            if(game.hasPlayer(function(current){
                                return get.attitude(player,current)<0;
                            })){
                                var checkx=lib.skill.h_leiji.judgeCheck(card,true)-lib.skill.h_leiji.judgeCheck(judging);
                                if(checkx>0) return checkx;
                            }
                            return 0;
                        };
                        if(attitude>0){
                            return result;
                        }
                        else{
                            return -result;
                        }
                    }).set('judging',trigger.player.judging[0]);
                    "step 1"
                    if(result.bool){
                        player.respond(result.cards,'highlight','h_guidao','noOrdering');
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    if(result.bool){
                        player.$gain2(trigger.player.judging[0]);
                        player.gain(trigger.player.judging[0]);
                        var card=result.cards[0];
                        if(get.suit(card)=='spade'&&card.number>1&&card.number<10) player.draw('nodelay');
                        trigger.player.judging[0]=result.cards[0];
                        trigger.orderingCards.addArray(result.cards);
                        game.log(trigger.player,'的判定牌改为',result.cards[0]);
                    }
                    "step 3"
                    game.delay(2);
                },
                ai:{
                    rejudge:true,
                    tag:{
                        rejudge:1,
                    },
                },
            },
            "h_leiji_faq":{
            },
            reqingguo:{
                audio:2,
                enable:["chooseToRespond","chooseToUse"],
                filterCard:function(card){
                    return get.color(card)=='black';
                },
                position:"he",
                viewAs:{
                    name:"shan",
                },
                viewAsFilter:function(player){
                    if(!player.countCards('he',{color:'black'})) return false;
                },
                prompt:"将一张黑色牌当闪打出",
                check:function(){return 1},
                ai:{
                    respondShan:true,
                    skillTagFilter:function(player){
                        if(!player.countCards('he',{color:'black'})) return false;
                    },
                    effect:{
                        target:function(card,player,target,current){
                            if(get.tag(card,'respondShan')&&current<0) return 0.6
                        },
                    },
                },
            },
            "h_huangtian":{
                unique:true,
                audio:"h_huangtian2",
                global:"h_huangtian2",
                zhuSkill:true,
            },
            "h_huangtian2":{
                audio:"ext:hh_风:2",
                enable:"phaseUse",
                discard:false,
                lose:false,
                delay:false,
                line:true,
                direct:true,
                clearTime:true,
                prepare:function(cards,player,targets){
                    targets[0].logSkill('h_huangtian');
                },
                prompt:function(){
                    var player=_status.event.player;
                    var list=game.filterPlayer(function(target){
                        return target!=player&&target.hasZhuSkill('h_huangtian',player);
                    });
                    var str='将一张【闪】或【闪电】交给'+get.translation(list);
                    if(list.length>1) str+='中的一人';
                    return str;
                },
                filter:function(event,player){
                    if(player.group!='qun') return false;
                    if(player.countCards('h','shan')+player.countCards('h','shandian')==0) return 0;
                    return game.hasPlayer(function(target){
                        return target!=player&&target.hasZhuSkill('h_huangtian',player)&&!target.hasSkill('h_huangtian3');
                    });
                },
                filterCard:function(card){
                    return (card.name=='shan'||card.name=='shandian')
                },
                log:false,
                visible:true,
                filterTarget:function(card,player,target){
                    return target!=player&&target.hasZhuSkill('h_huangtian',player)&&!target.hasSkill('h_huangtian3');
                },
                content:function(){
                    target.gain(cards,player,'giveAuto');
                    target.addTempSkill('h_huangtian3','phaseUseEnd');
                },
                ai:{
                    expose:0.3,
                    order:10,
                    result:{
                        target:5,
                    },
                },
            },
            "h_huangtian3":{
            },
            "h_kuanggu":{
                trigger:{
                    source:"damageSource",
                },
                filter:function(event,player){
                    return get.distance(player,event.player)<=1&&event.num>0;
                },
                direct:true,
                audio:"ext:hh_风:2",
                content:function(){
                    'step 0'
                    event.num=trigger.num;
                    'step 1'
                    player.chooseDrawRecover(get.prompt(event.name)).set('logSkill',event.name).set('prompt2','摸一张牌或回复1点体力');
                    'step 2'
                    if(result.control!='cancel2'){
                        event.num--;
                        if(event.num>0){
                            event.goto(1);
                        }
                    }
                },
            },
            h_qimou: {
        unique: true,
        limited: true,
        audio: 2,
        enable: "phaseUse",
        filter: function (event, player) {
            return !player.storage.h_qimou;
        },
        init: function (player) {
            player.storage.h_qimou = false;
        },
        mark: true,
        intro: {
            content: "limited",
        },
        skillAnimation: true,
        animationColor: "orange",
        content: function () {
            "step 0";
            var num = player.hp - 1;
            if (player.countCards("hs", { name: ["tao", "jiu"] })) {
                num = player.hp;
            }
            var map = {};
            var list = [];
            for (var i = 1; i <= player.hp; i++) {
                var cn = get.cnNumber(i, true);
                map[cn] = i;
                list.push(cn);
            }
            event.map = map;
            player.awakenSkill("h_qimou");
            player.storage.h_qimou = true;
            player
                .chooseControl(list, function () {
                    return get.cnNumber(_status.event.goon, true);
                })
                .set("prompt", "失去任意点体力")
                .set("goon", num);
            "step 1";
            var num = event.map[result.control] || 1;
            player.storage.h_qimou2 = num;
            player.loseHp(num);
            player.draw(num);
            player.addTempSkill("h_qimou2");
        },
        ai: {
            order: 14,
            result: {
                player: function (player) {
                    if (player.hp < 3) return false;
                    var mindist = player.hp;
                    if (player.countCards("hs", card => player.canSaveCard(card, player))) mindist++;
                    if (
                        game.hasPlayer(function (current) {
                            return get.distance(player, current) <= mindist && player.canUse("sha", current, false) && get.effect(current, { name: "sha" }, player, player) > 0;
                        })
                    ) {
                        return 1;
                    }
                    return 0;
                },
            },
        },
    },
    h_qimou2: {
        onremove: true,
        mod: {
            cardUsable: function (card, player, num) {
                if (typeof player.storage.h_qimou2 == "number" && card.name == "sha") {
                    return num + player.storage.h_qimou2;
                }
            },
            globalFrom: function (from, to, distance) {
                if (typeof from.storage.h_qimou2 == "number") {
                    return distance - from.storage.h_qimou2;
                }
            },
        },
    },
            "h_buqu":{
                audio:"ext:hh_风:2",
                trigger:{
                    player:"chooseToUseBefore",
                },
                forced:true,
                filter:function(event,player){return event.type=='dying'&&player.isDying()&&event.dying==player},
                content:function(){
                    "step 0"
                    event.card=get.cards()[0];
                    if(player.storage.h_buqu==undefined) player.storage.h_buqu=[];
                    player.storage.h_buqu.push(event.card);
                    player.syncStorage('h_buqu');
                    //event.trigger("addCardToStorage");
                    game.cardsGotoSpecial(event.card);
                    player.showCards(player.storage.h_buqu,'不屈')
                    player.markSkill('h_buqu');
                    "step 1"
                    for(var i=0;i<player.storage.h_buqu.length-1;i++){
                        if(get.number(event.card)&&get.number(event.card)==get.number(player.storage.h_buqu[i])){
                            player.storage.h_buqu.remove(event.card);
                            player.syncStorage('h_buqu');
                            player.markSkill('h_buqu');
                            game.cardsDiscard(event.card);
                            return;
                        };
                    }
                    trigger.cancel();
                    trigger.result={bool:true};
                    if(player.hp<=0){
                        player.recover(1-player.hp);
                    }
                },
                mod:{
                    maxHandcardBase:function(player,num){
                        if(get.mode()!='guozhan'&&player.storage.h_buqu&&player.storage.h_buqu.length) return player.storage.h_buqu.length;
                    },
                },
                ai:{
                    save:true,
                    mingzhi:true,
                    skillTagFilter:function(player,tag,target){
                        if(player!=target) return false;
                    },
                },
                intro:{
                    content:"cards",
                    onunmark:function(storage,player){
                        if(storage&&storage.length){
                            player.$throw(storage,1000);
                            game.cardsDiscard(storage);
                            delete player.storage.h_buqu;
                        }
                    },
                },
            },
            "h_fenji":{
                audio:"ext:hh_风:2",
                trigger:{
                    global:["gainAfter","loseAfter"],
                },
                filter:function (event){
                    var evt=event;
                    if(event.name=='lose'){
                        if(event.type!='discard') return false;
                        evt=event.getParent();
                    }
                    var player=evt[event.name=='gain'?'source':'player'];
                    if(!player||player.isDead()) return false;
                    if(evt[event.name=='gain'?'bySelf':'notBySelf']!=true) return false;
                    if(event.name=='lose') return event.hs.length>0;
                    return event.relatedLose&&event.relatedLose.hs&&event.relatedLose.hs.length>0;
                },
                check:function(event,player){
                    return get.attitude(player,event[event.name=='gain'?'source':'player'])>2;
                },
                logTarget:function(event){
                    return event[event.name=='gain'?'source':'player'];
                },
                content:function(){
                    "step 0"
                    player.loseHp();
                    "step 1"
                    trigger[trigger.name=='gain'?'source':'player'].draw(2);
                },
            },
            "h_shebian":{
                audio:"ext:hh_风:2",
                trigger:{
                    player:"turnOverEnd",
                },
                check:function(event,player){
                    return player.canMoveCard(true,true);
                },
                filter:function(event,player){
                    return player.canMoveCard(null,true);
                },
                content:function(){
                    player.moveCard().nojudge=true;
                },
            },
            "h_shensu":{
                audio:"h_shensu1",
                audioname:["xiahouba","re_xiahouyuan","ol_xiahouyuan"],
                group:["h_shensu1","h_shensu2"],
            },
            "h_xshensu":{
                audio:"h_shensu1",
                audioname:["xiahouba","re_xiahouyuan","ol_xiahouyuan"],
                group:["h_shensu1","h_shensu2","h_shensu4"],
            },
            "h_shensu1":{
                audio:"ext:hh_风:2",
                audioname:["xiahouba","re_xiahouyuan","ol_xiahouyuan"],
                trigger:{
                    player:"phaseJudgeBefore",
                },
                direct:true,
                content:function(){
                    "step 0"
                    var check= player.countCards('h')>2;
                    player.chooseTarget(get.prompt("h_shensu"),"跳过判定阶段和摸牌阶段，视为对一名其他角色使用一张【杀】",function(card,player,target){
                        if(player==target) return false;
                        return player.canUse({name:'sha'},target,false);
                    }).set('check',check).set('ai',function(target){
                        if(!_status.event.check) return 0;
                        return get.effect(target,{name:'sha'},_status.event.player);
                    });
                    "step 1"
                    if(result.bool){
                        player.logSkill('h_shensu1',result.targets);
                        player.useCard({name:'sha',isCard:true},result.targets[0],false);
                        trigger.cancel();
                        player.skip('phaseDraw');
                    }
                },
            },
            "h_shensu2":{
                audio:"h_shensu1",
                audioname:["xiahouba","re_xiahouyuan","ol_xiahouyuan"],
                trigger:{
                    player:"phaseUseBefore",
                },
                direct:true,
                filter:function(event,player){
                    return player.countCards('he',function(card){
                        if(_status.connectMode) return true;
                        return get.type(card)=='equip';
                    })>0;
                },
                content:function(){
                    "step 0"
                    var check=player.needsToDiscard();
                    player.chooseCardTarget({
                        prompt:get.prompt('h_shensu'),
                        prompt2:"弃置一张装备牌并跳过出牌阶段，视为对一名其他角色使用一张【杀】",
                        filterCard:function(card,player){
                            return get.type(card)=='equip'&&lib.filter.cardDiscardable(card,player)
                        },
                        position:'he',
                        filterTarget:function(card,player,target){
                            if(player==target) return false;
                            return player.canUse({name:'sha'},target,false);
                        },
                        ai1:function(card){
                            if(_status.event.check) return 0;
                            return 6-get.value(card);
                        },
                        ai2:function(target){
                            if(_status.event.check) return 0;
                            return get.effect(target,{name:'sha'},_status.event.player);
                        },
                        check:check
                    });
                    "step 1"
                    if(result.bool){
                        player.logSkill('h_shensu2',result.targets);
                        player.discard(result.cards[0]);
                        player.useCard({name:'sha',isCard:true},result.targets[0],false);
                        trigger.cancel();
                    }
                },
            },
            "h_shensu4":{
                audio:"h_shensu1",
                audioname:["xiahouba","re_xiahouyuan","ol_xiahouyuan"],
                trigger:{
                    player:"phaseDiscardBefore",
                },
                direct:true,
                content:function(){
                    "step 0"
                    var check=player.needsToDiscard()||player.isTurnedOver()||(player.hasSkill('h_shebian')&&player.canMoveCard(true,true));
                    player.chooseTarget(get.prompt('h_shensu'),"跳过弃牌阶段并将武将牌翻面，视为对一名其他角色使用一张【杀】",function(card,player,target){
                        if(player==target) return false;
                        return player.canUse({name:'sha'},target,false);
                    }).set('check',check).set('ai',function(target){
                        if(!_status.event.check) return 0;
                        return get.effect(target,{name:'sha'},_status.event.player,_status.event.player);
                    });
                    "step 1"
                    if(result.bool){
                        player.logSkill('h_shensu4',result.targets);
                        player.turnOver();
                        player.useCard({name:'sha',isCard:true},result.targets[0],false);
                        trigger.cancel();
                    }
                },
            },
            "h_guhuo":{
                audio:"ext:hh_风:2",
                derivation:"h_chanyuan",
                enable:["chooseToUse","chooseToRespond"],
                hiddenCard:function(player,name){
                    return (lib.inpile.contains(name)&&player.countCards('h')>0&&!player.hasSkill('h_guhuo_phase'));
                },
                filter:function(event,player){
                    if(!player.countCards('h')||player.hasSkill('h_guhuo_phase')) return false;
                    for(var i of lib.inpile){
                        if(i=='shan'||i=='wuxie') continue;
                        var type=get.type(i);
                        if((type=='basic'||type=='trick')&&event.filterCard({name:i},player,event)) return true;
                        if(i=='sha'&&(event.filterCard({name:i,nature:'ice'},player,event)||event.filterCard({name:i,nature:'fire'},player,event)||event.filterCard({name:i,nature:'thunder'},player,event))) return true;
                    }
                    return false;
                },
                chooseButton:{
                    dialog:function(){
                        var list=[];
                        for(var i of lib.inpile){
                            if(i=='shan'||i=='wuxie') continue;
                            var type=get.type(i);
                            if(type=='basic'||type=='trick') list.push([type,'',i]);
                            if(i=='sha'){
                                list.push([type,'',i,'fire']);
                                list.push([type,'',i,'thunder']);
                                list.push([type,'',i,'ice']);
                            }
                        }
                        return ui.create.dialog('蛊惑',[list,'vcard']);
                    },
                    filter:function(button,player){
                        var evt=_status.event.getParent();
                        return evt.filterCard({name:button.link[2],nature:button.link[3]},player,evt);
                    },
                    check:function(button){
                        var player=_status.event.player;
                        var hasEnemy=game.hasPlayer(function(current){
                            return current!=player&&!current.hasSkill('h_chanyuan')&&(get.realAttitude||get.attitude)(current,player)<0;
                        });
                        var card={name:button.link[2],nature:button.link[3]};
                        var val=_status.event.getParent().type=='phase'?player.getUseValue(card):1;
                        if(val<=0) return 0;
                        if(hasEnemy){
                            if(!player.countCards('h',function(cardx){
                                if(card.name==cardx.name){
                                    if(card.name!='sha') return true;
                                    return get.nature(card)==get.nature(cardx);
                                }
                                return false;
                            })) return 0;
                            return 3*val;
                        }
                        return val;
                    },
                    backup:function(links,player){
                        return {
                            viewAs:{
                                name:links[0][2],
                                nature:links[0][3],
                                suit:'none',
                                number:null,
                            },
                            ai1:function(card){
                                var player=_status.event.player;
                                var hasEnemy=game.hasPlayer(function(current){
                                    return current!=player&&!current.hasSkill('h_chanyuan')&&(get.realAttitude||get.attitude)(current,player)<0;
                                });
                                var cardx=lib.skill.h_guhuo_backup.viewAs;
                                if(hasEnemy){
                                    if(card.name==cardx.name&&(card.name!='sha'||card.nature==cardx.nature)) return 10;
                                    return 0;
                                }
                                return 6-get.value(card);
                            },
                            filterCard:true,
                            position:'h',
                        }
                    },
                    prompt:function(links){
                        return '将一张牌当做'+(get.translation(links[0][3])||'')+get.translation(links[0][2])+'使用';
                    },
                },
                ai:{
                    fireAttack:true,
                    respondShan:true,
                    respondSha:true,
                    skillTagFilter:function(player){
                        if(!player.countCards('h')||player.hasSkill('h_guhuo_phase')) return false;
                    },
                    order:10,
                    result:{
                        player:1,
                    },
                    threaten:1.3,
                },
                group:["h_guhuo_shan","h_guhuo_wuxie","h_guhuo_guess"],
            },
            "h_guhuo_shan":{
                enable:["chooseToUse","chooseToRespond"],
                viewAs:{
                    name:"shan",
                    suit:"none",
                    number:null,
                },
                viewAsFilter:function(player){
                    return player.countCards('h')&&!player.hasSkill('h_guhuo_phase');
                },
                check:function(card){
                    var player=_status.event.player;
                    var hasEnemy=game.hasPlayer(function(current){
                        return current!=player&&!current.hasSkill('h_chanyuan')&&(get.realAttitude||get.attitude)(current,player)<0;
                    });
                    var cardx='shan';
                    if(hasEnemy){
                        if(card.name==cardx) return 10;
                        return 0;
                    }
                    return 6-get.value(card);
                },
                prompt:"将一张牌当做【闪】使用或打出",
                filterCard:true,
                position:"h",
                ai:{
                    order:4,
                    basic:{
                        useful:[7,2],
                        value:[7,2],
                    },
                    result:{
                        player:1,
                    },
                },
            },
            "h_guhuo_wuxie":{
                enable:"chooseToUse",
                viewAs:{
                    name:"wuxie",
                    suit:"none",
                    number:null,
                },
                check:function(card){
                    var player=_status.event.player;
                    var hasEnemy=game.hasPlayer(function(current){
                        return current!=player&&!current.hasSkill('h_chanyuan')&&(get.realAttitude||get.attitude)(current,player)<0;
                    });
                    var cardx='wuxie';
                    if(hasEnemy){
                        if(card.name==cardx) return 10;
                        return 0;
                    }
                    return 6-get.value(card);
                },
                viewAsFilter:function(player){
                    return player.countCards('h')&&!player.hasSkill('h_guhuo_phase');
                },
                filterCard:true,
                prompt:"将一张牌当做【无懈可击】使用",
                position:"h",
                ai:{
                    order:4,
                    basic:{
                        useful:[6,4],
                        value:[6,4],
                    },
                    result:{
                        player:1,
                    },
                    expose:0.2,
                },
            },
            "h_guhuo_guess":{
                trigger:{
                    player:["useCardBefore","respondBefore"],
                },
                forced:true,
                silent:true,
                popup:false,
                firstDo:true,
                filter:function(event,player){
                    return event.skill&&event.skill.indexOf('h_guhuo_')==0;
                },
                content:function(){
                    'step 0'
                    player.addTempSkill('h_guhuo_phase');
                    event.fake=false;
                    var card=trigger.cards[0];
                    if(card.name!=trigger.card.name||(card.name=='sha'&&(trigger.card.nature||card.nature)&&trigger.card.nature!=card.nature)) event.fake=true;
                    player.logSkill('h_guhuo');
                    player.line(trigger.targets,get.nature(trigger.card));
                    event.cardTranslate=get.translation(trigger.card.name);
                    trigger.card.number=get.number(card);
                    trigger.card.suit=get.suit(card);
                    //trigger.line=false;
                    trigger.skill='h_guhuo_backup';
                    if(trigger.card.name=='sha'&&trigger.card.nature) event.cardTranslate=get.translation(trigger.card.nature)+event.cardTranslate;
                    player.popup(event.cardTranslate,trigger.name=='useCard'?'metal':'wood');
                    event.prompt='是否质疑'+get.translation(player)+'声明的'+event.cardTranslate+'？';
                    game.log(player,'声明了','#y'+event.cardTranslate);
                    event.targets=game.filterPlayer(function(current){
                        return current!=player&&!current.hasSkill('h_chanyuan');
                    }).sortBySeat();
                    event.targets2=event.targets.slice(0);
                    player.lose(card,ui.ordering).relatedEvent=trigger;
                    if(!event.targets.length) event.goto(5);
                    else if(_status.connectMode) event.goto(3);
                    event.betrays=[];
                    'step 1'
                    event.target=targets.shift();
                    event.target.chooseButton([event.prompt,[['reguhuo_ally','reguhuo_betray'],'vcard']],true,function(button){
                        var player=_status.event.player;
                        var evt=_status.event.getParent('h_guhuo_guess');
                        if(!evt) return Math.random();
                        var ally=button.link[2]=='reguhuo_ally';
                        if(ally&&(player.hp<=1||get.attitude(player,evt.player)>=0)) return 1.1;
                        return Math.random();
                    });
                    'step 2'
                    if(result.links[0][2]=='reguhuo_betray'){
                        event.betrays.push(target);
                        target.addExpose(0.2);
                    }
                    event.goto(targets.length?1:5);
                    'step 3'
                    var list=event.targets.map(function(target){
                        return [target,[event.prompt,[['reguhuo_ally','reguhuo_betray'],'vcard']],true];
                    });
                    player.chooseButtonOL(list).set('switchToAuto',function(){
                        _status.event.result='ai';
                    }).set('processAI',function(){
                        var choice=Math.random()>0.5?'reguhuo_ally':'reguhuo_betray';
                        var player=_status.event.player;
                        var evt=_status.event.getParent('h_guhuo_guess');
                        if(player.hp<=1||evt&&(get.realAttitude||get.attitude)(player,evt.player)>=0) choice='reguhuo_ally';
                        return {
                            bool:true,
                            links:[['','',choice]],
                        }
                    });
                    'step 4'
                    for(var i in result){
                        if(result[i].links[0][2]=='reguhuo_betray'){
                            event.betrays.push(lib.playerOL[i]);
                            lib.playerOL[i].addExpose(0.2);
                        }
                    }
                    'step 5'
                    for(var i of event.targets2){
                        var b=event.betrays.contains(i);
                        i.popup(b?'质疑':'不质疑',b?'fire':'wood');
                        game.log(i,b?'#y质疑':'#g不质疑');
                    }
                    game.delay();
                    'step 6'
                    player.showCards(trigger.cards);
                    if(event.betrays.length){
                        event.betrays.sortBySeat();
                        if(event.fake){
                            game.asyncDraw(event.betrays);
                            trigger.cancel();
                            trigger.getParent().goto(0);
                            game.log(player,'声明的','#y'+event.cardTranslate,'作废了')
                        }
                        else{
                            var next=game.createEvent('h_guhuo_final',false);
                            event.next.remove(next);
                            trigger.after.push(next);
                            next.targets=event.betrays;
                            next.setContent(lib.skill.h_guhuo_guess.contentx);
                            event.finish();
                        }
                    }
                    else event.finish();
                    'step 7'
                    game.delayx();
                },
                contentx:function(){
                    'step 0'
                    event.target=targets.shift();
                    event.target.chooseToDiscard('弃置一张牌或失去1点体力').set('ai',function(card){
                        return 9-get.value(card);
                    });
                    'step 1'
                    if(!result.bool) target.loseHp();
                    'step 2'
                    target.addSkill('h_chanyuan');
                    if(targets.length) event.goto(0);
                },
            },
            "h_guhuo_backup":{
            },
            "h_guhuo_phase":{
            },
            "h_chanyuan":{
                firstDo:true,
                trigger:{
                    player:["phaseBefore","changeHp"],
                },
                priority:99,
                forced:true,
                popup:false,
                unique:true,
                content:function (){
                    if(player.hp<=1){
                        var skills=player.getSkills(true,false);
                        for(var i=0;i<skills.length;i++){
                            var info=get.info(skills[i]);
                            if(skills[i]=='chanyuan'||skills[i]=='h_chanyuan'||info.charlotte){
                                skills.splice(i--,1);
                            }
                        }
                        player.disableSkill('h_chanyuan',skills);
                    }
                    else player.enableSkill('h_chanyuan');
                },
                mark:true,
                intro:{
                    content:function (storage,player,skill){
                        var str='<li>锁定技，你不能质疑于吉，只要你的体力值不大于1，你的其他技能便全部失效。';
                        var list=[];
                        for(var i in player.disabledSkills){
                            if(player.disabledSkills[i].contains(skill)){
                                list.push(i)
                            }
                        }
                        if(list.length){
                            str+='<br><li>失效技能：';
                            for(var i=0;i<list.length;i++){
                                if(lib.translate[list[i]+'_info']){
                                    str+=get.translation(list[i])+'、';
                                }
                            }
                            return str.slice(0,str.length-1);
                        }else return str;
                    },
                },
                init:function (player,skill){
                    if(player.hp<=1){
                        var skills=player.getSkills(true,false);
                        for(var i=0;i<skills.length;i++){
                            var info=get.info(skills[i]);
                            if(skills[i]=='chanyuan'||skills[i]=='h_chanyuan'||info.charlotte){
                                skills.splice(i--,1);
                            }
                        }
                        player.disableSkill(skill,skills);
                    }
                },
                onremove:function (player,skill){
                    player.enableSkill(skill);
                },
                locked:true,
            },
        },
        translate:{
            "h_jushou":"据守",
            "h_jiewei":"解围",
            "h_jiewei_info":"你可以将装备区里的牌当【无懈可击】使用；当你的武将牌从背面翻至正面时，你可以弃置一张牌，然后移动场上的一张牌",
            "h_jushou_info":"结束阶段，你可以翻面并摸四张牌，然后弃置一张手牌，若以此法弃置的是装备牌，则你改为使用之",
            "h_lizhan":"励战",
            "h_lizhan_info":"结束阶段，你可以令任意名已受伤的角色摸一张牌。",
            "h_liegong":"烈弓",
            "h_liegong_info":"你使用【杀】可以选择你距离不大于此【杀】点数的角色为目标；当你使用【杀】指定一个目标后，你可以根据下列条件执行相应的效果：1.其手牌数小于等于你的手牌数，此【杀】不可被【闪】响应，2.其体力值大于等于你的体力值，此【杀】伤害+1。",
            "h_tianxiang":"天香",
            "h_tianxiang_info":"当你受到伤害时，你可以弃置一张红桃牌，防止此伤害并选择一名其他角色，然后你选择一项：1.令其受到伤害来源对其造成的1点伤害，然后摸X张牌（X为其已损失体力值且至多为5）；2.令其失去1点体力，然后获得你弃置的牌。",
            "h_hongyan":"红颜",
            "h_hongyan_info":"锁定技，你的黑桃牌的花色视为红桃。若你的装备区内有红桃牌，则你的手牌上限基数视为体力上限。",
            "h_piaoling":"飘零",
            "h_piaoling_info":"结束阶段，你可以进行判定。若判定结果为红桃，则你选择一项：1.将此牌交给一名角色。若你交给了自己，则你弃置一张牌。2.将此牌置于牌堆顶。",
            "h_leiji":"雷击",
            "h_leiji_misa":"雷击",
            "h_guidao":"鬼道",
            "h_leiji_info":"①当你使用或打出【闪】或【闪电】时，你可以进行判定。②当你的判定的判定牌生效后，若结果为：黑桃，你可对一名其他角色造成2点雷电伤害；梅花：你回复1点体力并可对一名其他其他角色造成1点雷电伤害。",
            "h_leiji_append":"<span style=\"font-family: yuanli\">不能触发〖雷击〗的判定：〖暴虐〗、〖助祭〗、<br>〖弘仪〗、〖孤影〗。</span>",
            "h_leiji_faq":"不能触发〖雷击〗的判定",
            "h_leiji_faq_info":"<br>董卓/界董卓〖暴虐〗<br>黄巾雷使〖助祭〗<br>羊徽瑜〖弘仪〗<br>鸣濑白羽〖孤影〗",
            "h_guidao_info":"一名角色的判定牌生效前，你可以打出一张黑色牌作为判定牌并获得原判定牌。若你以此法打出的牌为黑桃2-9，则你摸一张牌。",
            "h_huangtian":"黄天",
            "h_huangtian2":"黄天",
            "h_huangtian_info":"主公技，其他群势力角色的出牌阶段限一次，其可以交给你一张【闪】或【闪电】。",
            "h_kuanggu":"狂骨",
            "h_kuanggu_info":"当你对距离1以内的一名角色造成1点伤害后，你可以回复1点体力或摸一张牌。",
            "h_qimou":"奇谋",
            "h_qimou_info":"限定技，出牌阶段，你可以失去任意点体力并摸等量的牌，然后直到回合结束，你计算与其他角色的距离时-X，且你可以多使用X张【杀】（X为你失去的体力值）。",
            "h_fenji":"奋激",
            "h_fenji_info":"当一名角色的手牌被其他角色弃置或获得后，你可以失去1点体力，然后令该角色摸两张牌。",
            "h_buqu":"不屈",
            "h_buqu_bg":"创",
            "h_buqu_info":"锁定技，当你处于濒死状态时，你亮出牌堆顶的一张牌并置于你的武将牌上，称之为“创”。若此牌的点数与你武将牌上已有的“创”点数均不同，则你回复至1体力。若点数相同，则将此牌置入弃牌堆。只要你的武将牌上有“创”，你的手牌上限便与“创”的数量相等。",
            "h_shebian":"设变",
            "h_shebian_info":"当你的武将牌翻面后，你可以移动场上的一张装备牌。",
            "h_xshensu":"神速",
            "h_xshensu_info":"你可以选择一至三项：1. 跳过判定阶段和摸牌阶段；2. 跳过出牌阶段并弃置一张装备牌；3. 跳过弃牌阶段并将你的武将牌翻面。你每选择一项，视为你对一名其他角色使用一张没有距离限制的【杀】",
            "h_shensu":"神速",
            "h_shensu1":"神速",
            "h_shensu2":"神速",
            "h_shensu4":"神速",
            "h_guhuo":"蛊惑",
            "h_guhuo_info":"每名角色的回合限一次，你可以扣置一张手牌当作一张基本牌或普通锦囊牌使用或打出。其他角色同时选择是否质疑。然后，你展示此牌。若有质疑的角色：若此牌为假，则此牌作废，且所有质疑者各摸一张牌；为真，则所有质疑角色于此牌结算完成后依次弃置一张牌或失去1点体力，并获得技能〖缠怨〗。",
            "h_guhuo_guess":"蛊惑",
            "h_guhuo_guess_info":"",
            "h_chanyuan":"缠怨",
            "h_chanyuan_info":"锁定技，你不能质疑于吉，只要你的体力值不大于1，你失去你的武将技能。",
            "h_guhuo_sha":"蛊惑",
            "h_guhuo_shan":"蛊惑",
            "h_guhuo_wuxie":"蛊惑",
            "reguhuo_ally":"信任",
            "reguhuo_betray":"质疑",
            "reguhuo_ally_bg":"真",
            "reguhuo_betray_bg":"假",
                hjueyan: "绝颜",
    hjueyan_info: "每轮各限一次，当你需要使用手牌中一张普通锦囊牌或红色基本牌时，可改为展示并视为使用之；你每轮首次展示一种花色的手牌后摸一张牌。",
        },
    },
    intro:"",
    author:"hh",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_caoren.jpg","h_zhangjiao.jpg","h_xiaoqiao.jpg","h_yuji.jpg","h_xiahouyuan.jpg","h_huangzhong.jpg","h_weiyan.jpg","h_zhoutai.jpg"],"card":[],"skill":[]}}})