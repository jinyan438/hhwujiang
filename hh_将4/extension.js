game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_将4",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_zhoucang":["male","shu",4,["h_zhongyong"],[]],
            "h_chenqun":["male","wei",3,["h_pindi","h_faen"],[]],
            "h_caozhen":["male","wei",4,["h_sidi"],[]],
            "hh_jushou":["male","qun",3,["h_jianying","h_shibei"],[]],
            "h_sunluban":["female","wu",3,["h_chanhui","h_jiaojin"],[]],
            "h_hanhaoshihuan":["male","wei",4,["h_yonglve","h_shenduan"],[]],
            "h_wuyi":["male","shu",4,["hbenxi"],[]],
            "h_caifuren":["female","qun",3,["h_qieting","h_xianzhou"],[]],
            "h_guyong":["male","wu",3,["h_shenxing","h_bingyi"],[]],
        },
        translate:{
            "h_zhoucang":"周仓",
            "h_chenqun":"陈群",
            "h_caozhen":"曹真",
            "hh_jushou":"沮授",
            "h_sunluban":"孙鲁班",
            "h_hanhaoshihuan":"韩浩史涣",
            "h_wuyi":"吴懿",
            "h_caifuren":"蔡夫人",
            "h_guyong":"顾雍",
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
            "h_zhongyong":{
                trigger:{
                    global:"shaMiss",
                },
                audio:"ext:hh_将4:2",
                usable:1,
                filter:function(event,player){ 
        return event.responded&&get.itemtype(event.responded.cards)=='cards'; 
    },
                content:function(){ 
        "step 0" 
        var cards=trigger.responded.cards; 
        event.cards=cards; 
        player.chooseTarget('忠勇：将'+get.translation(trigger.responded.cards)+'交给一名角色',function(card,player,target){ 
            return target!=_status.event.source; 
        }).set('ai',function(target){ 
            var att=get.attitude(_status.event.player,target); 
            if(target.countCards('h','shan')&&target.countCards('h')>=2){ 
                att/=1.5; 
            } 
            return att; 
        }).set('source',trigger.target); 
        "step 1" 
        if(result.bool){ 
            player.logSkill('h_zhongyong',result.targets); 
            result.targets[0].gain(event.cards,'gain2'); 
            if(result.targets[0]==player){ 
                event.finish(); 
            } 
        } 
        else{ 
            event.finish(); 
        } 
        "step 2" 
        result.targets[0].chooseToUse('是否对'+get.translation(trigger.target)+'再使用一张杀？', 
            {name:'sha'},trigger.target,-1).set('addCount',false); 
    },
            },
            "h_pindi":{
                audio:"ext:hh_将4:2",
                enable:"phaseUse",
                filterTarget:function(card,player,target){
                    if(player==target) return false;
                    if(player.storage.h_pindi_target&&
                        player.storage.h_pindi_target.contains(target)){
                        return false;
                    }
                    return true;
                },
                filterCard:function(card,player){
                    if(player.storage.h_pindi_type&&
                        player.storage.h_pindi_type.contains(get.type2(card))){
                        return false;
                    }
                    return true;
                },
                subSkill:{
                    clear:{
                        trigger:{
                            player:"phaseAfter",
                        },
                        silent:true,
                        content:function(){
                            delete player.storage.h_pindi_target;
                            delete player.storage.h_pindi_type;
                        },
                        sub:true,
                        forced:true,
                        popup:false,
                    },
                },
                check:function(card){
                    var num=_status.event.player.getStat('skill').h_pindi||0;
                    return 6+num-get.value(card);
                },
                position:"he",
                content:function(){
                    'step 0'
                    if(!player.storage.h_pindi_target){
                        player.storage.h_pindi_target=[];
                    }
                    if(!player.storage.h_pindi_type){
                        player.storage.h_pindi_type=[];
                    }
                    player.storage.h_pindi_target.push(target);
                    player.storage.h_pindi_type.push(get.type2(cards[0],cards[0].original=='h'?player:false));
                    event.num=player.getStat('skill').h_pindi;
                    var evt=_status.event.getParent('phase');
                    if(evt&&evt.name=='phase'&&!evt.h_pindi){
                        var next=game.createEvent('rerende_clear');
                        _status.event.next.remove(next);
                        evt.after.push(next);
                        evt.h_pindi=true;
                        next.player=player;
                        next.setContent(lib.skill.h_pindi_clear.content);
                    }
                    player.syncStorage();
                    if(target.countCards('he')==0) event._result={index:0};
                    else{
                    player.chooseControlList([
                        '令'+get.translation(target)+'摸'+get.cnNumber(event.num)+'张牌',
                        '令'+get.translation(target)+'弃置'+get.cnNumber(event.num)+'张牌'
                    ],function(){
                        return _status.event.choice;
                    }).set('choice',get.attitude(player,target)>0?0:1);
                    }
                    'step 1'
                    if(result.index==0){
                        target.draw(event.num);
                    }
                    else{
                        target.chooseToDiscard(event.num,'he',true);
                    }
                    'step 2'
                    if(target.isDamaged()){
                        player.link(true);
                    }
                },
                ai:{
                    order:8,
                    threaten:1.8,
                    result:{
                        target:function(player,target){
                            var att=get.attitude(player,target);
                            var num=(player.getStat('skill').h_pindi||0)+1;
                            if(att<=0&&target.countCards('he')<num) return 0;
                            return get.sgn(att);
                        },
                    },
                },
            },
            "h_faen":{
                audio:"ext:hh_将4:2",
                trigger:{
                    global:["turnOverAfter","linkAfter"],
                },
                filter:function(event,player){
                    if(event.name=='link') return event.player.isLinked();
                    return event.player.isTurnedOver()||!event.player.isTurnedOver();
                },
                check:function(event,player){
                    return get.attitude(player,event.player)>0;
                },
                logTarget:"player",
                content:function(){
                    trigger.player.draw(player.getDamagedHp()+1);
                },
                ai:{
                    expose:0.2,
                },
            },
            "h_sidi":{
                audio:"ext:hh_将4:2",
                trigger:{
                    global:"phaseUseBegin",
                },
                direct:true,
                filter:function(event,player){
                    if(event.player==player||event.player.isDead()) return false;
                    return player.countCards('e')>0;
                },
                content:function(){
                    'step 0'
                    var goon=true;
                    if(get.attitude(player,trigger.player)>=-0.8) goon=false;
                    else if(trigger.player.countCards('h')<=3) goon=false;
                    else if(player.countCards('h','shan')==0) goon=false;
                    var es=player.getCards('e');
                    var color=[];
                    for(var i=0;i<es.length;i++){
                        color.add(get.color(es[i]));
                    }
                    if(color.length==2) color='all';
                    else color=color[0];
                    player.chooseToDiscard(get.prompt2('h_sidi',trigger.player),'he',function(card){
                        if(get.type(card)=='basic') return false;
                        if(_status.event.color=='all') return true;
                        return get.color(card)==_status.event.color;
                    }).set('ai',function(card){
                        if(_status.event.goon) return 6-get.value(card);
                        return 0;
                    }).set('goon',goon).set('color',color).set('logSkill',['h_sidi',trigger.player]);
                    'step 1'
                    if(result.bool){
                        trigger.player.addSkill('h_sidi2');
                        trigger.player.storage.h_sidi2=get.color(result.cards[0],result.cards[0].original=='h'?player:false);
                        trigger.player.storage.h_sidi4=player;
                        trigger.player.syncStorage('h_sidi2');
                    }
                },
                ai:{
                    threaten:1.5,
                },
            },
            "h_sidi2":{
                mark:true,
                group:["h_sidi2_end"],
                subSkill:{
                    end:{
                        trigger:{
                            player:"phaseUseEnd",
                        },
                        forced:true,
                        popup:false,
                        audio:false,
                        content:function(){
                            "step 0"
                            if(player.storage.h_sidi4.isAlive()&&!player.getHistory('useCard',function(evt){
                                return evt.card.name=='sha';
                            }).length&&player.storage.h_sidi4.canUse({name:'sha',isCard:true},player,false)){
                                player.storage.h_sidi4.logSkill('h_sidi',player);
                                player.storage.h_sidi4.useCard({name:'sha',isCard:true},player);
                            }
                            if(player.storage.h_sidi4.isAlive()&&!player.getHistory('useCard',function(evt){
                                return get.type2(evt.card,false)=='trick';                                
                            }).length){
                                player.storage.h_sidi4.logSkill('h_sidi',player);
                                player.storage.h_sidi4.draw(2);
                            }
                            "step 1"
                            delete player.storage.h_sidi2;
                            delete player.storage.h_sidi3;
                            delete player.storage.h_sidi4;
                            player.removeSkill('h_sidi2');
                        },
                        sub:true,
                    },
                },
                mod:{
                    "cardEnabled2":function(card,player){
                        if(get.color(card)==player.storage.h_sidi2) return false;
                    },
                },
                intro:{
                    content:"不能使用或打出$的牌",
                },
            },
            "h_shibei":{
                trigger:{
                    player:"damageEnd",
                },
                forced:true,
                audio:"ext:hh_将4:2",
                check:function(event,player){
                 return player.getHistory('damage',function(evt){
                        return evt!=event
                    }).length==0;
                },
                content:function(){
                    if(player.getHistory('damage',function(evt){
                        return evt!=trigger
                    }).length>0){
                        player.loseHp();
                    }
                    else{
                        player.recover();
                    }
                },
                subSkill:{
                    damaged:{
                        sub:true,
                    },
                    ai:{
                        sub:true,
                    },
                },
                ai:{
                    "maixie_defend":true,
                    threaten:0.9,
                    effect:{
                        target:function(card,player,target){
                            if(player.hasSkillTag('jueqing')) return;
                            if(target.hujia) return;
                            if(player._h_shibei_tmp) return;
                            if(target.hasSkill('h_shibei_ai')) return;
                            if(_status.event.getParent('useCard',true)||_status.event.getParent('_wuxie',true)) return;
                            if(get.tag(card,'damage')){
                                if(target.getHistory('damage').length>0){
                                    return [1,-2];
                                }
                                else{
                                    if(get.attitude(player,target)>0&&target.hp>1){
                                        return 0;
                                    }
                                    if(get.attitude(player,target)<0&&!player.hasSkillTag('damageBonus')){
                                        if(card.name=='sha') return;
                                        var sha=false;
                                        player._h_shibei_tmp=true;
                                        var num=player.countCards('h',function(card){
                                            if(card.name=='sha'){
                                                if(sha){
                                                    return false;
                                                }
                                                else{
                                                    sha=true;
                                                }
                                            }
                                            return get.tag(card,'damage')&&player.canUse(card,target)&&get.effect(target,card,player,player)>0;
                                        });
                                        delete player._h_shibei_tmp;
                                        if(player.hasSkillTag('damage')){
                                            num++;
                                        }
                                        if(num<2){
                                            var enemies=player.getEnemies();
                                            if(enemies.length==1&&enemies[0]==target&&player.needsToDiscard()){
                                                return;
                                            }
                                            return 0;
                                        }
                                    }
                                }
                            }
                        },
                    },
                },
            },
            "h_jianying":{
                audio:"ext:hh_将4:2",
                locked:false,
                mod:{
                    aiOrder:function(player,card,num){
                        if(typeof card=='object'&&player.isPhaseUsing()){
                            var evt=player.getLastUsed();
                            if(evt&&evt.card&&(get.suit(evt.card)&&get.suit(evt.card)==get.suit(card)||evt.card.number&&evt.card.number==card.number||get.type(evt.card)&&get.type(evt.card)==get.type(card))){
                                return num+10;
                            }
                        }
                    },
                },
                trigger:{
                    player:"useCard",
                },
                frequent:true,
                filter:function(event,player){
                    var evt=player.getLastUsed(1);
                    if(!evt||!evt.card) return false;
                    if(!player.isPhaseUsing()) return false;
                    var evt2=evt.getParent('phaseUse');
                    if(!evt2||evt2.name!='phaseUse'||evt2.player!=player) return false;
                    return get.suit(evt.card)&&get.suit(evt.card)==get.suit(event.card)||
                        evt.card.number&&evt.card.number==event.card.number||get.type(evt.card)&&get.type(evt.card)==get.type(event.card);
                },
                content:function(){
                    player.draw();
                },
            },
            "h_chanhui":{
                audio:"ext:hh_将4:2",
                trigger:{
                    player:"useCardToPlayer",
                },
                filter:function(event,player){
                    if(!player.isPhaseUsing()||player.hasSkill('h_chanhui2')) return false;
                    if(event.targets.length!=1) return false;
                    var card=event.card;
                    if(card.name=='sha'||get.type(card)=='trick'&&get.color(card)=='black') return true;
                    return false;
                },
                direct:true,
                content:function(){
                    "step 0"
                    player.chooseTarget(get.prompt2('h_chanhui'),function(card,player,target){
                        if(player==target) return false;
                        var trigger=_status.event;
                        return player.canUse(trigger.card,target,false)&&trigger.targets.contains(target)==false;
                    }).set('ai',function(target){
                        var trigger=_status.event.getTrigger();
                        var player=_status.event.player;
                        return get.effect(target,trigger.card,player,player)+0.01;
                    }).set('targets',trigger.targets).set('card',trigger.card);
                    "step 1"
                    if(result.bool){
                        //game.delay(0,200);
                        event.target=result.targets[0];
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    player.logSkill('h_chanhui',event.target);
                    event.target.chooseCard('he','交给'+get.translation(player)+'一张牌，或成为'+
                    get.translation(trigger.card)+'的额外目标').set('ai',function(card){
                        return 5-get.value(card);
                    });
                    "step 3"
                    if(result.bool){
                        player.gain(result.cards,event.target,'giveAuto');
                        trigger.untrigger();
                        trigger.getParent().player=event.target;
                        game.log(event.target,'成为了',trigger.card,'的使用者');
                    }
                    else{
                        game.log(event.target,'成为了',trigger.card,'的额外目标');
                        trigger.getParent().targets.push(event.target);
                        player.addTempSkill('h_chanhui2');
                    }
                },
            },
            "h_chanhui2":{
            },
            "h_jiaojin":{
                audio:"ext:hh_将4:2",
                trigger:{
                    target:"useCardToTargeted",
                },
                filter:function(event,player){
                    return (event.card.name=='sha'||get.type(event.card)=='trick')&&event.player&&event.player.hasSex('male')&&player.countCards('he',function(card){
                        return (_status.connectMode||get.type(card,null,false)=='equip')&&lib.filter.cardDiscardable(card,player,'h_jiaojin');
                    });
                },
                direct:true,
                content:async function(event,trigger,player){
                    var equips=player.getCards('he',function(card){
                        return get.type(card,null,false)=='equip'&&lib.filter.cardDiscardable(card,player,'h_jiaojin');
                    });
                    if(!equips.length) return;
                    // 直接展示实体牌，避免装备显示副本影响手牌区的选择。
                    var next=player.chooseCardButton({
                        prompt:'骄矜：是否弃置一张装备牌令'+get.translation(trigger.card)+'对你无效？',
                        cards:equips,
                        select:1,
                        filter:function(button,player){
                            return player.getCards('he').includes(button.link)&&lib.filter.cardDiscardable(button.link,player,'h_jiaojin');
                        },
                        ai:function(button){
                            if(_status.event.goon2){
                                return 3+_status.event.val-get.value(button.link);
                            }
                            return 0;
                        },
                    });
                    next.set('val',get.value(trigger.cards.filterInD('od'),player));
                    next.set('goon2',get.effect(player,trigger.card,trigger.player,player)<0);
                    var result=await next.forResult();
                    if(result.bool&&result.links&&result.links.length==1){
                        var equip=result.links[0];
                        if(!equips.includes(equip)||!player.getCards('he').includes(equip)||!lib.filter.cardDiscardable(equip,player,'h_jiaojin')) return;
                        player.logSkill('h_jiaojin');
                        await player.discard(equip);
                        trigger.excluded.add(player);
                        var cards=trigger.cards.filterInD('od');
                        if(cards.length) await player.gain(cards,'gain2','log');
                    }
                },
            },
            "h_yonglve":{
                audio:"ext:hh_将4:2",
                trigger:{
                    global:"phaseJudgeBegin",
                },
                direct:true,
                filter:function(event,player){
                    return event.player!=player&&event.player.countCards('j')>0;
                },
                content:function(){
                    'step 0'
                    var att=get.attitude(player,trigger.player);
                    var nh=trigger.player.countCards('h');
                    var eff=get.effect(trigger.player,{name:'sha',isCard:true},player,player);
                    if(player.inRange(trigger.player)||!player.canUse({name:'sha',isCard:true},trigger.player,false)) eff=0;
                    player.discardPlayerCard(get.prompt('yonglve',trigger.player),trigger.player,'j').set('ai',function(button){
                        var name=button.link.viewAs||button.link.name;
                        var att=_status.event.att;
                        var nh=_status.event.nh;
                        var eff=_status.event.eff;
                        var trigger=_status.event.getTrigger();
                        if(att>0&&eff>=0) return 1;
                        if(att>=0&&eff>0) return 1;
                        if(att>0&&(trigger.player.hp>=3||trigger.player.getEquip('bagua')||trigger.player.countCards('h','shan'))){
                            if(name=='lebu'&&nh>trigger.player.hp) return 1;
                            if(name=='bingliang'&&nh<trigger.player.hp) return 1;
                        }
                        return 0;
                    }).set('att',att).set('nh',nh).set('eff',eff).set('logSkill',['h_yonglve',trigger.player]);
                    'step 1'
                    if(result.bool){
                        if(!player.inRange(trigger.player)&&player.canUse({name:'sha',isCard:true},trigger.player,false)){
                            player.draw();
                        }
                        else player.useCard({name:'sha',isCard:true},trigger.player);
                    }
                },
            },
            "h_shenduan":{
                audio:"ext:hh_将4:2",
                trigger:{
                    player:"loseAfter",
                },
                filter:function(event,player){
                    if(event.type!='discard') return;
                    for(var i=0;i<event.cards2.length;i++){
                        if(get.color(event.cards2[i],player)=='black'&&['basic','equip'].contains(get.type(event.cards2[i],event.hs.contains(event.cards2[i])?event.player:false))&&
                            get.position(event.cards2[i])=='d'){
                            return true;
                        }
                    }
                    return false;
                },
                direct:true,
                content:function(){
                    'step 0'
                    var cards=[];
                    for(var i=0;i<trigger.cards2.length;i++){
                        if(get.color(trigger.cards2[i],player)=='black'&&['basic','equip'].contains(get.type(trigger.cards2[i],trigger.hs.contains(trigger.cards2[i])?trigger.player:false))&&
                            get.position(trigger.cards2[i])=='d'){
                            cards.push(trigger.cards2[i]);
                        }
                    }
                    if(!cards.length){
                        event.finish();
                    }
                    else{
                        event.cards=cards;
                    }
                    'step 1'
                    if(event.cards.length){
                        player.chooseTarget(get.prompt('shenduan'),'将'+get.translation(event.cards)+(event.cards.length>1?'中的一张牌':'')+'当做【兵粮寸断】对一名其他角色使用',function(card,player,target){
                            var cs=_status.event.cards;
                            for(var i=0;i<cs.length;i++){
                                if(player.canUse({name:'bingliang',cards:[cs[i]]},target,false)) return true;
                            }
                            return false;
                        }).set('ai',function(target){
                            var player=_status.event.player;
                            return get.effect(target,{name:'bingliang'},player,player);
                        }).set('cards',cards);
                    }
                    else{
                        event.finish();
                    }
                    'step 2'
                    if(result.bool&&result.targets&&result.targets.length){
                        event.current=result.targets[0];
                        if(event.cards.length==1){
                            event.directCard=event.cards[0];
                        }
                        else{
                            delete event.directCard;
                            player.chooseCardButton('选择一张牌当作兵断寸断使用',event.cards,true).set('filterButton',function(button){
                                return player.canUse({name:'bingliang',cards:[button.link]},_status.event.target,false);
                            }).set('target',event.current);
                        }
                    }
                    else{
                        event.finish();
                    }
                    'step 3'
                    var card;
                    if(event.directCard){
                        card=event.directCard;
                    }
                    else if(result.links&&result.links.length&&
                        event.cards.contains(result.links[0])){
                        card=result.links[0]
                    }
                    if(card){
                        event.cards.remove(card);
                        player.line(event.current);
                        player.useCard({name:'bingliang'},event.current,[card],'h_shenduan').animate=false;
                        event.goto(1);
                    }
                },
            },
    hbenxi: {
        audio: "benxi",
        trigger: { player: "useCard2" },
        filter(trigger, player) {
            return _status.currentPhase === player && trigger.targets?.length === 1 && (trigger.card.name === "sha" || get.type(trigger.card) === "trick") && !game.hasPlayer(current => get.distance(player, current) > 1);
        },
        filterx(event, player) {
            const info = get.info(event.card);
            if (!event.targets?.length || info.multitarget || info.allowMultiple === false) {
                return false;
            }
            return game.hasPlayer(current => {
                return lib.filter.targetEnabled2(event.card, player, current) && !event.targets.includes(current);
            });
        },
        forced: true,
        async content(event, trigger, player) {
            const str = get.translation(trigger.card);
            const list = ["为" + str + "多选择一个目标", "　令" + str + "无视防具牌　", "　令" + str + "不可被抵消　", "令" + str + "造成伤害后摸牌"].map((item, i) => [i, item]);
            const next = player.chooseButton({
                createDialog: ["奔袭：请选择一至两项", [list.slice(0, 2), "tdnodes"], [list.slice(2, 4), "tdnodes"]],
                filterButton(button) {
                    return button.link !== 0 || get.event().bool1;
                },
                selectButton: [1, 2],
                forced: true,
                ai(button) {
                    const player = get.player();
                    const event = get.event().getTrigger();
                    switch (button.link) {
                        case 0: {
                            if (
                                game.hasPlayer(current => {
                                    return lib.filter.targetEnabled2(event.card, player, current) && !event.targets.includes(current) && get.effect(current, event.card, player, player) > 0;
                                })
                            ) {
                                return 1.6 + Math.random();
                            }
                            return 0;
                        }
                        case 1: {
                            if (
                                event.targets.filter(current => {
                                    const eff1 = get.effect(current, event.card, player, player);
                                    player._hbenxi_ai = true;
                                    const eff2 = get.effect(current, event.card, player, player);
                                    delete player._hbenxi_ai;
                                    return eff1 > eff2;
                                }).length
                            ) {
                                return 1.9 + Math.random();
                            }
                            return Math.random();
                        }
                        case 2: {
                            let num = 1.3;
                            if (
                                event.card.name === "sha" &&
                                event.targets.filter(current => {
                                    if (current.mayHaveShan(player, "use") && get.attitude(player, current) <= 0) {
                                        if (current.hasSkillTag("useShan", null, "use")) {
                                            num = 1.9;
                                        }
                                        return true;
                                    }
                                    return false;
                                }).length
                            ) {
                                return num + Math.random();
                            }
                            return 0.5 + Math.random();
                        }
                        case 3: {
                            return (get.tag(event.card, "damage") || 0) + Math.random();
                        }
                    }
                },
            });
            next.set("bool1", get.info("hbenxi").filterx(trigger, player));

            const { bool, links } = await next.forResult();
            if (!bool || !links?.length) {
                return;
            }
            for (const num of links.sort((a, b) => a - b)) {
                switch (num) {
                    case 0: {
                        const result2 = await player
                            .chooseTarget("请选择" + get.translation(trigger.card) + "的额外目标", true, (card, player, target) => {
                                const event = get.event().getTrigger();
                                if (event.targets.includes(target)) {
                                    return false;
                                }
                                return lib.filter.targetEnabled2(event.card, player, target) && lib.filter.targetInRange(event.card, player, target);
                            })
                            .set("ai", target => {
                                const player = get.player();
                                const event = get.event().getTrigger();
                                return get.effect(target, event.card, player, player);
                            })
                            .forResult();
                        if (result2?.targets?.length) {
                            player.line(result2.targets);
                            trigger.targets.addArray(result2.targets);
                            game.log(result2.targets, "成为了", trigger.card, "的额外目标");
                        }
                        break;
                    }
                    case 2:
                        trigger.nowuxie = true;
                        trigger.customArgs.default.directHit2 = true;
                    // [falls through]
                    default:
                        player.addTempSkill("hbenxi_effect");
                        player.storage.hbenxi_effect[num - 1].add(trigger.card);
                        break;
                }
            }
        },
        ai: {
            unequip_ai: true,
            directHit_ai: true,
            skillTagFilter(player, tag, arg) {
                if (_status.currentPhase !== player || game.hasPlayer(current => get.distance(player, current) > 1)) {
                    return false;
                }
                if (tag === "directHit_ai") {
                    return arg.card.name === "sha";
                }
                if (!arg || !arg.card || (arg.card.name != "sha" && arg.card.name !== "chuqibuyi")) {
                    return false;
                }
                var card = arg.target.getEquip(2);
                if (card && card.name.indexOf("bagua") != -1) {
                    return true;
                }
                if (player._hbenxi_ai) {
                    return false;
                }
            },
        },
        group: "hbenxi_summer",
        subSkill: {
            effect: {
                charlotte: true,
                init(player, skill) {
                    if (!player.storage[skill]) {
                        player.storage[skill] = [[], [], []];
                    }
                },
                audio: "benxi",
                trigger: { global: "damageSource" },
                filter(event, player) {
                    return event.card && player.storage.hbenxi_effect[2].includes(event.card);
                },
                forced: true,
                async content(event, trigger, player) {
                    await player.draw();
                },
                ai: {
                    unequip: true,
                    unequip_ai: true,
                    skillTagFilter(player, tag, arg) {
                        return player.storage.hbenxi_effect[0].includes(arg?.card);
                    },
                },
                mod: {
                    wuxieRespondable(card, player) {
                        if (player.storage.hbenxi_effect[1].includes(card)) {
                            return false;
                        }
                    },
                },
            },
            summer: {
                //audio: "benxi",
                trigger: { player: "useCard" },
                filter(event, player) {
                    return player === _status.currentPhase;
                },
                forced: true,
                popup: false,
                async content(event, trigger, player) {
                    player.addTempSkill("hbenxi_dist");
                    player.addMark("hbenxi_dist", 1, false);
                },
            },
            dist: {
                charlotte: true,
                onremove: true,
                mod: {
                    globalFrom(from, to, distance) {
                        return distance - from.countMark("hbenxi_dist");
                    },
                },
                intro: { content: "距离与其他角色的距离-#" },
            },
        },
    },
            "h_qieting":{
                audio:"ext:hh_将4:2",
                trigger:{
                    global:"phaseEnd",
                },
                direct:true,
                filter:function(event,player){
                    var target=event.player;
                    if(player==target) return false;
                    if(!target.getHistory('sourceDamage').length){
                        var cards=target.getCards('e');
                        for(var i of cards){
                            if(player.isEmpty(get.subtype(i))) return true;
                        }
                    }
                    return target.getHistory('useCard',function(evt){
                        return evt.targets&&evt.targets.filter(function(i){
                            return i!=target;
                        }).length>0;
                    }).length==0;
                },
                frequent:true,
                content:function(){
                    'step 0'
                    var target=trigger.player;
                    event.target=target;
                    event.logged=false;
                    var list=[];
                    if(!target.getHistory('sourceDamage').length){
                        var cards=target.getCards('e');
                        for(var i of cards){
                            if(player.isEmpty(get.subtype(i))) list.push(i);
                        }
                    }
                    if(list.length){
                        player.choosePlayerCard(target,'e',get.prompt('h_qieting',target)).set('list',list).set('filterButton',function(button){
                            return _status.event.list.contains(button.link);
                        }).set('ai',function(button){
                            var evt=_status.event,val=get.value(button.link);
                            if(evt.target.hasSkillTag('noe')) val-=4;
                            if((evt.att>0)==(val>0)) return 0;
                            return get.effect(evt.player,button.link,evt.player,evt.player);
                        }).set('att',get.attitude(player,target));
                    }
                    else event.goto(2);
                    'step 1'
                    if(result.bool){
                        player.logSkill('h_qieting',target);
                        event.logged=true;
                        var card=result.links[0];
                        target.$give(card,player,false);
                        game.delay(0.5);
                        player.equip(card);
                    }
                    if(target.getHistory('useCard',function(evt){
                        return evt.targets&&evt.targets.filter(function(i){
                            return i!=target;
                        }).length>0;
                    }).length!=0) event.finish();
                    'step 2'
                    player.chooseBool('是否发动【窃听】摸一张牌？').set('frequentSkill','h_qieting');
                    'step 3'
                    if(result.bool){
                        if(!event.logged) player.logSkill('h_qieting',target);
                        player.draw();
                    }
                },
            },
            "h_xianzhou":{
                audio:"ext:hh_将4:2",
                enable:"phaseUse",
                limited:true,
                skillAnimation:true,
                animationColor:"gray",
                filter:function(event,player){
                    return player.countCards('e')>0;
                },
                filterCard:true,
                position:"e",
                selectCard:-1,
                filterTarget:function(card,player,target){
                return player!=target;
            },
                discard:false,
                lose:false,
                delay:false,
                content:function(){
                    'step 0'
                    player.awakenSkill('h_xianzhou');
                    target.gain(cards,player,'give');
                    player.recover(cards.length)
                    'step 1'
                    var list=game.filterPlayer(function(current){
                        return target.inRange(current);
                    });
                    if(list.length){
                        var max=Math.min(list.length,cards.length);
                        target.chooseTarget(true,[1,max],'对至多'+get.cnNumber(max)+'名范围内的角色各造成1点伤害',function(card,player,target){
                            return _status.event.list.contains(target);
                        }).set('list',list).set('ai',function(target){
                            var player=_status.event.player;
                            return get.damageEffect(target,player,player);
                        });
                    }
                    else event.finish();
                    'step 2'
                    if(result.bool){
                        var targets=result.targets.sortBySeat();
                        player.line(targets,'green');
                        for(var i of targets) i.damage('nocard');
                    }
                },
                ai:{
                    order:1,
                    result:{
                        target:1,
                        player:function(player){
                            var bool=true,players=game.filterPlayer();
                            for(var i=0;i<players.length;i++){
                                if(players[i]!=player&&get.attitude(player,players[i])>2&&get.attitude(players[i],player)>2){
                                    bool=false;break;
                                }
                            }
                            if(bool) return -10;
                            if(player.hp==1) return 1;
                            if(game.phaseNumber<game.players.length) return -10;
                            if(player.countCards('e')+player.hp<=player.maxHp) return 1;
                            return -10;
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
            "h_shenxing":{
                audio:"ext:hh_将4:2",
                enable:"phaseUse",
                filter:function(event,player){
                    return (player.getStat('skill').h_shenxing||0)<player.hp&&player.countCards('he')>1;
                },
                selectCard:2,
                position:"he",
                check:function(card){
                    if(!ui.selected.cards.length||get.color(card)!=get.color(ui.selected.cards[0])) return 6.5-get.value(card);
                    return 6.5-get.value(card)-get.value(ui.selected.cards[0]);
                },
                filterCard:true,
                content:function(){
                    player.draw(get.color(cards)=='none'?2:1);
                },
                ai:{
                    order:1,
                    result:{
                        player:1,
                    },
                },
            },
            h_bingyi: {
        audio: 2,
        trigger: {
            player: "loseAfter",
            global: "loseAsyncAfter",
        },
        filter: function (event, player) {
            return event.type == "discard" && event.getl(player).cards2.length > 0 && player.countCards("h") > 0 && !player.hasSkill("h_bingyi_blocker", null, null, false);
        },
        prompt2: function (event, player) {
            var str = "展示所有手牌，然后",
                hs = player.getCards("h");
            var color = get.color(hs);
            if (color == "none") return str + "无事发生";
            str += "令至多" + get.cnNumber(hs.length) + "名其他角色和自己各摸一张牌";
            return str;
        },
        check: function (event, player) {
            var color = get.color(player.getCards("h"));
            return color != "none";
        },
        content: function () {
            "step 0";
            player.addTempSkill("h_bingyi_blocker", ["phaseZhunbeiAfter", "phaseJudgeAfter", "phaseDrawAfter", "phaseUseAfter", "phaseDiscardAfter", "phaseJieshuAfter"]);
            player.showHandcards(get.translation(player) + "发动了【秉壹】");
            if (get.color(player.getCards("h")) == "none") event.finish();
            "step 1";
            var num = player.countCards("h");
            player.chooseTarget([1, num], "令至多" + get.cnNumber(num) + "名角色也各摸一张牌", lib.filter.notMe).set("ai", function (target) {
                var player = _status.event.player;
                var att = get.attitude(player, target) / Math.sqrt(1 + target.countCards("h"));
                if (target.hasSkillTag("nogain")) att /= 10;
                return att;
            });
            "step 2";
            var targets = [player];
            if (result.bool) {
                targets.addArray(result.targets);
                player.line(targets, "green");
                game.asyncDraw(targets.sortBySeat());
            } else {
                player.draw();
                event.finish();
            }
            "step 3";
            game.delayx();
        },
        subSkill: { blocker: { charlotte: true } },
    },
        },
        translate:{
            "h_zhongyong":"忠勇",
            "h_zhongyong_info":"一回合限一次，当一名角色于出牌阶段内使用的【杀】被目标角色使用的【闪】抵消时，你可以将此【闪】交给除该角色外的一名角色。若获得此【闪】的角色不是你，获得此【闪】的角色可以对相同的目标再使用一张【杀】。",
            "h_pindi":"品第",
            "h_pindi_info":"出牌阶段，你可以弃置一张牌并选择一名其他角色（不能弃置相同类型牌且不能指定相同的角色），然后令其执行一项：摸X张牌；弃置X张牌（X为本回合此技能发动次数）。若其已受伤，你横置。",
            "h_faen":"法恩",
            "h_faen_info":"当一名角色翻面或横置后，你可以令其摸X+1张牌。（X为你已损失的体力值）",
            "h_sidi":"司敌",
            "h_sidi2":"司敌",
            "h_sidi_info":"其他角色出牌阶段开始时，你可以弃置一张与你装备区里的牌颜色相同的非基本牌，然后该角色于此阶段内不能使用和打出与此牌颜色相同的牌。此阶段结束时，若其此阶段没有使用【杀】，视为你对其使用了【杀】，若其此阶段没有使用锦囊牌，你摸两张牌。",
            "h_shibei":"矢北",
            "h_shibei_info":"锁定技，当你受到伤害后：若此伤害是你本回合第一次受到的伤害，则你回复1点体力；否则你失去1点体力。",
            "h_jianying":"渐营",
            "h_jianying_info":"当你于出牌阶段内使用与此阶段你使用的上一张牌点数或花色或类型相同的牌时，你可以摸一张牌",
            "h_chanhui":"谮毁",
            "h_chanhui2":"谮毁",
            "h_chanhui_info":"出牌阶段，当你使用【杀】或黑色普通锦囊牌指定唯一目标时，你可令可以成为此牌目标（无距离限制）的另一名其他角色选择一项：交给你一张牌并成为此牌的使用者；或成为此牌的额外目标且你本回合内不能再次发动〖谮毁〗。",
            "h_jiaojin":"骄矜",
            "h_jiaojin_info":"当你成为男性角色使用的【杀】或普通锦囊牌的目标后，你可以弃置一张装备牌，令此牌对你无效并获得此牌对应的所有实体牌。",
            "h_shenduan":"慎断",
            "h_shenduan_info":"当你的黑色基本牌或装备牌因弃置而进入弃牌堆后，你可以将其当做【兵粮寸断】使用（无距离限制）。",
            "h_yonglve":"勇略",
            "h_yonglve_info":"其他角色的判定阶段开始时，你可以弃置其判定区里的一张牌。然后若该角色在你攻击范围内，视为你对其使用一张【杀】。若其在你攻击范围外，你摸一张牌。",
    hbenxi: "奔袭",
    hbenxi_info: "锁定技。①当你于回合内使用牌时，你本回合计算与其他角色的距离-1。②当你于回合内使用指定唯一目标【杀】或普通锦囊牌时，若你至场上所有其他角色的距离均不大于1，则你选择至多两项：1.为此牌额外指定一个目标；2.令此牌无视防具；3.令此牌不可被抵消；4.此牌造成伤害后，你摸一张牌。",
            "h_qieting":"窃听",
            "h_qieting_info":"其他角色的回合结束时，若其本回合内未造成过伤害，则你可将其装备区内的一张牌置于你的装备区内；若其本回合内未对其他角色使用过牌，则你可摸一张牌。",
            "h_xianzhou":"献州",
            "h_xianzhou_info":"限定技。出牌阶段，你可将装备区内的所有牌交给一名其他角色。你回复X点体力，然后对其攻击范围内的至多X名角色各造成1点伤害（X为你以此法给出的牌数）。",
            "h_shenxing":"慎行",
            "h_shenxing_info":"出牌阶段限X次（X为你的体力值），你可以弃置两张牌，然后摸一张牌。若这两张牌颜色不同，则改为摸两张牌。",
            h_bingyi: "秉壹",
    h_bingyi_info: "每阶段限一次。当你因弃置而失去牌后，你可以展示所有手牌。若这些牌的颜色均相同，则你可以与至多X名其他角色各摸一张牌（X为你的手牌数）。",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_chenqun.jpg","hh_jushou.jpg","h_caozhen.jpg","h_sunluban.jpg","h_wuyi.jpg","h_hanhaoshihuan.jpg","h_zhoucang.jpg","h_caifuren.jpg","h_guyong.jpg"],"card":[],"skill":[]}}})
