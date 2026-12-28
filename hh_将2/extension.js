game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_将2",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_madai":["male","shu",4,["h_qianxi","mashu"],[]],
            "h_caozhang":["male","wei",4,["h_jiangchi"],[]],
            "h_wangyi":["female","wei",3,["h_miji","h_zhenlie"],[]],
            "h_bulianshi":["female","wu",3,["h_anxu","h_zhuiyi"],[]],
            "h_chengpu":["male","wu",4,["h_lihuo","h_chunlao"],[]],
            "h_liubiao":["male","qun",3,["h_zishou","h_zongshi"],[]],
            "h_liaohua":["male","shu",4,["h_fuli","h_dangxian"],[]],
            "h_zhonghui":["male","wei",4,["h_quanji","h_zili"],[]],
            "h_handang":["male","wu",4,["h_gongji","h_jiefan"],[]],
            "h_guanxingzhangbao":["male","shu",4,["h_fuhun"],[]],
            "h_xunyou":["male","wei",3,["hbaichu","h_zhiyu"],[]],
        },
        translate:{
            "h_madai":"马岱",
            "h_caozhang":"曹彰",
            "h_wangyi":"王异",
            "h_bulianshi":"步练师",
            "h_chengpu":"程普",
            "h_liubiao":"刘表",
            "h_liaohua":"廖化",
            "h_zhonghui":"钟会",
            "h_handang":"韩当",
            "h_guanxingzhangbao":"关兴张苞",
            "h_xunyou":"荀攸",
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
                hbaichu: {
        derivation: "qice",
        audio: 2,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
            const storage = player.storage.hbaichu || {};
            if (Object.values(storage).includes(event.card.name)) return true;
            const suit = get.suit(event.card);
            if (suit == "none") return false;
            if (!player.hasSkill("hqice")) return true;
            const key = `${suit}+${get.type2(event.card)}`;
            return !(key in storage);
        },
        forced: true,
        content() {
            "step 0";
            var storage = player.storage.hbaichu || {},
                suit = get.suit(trigger.card);
            if (suit != "none") {
                var key = `${suit}+${get.type2(trigger.card)}`;
                if (key in storage) {
                    if (!player.hasSkill("hqice")) {
                        player.addTempSkills("hqice", "roundStart");
                        player.popup("奇策");
                        // game.log(player,'获得了技能','#g【奇策】');
                    }
                    event.goto(2);
                } else {
                    var list = lib.inpile.filter(name => get.type(name) == "trick");
                    list.removeArray(Object.values(storage));
                    if (list.length > 0) {
                        var dialog = ["百出：选择记录一种普通锦囊牌", [list, "vcard"]];
                        player.chooseButton(dialog, true).set("ai", function (button) {
                            var player = _status.event.player,
                                name = button.link[2];
                            if (name == _status.event.getTrigger().card.name) return 1919810;
                            if (name == "wuxie") return 114514;
                            return get.effect(player, { name: name }, player, player) * (1 + player.countCards("hs", name));
                        });
                    } else event.goto(2);
                }
            } else event.goto(2);
            "step 1";
            if (result.bool) {
                var key = `${get.suit(trigger.card)}+${get.type2(trigger.card)}`,
                    name = result.links[0][2];
                if (!player.storage.hbaichu) player.storage.hbaichu = {};
                player.storage.hbaichu[key] = name;
                player.markSkill("hbaichu");
                game.log(player, "记录了", "#y" + get.translation(name));
                game.delayx();
            }
            "step 2";
            if (Object.values(player.getStorage("hbaichu")).includes(trigger.card.name)) {
                player.chooseDrawRecover(true);
            }
        },
        intro: {
            markcount(storage) {
                return Object.keys(storage).length;
            },
            content(storage) {
                if (!storage) return "当前暂无记录";
                const keys = Object.keys(storage).map(i => i.split("+"));
                keys.sort((a, b) => {
                    if (a[0] != b[0]) return lib.suit.indexOf(b[0]) - lib.suit.indexOf(a[0]);
                    return lib.sort.name(a[1], b[1]);
                });
                return keys
                    .map(item => {
                        return `<li>${get.translation(item[0])}+${get.translation(item[1])}:【${get.translation(storage[item.join("+")])}】`;
                    })
                    .join("<br>");
            },
        },
    },
            "h_qianxi":{
                audio:"ext:hh_将2:2",
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                content:function(){
                    "step 0"
                    player.draw();
                    player.chooseToDiscard('he',true);
                    "step 1"
                    if(!result.bool){
                        event.finish();
                        return;
                    }
                    event.suit=get.suit(result.cards[0],result.cards[0].original=='h'?player:false);
                    player.chooseTarget(function(card,player,target){
                        return player!=target&&get.distance(player,target)<=1;
                    },true).set('ai',function(target){
                        return -get.attitude(_status.event.player,target);
                    });
                    "step 2"
                    if(result.bool&&result.targets.length){
                        result.targets[0].storage.h_qianxi2=event.suit;
                        result.targets[0].addSkill('h_qianxi2');
                        player.line(result.targets,'green');
                        game.addVideo('storage',result.targets[0],['h_qianxi2',event.suit]);
                    }
                },
            },
            "h_qianxi2":{
                trigger:{
                    player:"phaseAfter",
                },
                forced:true,
                mark:true,
                audio:"ext:hh_将2:false",
                content:function(){
                    player.removeSkill('h_qianxi2');
                    delete player.storage.h_qianxi2;
                },
                mod:{
                    "cardEnabled2":function(card,player){
                        if(get.suit(card)==player.storage.h_qianxi2&&get.position(card)=='h') return false;
                    },
                },
                intro:{
                    content:function(suit){
                        return '不能使用或打出'+get.translation(suit)+'的手牌';
                    },
                },
            },
            "h_jiangchi":{
                trigger:{
                    player:"phaseDrawEnd",
                },
                direct:true,
                audio:"ext:hh_将2:2",
                content:function(){
                    'step 0'
                    var list=[
                        '摸一张牌',
                        '摸两张牌，本回合内不能使用或打出【杀】',
                    ];
                    if(player.countCards('he',function(card){
                        return lib.filter.cardDiscardable(card,player,'h_jiangchi')>0;
                    })>0) list.push('弃置一张牌，本回合可以多使用一张【杀】且无距离限制');
                    player.chooseControl('cancel2').set('prompt',get.prompt('h_jiangchi')).set('choiceList',list);
                    'step 1'
                    if(result.control!='cancel2'){
                        switch(result.index){
                            case 0:{
                                player.logSkill('h_jiangchi');
                                player.draw();
                                break;
                            }
                            case 1:{
                                player.logSkill('h_jiangchi');
                                player.draw(2);
                                player.addTempSkill('h_jiangchi_less');
                                break;
                            }
                            case 2:{
                                player.logSkill('h_jiangchi');
                                player.chooseToDiscard('he',true);
                                player.addTempSkill('h_jiangchi_more');
                                break;
                            }
                        }
                    }
                },
                subSkill:{
                    less:{
                        mod:{
                            cardEnabled:function(card){
                                if(card.name=='sha') return false;
                            },
                            cardRespondable:function(card){
                                if(card.name=='sha') return false;
                            },
                        },
                        charlotte:true,
                        sub:true,
                    },
                    more:{
                        mod:{
                            cardUsable:function(card,player,num){
                                if(card.name=='sha') return num+1;
                            },
                            targetInRange:function(card){
                                if(card.name=='sha') return true;
                            },
                        },
                        charlotte:true,
                        sub:true,
                    },
                },
            },
            "h_miji":{
                audio:"ext:hh_将2:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                filter:function(event,player){
                    return player.hp<player.maxHp;
                },
                content:function(){
                    "step 0"
                    event.num=player.getDamagedHp();
                    player.draw(event.num);
                    "step 1"
                    var check=player.countCards('h')-event.num;
                    player.chooseCardTarget({
                        selectCard:event.num,
                        filterTarget:function(card,player,target){
                            return player!=target;
                        },
                        ai1:function(card){
                            var player=_status.event.player;
                            if(player.maxHp-player.hp==1&&card.name=='du') return 30;
                            var check=_status.event.check;
                            if(check<1) return 0;
                            if(player.hp>1&&check<2) return 0;
                            return get.unuseful(card)+9;
                        },
                        ai2:function(target){
                            var att=get.attitude(_status.event.player,target);
                            if(ui.selected.cards.length==1&&ui.selected.cards[0].name=='du') return 1-att;
                            return att-2;
                        },
                        prompt:'将'+get.cnNumber(event.num)+'张手牌交给一名其他角色',
                    }).set('check',check);
                    "step 2"
                    if(result.bool){
                        result.targets[0].gain(result.cards,event.player,'giveAuto');
                        player.line(result.targets,'green');
                    }
                },
                ai:{
                    threaten:function(player,target){
                        if(target.hp==1) return 3;
                        if(target.hp==2) return 1.5;
                        return 0.5;
                    },
                    effect:{
                        target:function(card,player,target){
                            if(get.tag(card,'recover')&&player.hp>=player.maxHp-1) return [0,0];
                        },
                    },
                },
            },
            "h_zhenlie":{
                audio:"ext:hh_将2:2",
                group:["h_zhenlie1","h_zhenlie2"],
            },
            "h_zhenlie1":{
                audio:"h_zhenlie",
                filter:function(event,player){
                    return event.player!=player&&event.card&&(event.card.name=='sha'||get.type(event.card)=='trick');
                },
                logTarget:"player",
                check:function(event,player){
                    if(event.getParent().excluded.contains(player)) return false;
                    if(get.attitude(player,event.player)>0){
                        return false;
                    }
                    if(get.tag(event.card,'respondSha')){
                        if(player.countCards('h',{name:'sha'})==0){
                            return true;
                        }
                    }
                    else if(get.tag(event.card,'respondShan')){
                        if(player.countCards('h',{name:'shan'})==0){
                            return true;
                        }
                    }
                    else if(get.tag(event.card,'damage')){
                        if(event.card.name=='shuiyanqijunx') return player.countCards('e')==0;
                        return true;
                    }
                    else if((event.card.name=='shunshou'||(event.card.name=='zhujinqiyuan'&&(event.card.yingbian||get.distance(event.player,player)<0)))&&player.hp>2){
                        return true;
                    }
                    return false;
                },
                trigger:{
                    target:"useCardToTargeted",
                },
                content:function(){
                    "step 0"
                    player.loseHp();
                    "step 1"
                    trigger.getParent().excluded.add(player);
                    "step 2"
                    if(trigger.player.countCards('he')){
                        player.discardPlayerCard(trigger.player,'he',true);
                    }
                },
                ai:{
                    expose:0.3,
                },
            },
            "h_zhenlie2":{
                audio:"h_zhenlie",
                trigger:{
                    player:"judge",
                },
                check:function(event,player){
                    return event.judge(player.judging[0])<0;
                },
                content:function(){
                    "step 0"
                    var card=get.cards()[0];
                    event.card=card;
                    game.cardsGotoOrdering(card).relatedEvent=trigger;
                    "step 1"
                    player.$throw(card);
                    if(trigger.player.judging[0].clone){
                        trigger.player.judging[0].clone.classList.remove('thrownhighlight');
                        game.broadcast(function(card){
                            if(card.clone){
                                card.clone.classList.remove('thrownhighlight');
                            }
                        },trigger.player.judging[0]);
                        game.addVideo('deletenode',player,get.cardsInfo([trigger.player.judging[0].clone]));
                    }
                    game.cardsDiscard(trigger.player.judging[0]);
                    trigger.player.judging[0]=card;
                    game.log(trigger.player,'的判定牌改为',card);
                    game.delay(2);
                },
            },
            "h_zhuiyi":{
                audio:"ext:hh_将2:2",
                trigger:{
                    player:"die",
                },
                direct:true,
                skillAnimation:true,
                animationColor:"wood",
                forceDie:true,
                content:function(){
                    "step 0"
                    player.chooseTarget(get.prompt2('h_zhuiyi'),function(card,player,target){
                        return player!=target&&_status.event.sourcex!=target;
                    }).set('forceDie',true).set('ai',function(target){
                        var num=get.attitude(_status.event.player,target);
                        if(num>0){
                            if(target.hp==1){
                                num+=2;
                            }
                            if(target.hp<target.maxHp){
                                num+=2;
                            }
                        }
                        return num;
                    }).set('sourcex',trigger.source);
                    "step 1"
                    if(result.bool){
                        var target=result.targets[0];
                        player.logSkill('h_zhuiyi',target);
                        player.line(target,'green');
                        target.recover();
                        target.draw(3);
                    }
                },
                ai:{
                    expose:0.5,
                },
            },
            "h_anxu":{
                enable:"phaseUse",
                usable:1,
                multitarget:true,
                audio:"ext:hh_将2:2",
                filterTarget:function(card,player,target){
                    if(player==target) return false;
                    var num=target.countCards('h');
                    if(ui.selected.targets.length){
                        return num<ui.selected.targets[0].countCards('h');
                    }
                    var players=game.filterPlayer();
                    for(var i=0;i<players.length;i++){
                        if(num>players[i].countCards('h')) return true;
                    }
                    return false;
                },
                selectTarget:2,
                content:function(){
                    'step 0'
                    var gainner,giver;
                    if(targets[0].countCards('h')<targets[1].countCards('h')){
                        gainner=targets[0];
                        giver=targets[1];
                    }
                    else{
                        gainner=targets[1];
                        giver=targets[0];
                    }
                    gainner.gainPlayerCard(giver,true,'h','visibleMove');
                    event.gainner=gainner;
                    event.giver=giver;
                    'step 1'
                    if(result.cards){
                        event.bool=false;
                        var card=result.cards[0];
                        if(get.suit(card)!='spade') event.bool=true;
                    }
                    'step 2'
                    if(event.bool){
                    var card=result.cards[0];
                    event.gainner.gain(card,event.giver,'giveAuto');
                                        player.draw();
}
                    'step 3'
                    if(event.gainner.countCards('h')==event.giver.countCards('h')){
                        player.recover();
                    }
                },
                ai:{
                    order:10.5,
                    threaten:1.6,
                    result:{
                        target:function(player,target){
                            var num=target.countCards('h');
                            var att=get.attitude(player,target);
                            if(ui.selected.targets.length==0){
                                if(att>0) return -1;
                                var players=game.filterPlayer();
                                for(var i=0;i<players.length;i++){
                                    var num2=players[i].countCards('h');
                                    var att2=get.attitude(player,players[i]);
                                    if(att2>=0&&num2<num) return -1;
                                }
                                return 0;
                            }
                            else{
                                return 1;
                            }
                        },
                        player:0.1,
                    },
                },
            },
            "h_lihuo":{
                mod:{
                    aiOrder:function(player,card,num){
                        if(card.name=='sha'&&!player.getHistory('useCard').length) return num+7;
                    },
                },
                trigger:{
                    player:"useCard1",
                },
                filter:function(event,player){
                    if(event.card.name=='sha'&&!event.card.nature) return true;
                    return false;
                },
                audio:"ext:hh_将2:2",
                "prompt2":function(event){
                    return '将'+get.translation(event.card)+'改为火属性';
                },
                audioname:["re_chengpu"],
                check:function(event,player){
                    return (event.baseDamage>1||player.getHistory('useCard').indexOf(event)==0)&&(player.hp>1||player.getStorage('h_chunlao').length)&&game.hasPlayer(function(current){
                        return !event.targets.contains(current)&&player.canUse(event.card,current)
                        &&get.attitude(player,current)<0&&!current.hasShan()
                        &&get.effect(current,{name:'sha',nature:'fire'},player,player)>0;
                    });
                },
                content:function(){
                    trigger.card.nature='fire';
                    trigger.lihuo_changed=true;
                },
                group:["h_lihuo2","h_lihuo3","h_lihuo4"],
                ai:{
                    fireAttack:true,
                },
            },
            "h_lihuo2":{
                trigger:{
                    player:"useCard2",
                },
                filter:function(event,player){
                    if(event.card.name!='sha'||event.card.nature!='fire') return false;
                    return game.hasPlayer(function(current){
                        return !event.targets.contains(current)&&player.canUse(event.card,current);
                    });
                },
                direct:true,
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt('h_lihuo'),'为'+get.translation(trigger.card)+'增加一个目标',function(card,player,target){
                        return !_status.event.sourcex.contains(target)&&player.canUse(_status.event.card,target);
                    }).set('sourcex',trigger.targets).set('card',trigger.card).set('ai',function(target){
                        var player=_status.event.player;
                        return get.effect(target,_status.event.card,player,player);
                    });
                    'step 1'
                    if(result.bool){
                        if(!event.isMine()&&!_status.connectMode) game.delayx();
                        event.target=result.targets[0];
                    }
                    else{
                        event.finish();
                    }
                    'step 2'
                    player.logSkill('h_lihuo',event.target);
                    trigger.targets.push(event.target);
                },
            },
            "h_lihuo3":{
                trigger:{
                    player:"useCardEnd",
                },
                filter:function(event,player){
                    return event.lihuo_changed==true&&player.getHistory('sourceDamage',function(evt){
                        return evt.card==event.card;
                    }).length>0;
                },
                forced:true,
                audio:"h_ihuo",
                audioname:["re_chengpu"],
                content:function(){
                    player.loseHp();
                },
            },
            "h_lihuo4":{
                trigger:{
                    player:"useCardAfter",
                },
                frequent:true,
                audio:"h_ihuo",
                audioname:["re_chengpu"],
                filter:function(event,player){
                    return event.card.name=='sha'&&player.getHistory('useCard').indexOf(event)==0&&event.cards.filterInD().length>0;
                },
                content:function(){
                    var cards=trigger.cards.filterInD();
                    player.markAuto('h_chunlao',cards);
                    player.$gain2(cards,false);
                    game.log(player,'将',cards,'放在了武将牌上');
                    game.cardsGotoSpecial(cards);
                    game.delay();
                },
            },
            "h_chunlao":{
                trigger:{
                    player:"phaseUseEnd",
                },
                direct:true,
                audio:"ext:hh_将2:2",
                filter:function(event,player){
                    return player.countCards('h')>0&&(_status.connectMode||player.countCards('h','sha')>0)&&!player.getStorage('h_chunlao').length;
                },
                intro:{
                    content:"cards",
                    onunmark:function(storage,player){
                        if(storage&&storage.length){
                            player.$throw(storage,1000);
                            game.cardsDiscard(storage);
                            game.log(storage,'被置入了弃牌堆');
                         storage.length=0;
                        }
                    },
                },
                content:function(){
                    'step 0'
                    player.chooseCard([1,Math.max(1,player.countCards('h','sha'))],get.prompt('h_chunlao'),'将任意张【杀】置于武将牌上作为“醇”',{name:'sha'}).set('ai',function(){
                        return 1;
                    });
                    'step 1'
                    if(result.bool){
                        player.logSkill('h_chunlao');
                        player.markAuto('h_chunlao',result.cards);
                        player.lose(result.cards,ui.special,'toStorage');
                        player.$give(result.cards,player,false);
                    }
                },
                ai:{
                    threaten:1.4,
                },
                group:"h_chunlao2",
            },
            "h_chunlao2":{
                enable:"chooseToUse",
                filter:function(event,player){
                    return event.type=='dying'&&event.dying&&event.dying.hp<=0&&player.getStorage('h_chunlao').length>0;
                },
                filterTarget:function(card,player,target){
                    return target==_status.event.dying;
                },
                direct:true,
                delay:false,
                selectTarget:-1,
                content:function(){
                    "step 0"
                    player.chooseCardButton(get.translation('h_chunlao'),player.storage.h_chunlao,true);
                    "step 1"
                    if(result.bool){
                        player.logSkill('h_chunlao');
                        player.$throw(result.links);
                        player.storage.h_chunlao.remove(result.links[0]);
                        game.cardsDiscard(result.links[0]);
                        player.syncStorage('h_chunlao')
                        event.type='dying';
                        target.useCard({name:'jiu',isCard:true},target);
                        if(!player.storage.h_chunlao.length){
                            player.unmarkSkill('h_chunlao');
                        }
                        else{
                            player.markSkill('h_chunlao');
                        }
                        var nature=get.nature(result.links[0]);
                        if(nature=='fire') player.recover();
                        if(nature=='thunder') player.draw(2);
                    }
                },
                ai:{
                    order:6,
                    skillTagFilter:function(player){
                        return player.getStorage('h_chunlao').length>0;
                    },
                    save:true,
                    result:{
                        target:3,
                    },
                    threaten:1.6,
                },
            },
            "h_zongshi":{
                audio:"ext:hh_将2:2",
                mod:{
                    maxHandcard:function(player,num){
                        return num+game.countGroup();
                    },
                },
                trigger:{
                    target:"useCardToTargeted",
                },
                forced:true,
                filter:function(event,player){
                    return player!=_status.currentPhase&&player.countCards('h')>=player.getHandcardLimit()&&
                    (get.type(event.card)=='delay'||get.color(event.card)=='nocolor');
                },
                content:function(){
                    trigger.excluded.add(player);
                },
                ai:{
                    effect:{
                        target:function(card,player,target){
                            if(target!=_status.currentPhase&&target.countCards('h')>=target.getHandcardLimit()&&
                                (get.type(card)=='delay'||get.color(card)=='nocolor')) return 'zerotarget';
                        },
                    },
                },
            },
            "h_zishou":{
                audio:"ext:hh_将2:2",
                inherit:"rezishou",
                group:"h_zishou2",
                ai:{
                    threaten:1.8,
                },
                audioname:["re_liubiao"],
                trigger:{
                    player:"phaseDrawBegin2",
                },
                check:function(event,player){
                    return player.countCards('h')<=(player.hasSkill('zongshi')?player.maxHp:(player.hp-2))||player.skipList.contains('phaseUse')||!player.countCards('h',function(card){
                        return get.tag(card,'damage')&&player.hasUseTarget(card);
                    });
                },
                filter:function(event,player){
                    return !event.numFixed;
                },
                content:function(){
                    trigger.num+=game.countGroup();
                    player.addTempSkill('rezishou2');
                },
            },
            "h_zishou2":{
                trigger:{
                    player:"phaseJieshuBegin",
                },
                direct:true,
                filter:function(event,player){
                    return player.countCards('h')>0&&!player.getHistory('useCard',function(evt){
                        return evt.targets.filter(function(target){
                            return target!=player;
                        }).length>0;
                    }).length;
                },
                content:function(){
                    'step 0'
                    var list=[];
                    var hs=player.getCards('h');
                    for(var i of hs){
                        list.add(get.suit(i,player));
                    }
                    player.chooseToDiscard('h',get.prompt('h_zishou'),'弃置任意张花色不同的手牌并摸等量的牌',[1,list.length],function(card,player){
                        if(ui.selected.cards.length){
                            var suit=get.suit(card,player);
                            for(var i of ui.selected.cards){
                                if(get.suit(i,player)==suit) return false;
                            }
                        }
                        return true;
                    }).set('ai',lib.skill.zhiheng.check).set('complexCard',true).logSkill='h_zishou';
                    'step 1'
                    if(result.bool){
                        player.draw(result.cards.length);
                    }
                },
            },
            "h_fuli":{
                audio:"ext:hh_将2:2",
                skillAnimation:true,
                animationColor:"soil",
                unique:true,
                limited:true,
                enable:"chooseToUse",
                init:function(player){
                    player.storage.h_fuli=false;
                },
                mark:true,
                filter:function(event,player){
                    if(event.type!='dying') return false;
                    if(player!=event.dying) return false;
                    if(player.storage.h_fuli) return false;
                    return true;
                },
                content:function(){
                    "step 0"
                    player.awakenSkill('h_fuli');
                    event.num=game.countGroup();
                    player.recover(event.num-player.hp);
                    "step 1"
                    var num2=num-player.countCards('h');
                    if(num2) player.draw(num2);
                    "step 2"
                    if(num>3) player.turnOver();
                    player.storage.h_fuli=true;
                },
                ai:{
                    save:true,
                    skillTagFilter:function(player,arg,target){
                        return player==target;
                    },
                    result:{
                        player:10,
                    },
                    threaten:function(player,target){
                        if(!target.storage.h_fuli) return 0.9;
                    },
                },
                intro:{
                    content:"limited",
                },
            },
            "h_dangxian":{
                trigger:{
                    player:"phaseBegin",
                },
                forced:true,
                audio:"dangxian",
                audioname:["guansuo","xin_liaohua","re_liaohua"],
                content:function(){
                    var next=player.phaseUse();
                    next.h_dangxian=true;
                    event.next.remove(next);
                    trigger.next.push(next);
                },
                group:"h_dangxian_rewrite",
                subSkill:{
                    rewrite:{
                        trigger:{
                            player:"phaseUseBegin",
                        },
                        forced:true,
                        popup:false,
                        filter:function(kagari){
                            return kagari.h_dangxian==true;
                        },
                        content:function(){
                            'step 0'
                            if(player.storage.xinfuli){
                                player.chooseBool('是否失去1点体力并获得一张【杀】？').ai=function(){
                                    return player.hp>2&&!player.hasSha();
                                };
                            }
                            else event._result={bool:true};
                            'step 1'
                            if(!result.bool){
                                event.finish();
                                return;
                            }
                            player.loseHp();
                            'step 2'
                            var card=get.cardPile(function(card){
                                return card.name=='sha';
                            });
                            if(card) player.gain(card,'gain2');
                            'step 3'
                            game.updateRoundNumber();
                        },
                        sub:true,
                    },
                },
            },
            "h_quanji":{
                audio:"ext:hh_将2:2",
                trigger:{
                    player:["damageEnd","phaseUseEnd"],
                },
                frequent:true,
                locked:false,
                notemp:true,
                init:function(player){
                    if(!player.storage.quanji) player.storage.quanji=[];
                },
                filter:function(event,player){
                    if(event.name=='phaseUse') return player.countCards('h')>player.hp;
                    return event.num>0;
                },
                content:function(){
                    "step 0"
                    event.count=trigger.num||1;
                    "step 1"
                    event.count--;
                    player.draw();
                    "step 2"
                    if(player.countCards('h')){
                        player.chooseCard('将一张手牌置于武将牌上作为“权”',true);
                    }
                    else{
                        event.goto(4);
                    }
                    "step 3"
                    if(result.cards&&result.cards.length){
                        player.lose(result.cards,ui.special,'toStorage');
                        player.storage.quanji=player.storage.quanji.concat(result.cards);
                        player.syncStorage('quanji');
                        player.markSkill('quanji');
                        game.log(player,'将',result.cards,'置于武将牌上作为“权”');
                    }
                    "step 4"
                    if(event.count>0){
                        player.chooseBool(get.prompt2('h_quanji')).set('frequentSkill','h_quanji');
                    }
                    else event.finish();
                    "step 5"
                    if(result.bool){
                        player.logSkill('h_quanji');
                        event.goto(1);
                    }
                },
                mod:{
                    maxHandcard:function(player,num){
                        return num+player.storage.quanji.length;
                    },
                },
                ai:{
                    maixie:true,
                    "maixie_hp":true,
                    threaten:0.8,
                    effect:{
                        target:function(card,player,target){
                            if(get.tag(card,'damage')){
                                if(player.hasSkillTag('jueqing',false,target)) return [1,-2];
                                if(!target.hasFriend()) return;
                                if(target.hp>=4) return [0.5,get.tag(card,'damage')*2];
                                if(!target.hasSkill('h_paiyi')&&target.hp>1) return [0.5,get.tag(card,'damage')*1.5];
                                if(target.hp==3) return [0.5,get.tag(card,'damage')*1.5];
                                if(target.hp==2) return [1,get.tag(card,'damage')*0.5];
                            }
                        },
                    },
                },
            },
            "h_zili":{
                skillAnimation:true,
                animationColor:"thunder",
                audio:"ext:hh_将2:2",
                audioname:["re_zhonghui"],
                unique:true,
                juexingji:true,
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                forced:true,
                filter:function(event,player){
                    return !player.hasSkill('h_paiyi')&&player.storage.quanji&&player.storage.quanji.length>=3;
                },
                content:function(){
                    "step 0"
                    player.chooseDrawRecover(2,true,function(event,player){
                        if(player.hp==1&&player.isDamaged()) return 'recover_hp';
                        return 'draw_card';
                    });
                    "step 1"
                    player.loseMaxHp();
                    player.addSkill('h_paiyi');
                    player.awakenSkill('h_zili');
                },
            },
            "h_paiyi":{
                enable:"phaseUse",
                usable:1,
                audio:"ext:hh_将2:2",
                audioname:["re_zhonghui"],
                filter:function(event,player){
                    return player.storage.quanji&&player.storage.quanji.length>0;
                },
                chooseButton:{
                    dialog:function(event,player){
                        return ui.create.dialog('排异',player.storage.quanji,'hidden')
                    },
                    backup:function(links,player){
                        return {
                            audio:'h_paiyi',
                            filterTarget:true,
                            filterCard:function(){return false},
                            selectCard:-1,
                            card:links[0],
                            delay:false,
                            content:lib.skill.h_paiyi.contentx,
                            ai:{
                                order:10,
                                result:{
                                    target:function(player,target){
                                  if(player!=target) return 0;
                                  if(player.hasSkill('h_quanji')||(player.countCards('h')+2<=player.hp+player.storage.quanji.length)) return 1;
                                  return 0;
                              }
                          },
                            },
                        }
                    },
                    prompt:function(){return '请选择〖排异〗的目标'},
                },
                contentx:function(){
                    "step 0"
                    var card=lib.skill.h_paiyi_backup.card;
                    game.cardsDiscard(card);
                    player.$throw(card);
                    player.storage.quanji.remove(card);
                    game.log(card,'进入了弃牌堆');
                    if(!player.storage.quanji.length){
                        player.unmarkSkill('quanji');
                    }
                    else{
                        player.markSkill('quanji');
                    }
                    player.syncStorage('quanji');
                    game.delayx();
                    "step 1"
                    target.draw(2);
                    "step 2"
                    if(target.countCards('h')>player.countCards('h')){
                        target.damage();
                    }
                },
                ai:{
                    order:1,
                    result:{
                        player:1,
                    },
                },
            },
            "h_gongji":{
                enable:"phaseUse",
                usable:1,
                audio:"ext:hh_将2:2",
                position:"he",
                filterCard:true,
                filter:function(event,player){
                    return player.countCards('h')>0;
                },
                check:function(card){
                    var base=0,player=_status.event.player,suit=get.suit(card,player),added=false,added2=false,added3;
                    if(get.type(card)=='equip'&&game.hasPlayer(function(target){
                        var att=get.attitude(player,target);
                        if(att>=0) return 0;
                        if(target.countCards('he',function(card){
                            return get.value(card)>5;
                        })) return -att;
                    })) base+=6;
                    var hs=player.getCards('h');
                    var muniu=player.getEquip('muniu');
                    if(muniu&&card!=muniu&&muniu.cards) hs=hs.concat(muniu.cards);
                    for(var i of hs){
                        if(i!=card&&get.name(i)=='sha'){
                            if(get.suit(i,player)==suit){
                                if(player.hasValueTarget(i,false)){
                                    added3=true;
                                    base+=5.5;
                                }
                            }
                            else{
                                if(player.hasValueTarget(i,false)) added2=true;
                                if(!added&&!player.hasValueTarget(i,null,true)&&player.hasValueTarget(i,false,true)){
                                    base+=4;
                                    added=true;
                                }
                            }
                        }
                    }
                    if(added3&&!added2) base-=4.5;
                    return base-get.value(card);
                },
                content:function(){
                    "step 0"
                    if(!player.storage.h_gongji2) player.storage.h_gongji2=[];
                    player.storage.h_gongji2.add(get.suit(cards[0],player));
                    player.addTempSkill('h_gongji2');
                    "step 1"
                    if(get.type(cards[0],null,cards[0].original=='h'?player:false)=='equip'){
                        player.chooseTarget('是否弃置一名角色的一张牌？',function(card,player,target){
                            return player!=target&&target.countCards('he')>0;
                        }).set('ai',function(target){
                            var att=get.attitude(player,target);
                            if(att>=0) return 0;
                            if(target.countCards('he',function(card){
                                return get.value(card)>5;
                            })) return -att;
                            return -att*0.8;
                        });
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    if(result.bool){
                        player.line(result.targets,'green');
                        player.discardPlayerCard(result.targets[0],'he',true);
                    }
                },
                ai:{
                    order:4.5,
                    result:{
                        player:1,
                    },
                },
            },
            "h_gongji2":{
                charlotte:true,
                onremove:true,
                mod:{
                    attackFrom:function(){
                        return -Infinity;
                    },
                    cardUsable:function(card,player){
                        if(card.name=='sha'&&player.storage.h_gongji2.contains(get.suit(card))) return Infinity;
                    },
                    aiOrder:function(player,card,num){
                        if(get.name(card)=='sha'&&!player.storage.h_gongji2.contains(get.suit(card))) return num+1;
                    },
                },
                mark:true,
                intro:{
                    content:"使用$花色的杀无次数限制",
                },
            },
            "h_jiefan":{
                skillAnimation:true,
                animationColor:"wood",
                audio:"ext:hh_将2:2",
                unique:true,
                limited:true,
                enable:"phaseUse",
                filterTarget:true,
                content:function(){
                    "step 0"
                    player.awakenSkill('h_jiefan');
                    event.players=game.filterPlayer(function(current){
                        return current!=target&&current.inRange(target);
                    });
                    event.players.sortBySeat();
                    "step 1"
                    if(event.players.length){
                        event.current=event.players.shift();
                        event.current.animate('target');
                        player.line(event.current,'green');
                        if(event.current.countCards('he')&&target.isAlive()){
                            event.current.chooseToDiscard({subtype:'equip1'},'he','弃置一张武器牌或让'+
                            get.translation(target)+'摸一张牌').set('ai',function(card){
                                if(get.attitude(_status.event.player,_status.event.target)<0) return 7-get.value(card);
                                return -1;
                            }).set('target',target);
                            event.tempbool=false;
                        }
                        else{
                            event.tempbool=true;
                        }
                    }
                    else{
                        if(game.roundNumber<=1) player.addTempSkill('h_jiefan2');
                        event.finish();
                    }
                    "step 2"
                    if(event.tempbool||result.bool==false){
                        target.draw();
                    }
                    event.goto(1);
                },
                ai:{
                    order:5,
                    result:{
                        target:function(player,target){
                            if(player.hp>2&&game.roundNumber>1){
                                if(game.phaseNumber<game.players.length*2) return 0;
                            }
                            var num=0,players=game.filterPlayer();
                            for(var i=0;i<players.length;i++){
                                if(players[i]!=target&&players[i].inRange(target)){
                                    num++;
                                }
                            }
                            return num;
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
            "h_jiefan2":{
                trigger:{
                    player:"phaseEnd",
                },
                forced:true,
                popup:false,
                content:function(){
                    player.restoreSkill('h_jiefan');
                },
            },
            "h_fuhun":{
                enable:["chooseToUse","chooseToRespond"],
                filterCard:true,
                selectCard:2,
                position:"hs",
                audio:"ext:hh_将2:2",
                derivation:["h_wusheng","h_paoxiao"],
                viewAs:{
                    name:"sha",
                },
                prompt:"将两张手牌当杀使用或打出",
                viewAsFilter:function(player){
                    return player.countCards('hs')>1;
                },
                check:function(card){
                    if(_status.event.player.hasSkill('h_wusheng')&&get.color(card)=='red') return 0;
                    if(_status.event.name=='chooseToRespond'){
                        if(card.name=='sha') return 0;
                        return 6-get.useful(card);
                    }
                    if(_status.event.player.countCards('hs')<4) return 6-get.useful(card);
                    return 7-get.useful(card);
                },
                ai:{
                    respondSha:true,
                    skillTagFilter:function(player){
                        if(player.countCards('hs')<2) return false;
                    },
                    order:function(item,player){
                        if(player.hasSkill('h_wusheng')&&player.hasSkill('h_paoxiao')){
                            return 1;
                        }
                        if(player.countCards('hs')<4){
                            return 1;
                        }
                        return 4;
                    },
                    yingbian:function(card,player,targets,viewer){
                        if(get.attitude(viewer,player)<=0) return 0;
                        var base=0,hit=false;
                        if(get.cardtag(card,'yingbian_hit')){
                            hit=true;
                            if(targets.filter(function(target){
                                return target.hasShan()&&get.attitude(viewer,target)<0&&get.damageEffect(target,player,viewer,get.nature(card))>0;
                            })) base+=5;
                        }
                        if(get.cardtag(card,'yingbian_all')){
                            if(game.hasPlayer(function(current){
                                return !targets.contains(current)&&lib.filter.targetEnabled2(card,player,current)&&get.effect(current,card,player,player)>0;
                            })) base+=5;
                        }
                        if(get.cardtag(card,'yingbian_damage')){
                            if(targets.filter(function(target){
                                return get.attitude(player,target)<0&&(hit||!target.mayHaveShan()||player.hasSkillTag('directHit_ai',true,{
                                target:target,
                                card:card,
                                },true))&&!target.hasSkillTag('filterDamage',null,{
                                    player:player,
                                    card:card,
                                    jiu:true,
                                })
                            })) base+=5;
                        }
                        return base;
                    },
                    canLink:function(player,target,card){
                        if(!target.isLinked()&&!player.hasSkill('wutiesuolian_skill')) return false;
                        if(target.mayHaveShan()&&!player.hasSkillTag('directHit_ai',true,{
                            target:target,
                            card:card,
                        },true)) return false;
                        if(player.hasSkill('jueqing')||target.hasSkill('gangzhi')||target.hasSkill('gangzhi')) return false;
                        return true;
                    },
                    basic:{
                        useful:[5,1],
                        value:[5,1],
                    },
                    result:{
                        target:function(player,target,card,isLink){
                            var eff=function(){
                                if(!isLink&&player.hasSkill('jiu')){
                                    if(!target.hasSkillTag('filterDamage',null,{
                                        player:player,
                                        card:card,
                                        jiu:true,
                                    })){
                                        if(get.attitude(player,target)>0){
                                            return -7;
                                        }
                                        else{
                                            return -4;
                                        }
                                    }
                                    return -0.5;
                                }
                                return -1.5;
                            }();
                            if(!isLink&&target.mayHaveShan()&&!player.hasSkillTag('directHit_ai',true,{
                                target:target,
                                card:card,
                            },true)) return eff/1.2;
                            return eff;
                        },
                    },
                    tag:{
                        respond:1,
                        respondShan:1,
                        damage:function(card){
                            if(card.nature=='poison') return;
                            return 1;
                        },
                        natureDamage:function(card){
                            if(card.nature) return 1;
                        },
                        fireDamage:function(card,nature){
                            if(card.nature=='fire') return 1;
                        },
                        thunderDamage:function(card,nature){
                            if(card.nature=='thunder') return 1;
                        },
                        poisonDamage:function(card,nature){
                            if(card.nature=='poison') return 1;
                        },
                    },
                },
                group:"h_fuhun2",
            },
            "h_fuhun2":{
                trigger:{
                    source:"damageSource",
                },
                forced:true,
                filter:function(event,player){
                    if(player.hasSkill('h_fuhun3')) return false;
                    return event.getParent().skill=='h_fuhun';
                },
                content:function(){
                    player.addTempSkill('h_wusheng');
                    player.addTempSkill('h_paoxiao');
                    player.addTempSkill('h_fuhun3');
                },
            },
            "h_fuhun3":{
            },
            "hqice":{
                enable:"phaseUse",
                usable:1,
                audio:"hqice_backup",
                filter:function(event,player){
                    var hs=player.getCards('h');
                    if(!hs.length) return false;
                    for(var i=0;i<hs.length;i++){
                        var mod2=game.checkMod(hs[i],player,'unchanged','cardEnabled2',player);
                    if(mod2===false) return false;
                    }
                    return true;
                },
                chooseButton:{
                    dialog:function(player){
                        var list=[];
                        for(var i=0;i<lib.inpile.length;i++){
                            if(get.type(lib.inpile[i])=='trick') list.push(['锦囊','',lib.inpile[i]]);
                        }
                        return ui.create.dialog(get.translation('hqice'),[list,'vcard']);
                    },
                    filter:function(button,player){
                        return lib.filter.filterCard({name:button.link[2]},player,_status.event.getParent());
                    },
                    check:function(button){
                        var player=_status.event.player;
                        var recover=0,lose=1,players=game.filterPlayer();
                        for(var i=0;i<players.length;i++){
                            if(players[i].hp==1&&get.damageEffect(players[i],player,player)>0&&!players[i].hasSha()){
                                return (button.link[2]=='juedou')?2:-1;
                            }
                            if(!players[i].isOut()){
                                if(players[i].hp<players[i].maxHp){
                                    if(get.attitude(player,players[i])>0){
                                        if(players[i].hp<2){
                                            lose--;
                                            recover+=0.5;
                                        }
                                        lose--;
                                        recover++;
                                    }
                                    else if(get.attitude(player,players[i])<0){
                                        if(players[i].hp<2){
                                            lose++;
                                            recover-=0.5;
                                        }
                                        lose++;
                                        recover--;
                                    }
                                }
                                else{
                                    if(get.attitude(player,players[i])>0){
                                        lose--;
                                    }
                                    else if(get.attitude(player,players[i])<0){
                                        lose++;
                                    }
                                }
                            }
                        }
                        if(lose>recover&&lose>0) return (button.link[2]=='nanman')?1:-1;
                        if(lose<recover&&recover>0) return (button.link[2]=='taoyuan')?1:-1;
                        return (button.link[2]=='wuzhong')?1:-1;
                    },
                    backup:function(links,player){
                        return {
                            filterCard:true,
                            selectCard:-1,
                            position:'h',
                            audio:"ext:hh_将2:2",
                            popname:true,
                            viewAs:{name:links[0][2]},
                        }
                    },
                    prompt:function(links,player){
                        return '将全部手牌当作'+get.translation(links[0][2])+'使用';
                    },
                },
                ai:{
                    order:1,
                    result:{
                        player:function(player){
                            var num=0;
                            var cards=player.getCards('h');
                            if(cards.length>=3&&player.hp>=3) return 0;
                            for(var i=0;i<cards.length;i++){
                                num+=Math.max(0,get.value(cards[i],player,'raw'));
                            }
                            num/=cards.length;
                            num*=Math.min(cards.length,player.hp);
                            return 12-num;
                        },
                    },
                    threaten:1.6,
                },
            },
            "hqice_backup":{
                audio:"ext:hh_将2:2",
            },
    h_zhiyu: {
        audio: 2,
        trigger: { player: "damageEnd" },
        content: function () {
            "step 0";
            player.draw();
            "step 1";
            if (!player.countCards("h")) event.finish();
            else player.showHandcards();
            "step 2";
            if (!trigger.source || !trigger.source.isIn()) event._result = { bool: false, cards: [] };
            else trigger.source.chooseToDiscard("智愚：请弃置一张手牌", true);
            "step 3";
            var cards = player.getCards("h");
            var color = get.color(cards[0], player);
            var bool = true;
            for (var i = 1; i < cards.length; i++) {
                if (get.color(cards[i], player) != color) {
                    bool = false;
                    break;
                }
            }
            if (bool) {
                var cards = result.cards.filterInD("d");
                if (cards.length) {
                    player.gain(cards, "gain2");
                }
            }
        },
        },
        ai: {
            maixie_defend: true,
            threaten: 0.85,
        },
    },
        translate:{
            "h_qianxi":"潜袭",
            "h_qianxi2":"潜袭",
            "h_qianxi2_bg":"袭",
            "h_qianxi_info":"准备阶段，你可以摸一张牌，并弃置一张牌，然后令一名距离为1的角色不能使用或打出与你弃置的牌花色相同的手牌直到该角色回合结束。",
            "h_jiangchi":"将驰",
            "h_jiangchi_info":"摸牌阶段结束时，你可选择：①摸一张牌。②摸两张牌，然后本回合内不能使用或打出【杀】。③弃置一张牌，然后本回合内可以多使用一张【杀】，且使用【杀】无距离限制。",
            "h_zhenlie":"贞烈",
            "h_zhenlie1":"贞烈",
            "h_zhenlie2":"贞烈",
            "h_zhenlie_info":"当你成为其他角色使用【杀】或普通锦囊牌的目标后，你可以失去一点体力并令此牌对你无效，然后弃置对方一张牌；在你的判定牌生效前，你可以亮出牌堆顶的一张牌代替之",
            "h_miji":"秘计",
            "h_miji_info":"结束阶段，若你已受伤，则可以摸X张牌，然后可以将等量的牌交给一名其他角色（X为你已损失的体力值）。",
            "h_anxu":"安恤",
            "h_anxu_info":"出牌阶段限一次，你可以选择两名手牌数不同的其他角色，令其中手牌少的角色获得手牌多的角色的一张手牌并展示之，然后若此牌不为黑桃，则你摸一张牌，若这两名角色手牌数相等，你回复1点体力。",
            "h_zhuiyi":"追忆",
            "h_zhuiyi_info":"当你死亡时，你可以令一名其他角色（杀死你的角色除外）摸三张牌，然后其回复1点体力。",
            "h_lihuo":"疠火",
            "h_lihuo2":"疠火",
            "h_lihuo3":"疠火",
            "h_lihuo4":"疠火",
            "h_lihuo_info":"你使用普通的【杀】可以改为火【杀】，若此【杀】造成过伤害，你失去1点体力；你使用火【杀】可以多选择一个目标。你每回合使用的第一张牌如果是【杀】，则此【杀】结算完毕后可置于你的武将牌上。",
            "h_chunlao":"醇醪",
            "h_chunlao2":"醇醪",
            "h_chunlao_info":"出牌阶段结束时，若你没有“醇”，你可以将至少一张【杀】置于你的武将牌上，称为“醇”。当一名角色处于濒死状态时，你可以移去一张“醇”，视为该角色使用一张【酒】，然后若此“醇”的属性为：火，你回复1点体力、雷，你摸两张牌。",
            "h_zishou":"自守",
            "h_zishou2":"自守",
            "h_zishou_info":"摸牌阶段，你可以多摸X张牌,然后本回合你对其他角色造成伤害时，防止此伤害。结束阶段，若你本回合没有使用牌指定其他角色为目标，你可以弃置任意张花色不同的手牌，然后摸等量的牌。",
            "h_zongshi":"宗室",
            "h_zongshi_info":"锁定技，你的手牌上限+X（X为现存势力数）。你的回合外，若你的手牌数大于等于手牌上限，则当你成为延时类锦囊牌或无颜色的牌的目标后，你令此牌对你无效。",
            "h_fuli":"伏枥",
            "h_fuli_info":"限定技，当你处于濒死状态时，可以将体力回复至X点并将手牌摸至X张（X为场上势力数）。若X大于3，你翻面。",
            "h_dangxian":"当先",
            "h_dangxian_info":"锁定技，准备阶段，你执行一个额外的出牌阶段。此阶段开始时，你失去1点体力并从牌堆/弃牌堆中获得一张【杀】（若你已发动过〖伏枥〗，则可以不发动此效果）。",
            "h_quanji":"权计",
            "h_quanji_info":"出牌阶段结束时，若你的手牌数大于体力值，或当你受到1点伤害后，你可以摸一张牌，然后将一张手牌置于武将牌上，称为“权”；你的手牌上限+X（X为“权”的数量）。",
            "h_paiyi":"排异",
            "h_paiyi_backup":"排异",
            "h_paiyi_info":"出牌阶段限一次，你可以移去一张“权”并选择一名角色，令其摸两张牌，然后若其手牌数大于你，你对其造成1伤害。",
            "h_zili":"自立",
            "h_zili_info":"觉醒技，准备阶段开始时，若“权”的数量不小于3，你减1点体力上限，然后选择一项：1、回复1点体力；2、摸两张牌。然后你获得技能“排异”。",
            "h_gongji":"弓骑",
            "h_gongji2":"弓骑",
            "h_gongji_info":"出牌阶段限一次，你可以弃置一张牌，然后你的攻击范围视为无限且使用与此牌花色相同的【杀】无次数限制直到回合结束。若你以此法弃置的牌为装备牌，则你可以弃置一名其他角色的一张牌。",
            "h_jiefan":"解烦",
            "h_jiefan_info":"限定技，出牌阶段，你可以选择一名角色，令攻击范围内含有该角色的所有角色依次选择一项：1.弃置一张武器牌；2.令其摸一张牌。然后若游戏轮数为1，则你于此回合结束时恢复此技能。",
            "h_fuhun":"父魂",
            "h_fuhun2":"父魂",
            "h_fuhun_info":"你可以将两张手牌当做【杀】使用或打出；出牌阶段，若你以此法使用的【杀】造成了伤害，你获得技能〖武圣〗和〖咆哮〗直到回合结束。",
    h_zhiyu: "智愚",
    h_zhiyu_info: "当你受到伤害后，你可以摸一张牌，然后展示所有手牌，令伤害来源弃置一张手牌。若你展示的牌颜色均相同则直到下回合结束且获得来源弃置的牌。",
            "hqice":"奇策",
            "hqice_backup":"奇策",
            "hqice_info":"出牌阶段限一次，你可以将所有的手牌（至少一张）当做任意一张普通锦囊牌使用。",
                hbaichu: "百出",
    hbaichu_info: "锁定技，当你使用一张牌结算完毕后，若你：未记录过此牌的花色和类型组合，则你记录此组合并记录一个普通锦囊牌名，否则你于本轮获得技能〖奇策〗；已记录此牌牌名，你回复1点体力或摸一张牌。",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_guanxingzhangbao.jpg","h_wangyi.jpg","h_liaohua.jpg","h_zhonghui.jpg","h_bulianshi.jpg","h_chengpu.jpg","h_madai.jpg","h_liubiao.jpg","h_handang.jpg","h_caozhang.jpg","h_xunyou.jpg"],"card":[],"skill":[]}}})