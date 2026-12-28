game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_山",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_liushan":["male","shu",3,["h_fangquan","h_xiangle","h_ruoyu"],["zhu"]],
            "h_sunce":["male","wu",4,["hjiang","h_hunzi","h_zhiba"],["zhu"]],
            "h_caiwenji":["female","wei",3,["h_caiwenjic","h_caiwenjis","h_chenqing","h_mozhi","h_duanchang"],[]],
            "h_zhangzhang":["male","wu",3,["h_zhijian","h_guzheng"],[]],
            "h_zuoci":["female","qun",3,["h_qianbian","h_huashen","h_xinsheng"],[]],
            "h_qbzuoci":["male","qun",3,["h_huanhua"],[]],
            "h_jiangwei":["male","shu",4,["h_kunfen","hzhuri","h_fengliang"],[]],
            "h_dengai":["male","wei",4,["h_tuntian","h_zaoxian"],[]],
            "hh_zhanghe":["male","wei",4,["h_zhilve","h_yuanlve"],[]],
        },
        translate:{
            "h_liushan":"刘禅",
            "h_sunce":"孙策",
            "h_caiwenji":"蔡文姬",
            "h_zhangzhang":"张昭张纮",
            "h_zuoci":"左慈",
            "h_qbzuoci":"左慈",
            "h_jiangwei":"姜维",
            "h_dengai":"邓艾",
            "hh_zhanghe":"张颌",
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
                hzhuri: {
        audio: 2,
        trigger: {
            player: ["phaseZhunbeiEnd", "phaseJudgeEnd", "phaseDrawEnd", "phaseUseEnd", "phaseDiscardEnd", "phaseJieshuEnd"],
        },
        filter: function (event, player) {
            if (player.hasSkill("hzhuri_block")) return false;
            if (!game.hasPlayer(target => player.canCompare(target))) return false;
            return player.getHistory("gain", evt => evt.getParent(event.name) == event).length + player.getHistory("lose", evt => evt.getParent(event.name) == event && evt.hs.length).length;
        },
        direct: true,
        content: function* (event, map) {
            var player = map.player;
            var trigger = map.trigger;
            var result = yield player
                .chooseTarget(get.prompt("hzhuri"), "与一名角色进行拼点，若你赢，你可以使用其中的一张拼点牌；若你没赢，你失去1点体力或令此技能于本回合失效", (card, player, target) => {
                    return player.canCompare(target);
                })
                .set("ai", target => {
                    var player = _status.event.player;
                    var ts = target.getCards("h").sort((a, b) => get.number(a) - get.number(b));
                    if (get.attitude(player, target) < 0) {
                        var hs = player.getCards("h").sort((a, b) => get.number(b) - get.number(a));
                        var ts = target.getCards("h").sort((a, b) => get.number(b) - get.number(a));
                        if (get.number(hs[0]) > get.number(ts[0])) return 1;
                        if (get.effect(player, { name: "losehp" }, player, player) > 0) return Math.random() + 0.2;
                        if (player.getHp() > 2) return Math.random() - 0.5;
                        return 0;
                    }
                    return 0;
                });
            if (result.bool) {
                var target = result.targets[0];
                player.logSkill("hzhuri", target);
                var result2 = yield player.chooseToCompare(target);
                if (result2.bool) {
                    var cards = [result2.player, result2.target].filterInD("d");
                    cards = cards.filter(card => player.hasUseTarget(card));
                    if (cards.length) {
                        var result3 = yield player.chooseButton(["是否使用其中的牌？", cards]).set("ai", button => _status.event.player.getUseValue(button.link));
                        if (result3.bool) {
                            var card = result3.links[0];
                            player.$gain2(card, false);
                            game.delayx();
                            player.chooseUseTarget(true, card, false);
                        }
                    }
                } else {
                    var list = lib.skill.olsbranji.getList(trigger);
                    var result3 = yield player
                        .chooseControl("失去体力", "技能失效")
                        .set("prompt", "逐日：失去1点体力，或令此技能于本回合失效")
                        .set("ai", () => {
                            var player = _status.event.player;
                            if (player.getHp() > 2) {
                                var list = _status.event.list;
                                list.removeArray(player.skipList);
                                if (list.includes("phaseDraw") || list.includes("phaseUse")) return "失去体力";
                            }
                            if (get.effect(player, { name: "losehp" }, player, player) > 0) return "失去体力";
                            return "技能失效";
                        })
                        .set("list", list.slice(trigger.getParent().num, list.length));
                    player[result3.control == "失去体力" ? "loseHp" : "addTempSkill"](result3.control == "失去体力" ? 1 : "hzhuri_block");
                }
            }
        },
        subSkill: {
            block: {
                charlotte: true,
                mark: true,
                marktext: '<span style="text-decoration: line-through;">日</span>',
                intro: { content: "追不动太阳了" },
            },
        },
    },
            "h_jijiangliushan":{
                audio:"h_jijiangliushan1",
                unique:true,
                group:["h_jijiangliushan1"],
                zhuSkill:true,
                filter:function(event,player){
                    if(!player.hasZhuSkill('h_jijiangliushan')||!game.hasPlayer(function(current){
                        return current!=player&&current.group=='shu';
                    })) return false;
                    return !event.h_jijiangliushan&&(event.type!='phase'||!player.hasSkill('h_jijiangliushan3'));
                },
                enable:["chooseToUse","chooseToRespond"],
                viewAs:{
                    name:"sha",
                },
                filterCard:function(){return false},
                selectCard:-1,
                ai:{
                    order:function(){
                        return get.order({name:'sha'})+0.3;
                    },
                    respondSha:true,
                    skillTagFilter:function(player){
                        if(!player.hasZhuSkill('h_jijiangliushan')||!game.hasPlayer(function(current){
                            return current!=player&&current.group=='shu';
                        })) return false;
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
            },
            "h_jijiangliushan1":{
                audio:"ext:hh_山:2",
                trigger:{
                    player:["useCardBegin","respondBegin"],
                },
                logTarget:"targets",
                filter:function(event,player){
                    return event.skill=='h_jijiangliushan';
                },
                forced:true,
                content:function(){
                    "step 0"
                    delete trigger.skill;
                    trigger.getParent().set('h_jijiangliushan',true);
                    "step 1"
                    if(event.current==undefined) event.current=player.next;
                    if(event.current==player){
                        player.addTempSkill('h_jijiangliushan3');
                        event.finish();
                        trigger.cancel();
                        trigger.getParent().goto(0);
                    }
                    else if(event.current.group=='shu'){
                        var next=event.current.chooseToRespond('是否替'+get.translation(player)+'打出一张杀？',{name:'sha'});
                        next.set('ai',function(){
                            var event=_status.event;
                            return (get.attitude(event.player,event.source)-2);
                        });
                        next.set('source',player);
                        next.set('h_jijiangliushan',true);
                        next.set('skillwarn','替'+get.translation(player)+'打出一张杀');
                        next.noOrdering=true;
                        next.autochoose=lib.filter.autoRespondSha;
                    }
                    else{
                        event.current=event.current.next;
                        event.redo();
                    }
                    "step 2"
                    if(result.bool){
                        event.finish();
                        trigger.card=result.card;
                        trigger.cards=result.cards;
                        trigger.throw=false;
                        if(typeof event.current.ai.shown=='number'&&event.current.ai.shown<0.95){
                            event.current.ai.shown+=0.3;
                            if(event.current.ai.shown>0.95) event.current.ai.shown=0.95;
                        }
                    }
                    else{
                        event.current=event.current.next;
                        event.goto(1);
                    }
                },
            },
            "h_jijiangliushan3":{
                trigger:{
                    global:["useCardAfter","useSkillAfter","phaseAfter"],
                },
                silent:true,
                charlotte:true,
                filter:function(event){
                    return event.skill!='h_jijiangliushan'&&event.skill!='qinwang';
                },
                content:function(){
                    player.removeSkill('h_jijiangliushan3');
                },
                forced:true,
                popup:false,
            },
            "h_fangquan":{
                audio:"ext:hh_山:2",
                trigger:{
                    player:"phaseUseBefore",
                },
                filter:function(event,player){
                    return player.countCards('h')>0&&!player.hasSkill('h_fangquan3');
                },
                direct:true,
                content:function(){
                    "step 0"
                    var fang=player.countMark('h_fangquan2')==0&&player.hp>=2&&player.countCards('h')<=player.hp+1;
                    player.chooseBool(get.prompt2('h_fangquan')).set('ai',function(){
                        if(!_status.event.fang) return false;
                        return game.hasPlayer(function(target){
                            if(target.hasJudge('lebu')||target==player) return false;
                            if(get.attitude(player,target)>4){
                                return (get.threaten(target)/Math.sqrt(target.hp+1)/Math.sqrt(target.countCards('h')+1)>0);
                            }
                            return false;
                        });
                    }).set('fang',fang);
                    "step 1"
                    if(result.bool){
                        player.logSkill('h_fangquan');
                        trigger.cancel();
                        player.addTempSkill('h_fangquan2');
                        player.addMark('h_fangquan2',1,false);
                        player.addTempSkill('h_fangquan4');
                        //player.storage.h_fangquan=result.targets[0];
                    }
                },
            },
            "h_fangquan2":{
                trigger:{
                    player:"phaseEnd",
                },
                forced:true,
                popup:false,
                audio:"ext:hh_山:false",
                onremove:true,
                content:function(){
                    "step 0"
                    event.count=player.countMark(event.name);
                    player.removeMark(event.name,event.count);
                    "step 1"
                    event.count--;
                    player.chooseToDiscard('是否弃置一张牌并令一名其他角色进行一个额外回合？').set('logSkill',player.name=='re_liushan'?'reh_fangquan':'h_fangquan').ai=function(card){
                        return 20-get.value(card);
                    };
                    "step 2"
                    if(result.bool){
                        player.chooseTarget(true,'请选择进行额外回合的目标角色',lib.filter.notMe).ai=function(target){
                            if(target.hasJudge('lebu')) return -1;
                            if(get.attitude(player,target)>4){
                                return get.threaten(target)/Math.sqrt(target.hp+1)/Math.sqrt(target.countCards('h')+1);
                            }
                            return -1;
                        };
                    }
                    else event.finish();
                    "step 3"
                    var target=result.targets[0];
                    player.line(target,'fire');
                    target.markSkillCharacter('h_fangquan',player,'放权','进行一个额外回合');
                    target.insertPhase();
                    target.addSkill('h_fangquan3');
                    if(event.count>0) event.goto(1);
                },
            },
            "h_fangquan3":{
                trigger:{
                    player:["phaseAfter","phaseCancelled"],
                },
                forced:true,
                popup:false,
                audio:"ext:hh_山:false",
                content:function(){
                    player.unmarkSkill('h_fangquan');
                    player.removeSkill('h_fangquan3');
                },
            },
            "h_fangquan4":{
                mod:{
                    maxHandcardBase:function(player,num){
                        return player.maxHp;
                    },
                },
            },
            "h_xiangle":{
                audio:"ext:hh_山:2",
                trigger:{
                    target:"useCardToTargeted",
                },
                forced:true,
                filter:function(event,player){
                    return event.card.name=='sha';
                },
                content:function(){
                    "step 0"
                    var eff=get.effect(player,trigger.card,trigger.player,trigger.player);
                    trigger.player.chooseToDiscard('享乐：弃置一张基本牌，否则杀对'+get.translation(player)+'无效',function(card){
                        return get.type(card)=='basic';
                    }).set('ai',function(card){
                        if(_status.event.eff>0){
                            return 10-get.value(card);
                        }
                        return 0;
                    }).set('eff',eff);
                    "step 1"
                    if(result.bool==false){
                        trigger.getParent().excluded.add(player);
                    }
                },
                ai:{
                    effect:{
                        target:function(card,player,target,current){
                            if(card.name=='sha'&&get.attitude(player,target)<0){
                                if(_status.event.name=='h_xiangle') return;
                                var bs=player.getCards('h',{type:'basic'});
                                if(bs.length<2) return 0;
                                if(player.hasSkill('jiu')||player.hasSkill('tianxianjiu')) return;
                                if(bs.length<=3&&player.countCards('h','sha')<=1){
                                    for(var i=0;i<bs.length;i++){
                                        if(bs[i].name!='sha'&&get.value(bs[i])<7){
                                            return [1,0,1,-0.5];
                                        }
                                    }
                                    return 0;
                                }
                                return [1,0,1,-0.5];
                            }
                        },
                    },
                },
            },
            "h_ruoyu":{
                skillAnimation:true,
                animationColor:"fire",
                audio:"ext:hh_山:2",
                unique:true,
                juexingji:true,
                zhuSkill:true,
                keepSkill:true,
                derivation:["h_jijiang","h_sishu"],
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                forced:true,
                filter:function(event,player){
                    if(!player.hasZhuSkill('h_ruoyu')) return false;
                    if(player.storage.h_ruoyu) return false;
                    return player.isMinHp();
                },
                content:function(){
                    'step 0'
                    player.storage.h_ruoyu=true;
                    player.gainMaxHp();
                    'step 1'
                    player.recover();
                    game.log(player,'获得了技能','#g【思蜀】','和','#g【激将】');
                    player.addSkill('h_sishu');
                    if(player.hasSkill('h_ruoyu')){
                        player.addSkill('h_jijiangliushan');
                    }
                    else{
                        player.addAdditionalSkill('h_ruoyu','h_jijiangliushan');
                    }
                    if(!player.isZhu){
                        player.storage.zhuSkill_h_ruoyu=['h_jijiangliushan'];
                    }
                    else{
                        event.trigger('zhuUpdate');
                    }
                    player.awakenSkill('h_ruoyu');
                },
            },
            "h_sishu":{
                audio:"ext:hh_山:2",
                trigger:{
                    player:"phaseUseBegin",
                },
                direct:true,
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt2('h_sishu')).ai=function(target){
                        var att=get.attitude(_status.event.player,target);
                        if(target.countMark('h_sishu2')%2==1) return -att;
                        return att;
                    }
                    'step 1'
                    if(result.bool){
                        var target=result.targets[0];
                        player.logSkill('h_sishu',target)
                        target.addSkill('h_sishu2');
                        target.addMark('h_sishu2',1,false);
                    }
                },
            },
            "h_sishu2":{
                charlotte:true,
                marktext:"思",
                intro:{
                    name:"思蜀",
                    content:"本局游戏内计算【乐不思蜀】的效果时反转#次",
                },
                mod:{
                    judge:function(player,result){
                        if(_status.event.cardname=='lebu'&&player.countMark('h_sishu2')%2==1){
                            if(result.bool==false){
                                result.bool=true;
                            }
                            else{
                                result.bool=false;
                            }
                        }
                    },
                },
            },
            "h_jiang":{
                shaRelated:true,
                audio:"ext:hh_山:2",
                trigger:{
                    player:"useCardToPlayered",
                    target:"useCardToTargeted",
                },
                filter:function(event,player){
                    if(!(event.card.name=='juedou'||(event.card.name=='sha'&&get.color(event.card)=='red'))) return false;
                    return player==event.target||event.getParent().triggeredTargets3.length==1;
                },
                frequent:true,
                content:function(){
                    player.draw();
                },
                ai:{
                    effect:{
                        target:function(card,player,target){
                            if(card.name=='sha'&&get.color(card)=='red') return [1,0.6];
                        },
                        player:function(card,player,target){
                            if(card.name=='sha'&&get.color(card)=='red') return [1,1];
                        },
                    },
                },
            },
                hjiang: {
        audio: 2,
        audio: "h_jiang",
        inherit: "h_jiang",
        group: "hjiang_gain",
        subSkill: {
            gain: {
                audio: "h_jiang",
                trigger: { global: ["loseAfter", "loseAsyncAfter"] },
                usable: 1,
                filter: function (event, player) {
                    if (player.hp < 1 || event.type != "discard" || event.position != ui.discardPile) return false;
                    var filter = card => card.name == "juedou" || (card.name == "sha" && get.color(card, false) == "red");
                    var cards = event.getd().filter(filter);
                    if (!cards.filter(card => get.position(card, true) == "d").length) return false;
                    var searched = false;
                    if (
                        game.getGlobalHistory("cardMove", function (evt) {
                            if (searched || evt.type != "discard" || evt.position != ui.discardPile) return false;
                            var evtx = evt;
                            if (evtx.getlx === false) evtx = evt.getParent();
                            var cards = evtx.getd().filter(filter);
                            if (!cards.length) return false;
                            searched = true;
                            return evtx != event;
                        }).length > 0
                    )
                        return false;
                    return true;
                },
                prompt2: function (event, player) {
                    var cards = event.getd().filter(function (card) {
                        return (card.name == "juedou" || (card.name == "sha" && get.color(card, false) == "red")) && get.position(card, true) == "d";
                    });
                    return "失去1点体力并获得" + get.translation(cards);
                },
                check: function (event, player) {
                    return player.hp > 1 && !player.storage.hunzi;
                },
                content: function () {
                    player.loseHp();
                    var cards = trigger.getd().filter(function (card) {
                        return (card.name == "juedou" || (card.name == "sha" && get.color(card, false) == "red")) && get.position(card, true) == "d";
                    });
                    if (cards.length > 0) player.gain(cards, "gain2");
                },
            },
        },
    },
            "h_hunzi":{
                skillAnimation:true,
                animationColor:"wood",
                audio:"ext:hh_山:2",
                juexingji:true,
                derivation:["hyingzisc","h_yinghunsc"],
                unique:true,
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                filter:function(event,player){
                    return player.hp<=2&&!player.storage.hunzi;
                },
                forced:true,
                content:function(){
                    player.loseMaxHp();
                    player.addSkill('hyingzisc');
                    player.addSkill('h_yinghunsc');
                    game.log(player,'获得了技能','#g【英姿】和【英魂】')
                    player.awakenSkill(event.name);
                    player.storage[event.name]=true;
                },
                ai:{
                    threaten:function(player,target){
                        if(target.hp==1) return 2;
                        return 0.5;
                    },
                    maixie:true,
                    effect:{
                        target:function(card,player,target){
                            if(!target.hasFriend()) return;
                            if(get.tag(card,'damage')==1&&target.hp==3&&!target.isTurnedOver()&&
                            _status.currentPhase!=target&&get.distance(_status.currentPhase,target,'absolute')<=3) return [0.5,1];
                        },
                    },
                },
            },
            "hyingzisc":{
        audio: 2,
        trigger: { player: "phaseDrawBegin2" },
        forced: true,
        getNum: function (player) {
            return (player.countCards("h") >= 1) + (player.hp >= 2) + (player.countCards("e") >= 1);
        },
        filter: function (event, player) {
            return !event.numFixed && lib.skill.hyingzisc.getNum(player) > 0;
        },
        content: function () {
            var num = lib.skill.hyingzisc.getNum(player);
            trigger.num += num;
            player.addTempSkill("hyingzisc_limit");
            player.addMark("hyingzisc_limit", num, false);
        },
        ai: {
            threaten: 2,
        },
        subSkill: {
            limit: {
                charlotte: true,
                forced: true,
                onremove: true,
                marktext: "英",
                intro: {
                    content: "本回合手牌上限+#",
                },
                mod: {
                    maxHandcard: function (player, num) {
                        return num + player.countMark("hyingzisc_limit");
                    },
                },
            },
        },
            },
            "h_yinghunsc":{
                audio:"ext:hh_山:2",
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                filter:function(event,player){
                    return player.hp<player.maxHp;
                },
                direct:true,
                content:function(){
                    "step 0"
                    player.chooseTarget(get.prompt2('h_yinghunsc'),function(card,player,target){
                        return player!=target;
                    }).set('ai',function(target){
                        var player=_status.event.player;
                        if(player.maxHp-player.hp==1&&target.countCards('he')==0){
                            return 0;
                        }
                        if(get.attitude(_status.event.player,target)>0){
                            return 10+get.attitude(_status.event.player,target);
                        }
                        if(player.maxHp-player.hp==1){
                            return -1;
                        }
                        return 1;
                    });
                    "step 1"
                    if(result.bool){
                        event.num=player.maxHp-player.hp;
                        if(player.countCards('e')>=player.hp){
                            event.num=player.maxHp;
                        }
                        player.logSkill('h_yinghunsc',result.targets);
                        event.target=result.targets[0];
                        if(event.num==1){
                            event.directcontrol=true;
                        }
                        else{
                            var str1='摸'+get.cnNumber(event.num,true)+'弃一';
                            var str2='摸一弃'+get.cnNumber(event.num,true);
                            player.chooseControl(str1,str2,function(event,player){
                                return _status.event.choice;
                            }).set('choice',get.attitude(player,event.target)>0?str1:str2);
                            event.str=str1;
                        }
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    if(event.directcontrol||result.control==event.str){
                        event.target.draw(event.num);
                        event.target.chooseToDiscard(true,'he');
                    }
                    else{
                        event.target.draw();
                        event.target.chooseToDiscard(event.num,true,'he');
                    }
                },
                ai:{
                    threaten:function(player,target){
                        if(target.hp==1||target.countCards('e')>=target.hp) return 2;
                        if(target.hp==target.maxHp) return 0.5;
                        if(target.hp==2) return 1.5;
                        return 0.5;
                    },
                    maixie:true,
                    effect:{
                        target:function(card,player,target){
                            if(target.maxHp<=3) return;
                            if(get.tag(card,'damage')){
                                if(target.hp==target.maxHp) return [0,1];
                            }
                            if(get.tag(card,'recover')&&player.hp>=player.maxHp-1) return [0,0];
                        },
                    },
                },
            },
            "h_zhiba":{
                audio:"ext:hh_山:2",
                unique:true,
                zhuSkill:true,
                global:"h_zhiba2",
            },
            "h_zhiba2":{
                ai:{
                    order:1,
                    result:{
                        target:function(player,target){
                            if(player.hasZhuSkill('h_zhiba')&&!player.hasSkill('h_zhiba3')&&target.group=='wu'){
                                if(player.countCards('h',function(card){
                                    var val=get.value(card);
                                    if(val<0) return true;
                                    if(val<=5){
                                        return card.number>=12;
                                    }
                                    if(val<=6){
                                        return card.number>=13;
                                    }
                                    return false;
                                })>0) return -1;
                                return 0;
                            }
                            else{
                                if(player.countCards('h','du')&&get.attitude(player,target)<0) return -1;
                                if(player.countCards('h')<=player.hp) return 0;
                                var maxnum=0;
                                var cards2=target.getCards('h');
                                for(var i=0;i<cards2.length;i++){
                                    if(cards2[i].number>maxnum){
                                        maxnum=cards2[i].number;
                                    }
                                }
                                if(maxnum>10) maxnum=10;
                                if(maxnum<5&&cards2.length>1) maxnum=5;
                                var cards=player.getCards('h');
                                for(var i=0;i<cards.length;i++){
                                    if(cards[i].number<maxnum) return 1;
                                }
                                return 0;
                            }
                        },
                    },
                },
                enable:"phaseUse",
                prompt:"请选择〖制霸〗的目标",
                filter:function(event,player){
                    if(player.hasZhuSkill('h_zhiba')&&!player.hasSkill('h_zhiba3')&&game.hasPlayer(function(current){
                        return current!=player&&current.group=='wu'&&player.canCompare(current);
                    })) return true;
                    return (player.group=='wu'&&game.hasPlayer(function(current){
                        return current!=player&&current.hasZhuSkill('h_zhiba',player)&&!current.hasSkill('h_zhiba3')&&player.canCompare(current);
                    }));
                },
                filterTarget:function(card,player,target){
                    if(player.hasZhuSkill('h_zhiba')&&!player.hasSkill('h_zhiba3')&&target.group=='wu'&&player.canCompare(target)) return true;
                    return player.group=='wu'&&target.hasZhuSkill('h_zhiba',player)&&!target.hasSkill('h_zhiba3')&&player.canCompare(target);
                },
                prepare:function(cards,player,targets){
                    if(player.hasZhuSkill('h_zhiba')) player.logSkill('h_zhiba')
                    if(targets[0].hasZhuSkill('h_zhiba',player)) targets[0].logSkill('h_zhiba');
                },
                direct:true,
                clearTime:true,
                contentBefore:function(){
                    'step 0'
                    var list=[];
                    if(player.hasZhuSkill('h_zhiba')&&targets[0].group=='wu'&&!player.hasSkill('h_zhiba3')) list.push(player);
                    if(player.group=='wu'&&targets[0].hasZhuSkill('h_zhiba')&&!targets[0].hasSkill('h_zhiba3')) list.push(targets[0]);
                    if(list.length==1){
                        event.target=list[0];
                        event.goto(2);
                    }
                    else player.chooseTarget(true,'请选择获得所有拼点牌的角色',function(card,player,target){
                        return _status.event.list.contains(target);
                    }).set('list',list);
                    'step 1'
                    event.target=result.targets[0];
                    'step 2'
                    target.addTempSkill('h_zhiba3','phaseUseEnd')
                    if(target==targets[0]){
                        target.chooseBool('是否接受来自'+get.translation(player)+'的拼点请求？').set('choice',(get.attitude(target,player)>0||target.countCards('h',function(card){
                            var val=get.value(card);
                            if(val<0) return true;
                            if(val<=5){
                                return card.number>=12;
                            }
                            if(val<=6){
                                return card.number>=13;
                            }
                            return false;
                        })>0)).set('ai',function(){return _status.event.choice});
                    }
                    else event._result={bool:true};
                    'step 3'
                    if(result.bool) event.getParent().zhiba_target=target;
                    else{
                        game.log(target,'拒绝了',player,'的拼点请求');
                        target.chat('拒绝');
                    }
                },
                content:function(){
                    'step 0'
                    event.source=event.getParent().zhiba_target;
                    if(!event.source){
                        event.finish();
                    }
                    'step 1'
                    player.chooseToCompare(target).set('small',target==source&&get.attitude(player,target)>0).clear=false;
                    'step 2'
                    if(player==source&&result.bool||target==source&&!result.bool){
                        event.cards=[result.player,result.target].filterInD('d');
                        if(!event.cards.length) event.finish();
                        else source.chooseControl('ok','cancel2').set('dialog',['是否获得拼点牌？',event.cards]).set('ai',function(){
                            if(get.value(event.cards,source,'raw')<=0) return false;
                            return true;
                        });
                    }
                    else event.finish();
                    'step 3'
                    if(result.control!='cancel2') source.gain(event.cards,'gain2','log');
                    else ui.clear();
                },
            },
            "h_zhiba3":{
            },
            "h_caiwenjic":{
                audio:"ext:hh_山:true",
                trigger:{
                    global:"gameDrawBefore",
                },
                forced:true,
                content:function (){
    },
            },
            "h_caiwenjis":{
                audio:"ext:hh_山:true",
                trigger:{
                    source:"dieBegin",
                },
                frequent:true,
                content:function(){ 
    },
            },
            "h_chenqing":{
                audio:"ext:hh_山:9",
                trigger:{
                    global:"dying",
                },
                filter:function(event,player){
                    return event.player.hp<=0&&!player.hasSkill('h_chenqing2');
                },
                direct:true,
                content:function(){
                    'step 0'
                    player.chooseTarget(get.prompt2('h_chenqing'),function(card,player,target){
                        return target!=player&&target!=_status.event.getTrigger().player;
                    }).set('ai',function(target){
                        var player=_status.event.player;
                        var trigger=_status.event.getTrigger();
                        if(get.attitude(player,trigger.player)>0){
                            var att1=get.attitude(target,player);
                            var att2=get.attitude(target,trigger.player);
                            var att3=get.attitude(player,target);
                            if(att3<0) return 0;
                            return att1/2+att2+att3;
                        }
                        else{
                            return 0;
                            // return get.attitude(player,target);
                        }
                    });
                    'step 1'
                    if(result.bool){
                        player.addTempSkill('h_chenqing2','roundStart');
                        event.target=result.targets[0];
                        event.target.draw(4);
                        player.logSkill('h_chenqing',event.target);
                    }
                    else{
                        event.finish();
                    }
                    'step 2'
                    var target=event.target;
                    var tosave=trigger.player;
                    var att=get.attitude(target,tosave);
                    var hastao=target.countCards('h','tao');
                    target.chooseToDiscard(4,true,'he').set('ai',function(card){
                        var hastao=_status.event.hastao;
                        var att=_status.event.att;
                        if(!hastao&&att>0){
                            var suit=get.suit(card);
                            for(var i=0;i<ui.selected.cards.length;i++){
                                if(get.suit(ui.selected.cards[i])==suit){
                                    return -4-get.value(card);
                                }
                            }
                        }
                        if(att<0&&ui.selected.cards.length==3){
                            var suit=get.suit(card);
                            for(var i=0;i<ui.selected.cards.length;i++){
                                if(get.suit(ui.selected.cards[i])==suit){
                                    return -get.value(card);
                                }
                            }
                            return -10-get.value(card);
                        }
                        return -get.value(card);
                    }).set('hastao',hastao).set('att',att);
                    'step 3'
                    if(result.cards&&result.cards.length==4){
                        var suits=[];
                        for(var i=0;i<result.cards.length;i++){
                            suits.add(get.suit(result.cards[i]));
                        }
                        if(suits.length==4&&game.checkMod({name:'tao',isCard:true},player,trigger.player,'unchanged','cardSavable',player)){
                            event.target.useCard({name:'tao',isCard:true},trigger.player);
                        }
                    }
                },
                ai:{
                    expose:0.2,
                    threaten:1.5,
                },
            },
            "h_mozhi":{
                audio:"ext:hh_山:9",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                direct:true,
                filter:function(event,player){
                    return player.getHistory('useCard',function(evt){
                        return evt.isPhaseUsing()&&['basic','trick'].contains(get.type(evt.card));
                    }).length>0&&player.countCards('h')>0;
                },
                content:function(){
                    "step 0"
                    event.count=2;
                    event.history=player.getHistory('useCard',function(evt){
                        return evt.isPhaseUsing()&&['basic','trick'].contains(get.type(evt.card));
                    })
                    "step 1"
                    event._result={};
                    if(event.count&&event.history.length&&player.countCards('h')){
                        event.count--;
                        var card=event.history.shift().card;
                        card={name:card.name,nature:card.nature};
                        if(card.name!='jiu'&&lib.filter.cardEnabled(card)){
                            if(game.hasPlayer(function(current){
                                return player.canUse(card,current);
                            })){
                                lib.skill.h_mozhix.viewAs=card;
                                var next=player.chooseToUse();
                                if(next.isOnline()){
                                    player.send(function(card){
                                        lib.skill.h_mozhix.viewAs=card;
                                    },card)
                                }
                                next.logSkill='h_mozhi';
                                next.set('openskilldialog','默识：将一张手牌当'+get.translation(card)+'使用');
                                next.set('norestore',true);
                                next.set('_backupevent','h_mozhix');
                                next.set('custom',{
                                    add:{},
                                    replace:{window:function(){}}
                                });
                                next.backup('h_mozhix');
                            }
                        }
                    }
                    "step 2"
                    if(result&&result.bool) event.goto(1);
                },
            },
            "h_mozhix":{
                filterCard:function(card){
                    return get.itemtype(card)=='card';
                },
                selectCard:1,
                popname:true,
            },
            "h_chenqing2":{
            },
            "h_duanchang":{
                audio:"ext:hh_山:2",
                forbid:["boss"],
                trigger:{
                    player:"die",
                },
                forced:true,
                forceDie:true,
                skillAnimation:true,
                animationColor:"gray",
                filter:function(event){
                    return event.source&&event.source.isIn();
                },
                content:function(){
                    trigger.source.clearSkills();
                },
                logTarget:"source",
                ai:{
                    threaten:function(player,target){
                        if(target.hp==1) return 0.2;
                        return 1.5;
                    },
                    effect:{
                        target:function(card,player,target,current){
                            if(!target.hasFriend()) return;
                            if(target.hp<=1&&get.tag(card,'damage')) return [1,0,0,-2];
                        },
                    },
                },
            },
                h_zhijian: {
        audio: 2,
        enable: "phaseUse",
        filter: function (event, player) {
            return player.countCards("h", { type: "equip" }) > 0;
        },
        filterCard: function (card) {
            return get.type(card) == "equip";
        },
        position: "h",
        check: function (card) {
            var player = _status.currentPhase;
            if (player.countCards("h", { subtype: get.subtype(card) }) > 1) {
                return 11 - get.equipValue(card);
            }
            return 6 - get.value(card);
        },
        filterTarget: function (card, player, target) {
            if (target.isMin()) return false;
            return  target.canEquip(card, true);
        },
        content: function () {
            target.equip(cards[0]);
            player.draw();
        },
        discard: false,
        lose: false,
        prepare: function (cards, player, targets) {
            player.$give(cards, targets[0], false);
        },
        ai: {
            basic: {
                order: 10,
            },
            result: {
                target: function (player, target) {
                    var card = ui.selected.cards[0];
                    if (card) return get.effect(target, card, target, target);
                    return 0;
                },
            },
            threaten: 1.35,
        },
    },
    h_guzheng: {
        audio: 2,
        trigger: {
            global: ["loseAfter", "loseAsyncAfter"],
        },
        filter: function (event, player) {
            if (event.type != "discard") return false;
            if (player.hasSkill("h_guzheng_used")) return false;
            var phaseName;
            for (var name of lib.phaseName) {
                var evt = event.getParent(name);
                if (!evt || evt.name != name) continue;
                phaseName = name;
                break;
            }
            if (!phaseName) return false;
            return game.hasPlayer(current => {
                if (current == player) return false;
                var evt = event.getl(current);
                if (!evt || !evt.cards2 || evt.cards2.filterInD("d").length < 2) return false;
                return true;
            });
        },
        checkx: function (event, player, cards) {
            if (cards.length > 2 || get.attitude(player, event.player) > 0) return true;
            for (var i = 0; i < cards.length; i++) {
                if (get.value(cards[i], event.player, "raw") < 0) return true;
            }
            return false;
        },
        direct: true,
        preHidden: true,
        content: function () {
            "step 0";
            var targets = [],
                cardsList = [];
            var players = game.filterPlayer().sortBySeat(_status.currentPhase);
            for (var current of players) {
                if (current == player) continue;
                var cards = [];
                var evt = trigger.getl(current);
                if (!evt || !evt.cards2) continue;
                var cardsx = evt.cards2.filterInD("d");
                cards.addArray(cardsx);
                if (cards.length) {
                    targets.push(current);
                    cardsList.push(cards);
                }
            }
            event.targets = targets;
            event.cardsList = cardsList;
            "step 1";
            var target = targets.shift();
            var cards = event.cardsList.shift();
            event.target = target;
            event.cards = cards;
            player
                .chooseButton(2, [get.prompt("h_guzheng", target), '<span class="text center">被选择的牌将成为对方收回的牌</span>', cards, [["获得剩余的牌", "放弃剩余的牌"], "tdnodes"]])
                .set("filterButton", function (button) {
                    var type = typeof button.link;
                    if (ui.selected.buttons.length && type == typeof ui.selected.buttons[0].link) return false;
                    return true;
                })
                .set("check", lib.skill.h_guzheng.checkx(trigger, player, cards))
                .set("ai", function (button) {
                    if (typeof button.link == "string") {
                        return button.link == "获得剩余的牌" ? 1 : 0;
                    }
                    if (_status.event.check) {
                        return 20 - get.value(button.link, _status.event.getTrigger().player);
                    }
                    return 0;
                })
                .setHiddenSkill("h_guzheng");
            "step 2";
            if (result.bool) {
                player.logSkill("h_guzheng", target);
                player.addTempSkill("h_guzheng_used", ["phaseZhunbeiAfter", "phaseDrawAfter", "phaseJudgeAfter", "phaseUseAfter", "phaseDiscardAfter", "phaseJieshuAfter"]);
                if (typeof result.links[0] != "string") result.links.reverse();
                var card = result.links[1];
                target.gain(card, "gain2");
                event.cards.remove(card);
                if (result.links[0] != "获得剩余的牌") event.finish();
            } else if (event.targets.length) event.goto(1);
            else event.finish();
            "step 3";
            var cards = cards.filterInD("d");
            if (cards.length > 0) player.gain(cards, "gain2");
        },
        ai: {
            threaten: 1.3,
            expose: 0.2,
        },
        subSkill: {
            used: {
                charlotte: true,
            },
        },
    },
            "h_huanhua":{
                audio:"ext:hh_山:2",
                trigger:{
                    player:"phaseEnd",
                    global:"gameDrawBefore",
                },
                forced:true,
                content:function (){
        if(player.maxHp<3){
            player.gainMaxHp(3-player.maxHp)
        };
        if(player.maxHp>4){
            player.loseMaxHp(player.maxHp-4)
        };
        "step 0" 
                player.clearSkills();
        "step 1" 
        player.addSkill('h_huanhua'); 
              "step 2"  
        var list=[];
for(var i in lib.skill){
var info=lib.skill[i];
if(lib.translate[i+'_info']!=undefined&&info&&(info.enable)&&!info.zhuSkill&&!info.charlotte&&!info.equipSkill&&!info.imited) list.push(i);
};
var skill=list.randomGet();
player.addSkill(skill);
game.log(player,'获得了技能【'+get.translation(skill)+'】');
"step 3" 
var list=[];
for(var i in lib.skill){
var info=lib.skill[i];
if(lib.translate[i+'_info']!=undefined&&info&&(info.forced)&&!info.zhuSkill&&!info.charlotte&&!info.equipSkilll&&!info.imited&!info.locked) list.push(i);
};
var skill=list.randomGet();
player.addSkill(skill);
game.log(player,'获得了技能【'+get.translation(skill)+'】');  
"step 4" 
var list=[];
for(var i in lib.skill){
var info=lib.skill[i];
if(lib.translate[i+'_info']!=undefined&&info&&(info.locked)&&!info.zhuSkill&&!info.charlotte&&!info.equipSkill&&!info.imited) list.push(i);
};
var skill=list.randomGet();
player.addSkill(skill);
game.log(player,'获得了技能【'+get.translation(skill)+'】');          
          
    },
            },
            "h_qianbian":{
                trigger:{
                    global:"gameDrawBefore",
                },
                forced:true,
                content:function (){
        "step 0" 
        player.chooseBool('【千变】：是否将自己的一张武将牌替换为“左慈”？').set('ai',function(){ 
            return true; 
        }); 
        "step 1" 
        if(result.bool){ 
            if(player.name2!=undefined){ 
                player.chooseControl(player.name,player.name2).set('prompt','请选择要更换的武将牌');
            }else event._result={control:player.name}; 
        } 
        else event.finish(); 
        "step 2" 
        player.reinit(result.control,'h_qbzuoci'); 
        if(_status.characterlist){ 
            _status.characterlist.add(result.control); 
            _status.characterlist.remove('h_qbzuoci');
        } 
},
            },
            "h_huashen":{
                audio:"ext:hh_山:2",
                unique:true,
                direct:true,
                content:function(){
                    "step 0"
                    _status.noclearcountdown=true;
                    event.videoId=lib.status.videoId++;
                    var cards=player.storage.h_huashen.character.slice(0);
                    var skills=[];
                    var sto=player.storage.h_huashen;
                    for(var i in player.storage.h_huashen.map){
                        skills.addArray(player.storage.h_huashen.map[i]);
                    }
                    var cond='out';
                    if(event.triggername=='phaseBegin'){
                        cond='in';
                    }
                    skills.randomSort();
                    skills.sort(function(a,b){
                        return get.skillRank(b,cond)-get.skillRank(a,cond);
                    });
                    event.aiChoice=skills[0];
                    var choice='更换技能';
                    if(event.aiChoice==player.storage.h_huashen.current2||get.skillRank(event.aiChoice,cond)<1) choice='弃置化身';
                    if(player.isOnline2()){
                        player.send(function(cards,id){
                            var dialog=ui.create.dialog('是否发动【化身】？',[cards,'character']);
                            dialog.videoId=id;
                        },cards,event.videoId);
                    }
                    event.dialog=ui.create.dialog(get.prompt('h_huashen'),[cards,'character']);
                    event.dialog.videoId=event.videoId;
                    if(!event.isMine()){
                        event.dialog.style.display='none';
                    }
                    if(event.triggername=='h_huashen') event._result={control:'更换技能'};
                    else player.chooseControl('弃置化身','更换技能','cancel2').set('ai',function(){
                        return _status.event.choice;
                    }).set('choice',choice);
                    "step 1"
                    event.control=result.control;
                    if(event.control=='cancel2'){
                        if(player.isOnline2()){
                            player.send('closeDialog',event.videoId);
                        }
                        delete _status.noclearcountdown;
                        if(!_status.noclearcountdown){
                            game.stopCountChoose();
                        }
                        event.dialog.close();
                        event.finish();return;
                    }
                    if(!event.logged){player.logSkill('h_huashen');event.logged=true}
                    var next=player.chooseButton(true).set('dialog',event.videoId);
                    if(event.control=='弃置化身'){
                        next.set('selectButton',[1,2]);
                        next.set('filterButton',function(button){
                            return button.link!=_status.event.current;
                        });
                        next.set('current',player.storage.h_huashen.current);
                    }
                    else{
                        next.set('ai',function(button){
                            return player.storage.h_huashen.map[button.link].contains(_status.event.choice)?2.5:1+Math.random();
                        });
                        next.set('choice',event.aiChoice);
                    }
                    var prompt=event.control=='弃置化身'?'选择弃置至多两张化身':'选择要切换的化身';
                    var func=function(id,prompt){
                        var dialog=get.idDialog(id);
                        if(dialog){
                            dialog.content.childNodes[0].innerHTML=prompt;
                        }
                    }
                    if(player.isOnline2()){
                        player.send(func,event.videoId,prompt);
                    }
                    else if(event.isMine()){
                        func(event.videoId,prompt);
                    }
                    "step 2"
                    if(result.bool&&event.control!='弃置化身'){
                        event.card=result.links[0];
                        var func=function(card,id){
                            var dialog=get.idDialog(id);
                            if(dialog){
                                for(var i=0;i<dialog.buttons.length;i++){
                                    if(dialog.buttons[i].link==card){
                                        dialog.buttons[i].classList.add('selectedx');
                                    }
                                    else{
                                        dialog.buttons[i].classList.add('unselectable');
                                    }
                                }
                            }
                        }
                        if(player.isOnline2()){
                            player.send(func,event.card,event.videoId);
                        }
                        else if(event.isMine()){
                            func(event.card,event.videoId);
                        }
                        var list=player.storage.h_huashen.map[event.card].slice(0);
                        list.push('返回');
                        player.chooseControl(list).set('choice',event.aiChoice).set('ai',function(){
                            return _status.event.choice;
                        });
                    }
                    else{
                        lib.skill.h_huashen.removeHuashen(player,result.links.slice(0));
                        lib.skill.h_huashen.addHuashens(player,result.links.length);
                    }
                    "step 3"
                    if(result.control=='返回'){
                        var func=function(id){
                            var dialog=get.idDialog(id);
                            if(dialog){
                                for(var i=0;i<dialog.buttons.length;i++){
                                    dialog.buttons[i].classList.remove('selectedx');
                                    dialog.buttons[i].classList.remove('unselectable');
                                }
                            }
                        }
                        if(player.isOnline2()){
                            player.send(func,event.videoId);
                        }
                        else if(event.isMine()){
                            func(event.videoId);
                        }
                        event._result={control:'更换化身'};
                        event.goto(1);
                        return;
                    }
                    if(player.isOnline2()){
                        player.send('closeDialog',event.videoId);
                    }
                    event.dialog.close();
                    delete _status.noclearcountdown;
                    if(!_status.noclearcountdown){
                        game.stopCountChoose();
                    }
                    if(event.control=='弃置化身') return;
                    if(player.storage.h_huashen.current!=event.card){
                        player.storage.h_huashen.current=event.card;
                        game.broadcastAll(function(character,player){
                            player.sex=lib.character[character][0];
                            player.group=lib.character[character][1];
                            player.node.name.dataset.nature=get.groupnature(player.group);
                        },event.card,player);
                    }
                    var link=result.control;
                    player.storage.h_huashen.current2=link;
                    if(!player.additionalSkills.h_huashen||!player.additionalSkills.h_huashen.contains(link)){
                        player.addAdditionalSkill('h_huashen',link);
                        player.flashAvatar('h_huashen',event.card);
                        game.log(player,'获得技能','#g【'+get.translation(link)+'】');
                        player.popup(link);
                        player.syncStorage('h_huashen');
                        player.updateMarks('h_huashen');
                    }
                },
                init:function(player,skill){
                    if(!player.storage[skill]) player.storage[skill]={
                        character:[],
                        map:{},
                    }
                },
                group:"h_huashen_init",
                trigger:{
                    player:["phaseBegin","phaseEnd","h_huashen"],
                },
                filter:function(event,player,name){
                    //if(name=='phaseBegin'&&game.phaseNumber==1) return false;
                    return player.storage.h_huashen&&player.storage.h_huashen.character.length>0;
                },
                banned:["lisu","sp_xiahoudun","xushao","zhoutai","old_zhoutai"],
                addHuashen:function(player){
                    if(!player.storage.h_huashen) return;
                    if(!_status.characterlist){
                        if(_status.connectMode) var list=get.charactersOL();
                        else{
                            var list=[];
                            for(var i in lib.character){
                                if(lib.filter.characterDisabled2(i)||lib.filter.characterDisabled(i)) continue;
                                list.push(i);
                            }
                        }
                        game.countPlayer2(function(current){
                            list.remove(current.name);
                            list.remove(current.name1);
                            list.remove(current.name2);
                            if(current.storage.h_huashen&&current.storage.h_huashen.character) list.removeArray(current.storage.h_huashen.character)
                        });
                        _status.characterlist=list;
                    }
                    _status.characterlist.randomSort();
                    var bool=false;
                    for(var i=0;i<_status.characterlist.length;i++){
                        var name=_status.characterlist[i];
                        if(name.indexOf('zuoci')!=-1||name.indexOf('key')==0||lib.skill.h_huashen.banned.contains(name)||player.storage.h_huashen.character.contains(name)) continue;
                        var skills=lib.character[name][3];
                        for(var j=0;j<skills.length;j++){
                            var info=lib.skill[skills[j]];
                            if(info.charlotte||(info.unique&&!info.gainable)||info.juexingji||info.limited||info.zhuSkill||info.hiddenSkill) skills.splice(j--,1);
                        }
                        if(skills.length){
                            player.storage.h_huashen.character.push(name);
                            player.storage.h_huashen.map[name]=skills;
                            _status.characterlist.remove(name);
                            return name;
                        }
                    }
                },
                addHuashens:function(player,num){
                    var list=[];
                    for(var i=0;i<num;i++){
                        var name=lib.skill.h_huashen.addHuashen(player);
                        if(name) list.push(name);
                    }
                    if(list.length){
                        game.log(player,'获得了',get.cnNumber(list.length)+'张','#g化身')
                        lib.skill.h_huashen.drawCharacter(player,list);
                    }
                },
                removeHuashen:function(player,links){
                    player.storage.h_huashen.character.removeArray(links);
                    _status.characterlist.addArray(links);
                    game.log(player,'移去了',get.cnNumber(links.length)+'张','#g化身')
                },
                drawCharacter:function(player,list){
                    game.broadcastAll(function(player,list){
                        if(player.isUnderControl(true)){
                            var cards=[];
                            for(var i=0;i<list.length;i++){
                                var cardname='huashen_card_'+list[i];
                                lib.card[cardname]={
                                    fullimage:true,
                                    image:'character:'+list[i]
                                }
                                lib.translate[cardname]=get.rawName2(list[i]);
                                cards.push(game.createCard(cardname,'',''));
                            }
                            player.$draw(cards,'nobroadcast');
                        }
                    },player,list);
                },
                intro:{
                    onunmark:function(storage,player){
                        _status.characterlist.addArray(storage.character);
                        storage.character=[];
                    },
                    mark:function(dialog,storage,player){
                        if(storage&&storage.current) dialog.addSmall([[storage.current],'character']);
                        if(storage&&storage.current2) dialog.add('<div><div class="skill">【'+get.translation(lib.translate[storage.current2+'_ab']||get.translation(storage.current2).slice(0,2))+'】</div><div>'+get.skillInfoTranslation(storage.current2,player)+'</div></div>');
                        if(storage&&storage.character.length){
                            if(player.isUnderControl(true)){
                                dialog.addSmall([storage.character,'character']);
                            }
                            else{
                                dialog.addText('共有'+get.cnNumber(storage.character.length)+'张“化身”');
                            }
                        }
                        else{
                            return '没有化身';
                        }
                    },
                    content:function(storage,player){
                            return '共有'+get.cnNumber(storage.character.length)+'张“化身”'
                    },
                    markcount:function(storage,player){
                        if(storage&&storage.character) return storage.character.length;
                        return 0;
                    },
                },
            },
            "h_huashen_init":{
                trigger:{
                    global:"gameDrawAfter",
                    player:"enterGame",
                },
                forced:true,
                popup:false,
                content:function(){
                    lib.skill.h_huashen.addHuashens(player,3);
                    player.syncStorage('h_huashen');
                    player.markSkill('h_huashen');
                    var next=game.createEvent('h_huashen');
                    next.player=player;
                    next._trigger=trigger;
                    next.triggername='h_huashen';
                    next.setContent(lib.skill.h_huashen.content);
                },
            },
            rexingsheng:{
                audio:2,
            },
            "h_xinsheng":{
                unique:true,
                audio:"ext:hh_山:2",
                trigger:{
                    player:"damageEnd",
                },
                frequent:true,
                content:function(){
                    lib.skill.h_huashen.addHuashens(player,trigger.num);
                    player.syncStorage('h_huashen');
                    player.updateMarks('h_huashen');
                },
            },
            "h_kunfen":{
                audio:"ext:hh_山:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                direct:true,
                content:function(){
                    "step 0"
                    if(player.storage.h_kunfen||
                    (get.mode()=='guozhan'&&player.hiddenSkills.contains('h_kunfen'))){
                        if(!player.storage.h_kunfen){
                            event.skillHidden=true;
                        }
                        player.chooseBool(get.prompt('h_kunfen'),'结束阶段开始时，你可以失去1点体力，然后摸两张牌。').set('ai',function(){
                            var player=_status.event.player;
                            if(player.hp>3) return true;
                            if(player.hp==3&&player.countCards('h')<3) return true;
                            if(player.hp==2&&player.countCards('h')==0) return true;
                            return false;
                        });
                    }
                    else{
                        event.forced=true;
                    }
                    "step 1"
                    if(event.forced||result.bool){
                        player.logSkill('h_kunfen');
                        player.loseHp();
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    player.draw(2);
                },
                ai:{
                    threaten:1.5,
                },
            },
            "h_fengliang":{
                skillAnimation:true,
                animationColor:"thunder",
                unique:true,
                juexingji:true,
                audio:"ext:hh_山:2",
                derivation:"h_guanxingjw",
                trigger:{
                    player:"dying",
                },
                forced:true,
                filter:function(event,player){
                    return !player.storage.h_kunfen;
                },
                content:function(){
                    "step 0"
                    player.loseMaxHp();
                    "step 1"
                    if(player.hp<2){
                        player.recover(2-player.hp);
                    }
                    "step 2"
                    player.addSkill('h_guanxingjw');
                    player.storage.h_kunfen=true;
                    player.awakenSkill('h_fengliang');
                },
            },
            "h_tiaoxin":{
                audio:"ext:hh_山:2",
                enable:"phaseUse",
                usable:1,
                filterTarget:function(card,player,target){
                    return target!=player&&target.countCards('he');
                },
                content:function(){
                    "step 0"
                    target.chooseToUse(function(card,player,event){
                        if(get.name(card)!='sha') return false;
                        return lib.filter.filterCard.apply(this,arguments);
                    },'挑衅：对'+get.translation(player)+'使用一张杀，或令其弃置你的一张牌').set('targetRequired',true).set('complexSelect',true).set('filterTarget',function(card,player,target){
                        if(target!=_status.event.sourcex&&!ui.selected.targets.contains(_status.event.sourcex)) return false;
                        return lib.filter.filterTarget.apply(this,arguments);
                    }).set('sourcex',player);
                    "step 1"
                    if(result.bool==false&&target.countCards('he')>0){
                        player.discardPlayerCard(target,'he',true);
                    }
                    else{
                        event.finish();
                    }
                },
                ai:{
                    order:4,
                    expose:0.2,
                    result:{
                        target:-1,
                        player:function(player,target){
                            if(!target.canUse('sha',player)) return 0;
                            if(target.countCards('h')==0) return 0;
                            if(target.countCards('h')==1) return -0.1;
                            if(player.hp<=2) return -2;
                            if(player.countCards('h','shan')==0) return -1;
                            return -0.5;
                        },
                    },
                    threaten:1.1,
                },
            },
            "h_guanxingjw":{
                audio:"ext:hh_山:2",
                frequent:true,
                trigger:{
                    player:["phaseZhunbeiBegin","phaseJieshuBegin"],
                },
                filter:function(event, player, name) {
        if (name == 'phaseJieshuBegin') {
            return player.hasSkill('h_guanxingjw_on');
        }
        return true;
    },
                content:function(){
        'step 0'
        event.cards = get.cards(4);
        game.cardsGotoOrdering(event.cards);
        var next = player.chooseToMove('观星：点击或拖动将牌移动到牌堆顶或牌堆底', true);
        next.set('list', [['牌堆顶', event.cards], ['牌堆底']]);
        next.set('processAI', function(list){
            var cards = list[0][1].slice();
            var player = _status.event.player;
            var owner = _status.event.getParent();
            var target = owner.triggername == 'phaseJieshuBegin' ? player.next : player;
            var friendly = get.attitude(player, target) >= 0;
            var judges = target.getCards('j');
            var top = [];
            for(var i = 0; i < judges.length && cards.length; i++){
                var judge = get.judge(judges[i]);
                cards.sort(function(a, b){
                    return friendly ? judge(b) - judge(a) : judge(a) - judge(b);
                });
                if(friendly ? judge(cards[0]) < 0 : judge(cards[0]) >= 0) return [top, cards];
                top.push(cards.shift());
            }
            cards.sort(function(a, b){
                return friendly ? get.value(b, target) - get.value(a, target) : get.value(a, target) - get.value(b, target);
            });
            while(cards.length && (friendly ? get.value(cards[0], target) >= 5 : get.value(cards[0], target) < 4)){
                top.push(cards.shift());
            }
            return [top, cards];
        });
        'step 1'
        var moved = result && result.bool && result.moved ? result.moved : [event.cards, []];
        var top = moved[0];
        var bottom = moved[1];
        for(var i = top.length - 1; i >= 0; i--){
            ui.cardPile.insertBefore(top[i], ui.cardPile.firstChild);
        }
        for(var i = 0; i < bottom.length; i++){
            ui.cardPile.appendChild(bottom[i]);
        }
        if(typeof game.addCardKnower == 'function') game.addCardKnower(event.cards, player);
        if(event.triggername == 'phaseZhunbeiBegin' && top.length == 0) player.addTempSkill('h_guanxingjw_on');
        player.popup(get.cnNumber(top.length) + '上' + get.cnNumber(bottom.length) + '下');
        game.log(player, '将' + get.cnNumber(top.length) + '张牌置于牌堆顶，' + get.cnNumber(bottom.length) + '张牌置于牌堆底');
        game.updateRoundNumber();
    },
                subSkill:{
                    on:{
                        sub:true,
                    },
                },
            },
            "h_tuntian":{
                audio:"ext:hh_山:2",
                trigger:{
                    player:"loseAfter",
                    global:["equipAfter","addJudgeAfter","gainAfter","loseAsyncAfter"],
                },
                frequent:true,
                filter:function(event,player){
                    if(player==_status.currentPhase) return false;
                    if(event.name=='gain'&&event.player==player) return false;
                    var evt=event.getl(player);
                    return evt&&evt.cards2&&evt.cards2.length>0;
                },
                content:function(){
                    player.judge(function(card){
                        return 1;
                    }).callback=lib.skill.h_tuntian.callback;
                },
                callback:function(){
                    'step 0'
                        if(event.judgeResult.suit=='heart'){
                            player.gain(card,'gain2');
                            event.finish();
                        }
                        else if(get.mode()=='guozhan'){
                            player.chooseBool('是否将'+get.translation(card)+'作为【田】置于武将牌上？').set('frequentSkill','h_tuntian').ai=function(){
                                return true;
                            };
                        }
                        else event.directbool=true;
                        'step 1'
                        if(!result.bool&&!event.directbool){
                            //game.cardsDiscard(card);
                            return;
                        };
                        event.node=event.judgeResult.node;
                        //event.trigger("addCardToStorage");
                        //event.card.fix();
                        player.storage.tuntian.push(event.card);
                        //event.card.goto(ui.special);
                        game.cardsGotoSpecial(card);
                        event.node.moveDelete(player);
                        game.broadcast(function(cardid,player){
                            var node=lib.cardOL[cardid];
                            if(node){
                                node.moveDelete(player);
                            }
                        },event.node.cardid,player);
                        game.addVideo('gain2',player,get.cardsInfo([event.node]));
                        player.markSkill('tuntian');
                        game.addVideo('storage',player,['tuntian',get.cardsInfo(player.storage.tuntian),'cards']);
                },
                init:function(player){
                    if(!player.storage.tuntian) player.storage.tuntian=[];
                },
                group:"tuntian_dist",
                locked:false,
                ai:{
                    effect:{
                        target:function(){
                            return lib.skill.tuntian.ai.effect.target.apply(this,arguments);
                        },
                    },
                    threaten:function(player,target){
                        if(target.countCards('h')==0) return 2;
                        return 0.5;
                    },
                    nodiscard:true,
                    nolose:true,
                },
            },
            "h_zaoxian":{
                skillAnimation:true,
                animationColor:"thunder",
                audio:"ext:hh_山:2",
                audioname:["re_dengai"],
                unique:true,
                juexingji:true,
                trigger:{
                    player:"phaseZhunbeiBegin",
                },
                forced:true,
                filter:function(event,player){
                    if(player.storage.tuntian) return player.storage.tuntian.length>=3&&!player.storage.h_zaoxian;
                },
                derivation:"h_jixi",
                content:function(){
                    player.loseMaxHp();
                    player.addSkill('h_jixi');
                    player.storage.h_zaoxian=true;
                    player.awakenSkill('h_zaoxian');
                },
            },
            "h_jixi":{
                audio:"ext:hh_山:2",
                audioname:["re_dengai","gz_dengai","ol_dengai"],
                enable:"phaseUse",
                filter:function(event,player){
                    return player.storage.tuntian.length>0&&event.filterCard({name:'shunshou'},player,event);
                },
                chooseButton:{
                    dialog:function(event,player){
                        return ui.create.dialog('急袭',player.storage.tuntian,'hidden');
                    },
                    backup:function(links,player){
                        return {
                            filterCard:function(){return false},
                            selectCard:-1,
                            viewAs:{name:'shunshou',cards:links},
                            cards:links,
                            onuse:function(result,player){
                                result.cards=lib.skill[result.skill].cards;
                                var card=result.cards[0];
                                player.storage.tuntian.remove(card);
                                player.syncStorage('tuntian');
                                if(!player.storage.tuntian.length){
                                    player.unmarkSkill('tuntian');
                                }
                                else{
                                    player.markSkill('tuntian');
                                }
                                player.logSkill('h_jixi',result.targets);
                            }
                        }
                    },
                    prompt:function(links,player){
                        return '请选择【顺手牵羊】的目标';
                    },
                },
                ai:{
                    order:10,
                    result:{
                        player:function(player){
                            return player.storage.tuntian.length-1;
                        },
                    },
                },
            },
            "h_yuanlve":{
                audio:"ext:hh_山:2",
                trigger:{
                    player:"phaseEnd",
                },
                filter:function(event,player){ 
        return !event.numFixed; 
    },
                content:function (){                
"step 0" 
        var check; 
        var i,num=game.countPlayer(function(current){ 
            return current!=player&&current.countCards('h')&&get.attitude(player,current)<=0; 
        }); 
        check=(num>=player.storage.h_zhilve); 
        player.chooseTarget(get.prompt('tuxi'),'获得其他一至两名角色的各一张手牌',[1,player.storage.h_zhilve],function(card,player,target){ 
            return target.countCards('h')>0&&player!=target; 
        },function(target){ 
            if(!_status.event.aicheck) return 0; 
            var att=get.attitude(_status.event.player,target); 
            if(target.hasSkill('tuntian')) return att/10; 
            return 1-att; 
        }).set('aicheck',check); 
        "step 1" 
        if(result.bool){ 
            player.logSkill('j_yuanlve',result.targets); 
            player.gainMultiple(result.targets); 
        } 
        else{ 
            event.finish(); 
        } 
        "step 2" 
        game.delay();
        player.storage.h_zhilve=0;                    
    },
            },
            "h_zhilve":{
                init:function (player){
        player.storage.h_zhilve=0;
    },
                audio:"ext:hh_山:2",
                trigger:{
                    player:["damageAfter","phaseBegin"],
                },
                content:function(){
        'step 0'
        if(!player.canMoveCard()) event._result={index:1};
        else player.chooseControl().set('choiceList',[
            '移动场上的一张牌',
            '下次第一张杀无距离次数限制',
        ]).set('ai',function(){if(!player.hasSkill('h_zhilve_pan')&&player.countCards('h','sha')>0){return 1}else{return 0}});
        'step 1'
        if(result.index==1){
            player.addSkill('h_zhilve_pan');
            if(!player.getHistory('useCard',function(card){
                return card.card.name=='sha';
            }).length) player.addSkill('h_zhilve_xiandeng');
            event.finish();
        }
        else player.moveCard(true);
        'step 2'
        if(result.position=='e') player.addSkill('h_zhilve_mo');
        else player.addSkill('h_zhilve_dis');
    },
                subSkill:{
                    dis:{
                        trigger:{
                            player:"phaseDiscardBegin",
                        },
                        forced:true,
                        mark:true,
                        audio:"ext:hh_山:false",
                        content:function(){ 
        trigger.cancel();
        player.removeSkill('h_zhilve_dis');
        player.storage.h_zhilve++;
         
    },
                        intro:{
                            content:function(suit){ 
            return '跳过下个弃牌阶段'; 
        },
                        },
                        sub:true,
                    },
                    mo:{
                        trigger:{
                            player:"phaseDrawBegin",
                        },
                        forced:true,
                        mark:true,
                        audio:"ext:hh_山:false",
                        content:function(){ 
        trigger.cancel();
        player.removeSkill('h_zhilve_mo');
        player.storage.h_zhilve++;
         
    },
                        intro:{
                            content:function(suit){ 
            return '跳过下个摸牌阶段'; 
        },
                        },
                        sub:true,
                    },
                    pan:{
                        trigger:{
                            player:"phaseJudgeBegin",
                        },
                        forced:true,
                        mark:true,
                        audio:"ext:hh_山:false",
                        content:function(){ 
        trigger.cancel();
        player.removeSkill('h_zhilve_pan');
                player.storage.h_zhilve++;
         
    },
                        intro:{
                            content:function(suit){ 
            return '跳过下个判定阶段'; 
        },
                        },
                        sub:true,
                    },
                    xiandeng:{
                        mod:{
                            targetInRange:function(card,player){
                    if(card.name=='sha') return true;
                },
                        },
                        trigger:{
                            player:"useCard1",
                        },
                        mark:true,
                        forced:true,
                        popup:false,
                        firstDo:true,
                        filter:function(event,player){
                return event.card.name=='sha';
            },
                        content:function(){
                player.removeSkill(event.name);
                if(trigger.addCount!==false){
                    trigger.addCount=false;
                    var stat=player.getStat('card');
                    if(stat&&stat.sha) stat.sha--;
                }
            },
                        intro:{
                            content:function(suit){ 
            return '下次使用的第一张【杀】无距离限制且不计入次数限制。'; 
        },
                        },
                        sub:true,
                    },
                },
            },
        },
        dynamicTranslate:{
            "h_kunfen":function(player){
                if(player.storage.h_kunfen) return '结束阶段开始时，你可以失去1点体力，然后摸两张牌。';
                return '锁定技，结束阶段开始时，你失去1点体力，然后摸两张牌。';
            },
        },
        translate:{
            "h_jijiangliushan":"激将",
            "h_jijiangliushan_info":"主公技，当你需要使用或打出【杀】时，你可以令其他蜀势力角色依次选择是否打出一张【杀】。若有角色响应，则你视为使用或打出了此【杀】。",
            "h_fangquan":"放权",
            "h_fangquan_info":"你可跳过你的出牌阶段，若如此做，你本回合的手牌上限为你的体力上限，且回合结束时，你可以弃置一张手牌并令一名其他角色进行一个额外的回合。",
            "h_xiangle":"享乐",
            "h_xiangle_info":"锁定技，当其他角色使用【杀】指定你为目标时，其需弃置一张基本牌，否则此【杀】对你无效。",
            "h_ruoyu":"若愚",
            "h_ruoyu_info":"主公技，觉醒技，准备阶段，若你的体力值为全场最少，则你加1点体力上限并回复1点体力，然后获得技能〖思蜀〗和〖激将〗。",
            "h_sishu":"思蜀",
            "h_sishu_info":"出牌阶段开始时，你可以选择一名角色。该角色本局游戏内【乐不思蜀】的判定效果反转。",
            "h_jiang":"激昂",
            "h_jiang_info":"①当你使用【决斗】或红色【杀】指定第一个目标后，或成为【决斗】或红色【杀】的目标后，你可以摸一张牌。②当有【决斗】或红色【杀】于每回合内首次因弃置而进入弃牌堆后，你可以失去1点体力并获得这些牌。",
            "h_hunzi":"魂姿",
            "h_hunzi_info":"觉醒技，准备阶段，若你的体力值不大于2，你减1点体力上限，并获得技能〖英姿〗和〖英魂〗。",
            "h_yinghunsc":"英魂",
            "h_yinghunsc_info":"准备阶段开始时，若你已受伤，你可令一名其他角色执行一项：摸X张牌，然后弃置一张牌；或摸一张牌，然后弃置X张牌（X为你已损失的体力值，若你装备区里牌的数量不小于你的体力值，则X改为你的体力上限）",
            "hyingzisc":"英姿",
            "hyingzisc_info":"锁定技。摸牌阶段，你多摸X张牌，且令你本回合手牌上限+X（X为以下条件中你满足的项数：手牌数不小于1、体力值不小于2、装备区里的牌数不小于1）",
            "h_zhiba":"制霸",
            "h_zhiba_info":"主公技，其他吴势力的角色的出牌阶段限一次，其可以与你拼点（你可拒绝此拼点）。若其没赢，你可以获得两张拼点牌。你的出牌阶段限一次，你可以和一名吴势力角色拼点，若你赢，你获得两张拼点牌。",
            "h_zhiba2":"制霸",
            "h_caiwenjic":"蔡文姬",
            "h_caiwenjic_info":"",
            "h_caiwenjis":"击杀",
            "h_caiwenjis_info":"",
            "h_chenqing":"陈情",
            "h_chenqing_info":"每轮限一次，当一名角色处于濒死状态时，你可以令另一名其他角色摸四张牌，然后其弃置四张牌。若其以此法弃置的四张牌花色各不相同，则视为该角色对濒死的角色使用一张【桃】。",
            "h_mozhi":"默识",
            "h_mozhi_info":"结束阶段开始时，你可以将一张手牌当作你本回合出牌阶段内使用的第一张基本或普通锦囊牌使用。然后，你可以将一张手牌当做你本回合出牌阶段内使用的第二张基本或普通锦囊牌使用。（你不能通过此技能使用【酒】）",
            "h_duanchang":"断肠",
            "h_duanchang_info":"锁定技，杀死你的角色失去当前的所有技能。",
    h_zhijian: "直谏",
    h_zhijian_info: "出牌阶段，你可以将手牌里的一张装备牌置于一名角色的装备区（可替换原装备），然后摸一张牌。",
    h_guzheng: "固政",
    h_guzheng_info: "每阶段限一次。当其他角色的至少两张牌因弃置而进入弃牌堆后，你可以令其获得其中一张牌，然后你可以获得剩余的牌。",
            "h_huanhua":"幻化",
            "h_huanhua_info":"游戏开始时和你回合结束时，若你的体力上限超过4则改为4，若小于3则改为3。然后你失去除幻化外所有技能并随机获得主动技、被动技、锁定技各一个。",
            "h_qianbian":"千变",
            "h_qianbian_info":"游戏开始时你可以变成全自动左慈",
            "h_huashen":"化身",
            "h_huashen_info":"游戏开始后，你随机获得三张未加入游戏的武将牌，选一张置于你面前并声明该武将牌的一项技能，你拥有该技能且同时将性别和势力属性变成与该武将相同直到该化身被替换。你的每个准备阶段和结束后，你可以选择一项：①弃置至多两张未展示的化身牌并重新获得等量化身牌；②更换所展示的化身牌或技能。（你不可声明限定技、觉醒技、隐匿技、主公技等特殊技能）。",
            "h_xinsheng":"新生",
            "h_xinsheng_info":"当你受到1点伤害后，你可以获得一张新的化身牌。",
            "h_kunfen":"困奋",
            "h_kunfen_info":"锁定技，结束阶段开始时，你失去1点体力，然后摸两张牌。",
            "h_fengliang":"逢亮",
            "h_fengliang_info":"觉醒技，当你进入濒死状态时，你减1点体力上限，将体力值回复至2点，获得技能〖观星〗并将〖困奋〗改为非锁定技。",
            "h_tiaoxin":"挑衅",
            "h_tiaoxin_info":"出牌阶段限一次，你可以指定一名有牌的其他角色，该角色需对你使用一张【杀】，否则你弃置其一张牌。",
            "h_guanxingjw":"观星",
            "h_guanxingjw_info":"准备阶段，你可以观看牌堆顶的4张牌，并将其以任意顺序置于牌堆项或牌堆底，若你将〖观星〗的牌都放在了牌堆底，则你可以在结束阶段再次发动〖观星〗。",
            "h_tuntian":"屯田",
            "h_tuntian_info":"当你于回合外失去牌时，你可以进行一次判定。若判定结果为♥，你获得此判定牌。否则你将此牌置于你的武将牌上，称之为【田】。锁定技，你计算与其他角色的距离时-X（X为你武将牌上【田】的数目）",
            "tuntian_bg":"田",
            "h_zaoxian":"凿险",
            "h_jixi":"急袭",
            "h_zaoxian_info":"觉醒技，准备阶段，若你武将牌上【田】的数量达到3张或更多，则你减1点体力上限，并获得技能〖急袭〗",
            "h_jixi_info":"出牌阶段，你可以将任意一张【田】当作【顺手牵羊】使用",
            "h_yuanlve":"远略",
            "h_yuanlve_info":"结束阶段开始时，你可以从其他角色处获得X张手牌。（X为本回合你跳过的阶段数）",
            "h_zhilve":"知略",
            "h_zhilve_info":"当你回合开始前和受到伤害时，你选择一项：1.移动场上装备区的一张牌并跳过下个摸牌阶段。2.移动场上判定区的牌并跳过下个弃牌阶段。3.摸一张牌且下次使用的第一张【杀】无距离限制且不计入次数限制并跳过下个判定阶段。",
        hzhuri: "逐日",
    hzhuri_info: "你的阶段结束时，若你本阶段失去过手牌或得到过牌，则你可以与一名角色拼点。若你赢，你可以使用其中一张拼点牌；若你没赢，你失去1点体力或令此技能于本回合无效。",
        },
    },
    intro:"",
    author:"hh",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_dengai.jpg","h_liushan.jpg","h_zuoci.jpg","h_zhangzhang.jpg","h_caiwenji.jpg","h_qbzuoci.jpg","h_sunce.jpg","h_jiangwei.jpg","hh_zhangliao.jpg"],"card":[],"skill":[]}}})
