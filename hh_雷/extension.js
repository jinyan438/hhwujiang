game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_雷",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_chendao":["male","shu",4,["h_wanglie"],[]],
            "h_haozhao":["male","wei",4,["h_zhenggu"],[]],
            "h_lukang":["male","wu",4,["h_qianjie","h_jueyan","h_poshi"],[]],
            "h_zhugezhan":["male","shu",3,["h_zuilun","h_fuyin"],[]],
            "h_zhangxiu":["male","qun",4,["h_xiongluan","h_congjian"],[]],
            "h_zhoufei":["female","wu",3,["hliangyin","hkongsheng"],[]],
            "h_guanqiujian":["male","wei",4,["h_zhenrong","h_hongju"],[]],
        },
        translate:{
            "h_chendao":"陈到",
            "h_haozhao":"郝昭",
            "h_lukang":"陆抗",
            "h_zhugezhan":"诸葛瞻",
            "h_zhangxiu":"张绣",
            "h_zhoufei":"周妃",
            "h_guanqiujian":"毌丘俭",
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
            "h_wanglie":{
                mod:{
                    targetInRange:function (card,player,target,now){
                        if(game.online){
                            if(!player.countUsed()) return true;
                        }
                        else{
                            var evt=_status.event.getParent('phaseUse');
                            if(evt&&evt.name=='phaseUse'&&player.getHistory('useCard',function(evt2){
                                return evt2.getParent('phaseUse')==evt
                            }).length==0) return true;
                        }
                    },
                },
                audio:"ext:hh_雷:2",
                trigger:{
                    player:"useCard",
                },
                filter:function(event,player){
                    return player.isPhaseUsing()&&(event.card.name=='sha'||get.type(event.card)=='trick');
                },
                check:function(event,player){
                    if(['wuzhong','kaihua','dongzhuxianji'].contains(event.card.name)) return false;
                    player._wanglie_temp=true;
                    var eff=0;
                    for(var i of event.targets){
                        eff+=get.effect(i,event.card,player,player);
                    }
                    delete player._wanglie_temp;
                    if(eff<0) return true;
                    if(!player.countCards('h',function(card){
                        return player.hasValueTarget(card,null,true);
                    })) return true;
                    if(get.tag(event.card,'damage')&&!player.needsToDiscard()&&!player.countCards('h',function(card){
                        return get.tag(card,'damage')&&player.hasValueTarget(card,null,true);
                    })) return true;
                    return false;
                },
                content:function(){
                    trigger.nowuxie=true;
                    trigger.directHit.addArray(game.players);
                    player.addTempSkill('h_wanglie2');
                },
                ai:{
                    pretao:true,
                    "directHit_ai":true,
                    skillTagFilter:function(player,tag,arg){
                        if(tag=='pretao') return true;
                        if(player._wanglie_temp) return false;
                        player._wanglie_temp=true;
                        var bool=function(){
                            if(['wuzhong','kaihua','dongzhuxianji'].contains(arg.card.name)) return false;
                            if(get.attitude(player,arg.target)>0||!player.isPhaseUsing()) return false;
                            var cards=player.getCards('h',function(card){
                                return card!=arg.card&&(!arg.card.cards||!arg.card.cards.contains(card));
                            });
                            var sha=player.getCardUsable('sha');
                            if(arg.card.name=='sha') sha--;
                            cards=cards.filter(function(card){
                                if(card.name=='sha'&&sha<=0) return false;
                                return player.hasValueTarget(card,null,true);
                            });
                            if(!cards.length) return true;
                            if(!get.tag(arg.card,'damage')) return false;
                            if(!player.needsToDiscard()&&!cards.filter(function(card){
                                return get.tag(card,'damage');
                            }).length) return true;
                            return false;
                        }();
                        delete player._wanglie_temp;
                        return bool;
                    },
                },
            },
            "h_wanglie2":{
                mod:{
                    cardEnabled:function(card,player){
                        return false;
                    },
                },
            },
            "h_zhenggu":{
                audio:"ext:hh_雷:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                direct:true,
                content:function(){
                    "step 0"
                    player.chooseTarget(get.prompt2('h_zhenggu'),function(card,player,target){
                        //if(target.storage.h_zhenggu_mark&&target.storage.h_zhenggu_mark.contains(player)) return false;
                        return target!=player;
                    }).set('ai',function(target){
                        var player=_status.event.player;
                        //if(target.storage.h_zhenggu_mark&&target.storage.h_zhenggu_mark.contains(player)) return 0;
                        var num=(Math.min(5,player.countCards('h'))-target.countCards('h'));
                        var att=get.attitude(player,target);
                        return num*att;
                    });
                    "step 1"
                    if(result.bool){
                        var target=result.targets[0];
                        player.logSkill('h_zhenggu',target);
                        player.addSkill("h_zhenggu2");
                        target.addSkill("h_zhenggu_mark");
                        target.storage.h_zhenggu_mark.push(player);
                        target.markSkill("h_zhenggu_mark");
                        lib.skill.h_zhenggu.sync(player,target);
                    }
                },
                sync:function(player,target){
                    var num=player.countCards('h');
                    var num2=target.countCards('h');
                    if(num<num2){
                        target.chooseToDiscard(num2-num,true,'h');
                    }
                    else target.drawTo(Math.min(5,num));
                },
            },
            "h_zhenggu2":{
                audio:"h_zhenggu",
                trigger:{
                    global:"phaseEnd",
                },
                forced:true,
                charlotte:true,
                logTarget:"player",
                filter:function(event,player){
                    return event.player.storage.h_zhenggu_mark&&event.player.storage.h_zhenggu_mark.contains(player);
                },
                content:function(){
                    while(trigger.player.storage.h_zhenggu_mark.contains(player)){
                        trigger.player.storage.h_zhenggu_mark.remove(player);
                    }
                    if(trigger.player.storage.h_zhenggu_mark.length==0) trigger.player.unmarkSkill('h_zhenggu_mark');
                    lib.skill.h_zhenggu.sync(player,trigger.player);
                },
            },
            "h_zhenggu_mark":{
                init:function(player,skill){
                    if(!player.storage[skill]) player.storage[skill]=[];
                },
                marktext:"镇",
                intro:{
                    name:"镇骨",
                    content:"已成为$〖镇骨〗的目标",
                },
            },
            "h_qianjie":{
                group:["h_qianjie_1","h_qianjie_2","h_qianjie_3"],
                locked:true,
                audio:"ext:hh_雷:2",
                ai:{
                    effect:{
                        target:function(card){
                            if(card.name=='tiesuo') return 'zeroplayertarget';
                        },
                    },
                },
                subSkill:{
                    "1":{
                        audio:"h_qianjie",
                        trigger:{
                            player:"linkBegin",
                        },
                        forced:true,
                        content:function(){
                            trigger.cancel();
                        },
                        sub:true,
                    },
                    "2":{
                        mod:{
                            targetEnabled:function(card,player,target){
                                if(get.type(card)=='delay') return false;
                            },
                        },
                        sub:true,
                    },
                    "3":{
                        ai:{
                            noCompareTarget:true,
                        },
                        sub:true,
                    },
                },
            },
            "h_jueyan":{
                audio:"ext:hh_雷:2",
                enable:"phaseUse",
                usable:1,
                filter:function(event,player){
                    return player.storage.disableEquip!=undefined&&player.storage.disableEquip.length<5;
                },
                content:function(){
                    'step 0'
                    player.chooseToDisable(true).set('ai',function(event,player,list){
                        if(list.contains('equip2')) return 'equip2';
                        if(list.contains('equip1')&&player.countCards('h',{name:'sha'})>2) return 'equip1';
                        if(list.contains('equip5')&&player.countCards('h')<4) return 'equip5';
                    });
                    'step 1'
                    if(result.control=='equip1'){
                        player.addTempSkill('h_jueyan1',{player:'phaseAfter'});
                    };
                    if(result.control=='equip2'){
                        player.draw(3);
                        player.addTempSkill('h_jueyan3',{player:'phaseAfter'});
                    };
                    if(result.control=='equip6'){
                        player.addTempSkill('h_jueyan2',{player:'phaseAfter'});
                    };
                    if(result.control=='equip5'){
                        player.addTempSkill('h_lianying',{player:'phaseAfter'});
                    };
                },
                ai:{
                    order:13,
                    result:{
                        player:function(player){
                            if(!player.isDisabled('equip2')) return 1;
                            if(!player.isDisabled('equip1')&&player.countCards('h',{name:'sha'})>2) return 1;
                            if(!player.isDisabled('equip5')&&player.countCards('h')<4) return 1;
                            return -1;
                        },
                    },
                },
            },
            "h_jueyan1":{
                mod:{
                    cardUsable:function (card,player,num){
                        if(card.name=='sha') return num+3;
                    },
                },
                mark:true,
                marktext:"决",
                intro:{
                    name:"决堰 - 武器",
                    content:"本回合内可以多使用三张【杀】",
                },
            },
            "h_jueyan2":{
                mod:{
                    targetInRange:function (card,player,target,now){
                        return true;
                    },
                },
                mark:true,
                marktext:"决",
                intro:{
                    name:"决堰 - 坐骑",
                    content:"本回合内使用牌没有距离限制",
                },
            },
            "h_jueyan3":{
                mod:{
                    maxHandcard:function (player,num){
                        return num+3;
                    },
                },
                mark:true,
                marktext:"决",
                intro:{
                    name:"决堰 - 防具",
                    content:"本回合内手牌上限+3",
                },
            },
            "h_poshi":{
                audio:"ext:hh_雷:2",
                skillAnimation:true,
                animationColor:"wood",
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                forced:true,
                unique:true,
                juexingji:true,
                derivation:["h_huairou"],
                init:function(player){
                    player.storage.h_poshi=false;
                },
                filter:function(event,player){
                    return !player.storage.h_poshi&&((player.storage.disableEquip!=undefined&&player.storage.disableEquip.length==5)||player.hp==1);
                },
                content:function(){
                    "step 0"
                    player.storage.h_poshi=true;
                    player.loseMaxHp();
                    "step 1"
                    var num=player.maxHp-player.countCards('h');
                    if(num>0) player.draw(num);
                    player.addSkill('h_huairou');
                },
            },
            "h_huairou":{
                audio:"ext:hh_雷:2",
                enable:"phaseUse",
                position:"he",
                filter:function (event,player){
                    return player.countCards('he',{type:'equip'})>0;
                },
                filterCard:function (card){
                    return get.type(card)=='equip';
                },
                check:function (card){
                    if(_status.event.player.isDisabled(get.subtype(card))) return 5;
                    return 3-get.value(card);
                },
                content:function (){
                    player.draw();
                    player.chooseToEnable(); 
                },
                discard:false,
                visible:true,
                loseTo:"discardPile",
                prompt:"将一张装备牌置入弃牌堆并摸一张牌",
                delay:0.5,
                prepare:function (cards,player){
                    player.$throw(cards,1000);
                    game.log(player,'将',cards,'置入了弃牌堆');
                },
                ai:{
                    order:10,
                    result:{
                        player:1,
                    },
                },
            },
            "h_zuilun":{
                audio:"ext:hh_雷:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                check:function (event,player){
                    var num=0;
                    if(player.getHistory('lose',function(evt){
                        return evt.type=='discard';
                    }).length) num++;
                    if(!player.isMinHandcard()) num++;
                    if(!player.getStat('damage')) num++;
                    if(num==3) return player.hp>=2;
                    return true;
                },
                prompt:function (event,player){
                    var num=3;
                    if(player.getHistory('lose',function(evt){
                        return evt.type=='discard';
                    }).length) num--;
                    if(!player.isMinHandcard()) num--;
                    if(!player.getStat('damage')) num--;
                    return get.prompt('h_zuilun')+'（可获得'+get.cnNumber(num)+'张牌）'
                },
                content:function (){
                    'step 0'
                    event.num=0;
                    event.cards=get.cards(3);
                    if(player.getHistory('lose',function(evt){
                        return evt.type=='discard';
                    }).length) event.num++;
                    if(!player.isMinHandcard()) event.num++;
                    if(!player.getStat('damage')) event.num++;
                    'step 1'
                    if(event.num==0){
                        player.gain(event.cards,'draw');
                        event.finish();
                    }else{
                        var prompt;
                        if(event.num==3) prompt="罪论：请按顺序将卡牌置于牌堆顶（先选择的在上）";
                        else prompt="罪论：请按顺序将"+get.cnNumber(event.num)+"张卡牌置于牌堆顶（先选择的在上），然后获得其余的牌。";
                        player.chooseCardButton(event.num,true,event.cards,prompt).set('ai',function(button){
                            var player=_status.event.player;
                            var next=player.getNext();
                            var att=get.attitude(player,next);
                            var card=button.link;
                            var judge=next.getCards('j')[ui.selected.buttons.length];
                            if(judge){
                                return get.judge(judge)(card)*att;
                            }
                            return next.getUseValue(card)*att;
                        });
                    }
                    'step 2'
                    if(result.bool){
                        var list=result.links.slice(0);
                        var num=list.length-1;
                        for(var i=0;i<list.length;i++){
                            event.cards.remove(list[num-i]);
                            ui.cardPile.insertBefore(list[num-i],ui.cardPile.firstChild);
                        }
                    }
                    'step 3'
                    game.updateRoundNumber();
                    if(event.cards.length){
                        player.gain(event.cards,'draw');
                        event.finish();
                    }
                    else{
                        player.chooseTarget('请选择一名角色，与其一同失去1点体力',true,function(card,player,target){
                            return target!=player;
                        }).ai=function(target){
                            return -get.attitude(_status.event.player,target);
                        };
                    }
                    'step 4'
                    player.line(result.targets[0],'fire');
                    player.loseHp();
                    result.targets[0].loseHp();
                },
            },
            "h_fuyin":{
                trigger:{
                    target:"useCardToTargeted",
                },
                forced:true,
                audio:"ext:hh_雷:2",
                filter:function (event,player){
                    if(event.player.countCards('h')<player.countCards('h')) return false;
                    if(event.card.name!='sha'&&event.card.name!='juedou') return false;
                    return !game.hasPlayer2(function(current){
                        return current.getHistory('useCard',function(evt){
                            return evt!=event.getParent()&&evt.card&&['sha','juedou'].contains(evt.card.name)&&evt.targets.contains(player);
                        }).length>0;
                    });
                },
                content:function (){
                    trigger.getParent().excluded.add(player);
                },
            },
            "h_xiongluan":{
                audio:"ext:hh_雷:2",
                unique:true,
                enable:"phaseUse",
                mark:true,
                skillAnimation:true,
                animationColor:"gray",
                limited:true,
                init:function(player){
                    player.storage.h_xiongluan=false;
                },
                filter:function(event,player){
                    if(player.storage.h_xiongluan) return false;
                    return true;
                },
                filterTarget:function(card,player,target){
                    return target!=player;
                },
                content:function(){
                    player.awakenSkill('h_xiongluan');
                    player.storage.h_xiongluan=true;
                    player.disableEquip('equip1');
                    player.disableEquip('equip2');
                    player.disableEquip('equip3');
                    player.disableEquip('equip4');
                    player.disableEquip('equip5');
                    player.disableJudge();
                    player.addTempSkill('h_xiongluan1');
                    player.storage.h_xiongluan1=target;
                    target.addSkill('h_xiongluan2');
                    target.markSkillCharacter('h_xiongluan1',player,'雄乱','无法使用或打出任何手牌');
                },
                ai:{
                    order:13,
                    result:{
                        target:function(player,target){
                            if(target.getEquip('bagua')||target.getEquip('rewrite_bagua')) return 0;
                            var hs=player.countCards('h',function(card){
                                return ['sha','juedou'].contains(card.name)&&get.effect(target,card,player,player)!=0;
                            });
                            var ts=target.hp;
                            if(hs>=ts&&ts>1) return -1;
                            return 0;
                        },
                    },
                },
                intro:{
                    content:"limited",
                },
            },
            "h_xiongluan1":{
                onremove:function(player){
                    player.storage.h_xiongluan1.removeSkill('h_xiongluan2');
                    player.storage.h_xiongluan1.unmarkSkill('h_xiongluan1');
                    delete player.storage.h_xiongluan1;
                },
                mod:{
                    targetInRange:function (card,player,target){
                        if(target.hasSkill('h_xiongluan2')){
                            return true;
                        }
                    },
                    cardUsableTarget:function(card,player,target){
                        if(target.hasSkill('h_xiongluan2')) return true;
                    },
                },
            },
            "h_xiongluan2":{
                mod:{
                    "cardEnabled2":function(card,player){
                        if(get.position(card)=='h') return false;
                    },
                },
                ai:{
                    effect:{
                        target:function(card,player,target){
                            if(get.tag(card,'damage')) return [0,-999999];
                        },
                    },
                },
            },
            "h_congjian":{
                audio:"ext:hh_雷:2",
                trigger:{
                    target:"useCardToTargeted",
                },
                direct:true,
                filter:function (event,player){
                    return get.type(event.card)=='trick'&&event.targets.length>1&&player.countCards('he')>0;
                },
                content:function(){
                    'step 0'
                    player.chooseCardTarget({
                        filterCard:true,
                        selectCard:1,
                        position:'he',
                        filterTarget:function(card,player,target){
                            return player!=target&&_status.event.targets.contains(target);
                        },
                        ai1:function(card){
                            if(card.name=='du') return 20;
                            if(_status.event.player.storage.h_xiongluan&&get.type(card)=="equip") return 15;
                            return 6-get.value(card);
                        },
                        ai2:function(target){
                            var att=get.attitude(_status.event.player,target);
                            if(ui.selected.cards.length&&ui.selected.cards[0].name=='du'){
                                if(target.hasSkillTag('nodu')) return 0.1;
                                return 1-att;
                            }
                            return att-3;
                        },
                        prompt:get.prompt2('h_congjian'),
                        targets:trigger.targets,
                    });
                    'step 1'
                    if(result.bool){
                        event.target=result.targets[0];
                        player.line(event.target);
                        player.logSkill('h_congjian');
                        event.target.gain(result.cards[0],player,'give');
                        var num=1;
                        if(get.type(result.cards[0])=='equip') num=2;
                        player.draw(num);
                    };
                },
            },
            hliangyin: {
        audio: 2,
        trigger: {
            global: ["loseAfter", "addToExpansionAfter", "cardsGotoSpecialAfter", "loseAsyncAfter"],
        },
        filter(event, player, name) {
            if (event.name == "lose" || event.name == "loseAsync") return event.getlx !== false && event.toStorage == true;
            if (event.name == "cardsGotoSpecial") return !event.notrigger;
            return true;
        },
        usable: 1,
        async cost(event, trigger, player) {
            event.result = await player
                .chooseTarget(get.prompt("hliangyin"), "选择一名其他角色，你与其各摸一张牌", lib.filter.notMe)
                .set("ai", function (target) {
                    const player = _status.event.player,
                        num = player.getExpansions("hkongsheng").length - 1;
                    const att = get.attitude(player, target);
                    if (att <= 0) return 0;
                    if (target.countCards("h") == num && target.isDamaged() && get.recoverEffect(target, player, player) > 0) return 3 * att;
                    return att;
                })
                .forResult();
        },
        async content(event, trigger, player) {
            const target = event.targets[0];
            await game.asyncDraw([player, target].sortBySeat());
            await game.asyncDelayx();
            let num = player.getExpansions("hkongsheng").length;
            let check = player => {
                if (!player.isIn() || player.isHealthy()) return false;
                return player.countCards("h") == num;
            };
            if (check(player) || check(target)) {
                const choiceList = ["令自己回复1点体力", "令" + get.translation(target) + "回复1点体力"];
                const choices = [];
                if (check(player)) choices.push("选项一");
                else choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
                if (check(target)) choices.push("选项二");
                else choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
                choices.push("cancel2");
                const {
                    result: { control },
                } = await player
                    .chooseControl(choices)
                    .set("choiceList", choiceList)
                    .set("prompt", "良姻：是否令一名角色回复体力？")
                    .set("ai", function () {
                        const player = _status.event.player,
                            target = _status.event.getParent().target;
                        let list = _status.event.controls.slice(0),
                            eff1 = 0,
                            eff2 = 0;
                        if (list.includes("选项一")) eff1 = get.recoverEffect(player, player, player);
                        if (list.includes("选项二")) eff2 = get.recoverEffect(target, player, player);
                        if (eff1 > Math.max(0, eff2)) return "选项一";
                        if (eff2 > 0) return "选项二";
                        return "cancel2";
                    });
                if (control == "选项一") await player.recover();
                else if (control == "选项二") await target.recover();
            }
        },
        group: "hliangyin_gain",
        subSkill: {
            gain: {
                audio: "liangyin",
                trigger: {
                    global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
                },
                filter(event, player) {
                    return game.hasPlayer(function (current) {
                        const evt = event.getl(current);
                        return evt && (evt.xs.length > 0 || evt.ss.length > 0);
                    });
                },
                usable: 1,
                async cost(event, trigger, player) {
                    if (!player.countCards("he") || !game.hasPlayer(current => current != player && current.countCards("he") > 0)) return;
                    event.result = await player
                        .chooseCardTarget({
                            prompt: get.prompt("hliangyin"),
                            prompt2: "弃置一张牌，并令一名其他角色也弃置一张牌",
                            position: "he",
                            filterCard: lib.filter.cardDiscardable,
                            filterTarget(card, player, target) {
                                return target != player && target.countCards("he") > 0;
                            },
                            ai1(card) {
                                let player = _status.event.player;
                                if (_status.event.me) {
                                    if (get.position(card) === _status.event.me) return 12 - player.hp - get.value(card);
                                    return 0;
                                }
                                return 5 - get.value(card);
                            },
                            ai2(target) {
                                let player = _status.event.player,
                                    att = get.attitude(player, target);
                                if (att > 0 && (_status.event.me || target.isHealthy())) return -att;
                                if (
                                    att > 0 &&
                                    (target.countCards("he") > target.hp ||
                                        target.hasCard(function (card) {
                                            return get.value(card, target) <= 0;
                                        }, "e"))
                                )
                                    return att;
                                return -att;
                            },
                            me: (() => {
                                if (player.isHealthy() || get.recoverEffect(player, player, _status.event.player) <= 0) return false;
                                let ph = player.countCards("h"),
                                    num = player.getExpansions("hkongsheng").length;
                                if (ph === num) {
                                    if (player.hasSkillTag("noh")) return "h";
                                    return "e";
                                }
                                if (ph - 1 === num) return "h";
                                return false;
                            })(),
                        })
                        .forResult();
                },
                async content(event, trigger, player) {
                    const target = event.targets[0];
                    await player.discard(event.cards);
                    await target.chooseToDiscard("he", true);
                    await game.asyncDelayx();
                    const num = player.getExpansions("hkongsheng").length;
                    const check = player => {
                        if (!player.isIn() || player.isHealthy()) return false;
                        return player.countCards("h") == num;
                    };
                    if (check(player) || check(target)) {
                        const choiceList = ["令自己回复1点体力", "令" + get.translation(target) + "回复1点体力"];
                        const choices = [];
                        if (check(player)) choices.push("选项一");
                        else choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
                        if (check(target)) choices.push("选项二");
                        else choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
                        choices.push("cancel2");
                        const {
                            result: { control },
                        } = await player
                            .chooseControl(choices)
                            .set("choiceList", choiceList)
                            .set("prompt", "良姻：是否令一名角色回复体力？")
                            .set("ai", function () {
                                const player = _status.event.player,
                                    target = _status.event.getParent().target;
                                let list = _status.event.controls.slice(0),
                                    eff1 = 0,
                                    eff2 = 0;
                                if (list.includes("选项一")) eff1 = get.recoverEffect(player, player, player);
                                if (list.includes("选项二")) eff2 = get.recoverEffect(target, player, player);
                                if (eff1 > Math.max(0, eff2)) return "选项一";
                                if (eff2 > 0) return "选项二";
                                return "cancel2";
                            });
                        if (control == "选项一") await player.recover();
                        else if (control == "选项二") await target.recover();
                    }
                },
            },
        },
    },
    hkongsheng: {
        audio: 2,
        trigger: { player: "phaseZhunbeiBegin" },
        filter(event, player) {
            return player.countCards("he") > 0;
        },
        async cost(event, trigger, player) {
            event.result = await player
                .chooseCard("he", [1, player.countCards("he")], get.prompt("hkongsheng"), "将任意张牌作为“箜”置于武将牌上")
                .set("ai", function (card) {
                    const player = _status.event.player,
                        num = player.getExpansions("hkongsheng") + ui.selected.cards.length;
                    if (
                        ui.selected.cards.length > 0 &&
                        game.hasPlayer(function (current) {
                            if (current.isHealthy() || get.recoverEffect(current, player, player) <= 0) return false;
                            const num2 =
                                current.countCards("h", function (card) {
                                    if (current != player) return true;
                                    return !ui.selected.cards.includes(card);
                                }) + 1;
                            return num == num2;
                        })
                    )
                        return 0;
                    if (get.type(card, null, false) == "equip") {
                        for (const i of ui.selected.cards) {
                            if (get.type(i, null, false) == "equip") return 0;
                        }
                        return 5 - get.value(card);
                    }
                    if (!player.hasValueTarget(card)) return 1;
                    return 0;
                })
                .forResult();
        },
        async content(event, trigger, player) {
            const next = player.addToExpansion(event.cards, player, "give");
            next.gaintag.add("hkongsheng");
            await next;
        },
        onremove(player, skill) {
            const cards = player.getExpansions(skill);
            if (cards.length) player.loseToDiscardpile(cards);
        },
        intro: {
            content: "expansion",
            markcount: "expansion",
        },
        group: "hkongsheng_kessoku",
        subSkill: {
            kessoku: {
                trigger: { player: "phaseJieshuBegin" },
                forced: true,
                locked: false,
                filter(event, player) {
                    return (
                        player.getExpansions("hkongsheng").filter(function (card) {
                            return get.type(card, false) != "equip";
                        }).length > 0
                    );
                },
                async content(event, trigger, player) {
                    let cards = player.getExpansions("hkongsheng").filter(function (card) {
                        return get.type(card, false) != "equip";
                    });
                    if (cards.length) await player.gain(cards, "gain2");
                    cards = player.getExpansions("hkongsheng");
                    if (cards.length <= 0) return;
                    const { result } = await player.chooseTarget(true, "令一名角色使用以下装备牌", get.translation(cards)).set("ai", function (target) {
                        const player = _status.event.player;
                        return get.effect(target, { name: "losehp" }, player, player);
                    });
                    const target = result.targets[0];
                    player.line(target, "green");
                    while (true) {
                        const cards = player.getExpansions("hkongsheng").filter(function (i) {
                            return target.hasUseTarget(i);
                        });
                        if (cards.length) {
                            let card = cards[0];
                            if (cards.length > 1) {
                                const { result } = await target.chooseButton(true, ["选择要使用的装备牌", cards]).set("ai", function (button) {
                                    return get.order(button.link);
                                });
                                if (!result.bool) break;
                                card = result.links[0];
                            }
                            await target.chooseUseTarget(card, true);
                        } else break;
                    }
                    await target.loseHp();
                },
            },
        },
    },
            "h_zhenrong":{
                init:function (player,skill){
                    if(!player.storage[skill]) player.storage.h_zhenrong=[];
                },
                marktext:"荣",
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
                mark:true,
                audio:"ext:hh_雷:2",
                trigger:{
                    source:"damageSource",
                },
                filter:function(event,player){
                    return event.player!=player&&event.player.countCards('h')>player.countCards('h');
                },
                direct:true,
                content:function (){
                    'step 0'
                    player.choosePlayerCard('hej',get.prompt('h_zhenrong'),trigger.player).set('ai',function(button){
                        return -get.attitude(player,trigger.player)+1;
                    });
                    'step 1'
                    if(result&&result.links&&result.links.length){
                        player.line(player,trigger.player);
                        player.logSkill('h_zhenrong');
                        player.storage.h_zhenrong.push(result.links[0]);
                        player.syncStorage('h_zhenrong');
                        trigger.player.lose(result.links[0],ui.special,'toStorage');
                        trigger.player.$give(result.links,player);
                        game.log(player,'将',result.links[0],'置于其武将牌上');
                    };
                },
            },
            "h_hongju":{
                skillAnimation:true,
                animationColor:"thunder",
                audio:"ext:hh_雷:2",
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                forced:true,
                unique:true,
                juexingji:true,
                derivation:["h_qingce"],
                init:function(player){
                    player.storage.h_hongju=false;
                },
                filter:function(event,player){
                    return !player.storage.h_hongju&&player.storage.h_zhenrong&&player.storage.h_zhenrong.length>=3&&game.dead.length>0;
                },
                content:function(){
                    'step 0'
                    player.awakenSkill('h_hongju'),
                    player.storage.h_hongju=true;
                    var num=player.storage.h_zhenrong.length;
                    if(num>player.countCards('h')) num=player.countCards('h');
                    player.chooseCard('h',[1,num],'请选择需要替换“荣”的手牌').set('ai',function(card){
                        return 5-get.value(card);
                    }).set('promptx',[player.storage.drlt_zhengrong]);
                    'step 1'
                    if(result.bool){
                        event.cards=result.cards;
                        player.chooseCardButton(player.storage.h_zhenrong,result.cards.length,'请选择需要替换的“荣”',true).ai=function(button){
                            return 6-get.value(button.link);
                        };
                    }else{
                        player.addSkill('h_qingce');
                        player.loseMaxHp();
                        event.finish();
                    };
                    'step 2'
                    if(result.bool){
                        var cards=result.links;
                        for(var i=0;i<event.cards.length;i++){
                            player.storage.h_zhenrong.push(event.cards[i]);
                        };
                        player.syncStorage('h_zhenrong');
                        player.lose(event.cards,ui.special,'toStorage');
                        game.log(player,'将',event.cards,'置于其武将牌上');
                        for(var i=0;i<cards.length;i++){
                            player.storage.h_zhenrong.remove(cards[i]);
                        };
                        player.syncStorage('h_zhenrong');
                        player.gain(cards,'gain2','fromStorage');
                    };
                    player.addSkill('h_qingce');
                    player.loseMaxHp();
                },
            },
            "h_qingce":{
                audio:"ext:hh_雷:2",
                enable:"phaseUse",
                filter:function(event,player){
                    return player.storage.h_zhenrong&&player.storage.h_zhenrong.length>0;
                },
                filterTarget:function(card,player,target){
                    return target.countDiscardableCards(player,'ej')>0;
                },
                content:function(){
                    'step 0'
                    player.chooseCardButton(player.storage.h_zhenrong,1,'请选择需要弃置的“荣”',true).ai=function(button){
                        return 6-get.value(button.link);
                    };
                    'step 1'
                    if(result.bool){
                        var cards=result.links;
                        for(var i=0;i<cards.length;i++){
                            player.storage.h_zhenrong.remove(cards[i]);
                        };
                        player.syncStorage('h_zhenrong');
                        player.$throw(cards);
                        player.discardPlayerCard(target,'ej',1,true);
                    };
                },
                ai:{
                    order:13,
                    result:{
                        target:function(player,target){
                            if(get.attitude(player,target)>0&&target.countCards('j')>0) return 1;
                            return -1;
                        },
                    },
                },
            },
        },
        translate:{
            "h_wanglie":"往烈",
            "h_wanglie_info":"出牌阶段，你使用的第一张牌无距离限制；当你于回合内使用牌时，你可以令此牌不能被响应，若如此做，本回合内你不能再使用牌",
            "h_zhenggu":"镇骨",
            "h_zhenggu2":"镇骨",
            "h_zhenggu_info":"结束阶段，你可以选择一名其他角色，你的回合结束后和该角色的下个回合结束时，其将手牌摸至或弃至X张。（X为你的手牌数且至多为5）",
            "h_qianjie":"谦节",
            "h_qianjie_info":"锁定技，当你横置时，取消之。你不能成为延时类锦囊的目标。你不能成为其他角色拼点的目标。",
            "h_jueyan":"决堰",
            "h_jueyan_info":"出牌阶段限一次，你可以废除一个装备栏，然后执行对应一项：武器栏，本回合内你可以多使用三张【杀】；防具栏，摸三张牌，本回合手牌上限+3；2个坐骑栏，本回合你使用的牌无距离限制；宝物栏，本回合获得技能【连营】",
            "h_poshi":"破势",
            "h_poshi_info":"觉醒技，准备阶段开始时，若你的装备栏均已被废除或体力值为1，则你减一点体力上限，将手牌摸至体力上限，获得技能“怀柔”",
            "h_huairou":"怀柔",
            "h_huairou_info":"出牌阶段，你可以重铸装备牌然后恢复一个装备栏",
            "h_zuilun":"罪论",
            "h_zuilun_info":"结束阶段，你可以观看牌堆顶三张牌，你每满足以下一项便保留一张，然后以任意顺序放回其余的牌：1.你于此回合内造成过伤害；2.你于此回合内未弃置过牌；3.手牌数为全场最少。若均不满足，你与一名其他角色失去一点体力。",
            "h_fuyin":"父荫",
            "h_fuyin_info":"锁定技，你每回合第一次成为【杀】或【决斗】的目标后，若你的手牌数小于等于该角色，此牌对你无效。",
            "h_xiongluan":"雄乱",
            "h_xiongluan_info":"限定技，出牌阶段，你可以废除你的判定区和装备区，然后指定一名其他角色。直到回合结束，你对其使用牌无距离和次数限制，其不能使用和打出手牌",
            "h_congjian":"从谏",
            "h_congjian_info":"当你成为锦囊牌的目标时，若此牌的目标数大于1，则你可以交给其中一名其他目标角色一张牌，然后摸一张牌，若你给出的是装备牌，改为摸两张牌",
           hliangyin: "良姻",
    hliangyin_info: "当有牌发生移动后，若此移动事件是本回合内你拥有〖良姻〗期间的首个有牌移出游戏/移入游戏的事件，则你可以选择一名其他角色。你与其各摸一张牌/弃置一张牌，然后你可以选择你或其中的一名手牌数为X的角色，该角色回复1点体力（X为你的“箜”数）。",
    hkongsheng: "箜声",
    hkongsheng_info: "①准备阶段开始时，你可以将任意张牌置于你的武将牌上，称为“箜”。②结束阶段开始时，若你有不为装备牌的“箜”，则你获得“箜”中的非装备牌，然后令一名角色依次使用“箜”中的装备牌并失去1点体力。",
            "h_kongsheng2":"箜声",
            "h_kongsheng2_info":"",
            "h_zhenrong":"徵荣",
            "h_zhenrong_info":"当你对其他角色造成伤害后，若其手牌比你多，你可以将其一张牌置于你的武将牌上，称为“荣”",
            "h_hongju":"鸿举",
            "h_hongju_info":"觉醒技，准备阶段，若“荣”的数量大于或等于3且场上有角色死亡，则你可以用任意张手牌替换等量的“荣”，然后扣减一点体力上限并获得技能“清侧”",
            "h_qingce":"清侧",
            "h_qingce_info":"出牌阶段，你可以移去一张“荣”，然后弃置一名角色装备区或判定区内的一张牌。",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_haozhao.jpg","h_chendao.jpg","h_lukang.jpg","h_zhugezhan.jpg","h_zhoufei.jpg","h_zhangxiu.jpg","h_guanqiujian.jpg"],"card":[],"skill":[]}}})