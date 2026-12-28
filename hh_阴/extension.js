game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_阴",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_xuyou":["male","qun",3,["h_chenglve","h_shicai","h_cunmu","hfenchao"],[]],
            "h_wangji":["male","wei",3,["h_qizhi","h_jinqu"],[]],
            "h_yanyan":["male","shu",4,["h_juzhan"],[]],
            "h_luji":["male","wu",3,["h_huaiju","h_yili","h_zhenglun"],[]],
            "h_sunliang":["male","wu",3,["h_zhizheng","h_kuizhu","h_lijun"],["zhu"]],
            "hy_luzhi":["male","qun",3,["h_mingren","h_zhenliang"],[]],
            "h_kuailiangkuaiyue":["male","wei",3,["h_jianxiang","h_shenshi"],[]],
            "h_wangping":["male","shu",4,["h_feijun","h_binglve"],[]],
        },
        translate:{
            "h_xuyou":"许攸",
            "h_wangji":"王基",
            "h_yanyan":"严颜",
            "h_luji":"陆绩",
            "h_sunliang":"孙亮",
            "hy_luzhi":"卢植",
            "h_kuailiangkuaiyue":"蒯良蒯越",
            "h_wangping":"王平",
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
            hfenchao: {
        audio: 2,
        limited: true,
        skillAnimation: true,
        animationColor: "metal",
        trigger: {
            player: "phaseJieshuBegin",
        },
        async cost(event, trigger, player) {
            event.result = await player
                .chooseTarget(get.prompt2(event.skill))
                .set("ai", target => get.attitude(get.player(), target))
                .forResult();
        },
        async content(event, trigger, player) {
            const [target] = event.targets;
            player.awakenSkill(event.name);
            let cards = Array.from(ui.discardPile.childNodes).filter(card => get.tag(card, "damage") > 0.5);
            if (cards.length > game.players.length) {
                cards = cards.randomGets(game.players.length);
            }
            target.addSkill(event.name + "_fire");
            const next = target.gain(cards, "gain2");
            next.gaintag.add(event.name + "_fire");
            await next;
        },
        subSkill: {
            fire: {
                charlotte: true,
                forced: true,
                trigger: {
                    global: "damageBegin1",
                },
                filter(event, player) {
                    return (
                        event.card &&
                        player.hasHistory("lose", evt => {
                            const evtx = evt.relatedEvent || evt.getParent();
                            if (evtx.card !== event.card) {
                                return false;
                            }
                            return Object.values(evt.gaintag_map).flat().includes("hfenchao_fire");
                        })
                    );
                },
                async content(event, trigger, player) {
                    game.setNature(trigger, "fire");
                },
            },
        },
    },
            "h_cunmu":{
                audio:"ext:hh_阴:2",
                trigger:{
                    player:"drawBegin",
                },
                forced:true,
                content:function(){
                    trigger.bottom=true;
                },
            },
            "h_chenglve":{
                mark:true,
                locked:false,
                zhuanhuanji:true,
                marktext:"成",
                intro:{
                    content:function(storage,player,skill){
                        var str=player.storage.h_chenglve?'出牌阶段限一次，你可以摸两张牌，然后弃置一张手牌。若如此做，直到本回合结束，你使用与弃置牌花色相同的牌无距离和次数限制':'出牌阶段限一次，你可以摸一张牌，然后弃置两张手牌。若如此做，直到本回合结束，你使用与弃置牌花色相同的牌无距离和次数限制';
                        if(player.storage.h_chenglve1){
                            str+='<br><li>当前花色：';
                            str+=get.translation(player.storage.h_chenglve1);
                        }
                        return str;
                    },
                },
                enable:"phaseUse",
                usable:1,
                audio:"ext:hh_阴:2",
                content:function(){
                    'step 0'
                    if(player.storage.h_chenglve==true){
                        player.storage.h_chenglve=false;
                        player.draw(2);
                        player.chooseToDiscard('h',true);
                    }else{
                        player.storage.h_chenglve=true;
                        player.draw();
                        player.chooseToDiscard('h',2,true);
                    };
                    'step 1'
                    if(result.bool){
                        player.storage.h_chenglve1=[];
                        for(var i=0;i<result.cards.length;i++){
                            player.storage.h_chenglve1.add(get.suit(result.cards[i],player));
                        }
                        player.markSkill('h_chenglve');
                        player.addTempSkill('h_chenglve1');
                    };
                },
                ai:{
                    order:2.7,
                    result:{
                        player:function(player){
                            if((player.storage.h_chenglve==undefined||player.storage.h_chenglve==false)&&player.countCards('h')<3) return 0;
                            return 1;
                        },
                    },
                },
            },
            "h_chenglve1":{
                mod:{
                    cardUsable:function(card,player){
                        var cards=player.storage.h_chenglve1;
                        for(var i=0;i<cards.length;i++){
                            if(cards[i]==get.suit(card)) return Infinity;
                        };
                    },
                    targetInRange:function(card,player){
                        var cards=player.storage.h_chenglve1;
                        for(var i=0;i<cards.length;i++){
                            if(cards[i]==get.suit(card)) return true;
                        };
                    },
                },
                onremove:true,
            },
            "h_shicai":{
                audio:"ext:hh_阴:2",
                ai:{
                    reverseOrder:true,
                    skillTagFilter:function(player){
                        if(player.getHistory('useCard',function(evt){
                            return get.type(evt.card)=='equip';
                        }).length>0) return false;
                    },
                    effect:{
                        target:function(card,player,target){
                            if(player==target&&get.type(card)=='equip'&&!player.getHistory('useCard',function(evt){
                                return get.type(evt.card)=='equip'
                            }).length==0) return [1,3];
                        },
                    },
                    threaten:2.4,
                },
                subSkill:{
                    "2":{
                        audio:"h_shicai",
                        sub:true,
                    },
                },
                trigger:{
                    player:["useCardAfter"],
                    target:"useCardToTargeted",
                },
                filter:function (event,player,name){
                    if(name=='useCardToTargeted'&&('equip'!=get.type(event.card)||event.player!=player)) return false;
                    if(name=='useCardAfter'&&['equip','delay'].contains(get.type(event.card))) return false;
                    if(event.cards.filterInD().length<=0) return false;
                    var history=player.getHistory('useCard');
                    var evt=name=='useCardAfter'?event:event.getParent();
                    for(var i=0;i<history.length;i++){
                        if(history[i]!=evt&&get.type(history[i].card)==get.type(event.card)) return false;
                        else if(history[i]==evt) return true;
                    }
                    return false;
                },
                check:function (event,player){
                    if(get.type(event.card)=='equip'){
                        if(get.subtype(event.card)=='equip6') return true;
                        if(get.equipResult(player,event.target,event.card.name)<=0) return true;
                        var eff1=player.getUseValue(event.card);
                        var subtype=get.subtype(event.card);
                        return player.countCards('h',function(card){
                            return get.subtype(card)==subtype&&player.getUseValue(card)>=eff1;
                        })>0;
                    }
                    return true;
                },
                content:function(){
                    "step 0"
                    event.cards=trigger.cards.filterInD();
                    if(event.cards.length>1){
                        player.chooseButton(true,event.cards.length,['按顺序将卡牌置于牌堆顶（先选择的在上）',event.cards]).set('ai',function(button){
                            var value=get.value(button.link);
                            if(_status.event.reverse) return value;
                            return -value;
                        }).set('reverse',((_status.currentPhase&&_status.currentPhase.next)?get.attitude(player,_status.currentPhase.next)>0:false))
                    }
                    "step 1"
                    if(result.bool&&result.links&&result.links.length) cards=result.links.slice(0);
                    while(cards.length){
                        var card=cards.pop();
                        if(get.position(card,true)=='o'){
                            card.fix();
                            ui.cardPile.insertBefore(card,ui.cardPile.firstChild);
                            game.log(player,'将',card,'置于牌堆顶');
                        }
                    }
                    game.updateRoundNumber();
                    player.draw();
                },
            },
            "h_qizhi":{
                audio:"ext:hh_阴:2",
                trigger:{
                    player:"useCardToPlayered",
                },
                direct:true,
                filter:function(event,player){
                    if(!event.targets) return false;
                    if(!event.isFirstTarget) return false;
                    if(_status.currentPhase!=player) return false;
                    var type=get.type(event.card,'trick');
                    if(type!='basic'&&type!='trick'&&type!='equip') return false;
                    if(event.noai) return false;
                    return game.hasPlayer(function(target){
                        return !event.targets.contains(target)&&target.countCards('he')>0;
                    });
                },
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt('h_qizhi'),'弃置一名角色的一张牌，然后其摸一张牌',function(card,player,target){
                        return !_status.event.targets.contains(target)&&target.countCards('he')>0;
                    }).set('ai',function(target){
                        var player=_status.event.player;
                        if(target==player) return 2;
                        if(get.attitude(player,target)<=0){
                            return 1
                        }
                        return 0.5;
                    }).set('targets',trigger.targets);
                    'step 1'
                    if(result.bool){
                        player.getHistory('custom').push({h_qizhi:true});
                        if(!event.isMine()&&!_status.connectMode) game.delay();
                        player.logSkill('h_qizhi',result.targets);
                        player.discardPlayerCard(result.targets[0],true,'he');
                        event.target=result.targets[0];
                    }
                    else{
                        event.finish();
                    }
                    'step 2'
                    event.target.draw();
                },
            },
            "h_jinqu":{
                audio:"ext:hh_阴:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                check:function(event,player){
                    return player.getHistory('custom',function(evt){
                        return evt.h_qizhi==true;
                    }).length>=player.countCards('h');
                },
                prompt:function(event,player){
                    var num=player.getHistory('custom',function(evt){
                        return evt.h_qizhi==true;
                    }).length;
                    return '进趋：是否摸'+get.cnNumber(num)+'张牌并将手牌弃置至'+get.cnNumber(num)+'张？';
                },
                content:function(){
                    'step 0'
                    player.draw(player.getHistory('custom',function(evt){
                        return evt.h_qizhi==true;
                    }).length);
                    'step 1'
                    var dh=player.countCards('h')-player.getHistory('custom',function(evt){
                        return evt.h_qizhi==true;
                    }).length;
                    if(dh>0){
                        player.chooseToDiscard(dh,true);
                    }
                },
            },
            "h_juzhan":{
                audio:"ext:hh_阴:2",
                mark:true,
                locked:false,
                zhuanhuanji:true,
                marktext:"拒",
                intro:{
                    content:function(storage,player,skill){
                        if(player.storage.h_juzhan1==true) return '当你成为其他角色【杀】的目标后，你可以与其各摸一张牌，然后此杀无效。';
                        return '当你成为其他角色不为【杀】的目标后，你可以摸一张牌，然后其本回合内不能再对你使用牌。';
                    },
                },
                mod:{
                    targetEnabled:function(card,player,target){
                        if(player.storage.h_juzhan==true) return false;
                    },
                },
                group:["h_juzhan_1","h_juzhan_2"],
                subSkill:{
                    "1":{
                        audio:"h_juzhan",
                        trigger:{
                            target:"useCardToTargeted",
                        },
                        "prompt2":"当你成为其他角色不为【杀】的目标后，你可以摸一张牌，然后其本回合内不能再对你使用牌。",
                        filter:function (event,player){
                            return event.card.name!='sha'&&player!=event.player&&player==event.target&&(player.storage.h_juzhan1==false||player.storage.h_juzhan1==undefined);
                        },
                        logTarget:"player",
                        content:function(){
                            player.draw();
                            trigger.player.addTempSkill('h_juzhany');
                            player.storage.h_juzhan1=true;
                            player.addTempSkill('h_juzhanx');
                        },
                        sub:true,
                    },
                    "2":{
                        audio:"h_juzhan",
                        trigger:{
                            target:"useCardToTargeted",
                        },
                        "prompt2":"当你成为其他角色【杀】的目标后，你可以与其各摸一张牌，然后此杀无效。",
                        filter:function (event,player){
                            return event.card.name=='sha'&&player.storage.h_juzhan1==true;
                        },
                        logTarget:"player",
                        content:function(){
                                                        game.asyncDraw([player,trigger.player]);
                            trigger.getParent().excluded.add(player); 
                            player.storage.h_juzhan1=false;
                            trigger.target.addTempSkill('h_juzhanx');
                            player.addTempSkill('h_juzhany');
                        },
                        sub:true,
                    },
                },
            },
            "h_juzhanx":{
                mod:{
                    targetEnabled:function(card,player,target){
                        if(player.hasSkill('h_juzhany')) return false;
                    },
                },
            },
            "h_juzhany":{
            },
            "h_huaiju_ai":{
                charlotte:true,
                ai:{
                    filterDamage:true,
                    skillTagFilter:function(player,tag,arg){
                        if(!player.hasMark('h_huaiju')) return false;
                        if(!game.hasPlayer(function(current){
                            return current.hasSkill('tachiju_effect');
                        })) return false;
                        if(arg&&arg.player){
                            if(arg.player.hasSkillTag('jueqing',false,player)) return false;
                        }
                    },
                },
            },
            "h_huaiju":{
                marktext:"橘",
                intro:{
                    name:"怀橘",
                    "name2":"橘",
                    content:"当前有#个“橘”",
                },
                audio:"ext:hh_阴:2",
                trigger:{
                    global:"gameDrawAfter",
                },
                forced:true,
                content:function(){
                    player.addMark('h_huaiju',3);
                    player.addSkill('h_huaiju_ai');
                },
                group:["tachiju_effect"],
            },
            "tachiju_effect":{
                audio:"h_huaiju",
                trigger:{
                    global:["damageBegin4","phaseDrawBegin2"],
                },
                forced:true,
                filter:function(event,player){
                    return event.player.hasMark('h_huaiju')&&(event.name=='damage'||!event.numFixed);
                },
                content:function(){
                    player.line(trigger.player,'green');
                    if(trigger.name=='damage'){
                        trigger.cancel();
                        trigger.player.removeMark('h_huaiju',1);
                    }
                    else trigger.num++;
                },
            },
            "h_yili":{
                audio:"ext:hh_阴:2",
                trigger:{
                    player:"phaseUseBegin",
                },
                direct:true,
                content:function (){
                    'step 0'
                    player.chooseTarget(get.prompt('h_yili'),"移去一个【橘】或失去1点体力，然后令一名其他角色获得一个【橘】",function(card,player,target){
                        return target!=player
                    }).ai=function(target){
                        var player=_status.event.player;
                        if(player.storage.h_huaiju>2||player.hp>2) return get.attitude(player,target);
                        return -1;
                    };
                    'step 1'
                    if(result.bool){
                        event.target=result.targets[0];
                        if(player.hasMark('h_huaiju')){
                            player.chooseControl().set('choiceList',['流失一点体力','移去一个“橘”']).set('ai',function(){
                                if(player.hp>2) return 0;
                                return 1;
                            });
                        }
                        else event._result={index:0};
                    }else{
                        event.finish();
                    };
                    'step 2'
                    player.logSkill('h_yili',target);
                    if(result.index==1){
                        player.removeMark('h_huaiju',1);
                    }else{
                        player.loseHp();
                    };
                    target.addMark('h_huaiju',1);
                    target.addSkill('h_huaiju_ai');
                },
            },
            "h_zhenglun":{
                audio:"ext:hh_阴:2",
                trigger:{
                    player:"phaseDrawBefore",
                },
                filter:function (event,player){
                    return !player.hasMark('h_huaiju');
                },
                check:function (event,player){
                    return player.countCards('h')>=2||player.skipList.contains('phaseUse');
                },
                content:function(){
                    trigger.cancel();
                    player.addMark('h_huaiju',1);
                },
            },
            "h_kuizhu":{
                audio:"ext:hh_阴:2",
                trigger:{
                    player:"phaseDiscardAfter",
                },
                direct:true,
                filter:function (event,player){
                    var cards=[];
                    player.getHistory('lose',function(evt){
                        if(evt.type=='discard'&&evt.getParent('phaseDiscard')==event) cards.addArray(evt.cards2);
                    });
                    return cards.length>0;
                },
                content:function (){
                    'step 0'
                    var cards=[];
                    player.getHistory('lose',function(evt){
                        if(evt.type=='discard'&&evt.getParent('phaseDiscard')==trigger) cards.addArray(evt.cards2);
                    });
                    event.num=cards.length;
                    event.str1='令至多'+event.num+'名角色摸一张牌';
                    event.str2='对任意名体力值之和为'+event.num+'的角色造成一点伤害';
                    player.chooseControl('cancel2').set('ai',function(){
                        if(game.countPlayer(function(current){return get.attitude(player,current)<0&&current.hp==event.num})>0&&event.num<=3) return 1;
                        return 0;
                    }).set('choiceList',[event.str1,event.str2]).set('prompt','是否发动【溃诛】？');
                    'step 1'
                    if(result.control=='cancel2') event.finish();
                    event.control=[event.str1,event.str2][result.index];
                    'step 2'
                    var str='请选择〖溃诛〗的目标';
                    if(event.bool==false) str='<br>所选目标体力之和不足'+event.num+'，请重选';
                    if(event.control==event.str2){
                        player.chooseTarget(str,function(card,player,target){
                            var targets=ui.selected.targets;
                            var num=0;
                            for(var i=0;i<targets.length;i++){
                                num+=targets[i].hp;
                            };
                            return num+target.hp<=_status.event.num;
                        }).set('ai',function(target){
                            if(ui.selected.targets[0]!=undefined) return -1;
                            return get.attitude(player,target)<0;
                        }).set('promptbar','none').set('num',event.num).set('selectTarget',function(){
                            var targets=ui.selected.targets;
                            var num=0;
                            for(var i=0;i<targets.length;i++){
                                num+=targets[i].hp;
                            }
                            if(num==_status.event.num) return ui.selected.targets.length;
                            return ui.selected.targets.length+1;
                        });
                    }
                    else{
                        player.chooseTarget('请选择〖溃诛〗的目标',[1,event.num]).ai=function(target){
                            return get.attitude(player,target);
                        };
                    };
                    'step 3'
                    if(result.bool){
                        var targets=result.targets.sortBySeat();
                        if(event.control==event.str1){
                            //player.line(targets);
                            player.logSkill('h_kuizhu',targets);
                            game.asyncDraw(targets);
                        }
                        else{
                            var num=0;
                            for(var i=0;i<targets.length;i++){
                                num+=targets[i].hp;
                            };
                            if(num<event.num){
                                event.bool=false;
                                event.goto(2);
                            }
                            else{
                                //player.line(targets);
                                player.logSkill('h_kuizhu',targets);
                                for(var i=0;i<targets.length;i++){
                                    targets[i].damage();
                                };
                                if(targets.length>=2) player.loseHp();
                            };
                        };
                    };
                },
            },
            "h_zhizheng":{
                audio:"ext:hh_阴:2",
                mod:{
                    playerEnabled:function(card,player,target){
                        var info=get.info(card);
                        if(target!=player&&(!info||!info.singleCard||!ui.selected.targets.length)&&player.isPhaseUsing()&&!target.inRange(player)) return false;
                    },
                },
                trigger:{
                    player:"phaseUseEnd",
                },
                forced:true,
                filter:function (event,player){
                    return (player.getHistory('useCard',function(evt){
                        return evt.getParent('phaseUse')==event;
                    }).length<game.countPlayer(function(current){return current!=player&&!current.inRange(player)}))&&game.hasPlayer(function(target){
                        return target!=player&&!target.inRange(player)&&target.countDiscardableCards(player,'he');
                    });
                },
                content:function(){
                    'step 0'
                    player.chooseTarget("请选择〖掣政〗的目标","弃置一名攻击范围内不包含你的角色的一张牌",true,function(card,player,target){
                        return target!=player&&!target.inRange(player)&&target.countDiscardableCards(player,'he');
                    }).ai=function(target){
                        return -get.attitude(player,target);
                    };
                    'step 1'
                    if(result.bool){
                        player.line(result.targets);
                        player.discardPlayerCard(result.targets[0],'he',1,true);
                    };
                },
            },
            "h_lijun":{
                unique:true,
                global:"h_lijun1",
                audio:"ext:hh_阴:2",
                zhuSkill:true,
            },
            "h_lijun2":{
            },
            "h_lijun1":{
                audio:"h_lijun",
                trigger:{
                    player:"useCardAfter",
                },
                filter:function(event,player){
                    if(event.card.name!='sha') return false;
                    //if(player.hasSkill('h_lijun2')) return false;
                    if(player.group!='wu') return false;
                    if(_status.currentPhase!=player) return false;
                    if(!game.hasPlayer(function(target){
                        return player!=target&&target.hasZhuSkill('h_lijun',player);
                    })) return false;
                    for(var i=0;i<event.cards.length;i++){
                        if(get.position(event.cards[i],true)=='o'){
                            return true;
                        }
                    }
                return false;
                },
                direct:true,
                content:function(){
                    'step 0'
                    var list=game.filterPlayer(function(target){
                        return player!=target&&target.hasZhuSkill('h_lijun',player);
                    });
                    player.chooseTarget(get.prompt('h_lijun'),'将'+get.translation(trigger.cards)+'交给'+get.translation(list)+(list.length>1?'中的一人':''),function(card,player,target){
                        return player!=target&&target.hasZhuSkill('h_lijun',player);
                    }).ai=function(target){
                    return get.attitude(_status.event.player,target);
                    };
                    'step 1'
                    if(!result.bool) event.finish();
                    else{
                        //player.addTempSkill('h_lijun2','phaseUseEnd');
                        var zhu=result.targets[0];
                        player.line(zhu,'green');
                        zhu.logSkill('h_lijun');
                        var list=[];
                        for(var i=0;i<trigger.cards.length;i++){
                            if(get.position(trigger.cards[i],true)=='o'){
                                list.push(trigger.cards[i]);
                            }
                        }
                        player.give(list,zhu);
                        zhu.chooseBool().set('ai',function(){
                            if(get.attitude(zhu,player)>0) return true;
                            return false;
                        }).set('prompt','是否令'+get.translation(player)+'摸一张牌？');
                    }
                    'step 2'
                    if(result.bool) player.draw();
                },
            },
            "h_mingren":{
                audio:"ext:hh_阴:2",
                marktext:"任",
                intro:{
                    content:"cards",
                    onunmark:"throw",
                },
                group:["h_mingren_1","h_mingren_2"],
                subSkill:{
                    "1":{
                        audio:"h_mingren",
                        trigger:{
                            global:"gameDrawAfter",
                            player:"enterGame",
                        },
                        forced:true,
                        locked:false,
                        filter:function(event,player){
                            return !player.getStorage('h_mingren').length;
                        },
                        content:function(){
                            'step 0'
                            player.draw(2);
                            'step 1'
                            if(!player.countCards('h')) event.finish();
                            else player.chooseCard('h','将一张手牌置于武将牌上，称为“任”',true).set('ai',function(card){
                                return 6-get.value(card);
                            });
                            'step 2'
                            if(result.bool){
                                player.markAuto('h_mingren',result.cards);
                                game.log(player,'将',result.cards[0],'置于其武将牌上');
                                player.lose(result.cards[0],ui.special,'toStorage');
                            };
                        },
                        sub:true,
                    },
                    "2":{
                        audio:"h_mingren",
                        trigger:{
                            player:"phaseJieshuBegin",
                        },
                        filter:function(event,player){
                            return player.countCards('h')>0&&player.getStorage('h_mingren').length>0;
                        },
                        direct:true,
                        content:function(){
                            'step 0'
                            player.chooseCard('h','是否用一张手牌替换“任”（'+get.translation(player.getStorage('h_mingren')[0])+'）？').set('ai',function(card){
                                var player=_status.event.player;
                                var color=get.color(card);
                                if(color==get.color(player.getStorage('h_mingren')[0])) return false;
                                var num=0;
                                var list=[];
                                player.countCards('h',function(cardx){
                                    if(cardx!=card||get.color(cardx)!=color) return false;
                                    if(list.contains(cardx.name)) return false;
                                    list.push(cardx.name);
                                    switch(cardx.name){
                                        case 'wuxie':num+=(game.countPlayer()/2.2);break;
                                        case 'caochuan':num+=1.1;break;
                                        case 'shan':num+=1;break;
                                    }
                                });
                                return num*(30-get.value(card));
                            });
                            'step 1'
                            if(result.bool){
                                player.logSkill('h_mingren');
                                game.log(player,'将',result.cards[0],'置于其武将牌上');
                                player.lose(result.cards[0],ui.special,'toStorage');
                                var card=player.getStorage('h_mingren')[0];
                                if(card){
                                    player.gain(card,'gain2','fromStorage');
                                    player.storage.h_mingren.remove(card);
                                    player.storage.h_mingren.push(result.cards[0]);
                                    player.syncStorage('h_mingren');
                                }
                            };
                        },
                        sub:true,
                    },
                },
                ai:{
                    combo:"h_zhenliang",
                },
            },
            "h_zhenliang":{
                audio:"ext:hh_阴:2",
                mark:true,
                locked:false,
                zhuanhuanji:true,
                intro:{
                    content:function(storage,player,skill){
                        if(player.storage.h_zhenliang==true) return '当你于回合外使用或打出的牌结算完成后，若此牌与“任”颜色相同，则你可以令一名角色摸一张牌。';
                        return '出牌阶段限一次，你可以弃置一张与“任”颜色相同的牌并对攻击范围内的一名角色造成1点伤害。';
                    },
                },
                group:["h_zhenliang_1","h_zhenliang_2"],
                subSkill:{
                    "1":{
                        prompt:"弃置一张与“任”颜色相同的牌，并对攻击范围内的一名角色造成1点伤害。",
                        audio:"h_zhenliang",
                        enable:"phaseUse",
                        filter:function(event,player){
                            if(player.storage.h_zhenliang==true) return false;
                            var storage=player.getStorage('h_mingren');
                            if(!storage.length) return false;
                            var color=get.color(storage[0]);
                            if(player.countCards('he',function(card){
                                return get.color(card)==color;
                            })==0) return false;
                            return game.hasPlayer(function(current){
                                return player.inRange(current);
                            });
                        },
                        position:"he",
                        filterCard:function(card,player){
                            return get.color(card)==get.color(player.getStorage('h_mingren')[0]);
                        },
                        filterTarget:function(card,player,target){
                            return player.inRange(target);
                        },
                        check:function(card){
                            return 6.5-get.value(card);
                        },
                        content:function(){
                            player.storage.h_zhenliang=true;
                            target.damage('nocard');
                        },
                        ai:{
                            order:5,
                            result:{
                                player:function(player,target){
                                    return get.damageEffect(target,player,player);
                                },
                            },
                        },
                        sub:true,
                    },
                    "2":{
                        audio:"h_zhenliang",
                        trigger:{
                            player:["useCardAfter","respondAfter"],
                        },
                        filter:function (event,player){
                            if(_status.currentPhase==player||player.storage.h_zhenliang!=true) return false;
                            var card=player.getStorage('h_mingren')[0];
                            return card&&get.color(event.card)==get.color(card);
                        },
                        direct:true,
                        content:function(){
                            "step 0"
                            player.chooseTarget(get.prompt('h_zhenliang'),'令一名角色摸一张牌').ai=function(target){
                                if(target.hasSkillTag('nogain')) return 0.1;
                                var att=get.attitude(player,target);
                                return att*(Math.max(5-target.countCards('h'),2)+3);
                            };
                            "step 1"
                            if(result.bool){
                                player.storage.h_zhenliang=false;
                                player.logSkill('h_zhenliang',result.targets);
                                result.targets[0].draw();
                            }
                        },
                        sub:true,
                    },
                },
                ai:{
                    combo:"h_mingren",
                },
            },
            "h_jianxiang":{
                audio:"ext:hh_阴:2",
                trigger:{
                    target:"useCardToTargeted",
                },
                filter:function (event,player){
                    return event.player!=player;
                },
                direct:true,
                content:function(){
                    "step 0"
                    player.chooseTarget(get.prompt('h_jianxiang'),'令场上手牌数最少的一名角色摸一张牌',function(card,player,target){
                        return target.isMinHandcard();
                    }).ai=function(target){
                        return get.attitude(player,target)
                    };
                    "step 1"
                    if(result.bool){
                        player.logSkill('h_jianxiang',result.targets);
                        result.targets[0].draw();
                    }
                },
            },
            "h_shenshi":{
                mark:true,
                audio:"ext:hh_阴:2",
                locked:false,
                zhuanhuanji:true,
                marktext:"审",
                intro:{
                    content:function(storage,player,skill){
                        if(player.storage.h_shenshi==true) return '其他角色对你造成伤害后，你可以观看该角色的手牌，然后交给其一张牌，当前角色回合结束时，若此牌仍在该角色的区域内，你将手牌摸至四张';
                        return '出牌阶段限一次，你可以将一张牌交给一名手牌数最多的角色，然后对其造成一点伤害，若该角色因此死亡，则你可以令一名角色将手牌摸至四张';
                    },
                },
                group:["h_shenshi_1","h_shenshi_2"],
                subSkill:{
                    "1":{
                        audio:"h_shenshi",
                        prompt:"出牌阶段限一次，你可以将一张牌交给一名手牌数最多的角色，然后对其造成一点伤害，若该角色因此死亡，则你可以令一名角色将手牌摸至四张",
                        enable:"phaseUse",
                        usable:1,
                        filter:function(event,player){
                            return player.countCards('h')>0&&player.storage.h_shenshi!=true;
                        },
                        discard:false,
                        line:true,
                        lose:false,
                        delay:false,
                        position:"he",
                        filterCard:true,
                        filterTarget:function(card,player,target){
                            return target!=player&&!game.hasPlayer(function(current){
                                return current!=player&&current.countCards('h')>target.countCards('h');
                            });
                        },
                        check:function(card){
                            return 5-get.value(card);
                        },
                        content:function(){
                            'step 0'
                            player.storage.h_shenshi=true;
                            target.gain(cards,player,'giveAuto');
                            target.damage('nocard');
                            'step 1'
                            if(!target.isAlive()){
                                player.chooseTarget('请选择一名角色并令其将手牌摸至四张',function(card,player,target){
                                    return target.countCards('h')<4;
                                }).ai=function(target){
                                    return get.attitude(player,target)
                                };
                            }
                            else{
                                event.finish();
                            };
                            'step 2'
                            if(result.bool){
                                player.line(result.targets);
                                result.targets[0].draw(4-result.targets[0].countCards('h'))
                            };
                        },
                        ai:{
                            order:1,
                            result:{
                                target:function(player,target){
                                    return -1;
                                },
                            },
                        },
                        sub:true,
                    },
                    "2":{
                        audio:"h_shenshi",
                        trigger:{
                            player:"damageEnd",
                        },
                        filter:function (event,player){
                            return player.countCards('he')>0&&event.source&&event.source!=player&&player.storage.h_shenshi==true;
                        },
                        check:function (event,player){
                            return event.source&&event.source.countCards('h')<=2&&player.countCards('h')<4;
                        },
                        content:function(){
                            "step 0"
                            player.storage.h_shenshi=false;
                            player.viewHandcards(trigger.source);
                            player.chooseCard('he',true).set('ai',function(card){
                                return 5-get.value(card);
                            });
                            "step 1"
                            if(result.bool){
                                trigger.source.gain(result.cards,player,'give');
                                trigger.source.storage.h_shenshi1=result.cards[0];
                                trigger.source.storage.h_shenshi2=player;
                                trigger.source.addSkill('h_shenshi1');
                            };
                        },
                        sub:true,
                    },
                },
            },
            "h_shenshi1":{
                audio:"h_shenshi",
                trigger:{
                    global:"phaseJieshuBegin",
                },
                forced:true,
                popup:false,
                filter:function (event,player){
                    return player.storage.h_shenshi1!=undefined&&player.storage.h_shenshi2!=undefined;
                },
                content:function(){
                    var pl=player.storage.h_shenshi2;
                    var card=player.storage.h_shenshi1;
                    if(player.getCards('he').contains(card)&&4-pl.countCards('h')>0){
                        pl.draw(4-pl.countCards('h'));
                        pl.logSkill('h_shenshi');
                    };
                    player.removeSkill('h_shenshi1');
                    delete player.storage.h_shenshi1;
                    delete player.storage.h_shenshi2;
                },
            },
            "h_feijun":{
                init:function (player){
                    player.storage.h_feijun=[];
                },
                marktext:"飞",
                intro:{
                    content:function (storage){
                        if(!storage.length) return '尚未发动';
                        var str=get.translation(storage);
                        return '已对'+str+'发动过〖飞军〗';
                    },
                },
                mark:true,
                enable:"phaseUse",
                usable:1,
                position:"he",
                audio:"ext:hh_阴:2",
                filter:function (event,player){
                    return game.countPlayer(function(current){return current.countCards('h')>=player.countCards('h')})>0||game.countPlayer(function(current){return current.countCards('e')>player.countCards('e')})>0;
                },
                filterCard:true,
                check:function (card){
                    return 5-get.value(card);
                },
                content:function (){
                    'step 0'
                    var list=[];
                    if(game.countPlayer(function(current){return current.countCards('h')>player.countCards('h')})>0) list.push('令一名手牌数大于你的角色交给你一张牌');
                    if(game.countPlayer(function(current){return current.countCards('e')>player.countCards('e')})>0) list.push('令一名装备区里牌数大于你的角色弃置一张装备牌');
                    if(list.length==0) event.finish();
                    else if(list.length<2){
                        if(game.countPlayer(function(current){return current.countCards('h')>player.countCards('h')})>0) event._result={index:0};
                        else event._result={index:1};
                    }
                    else{
                    player.chooseControl().set('ai',function(){
                        if(game.hasPlayer(function(current){
                            return current.countCards('h')>player.countCards('h')&&get.attitude(player,current)<0
                        })) return 0;
                        return 1;
                    }).set('choiceList',list);
                    }
                    'step 1'
                    if(result.index==0){
                        event.control='令一名手牌数大于你的角色交给你一张牌';
                        player.chooseTarget(function(card,player,target){
                            return target.countCards('h')>player.countCards('h')&&target!=player;
                        },'请选择【飞军】的目标').ai=function(target){
                            return -get.attitude(player,target)
                        };
                    }else{
                        event.control='令一名装备区里牌数大于你的角色弃置一张装备牌';
                        player.chooseTarget(function(card,player,target){
                            return target.countCards('e')>player.countCards('e')&&target!=player;
                        },'请选择【飞军】的目标').ai=function(target){
                            return -get.attitude(player,target)
                        };
                    };
                    'step 2'
                    if(result.bool){
                        event.target=result.targets[0];
                        if(!player.storage.h_feijun.contains(event.target)){
                            if(player.hasSkill('h_binglve')){
                                player.draw(2);
                                player.logSkill('h_binglve');
                            }
                            player.storage.h_feijun.push(event.target);
                            player.syncStorage('h_feijun');
                        };
                        player.line(event.target);
                        if(event.control=='令一名手牌数大于你的角色交给你一张牌'){
                            event.target.chooseCard(1,'he',true).set('ai',function(card){
                                return 6-get.value(card);
                            });
                        }else{
                            event.target.chooseToDiscard(1,'e',true);
                            event.finish();
                        };
                    }else{
                        event.finish();
                    };
                    'step 3'
                    if(result.bool){
                        player.gain(result.cards,event.target,'giveAuto');
                    };
                },
                ai:{
                    order:11,
                    result:{
                        player:function (player){
                            if(game.countPlayer(function(current){return (current.countCards('h')>player.countCards('h')||current.countCards('e')>player.countCards('e'))&&get.attitude(player,current)<0&&!player.storage.h_feijun.contains(current)})>0||game.countPlayer(function(current){return current.countCards('h')>player.countCards('h')&&get.attitude(player,current)<0})>0||(player.countCards('h')>=2&&game.countPlayer(function(current){return current.countCards('e')>player.countCards('e')&&get.attitude(player,current)<0})>0)) return 1;
                        },
                    },
                },
            },
            "h_binglve":{
                audio:"ext:hh_阴:2",
            },
            "nzry_huaiju_ai":{
                charlotte:true,
                ai:{
                    filterDamage:true,
                    skillTagFilter:function(player,tag,arg){
                        if(!player.hasMark('nzry_huaiju')) return false;
                        if(!game.hasPlayer(function(current){
                            return current.hasSkill('tachibana_effect');
                        })) return false;
                        if(arg&&arg.player){
                            if(arg.player.hasSkillTag('jueqing',false,player)) return false;
                        }
                    },
                },
            },
        },
        dynamicTranslate:{
            "h_chenglve":function(player){
                if(player.storage.h_cunmu==true) return '转换技，出牌阶段限一次，阴：你可以摸一张牌，然后弃置两张手牌。<span class="bluetext">阳：你可以摸两张牌，然后弃置一张手牌。</span>若如此做，直到本回合结束，你使用与弃置牌花色相同的牌无距离和次数限制。';
                return '转换技，出牌阶段限一次，<span class="bluetext">阴：你可以摸一张牌，然后弃置两张手牌。</span>阳：你可以摸两张牌，然后弃置一张手牌。若如此做，直到本回合结束，你使用与弃置牌花色相同的牌无距离和次数限制。';
             },
            "h_zhenliang":function(player){
                if(player.storage.h_zhenliang==true) return '转换技，阴：出牌阶段限一次，你可以弃置一张与“任”颜色相同的牌并对攻击范围内的一名角色造成1点伤害。<span class="bluetext">阳：当你于回合外使用或打出的牌结算完成后，若此牌与“任”颜色相同，则你可以令一名角色摸一张牌。</span>';
                return '转换技，<span class="bluetext">阴：出牌阶段限一次，你可以弃置一张与“任”颜色相同的牌并对攻击范围内的一名角色造成1点伤害。</span>阳：当你于回合外使用或打出的牌结算完成后，若此牌与“任”颜色相同，则你可以令一名角色摸一张牌。';
           
            },
            "h_shenshi":function(player){
                if(player.storage.h_shenshi==true) return '转换技，阴：出牌阶段限一次，你可以将一张牌交给一名手牌数最多的角色，然后对其造成一点伤害，若该角色因此死亡，则你可以令一名角色将手牌摸至四张。<span class="bluetext">阳：其他角色对你造成伤害后，你可以观看该角色的手牌，然后交给其一张牌，当前角色回合结束时，若此牌仍在该角色的区域内，你将手牌摸至四张。</span>';
                return '转换技，<span class="bluetext">阴：出牌阶段限一次，你可以将一张牌交给一名手牌数最多的角色，然后对其造成一点伤害，若该角色因此死亡，则你可以令一名角色将手牌摸至四张。</span>阳：其他角色对你造成伤害后，你可以观看该角色的手牌，然后交给其一张牌，当前角色回合结束时，若此牌仍在该角色的区域内，你将手牌摸至四张。';
            },
        },
        translate:{
            "h_chenglve1":"成略",
            "h_chenglve":"成略",
            "h_chenglve_info":"转换技，出牌阶段限一次，阴：你可以摸一张牌，然后弃置两张手牌。阳：你可以摸两张牌，然后弃置一张手牌。若如此做，直到本回合结束，你使用与弃置牌花色相同的牌无距离和次数限制。",
            "h_cunmu":"寸目",
            "h_cunmu_info":"锁定技，当你摸牌时，改为从牌堆底摸牌。",
            "h_shicai":"恃才",
            "h_shicai_info":"当你使用牌时，若此牌与你本回合使用的牌类型均不同（包括装备牌），则你可以将此牌置于牌堆顶，然后摸一张牌。",
            "h_qizhi":"奇制",
            "h_qizhi_info":"当你于回合内使用牌指定目标后，你可以弃置不是此牌目标的一名角色的一张牌。若如此做，其摸一张牌。",
            "h_jinqu":"进趋",
            "h_jinqu_info":"结束阶段开始时，你可以摸X张牌，若如此做，你将手牌弃置至X张。（X为你于此回合发动过〖奇制〗的次数）",
            "h_juzhan1":"拒战",
            "h_juzhan":"拒战",
            "h_juzhan_info":"转换技，①当你成为其他角色不为【杀】的目标后，你可以摸一张牌，然后其本回合内不能再对你使用牌。②当你成为其他角色【杀】的目标后，你可以与其各摸一张牌，然后此杀无效。",
            "h_huaiju":"怀橘",
            "h_huaiju_info":"锁定技，游戏开始时，你获得3个“橘”标记。（有“橘”的角色受到伤害时，防止此伤害，然后移去一个“橘”；有“橘”的角色摸牌阶段额外摸一张牌）",
            "tachiju_effect":"怀橘",
            "h_yili":"遗礼",
            "h_yili_info":"出牌阶段开始时，你可以失去一点体力或移去一个“橘”，然后令一名其他角色获得一个“橘”",
            "h_zhenglun":"整论",
            "h_zhenglun_info":"若你没有“橘”，你可以跳过摸牌阶段然后获得一个“橘”",
            "h_kuizhu":"溃诛",
            "h_kuizhu_info":"弃牌阶段结束后，你可以选择一项：令至多X名角色各摸一张牌，或对任意名体力值之和为X的角色造成一点伤害，若不少于2名角色，你须受到一点伤害。（X为你此阶段弃置的牌数）",
            "h_zhizheng":"掣政",
            "h_zhizheng_info":"锁定技，你的出牌阶段内，攻击范围内不包含你的其他角色不能成为你使用牌的目标。出牌阶段结束时，若你本阶段内使用的牌数小于这些角色的数量，则你弃置其中一名角色的一张牌。",
            "h_lijun1":"立军",
            "h_lijun":"立军",
            "h_lijun_info":"主公技，其他吴势力角色于回合内使用的【杀】结算后，可以将此【杀】对应的实体牌交给你，然后你可以令其摸一张牌。",
            "h_mingren":"明任",
            "h_mingren_info":"游戏开始时，你摸两张牌，然后将一张手牌置于你的武将牌上，称为“任”。结束阶段，你可以用一张手牌替换“任”。",
            "h_zhenliang":"贞良",
            "h_zhenliang_info":"转换技，阴：出牌阶段限一次，你可以弃置一张与“任”颜色相同的牌并对攻击范围内的一名角色造成1点伤害。阳：当你于回合外使用或打出的牌结算完成后，若此牌与“任”颜色相同，则你可以令一名角色摸一张牌。",
            "h_jianxiang":"荐降",
            "h_jianxiang_info":"当你成为其他角色使用牌的目标时，你可令手牌数最少的一名角色摸一张牌。",
            "h_shenshi1":"审时",
            "h_shenshi":"审时",
            "h_shenshi_info":"转换技，阴：出牌阶段限一次，你可以将一张牌交给一名手牌数最多的角色，然后对其造成一点伤害，若该角色因此死亡，则你可以令一名角色将手牌摸至四张。阳：其他角色对你造成伤害后，你可以观看该角色的手牌，然后交给其一张牌，当前角色回合结束时，若此牌仍在该角色的区域内，你将手牌摸至四张。",
            "h_feijun":"飞军",
            "h_feijun_info":"出牌阶段限一次，你可以弃置一张牌，然后选择一项：令一名手牌数大于你的角色交给你一张牌；或令一名装备区里牌数大于你的角色弃置一张装备牌",
            "h_binglve":"兵略",
            "h_binglve_info":"锁定技，当你发动“飞军”时，若目标与你之前指定的目标均不相同，则你摸两张牌",
                hfenchao: "焚巢",
    hfenchao_info: "限定技，结束阶段，你可以令一名角色获得弃牌堆中的伤害牌（不超过存活人数）且令这些牌造成伤害时改为火焰伤害。",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_kuailiangkuaiyue.jpg","h_yanyan.jpg","h_xuyou.jpg","h_sunliang.jpg","hy_luzhi.jpg","h_luji.jpg","h_wangji.jpg","h_wangping.jpg"],"card":[],"skill":[]}}})