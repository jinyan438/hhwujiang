game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_星",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_wangcan":["male","qun",3,["h_denglou","h_sanwen","h_qiai"],[]],
            "h_liuyan":["male","qun",3,["h_tushe","h_limu"],[]],
            "h_zhangliang":["male","qun",4,["h_jijun","h_fangtong"],[]],
            "h_liuyao":["male","qun",4,["h_kannan"],[]],
            "h_zhoufang":["male","wu",3,["h_duanfa","h_youdi"],[]],
            "h_lvqian":["male","wei",4,["h_weilu","h_zengdao"],[]],
            "h_lvdai":["male","wu",4,["h_qinguo"],[]],
            "h_duji":["male","wei",3,["h_andong","h_yingshi"],[]],
            "h_yanjun":["male","wu",3,["h_guanchao","h_xunxian"],[]],
            "h_panjun":["male","wu",3,["h_guanwei","h_gongqing"],[]],
        },
        translate:{
            "h_wangcan":"王粲",
            "h_liuyan":"刘焉",
            "h_zhangliang":"张梁",
            "h_liuyao":"刘繇",
            "h_zhoufang":"周鲂",
            "h_lvqian":"吕虔",
            "h_lvdai":"吕岱",
            "h_duji":"杜畿",
            "h_yanjun":"严畯",
            "h_panjun":"潘濬",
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
            "h_denglou":{
                audio:"ext:hh_星:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                content:function (){
                    "step 0"
                    event.cards=get.cards(2);
                    event.gains=[]
                    event.discards=[]
                    var content=['牌堆顶的两张牌',event.cards];
                    game.log(player,'观看了','#y牌堆顶的两张牌');
                    player.chooseControl('ok').set('dialog',content);
                    "step 1"
                    if(get.type(event.cards[0])!="trick"){
                        event.gains.push(event.cards[0]);
                        event.cards.remove(event.cards[0]);
                    }
                    else{
                        var bool=game.hasPlayer(function(current){
                            return player.canUse(event.cards[0],current);
                        });
                        if(bool){
                            player.chooseUseTarget(event.cards[0],true,false);
                        }
                        else event.discards.push(event.cards[0]);
                        event.cards.remove(event.cards[0]);
                    }
                    "step 2"
                    if(event.cards.length) event.goto(1);
                    else{
                        if(event.gains.length) {
                            player.gain(event.gains,'gain2');
                        player.discard(event.gains);
                    }
                        if(event.discards.length){
                            player.$throw(event.discards);
                            game.cardsDiscard(event.discards);
                        }
                    }
                },
            },
            "h_sanwen":{
                audio:"ext:hh_星:2",
                usable:1,
                trigger:{
                    player:"gainAfter",
                },
                filter:function (event,player){
                    var namelist=[];
                    var namedlist=[];
                    for(var i=0;i<event.cards.length;i++){
                        namelist.add(get.name(event.cards[i]));
                    }
                    var hs=player.getCards('h');
                    for(var j=0;j<hs.length;j++){
                        if(namelist.contains(get.name(hs[j]))&&!event.cards.contains(hs[j])) return true;
                    }
                    return false;
                },
                content:function (){
                    'step 0'
                    var namelist=[];
                    var namedlist=[];
                    var nameddlist=[];
                    var namedddlist=[];
                    for(var i=0;i<trigger.cards.length;i++){
                        namelist.add(get.name(trigger.cards[i]));
                    }
                    var hs=player.getCards('h');
                    for(var j=0;j<hs.length;j++){
                        if(namelist.contains(get.name(hs[j]))&&!trigger.cards.contains(hs[j])){
                            namedlist.push(hs[j]);
                            namedddlist.add(get.name(hs[j]));
                        }
                    }
                    for(var k=0;k<trigger.cards.length;k++){
                        if(namedddlist.contains(get.name(trigger.cards[k]))) nameddlist.push(trigger.cards[k]);
                    }
                    var showlist=namedlist.concat(nameddlist);
                    player.showCards(showlist);
                    player.discard(nameddlist);
                    player.draw(2*nameddlist.length);
                },
            },
            "h_qiai":{
                unique:true,
                init:function (player){
                    player.storage.h_qiai=false;
                },
                filter:function (event,player){
                    return player.storage.h_qiai==false;
                },
                skillAnimation:true,
                animationColor:"gray",
                trigger:{
                    player:"dying",
                },
                limited:true,
                marktext:"哀",
                mark:true,
                intro:{
                    content:"limited",
                },
                audio:"ext:hh_星:2",
                content:function (){
                    "step 0"
                    player.awakenSkill('h_qiai');
                    player.storage.h_qiai=true;
                    event.current=player.next;
                    "step 1"
                    if(!event.current.countCards('he')) event.goto(3);
                    else event.current.chooseCard('交给'+get.translation(player)+'一张牌','he',true).set('ai',function(card){
                        var evt=_status.event.getParent();
                        if(get.attitude(_status.event.player,evt.player)>2){
                            if(card.name=='jiu') return 120;
                            if(card.name=='tao') return 110;
                        }
                        return 100-get.value(card);
                    });
                    "step 2"
                    if(result.bool&&result.cards&&result.cards.length){
                        player.gain(result.cards,event.current,'giveAuto');
                    }
                    "step 3"
                    event.current=event.current.next;
                    if(event.current!=player) event.goto(1);
                },
            },
            "h_tushe":{
                audio:"ext:hh_星:2",
                trigger:{
                    player:"useCardToPlayered",
                },
                frequent:true,
                filter:function (event,player){
                    if(get.type(event.card)=='equip') return false;
                    if(event.getParent().triggeredTargets3.length>1) return false;
                    return event.targets.length>0&&!player.countCards('h',{type:'basic',});
                },
                content:function (){
                    player.draw(trigger.targets.length);
                },
                ai:{
                    presha:true,
                    pretao:true,
                    threaten:1.8,
                },
            },
            "h_limu":{
                mod:{
                    targetInRange:function (card,player,target){
                        if(player.countCards('j')&&player.inRange(target)){
                            return true;
                        }
                    },
                    cardUsableTarget:function(card,player,target){
                        if(player.countCards('j')&&player.inRange(target)) return true;
                    },
                    aiValue:function(player,card,num){
                        if(card.name=='zhangba') return 15;
                        if(player.getEquip('zhangba')&&player.countCards('h')>1&&['shan','tao'].contains(card.name)) return 0;
                        if(card.name=='shan'||card.name=='tao') return num/2;
                    },
                },
                locked:false,
                audio:"ext:hh_星:2",
                enable:"phaseUse",
                discard:false,
                filter:function (event,player){
                    if(player.hasJudge('lebu')) return false;
                    return player.countCards('he',{suit:'diamond'})>0;
                },
                viewAs:{
                    name:"lebu",
                },
                position:"he",
                filterCard:function(card,player,event){
                    return get.suit(card)=='diamond'&&player.canAddJudge({name:'lebu',cards:[card]});
                },
                selectTarget:-1,
                filterTarget:function (card,player,target){
                    return player==target;
                },
                check:function(card){
                    var player=_status.event.player;
                    if(!player.getEquip('zhangba')&&player.countCards('h','sha')<2){
                        if(player.countCards('h',function(cardx){
                            return cardx!=card&&cardx.name=='shan';
                        })>0) return 0;
                        var damaged=player.maxHp-player.hp-1;
                        var ts=player.countCards('h',function(cardx){
                            return cardx!=card&&cardx.name=='tao';
                        });
                        if(ts>0&&ts>damaged) return 0;
                    }
                    if(card.name=='shan') return 15;
                    if(card.name=='tao') return 10;
                    return 9-get.value(card);
                },
                onuse:function (links,player){
                    var next=game.createEvent('limu_recover',false,_status.event.getParent());
                    next.player=player;
                    next.setContent(function(){player.recover()});
                },
                ai:{
                    result:{
                        target:1,
                    },
                    order:12,
                    basic:{
                        order:1,
                        useful:1,
                        value:8,
                    },
                    tag:{
                        skip:"phaseUse",
                    },
                },
            },
            "h_jijun":{
                ai:{
                    reverseEquip:true,
                    effect:{
                        target:function (card,player,target,current){
                            if(get.type(card)=='equip'&&player==target&&player==_status.currentPhase) return [1,3];
                        },
                    },
                },
                audio:"ext:hh_星:2",
                trigger:{
                    player:"useCardToPlayered",
                },
                frequent:true,
                filter:function (event,player){
                    if(player!=_status.currentPhase) return false;
                    if(event.getParent().triggeredTargets3.length>1) return false;
                    if(event.targets.contains(player)) return true;
                    return false;
                },
                callback:function(){
                    game.cardsGotoSpecial(card);
                    player.storage.h_jijun.push(card);
                    var node=event.judgeResult.node;
                    node.moveDelete(player);
                    game.broadcast(function(cardid,player){
                        var node=lib.cardOL[cardid];
                        if(node){
                            node.moveDelete(player);
                        }
                    },node.cardid,player);
                    game.addVideo('gain2',player,get.cardsInfo([node]));
                    player.markSkill('h_jijun');
                    game.addVideo('storage',player,['h_jijun',get.cardsInfo(player.storage.h_jijun),'cards']);
                    //event.trigger("addCardToStorage");
                },
                content:function (){
                    player.judge(function(card){
                        return 1;
                    }).callback=lib.skill.h_jijun.callback;
                },
                init:function (player){
                    if(!player.storage.h_jijun) player.storage.h_jijun=[];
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
                    mark:function (dialog,content,player){
                        if(content&&content.length){
                            dialog.addAuto(content);
                            if(player==game.me||player.isUnderControl()){
                                var list=lib.skill.h_fangtong.getAuto(player);
                                if(list.length>0){
                                    dialog.addText('<li>推荐方案：'+get.translation(list));
                                }
                            }
                        }
                    },
                },
                marktext:"方",
            },
            "h_fangtong":{
                getAuto:function (player){
                    var hs=player.getCards('he');
                    var ss=player.storage.h_jijun;
                    var bool=false;
                    for(var i=0;i<hs.length;i++){
                        var num=36-hs[i].number;
                        for(var j=0;j<ss.length;j++){
                            if(ss[j]==num){var k=-1;bool=true;break}
                            for(var k=j+1;k<ss.length;k++){
                                if(ss[j].number+ss[k].number==num){var l=-1;bool=true;break}
                                for(var l=k+1;l<ss.length;l++){
                                    if(ss[j].number+ss[k].number+ss[l].number==num){var m=-1;bool=true;break}
                                    for(var m=l+1;m<ss.length;m++){
                                        if(ss[j].number+ss[k].number+ss[l].number+ss[m].number==num){var n=-1;bool=true;break}
                                        for(var n=m+1;n<ss.length;n++){
                                            if(ss[j].number+ss[k].number+ss[l].number+ss[m].number+ss[n].number==num){var o=-1;bool=true;break}
                                            for(var o=n+1;o<ss.length;o++){
                                                if(ss[j].number+ss[k].number+ss[l].number+ss[m].number+ss[n].number+ss[o].number==num){var p=-1;bool=true;break}
                                                for(var p=o+1;p<ss.length;p++){
                                                    if(ss[j].number+ss[k].number+ss[l].number+ss[m].number+ss[n].number+ss[o].number+ss[p].number==num){bool=true;break}
                                                }
                                                if(bool) break;
                                            }
                                            if(bool) break;
                                        }
                                        if(bool) break;
                                    }
                                    if(bool) break;
                                }
                                if(bool) break;
                            }
                            if(bool) break;
                        }
                        if(bool) break;
                    }
                    if(!bool) return [];
                    var list=[i,j,k,l,m,n,o,p];
                    for(var q=0;q<list.length;q++){
                        if(list[q]==-1){
                            list=list.slice(0,q);
                            break;
                        }
                        else if(q==0){
                            list[q]=hs[i];
                        }
                        else list[q]=ss[list[q]];
                    }
                    return list;
                },
                audio:"ext:hh_星:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                filter:function (event,player){
                    return player.storage.h_jijun&&player.storage.h_jijun.length&&player.countCards('he');
                },
                direct:true,
                skillAnimation:true,
                animationColor:"metal",
                content:function (){
                    'step 0'
                    var info=['是否发动【方统】？'];
                    if(player.storage.h_jijun){
                        info.push('<div class="text center">'+get.translation(player)+'的“方”</div>');
                        info.push(player.storage.h_jijun);
                    }
                    if(player.countCards('h')){
                        info.push('<div class="text center">'+get.translation(player)+'的手牌区</div>');
                        info.push(player.getCards('h'));
                    }
                    if(player.countCards('e')){
                        info.push('<div class="text center">'+get.translation(player)+'的装备区</div>');
                        info.push(player.getCards('e'));
                    }
                    var next=player.chooseButton();
                    next.set('createDialog',info);
                    next.set('selectButton',function (){
                        var num=0;
                        for(var i=0;i<ui.selected.buttons.length;i++){
                            num+=get.number(ui.selected.buttons[i]);
                        }
                        if(num==36) return ui.selected.buttons.length;
                        return ui.selected.buttons.length+2;
                    });
                    next.set('filterButton',function(button){
                        var player=_status.event.player;
                        if(ui.selected.buttons.length){
                            if(!player.storage.h_jijun.contains(button.link)) return false;
                        }
                        else if(player.storage.h_jijun.contains(button.link)) return false;
                        var num=0;
                        for(var i=0;i<ui.selected.buttons.length;i++){
                            num+=get.number(ui.selected.buttons[i]);
                        }
                        return get.number(button.link)+num<=36;
                    });
                    next.set('autolist',lib.skill.h_fangtong.getAuto(player));
                    next.set('processAI',function(){
                        if(_status.event.autolist&&_status.event.autolist.length>0){
                            return {
                                bool:true,
                                links:_status.event.autolist,
                            }
                        }
                    });
                    next.set('complexSelect',true);
                    'step 1'
                    if(result.bool){
                        player.logSkill('h_fangtong');
                        var tothrow=[];
                        var cards=result.links.slice(0);
                        for(var i=0;i<cards.length;i++){
                            if(player.storage.h_jijun.contains(cards[i])){
                                player.storage.h_jijun.remove(cards[i]);
                                tothrow.push(cards[i]);
                            }else{
                                player.discard(cards[i]);
                            }
                        }
                        player.$throw(tothrow);
                        player.chooseTarget('选择一个目标并对其造成3点雷电伤害',true,function(card,player,target){
                            return target!=player;
                        }).set('ai',function(target){
                            return get.damageEffect(target,_status.event.player,_status.event.player,'thunder');
                        });
                    }
                    else{
                        event.finish();
                    }
                    'step 2'
                    var target=result.targets[0];
                    player.line(target,'thunder');
                    target.damage(3,'thunder');
                },
            },
            "h_kannan":{
                audio:"ext:hh_星:2",
                subSkill:{
                    phase:{
                        sub:true,
                    },
                },
                enable:"phaseUse",
                filter:function (event,player){
                    if(player.hasSkill('h_kannan_phase')) return false;
                    if(player.getStat().skill.h_kannan>=player.hp) return false;
                    return player.countCards('h')>0;
                },
                filterTarget:function (card,player,target){
                    if(target.hasSkill('h_kannan_phase')) return false;
                    return player.canCompare(target);
                },
                ai:{
                    order:function (){
                        return get.order({name:'sha'})+0.4;
                    },
                    result:{
                        target:function (player,target){
                            if(player.hasCard(function(card){
                                if(get.position(card)!="h") return false;
                                var val=get.value(card);
                                if(val<0) return true;
                                if(val<=5){
                                    return card.number>=12;
                                }
                                if(val<=6){
                                    return card.number>=13;
                                }
                                return false;
                            })) return -1;
                            return 0;
                        },
                    },
                },
                content:function (){
                    'step 0'
                    player.chooseToCompare(target);
                    'step 1'
                    if(result.bool){
                        player.addTempSkill('h_kannan_phase');
                        if(!player.hasSkill('h_kannan_eff')){
                            player.addSkill('h_kannan_eff');
                        }else{
                            if(!player.storage.h_kannan_eff) player.storage.h_kannan_eff=0;
                        }
                        player.storage.h_kannan_eff++;
                        player.markSkill('h_kannan_eff');
                    }
                    else{
                        target.addTempSkill('h_kannan_phase');
                        if(!target.hasSkill('h_kannan_eff')){
                            target.addSkill('h_kannan_eff');
                        }
                        else{
                            if(!target.storage.h_kannan_eff) player.storage.h_kannan_eff=0;
                            //target.storage.h_kannan_eff++;
                            //target.markSkill('h_kannan_eff');
                        }
                        target.storage.h_kannan_eff++;
                        target.markSkill('h_kannan_eff');
                    }
                },
            },
            "h_kannan_eff":{
                mark:true,
                intro:{
                    content:"下一张牌的伤害基数+#",
                },
                trigger:{
                    player:"useCard",
                },
                filter:function (event){
                    if(get.tag(event.card,'damage')) return true;
        return false;
                },
                forced:true,
                content:function (){
                    if(!trigger.baseDamage) trigger.baseDamage=1;
                    trigger.baseDamage+=player.storage.h_kannan_eff;
                    player.removeSkill('h_kannan_eff');
                },
                init:function (player){
                    player.storage.h_kannan_eff=0;
                },
                onremove:function (player){
                    delete player.storage.h_kannan_eff;
                },
                ai:{
                    damageBonus:true,
                },
            },
            "h_duanfa":{
                init:function (player){
                    player.storage.h_duanfa=0;
                },
                audio:"ext:hh_星:2",
                enable:"phaseUse",
                position:"he",
                filter:function (card,player){
                    return player.storage.h_duanfa<player.maxHp;
                },
                filterCard:function (card){
                    return get.color(card)=='black';
                },
                selectCard:function (){
                    var player=_status.event.player;
                    return [1,player.maxHp-player.storage.h_duanfa];
                },
                check:function (card){
                    return 6-get.value(card)
                },
                delay:false,
                content:function (){
                    player.draw(cards.length);
                    player.storage.h_duanfa+=cards.length;
                },
                group:"h_duanfa_clear",
                subSkill:{
                    clear:{
                        trigger:{
                            player:"phaseBefore",
                        },
                        forced:true,
                        silent:true,
                        popup:false,
                        content:function (){
                            player.storage.h_duanfa=0;
                        },
                        sub:true,
                    },
                },
                ai:{
                    order:1,
                    result:{
                        player:1,
                    },
                },
            },
            "h_youdi":{
                audio:"ext:hh_星:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                direct:true,
                filter:function (event,player){
                    return player.countCards('h')>0;
                },
                content:function (){
                    "step 0"
                    player.chooseTarget(get.prompt2('h_youdi'),function(card,player,target){
                        return player!=target;
                    }).set('ai',function(target){
                        var player=_status.event.player;
                        if(player.countCards('h','sha')>player.countCards('h')/3&&player.countCards('h',{color:'red'})>player.countCards('h')/2) return 0;
                        if(target.countCards('he')==0) return 0.1;
                        return -get.attitude(_status.event.player,target);
                    });
                    "step 1"
                    if(result.bool){
                        game.delay();
                        player.logSkill('h_youdi',result.targets);
                        event.target=result.targets[0];
                        event.target.discardPlayerCard(player,'h',true);
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    if(get.color(result.links[0])!='black') player.draw('nodelay');
                    if(result.links[0].name!='sha'&&event.target.countCards('he')){
                        player.gainPlayerCard('he',event.target,true);
                    }
                },
                ai:{
                    expose:0.3,
                    threaten:1.4,
                },
            },
            "h_weilu":{
                audio:"ext:hh_星:2",
                trigger:{
                    player:"damageEnd",
                },
                filter:function (event,player){
                    return (event.source!=undefined&&!event.source.hasSkill('h_weilu_effect'));
                },
                check:function (event,player){
                    return (get.attitude(player,event.source)<=0);
                },
                forced:true,
                logTarget:"source",
                content:function (){
                    trigger.source.storage.h_weilu_effect=player;
                    trigger.source.addTempSkill('h_weilu_effect',{player:"dieAfter",});
                    trigger.source.addTempSkill('h_weilu_effect_phase');
                },
                ai:{
                    "maixie_defend":true,
                    threaten:0.7,
                    effect:{
                        target:function (card,player,target){
                            if(player.hasSkillTag('jueqing',false,target)) return [1,-1];
                            return 0.8;
                            // if(get.tag(card,'damage')&&get.damageEffect(target,player,player)>0) return [1,0,0,-1.5];
                        },
                    },
                },
            },
            "h_weilu_effect":{
                group:["h_weilu_effect_clear"],
                subSkill:{
                    clear:{
                        sub:true,
                        trigger:{
                            global:"phaseAfter",
                        },
                        filter:function (event,player){
                            if(player.hasSkill('h_weilu_effect_phase')) return false;
                            return event.player.hasSkill('h_weilu');
                        },
                        silent:true,
                        forced:true,
                        popup:false,
                        content:function (){
                            player.removeSkill('h_weilu_effect');
                        },
                    },
                    phase:{
                        sub:true,
                    },
                },
                mark:"character",
                onremove:true,
                intro:{
                    content:"$的下个回合的出牌阶段开始时，失去体力至1点。",
                },
                trigger:{
                    global:"phaseUseBegin",
                },
                filter:function (event,player){
                    if(player.hasSkill('h_weilu_effect_phase')) return false;
                    return event.player==player.storage.h_weilu_effect;
                },
                silent:true,
                forced:true,
                popup:false,
                content:function (){
                    if(player.hp>1){
                        trigger.player.logSkill('h_weilu');
                        trigger.player.line(player);
                        var num=player.hp-1;
                        player.storage.weilu_hp=num;
                        player.loseHp(num);
                        player.addSkill('h_weilu_effect2');
                    }
                    player.removeSkill('h_weilu_effect');
                },
            },
            "h_weilu_effect2":{
                trigger:{
                    global:"phaseUseEnd",
                },
                silent:true,
                forced:true,
                popup:false,
                content:function (){
                    if(player.storage.weilu_hp){
                        trigger.player.logSkill('h_weilu');
                        trigger.player.line(player);
                        player.recover(player.storage.weilu_hp);
                    }
                    player.removeSkill('h_weilu_effect2');
                },
            },
            "h_zengdao":{
                audio:"ext:hh_星:2",
                init:function (player){
                    player.storage.h_zengdao=false;
                },
                limited:true,
                unique:true,
                enable:"phaseUse",
                usable:1,
                filterTarget:function (card,player,target){
                    return player!=target;
                },
                filter:function (event,player){
                    if(player.storage.h_zengdao==true) return false;
                    return player.countCards('e')>0;
                },
                skillAnimation:true,
                animationColor:"thunder",
                position:"e",
                filterCard:true,
                selectCard:[1,Infinity],
                discard:false,
                lose:true,
                content:function (){
                    player.awakenSkill('h_zengdao');
                    player.$give(cards,target,false);
                    target.storage.h_zengdao2=cards.slice(0);
                    target.addSkill('h_zengdao2');
                },
                ai:{
                    order:1,
                    result:{
                        target:0,
                    },
                },
                mark:true,
                intro:{
                    content:"limited",
                },
            },
            "h_zengdao2":{
                trigger:{
                    source:"damageBegin1",
                },
                audio:"h_zengdao",
                forced:true,
                charlotte:true,
                content:function (){
                    'step 0'
                    player.chooseCardButton('将一张“刀”置入弃牌堆',player.storage.h_zengdao2,true);
                    'step 1'
                    if(result.bool){
                        player.$throw(result.links);
                        var card=result.links[0];
                        game.cardsDiscard(card);
                        player.storage.h_zengdao2.remove(card);
                        player.syncStorage('h_zengdao2');
                        player.updateMarks('h_zengdao2');
                    }
                    if(player.storage.h_zengdao2.length==0){
                        player.removeSkill('h_zengdao2');
                    }
                    trigger.num++;
                },
                mark:true,
                marktext:"刀",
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
            },
            "h_qinguo_use":{
                audio:"ext:hh_星:2",
            },
            "h_qinguo":{
                group:"h_qinguo_recover",
                audio:"h_qinguo_use",
                subfrequent:["recover"],
                trigger:{
                    player:"useCardEnd",
                },
                filter:function (event,player){
                    return get.type(event.card)=='equip';
                },
                direct:true,
                content:function(){
                    player.chooseUseTarget({name:'sha'},get.prompt('h_qinguo'),'视为使用一张【杀】',false).logSkill='h_qinguo';
                },
                subSkill:{
                    recover:{
                        audio:"h_qinguo_use",
                        trigger:{
                            player:"loseAfter",
                            global:["equipAfter","addJudgeAfter","gainAfter","loseAsyncAfter"],
                        },
                        prompt:"是否发动【勤国】回复1点体力？",
                        filter:function (event,player){
                            if(player.isHealthy()||player.countCards('e')!=player.hp) return false;
                            var evt=event.getl(player);
                            if(event.name=='equip'&&event.player==player) return !evt||evt.cards.length!=1;
                            return evt&&evt.es.length;
                        },
                        frequent:true,
                        content:function(){
                            player.recover();
                        },
                        sub:true,
                    },
                },
            },
            "h_andong":{
                subSkill:{
                    add:{
                        sub:true,
                        mod:{
                            ignoredHandcard:function (card,player){
                                if(get.suit(card)=='heart'){
                                    return true;
                                }
                            },
                            cardDiscardable:function (card,player,name){
                                if(name=='phaseDiscard'&&get.suit(card)=='heart') return false;
                            },
                        },
                    },
                },
                audio:"ext:hh_星:2",
                trigger:{
                    player:"damageBegin4",
                },
                filter:function (event,player){
                    return get.itemtype(event.source)=='player';
                },
                logTarget:"source",
                content:function (){
                    "step 0"
                    if(!trigger.source.countCards('h')) event._result={index:1};
                    else trigger.source.chooseControlList(
                        ['令'+get.translation(player)+'观看你的手牌，并获得其中所有的红桃牌。',
                        '防止即将对'+get.translation(player)+'造成的伤害，并使自己本回合内的红桃手牌不计入手牌上限。'],
                        true).set('ai',function(event,player){
                        var target=_status.event.getParent().player;
                        var player=_status.event.player;
                        if(get.attitude(player,target)>0) return 1;
                        return 0;
                    });
                    "step 1"
                    if(result.index==1){
                        trigger.cancel();
                        trigger.source.addTempSkill('h_andong_add');
                        event.finish();
                    }else{
                        player.viewHandcards(trigger.source);
                    }
                    "step 2"
                    var cards=trigger.source.getCards('h');
                    var togain=[]
                    for(var i=0;i<cards.length;i++){
                        if(get.suit(cards[i])=='heart') togain.push(cards[i]);
                    }
                    if(togain.length) trigger.source.give(togain,player);
                },
            },
            "h_yingshi":{
                audio:"ext:hh_星:2",
                group:["h_yingshi_die"],
                trigger:{
                    player:"phaseUseBegin",
                },
                direct:true,
                filter:function (event,player){
                    return player.countCards('he',{suit:'heart'})>0&&!game.hasPlayer(function(current){
                        return current.hasSkill('h_yingshi_heart');
                    });
                },
                content:function (){
                    'step 0'
                    player.chooseTarget(get.prompt2('h_yingshi'),function(card,player,target){
                        return target!=player;
                    }).set('ai',function(){
                        return -1;
                    });
                    'step 1'
                    if(result.bool){
                        var cards=player.getCards('he');
                        var togain=[]
                        for(var i=0;i<cards.length;i++){
                            if(get.suit(cards[i])=='heart') togain.push(cards[i]);
                        }
                        player.logSkill('h_yingshi',result.targets);
                        player.lose(togain,ui.special,'toStorage');
                        player.$give(togain,result.targets[0],false);
                        result.targets[0].storage.h_yingshi_heart=togain;
                        result.targets[0].addSkill('h_yingshi_heart');
                    }
                    else{
                        event.finish();
                    }
                },
            },
            "h_yingshi_heart":{
                marktext:"酬",
                trigger:{
                    player:"damageEnd",
                },
                filter:function (event,player){
                    return event.source!=undefined&&event.card&&event.card.name=='sha';
                },
                forced:true,
                content:function (){
                    'step 0'
                    trigger.source.chooseCardButton('选择要获得的牌',player.storage.h_yingshi_heart,true);
                    'step 1'
                    if(result.bool){
                        player.$give(result.links,trigger.source);
                        trigger.source.gain(result.links,'fromStorage');
                        player.storage.h_yingshi_heart.remove(result.links[0]);
                        player.syncStorage('h_yingshi_heart');
                        player.updateMarks('h_yingshi_heart');
                    }
                    if(player.storage.h_yingshi_heart.length==0){
                        delete player.storage.h_yingshi_heart;
                        player.removeSkill('h_yingshi_heart');
                    }
                },
                mark:true,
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
            },
            "h_yingshi_die":{
                forced:true,
                silent:true,
                popup:false,
                trigger:{
                    global:"dieBegin",
                },
                filter:function (event,player){
                    return event.player.storage.h_yingshi_heart&&event.player.storage.h_yingshi_heart.length;
                },
                content:function (){
                    player.logSkill('xinfu_yingshi');
                    trigger.player.$give(trigger.player.storage.h_yingshi_heart,player);
                    player.gain(trigger.player.storage.h_yingshi_heart);
                    delete trigger.player.storage.h_yingshi_heart;
                    trigger.player.removeSkill('h_yingshi_heart');
                },
            },
            "h_guanchao":{
                subSkill:{
                    dizeng:{
                        mark:true,
                        marktext:"增",
                        intro:{
                            content:"单调递增",
                        },
                        trigger:{
                            player:"useCard",
                        },
                        audio:"h_guanchao",
                        forced:true,
                        mod:{
                            aiOrder:function(player,card,num){
                                if(typeof card.number!='number') return;
                                var history=player.getHistory('useCard',function(evt){
                                    return evt.isPhaseUsing();
                                });
                                if(history.length==0) return num+10*(14-card.number);
                                var num=get.number(history[0].card);
                                if(!num) return;
                                for(var i=1;i<history.length;i++){
                                    var num2=get.number(history[i].card);
                                    if(!num2||num2<=num) return;
                                    num=num2;
                                }
                                if(card.number>num) return num+10*(14-card.number);
                            },
                        },
                        filter:function (event,player){
                            var history=player.getHistory('useCard',function(evt){
                                return evt.isPhaseUsing();
                            });
                            if(history.length<2) return false;
                            var num=get.number(history[0].card);
                            if(!num) return false;
                            for(var i=1;i<history.length;i++){
                                var num2=get.number(history[i].card);
                                if(!num2||num2<=num) return false;
                                num=num2;
                            }
                            return true;
                        },
                        content:function (){
                            player.draw();
                        },
                        sub:true,
                    },
                    dijian:{
                        mark:true,
                        marktext:"减",
                        intro:{
                            content:"单调递减",
                        },
                        init:function (player){
                            player.storage.guanchao=0;
                        },
                        onremove:function (player){
                            delete player.storage.guanchao;
                        },
                        trigger:{
                            player:"useCard",
                        },
                        audio:"h_guanchao",
                        forced:true,
                        mod:{
                            aiOrder:function(player,card,num){
                                if(typeof card.number!='number') return;
                                var history=player.getHistory('useCard',function(evt){
                                    return evt.isPhaseUsing();
                                });
                                if(history.length==0) return num+10*card.number;
                                var num=get.number(history[0].card);
                                if(!num) return;
                                for(var i=1;i<history.length;i++){
                                    var num2=get.number(history[i].card);
                                    if(!num2||num2>=num) return;
                                    num=num2;
                                }
                                if(card.number<num) return num+10*card.number;
                            },
                        },
                        filter:function (event,player){
                            var history=player.getHistory('useCard',function(evt){
                                return evt.isPhaseUsing();
                            });
                            if(history.length<2) return false;
                            var num=get.number(history[0].card);
                            if(!num) return false;
                            for(var i=1;i<history.length;i++){
                                var num2=get.number(history[i].card);
                                if(!num2||num2>=num) return false;
                                num=num2;
                            }
                            return true;
                        },
                        content:function (){
                            player.draw();
                        },
                        sub:true,
                    },
                },
                audio:"ext:hh_星:2",
                trigger:{
                    player:"phaseUseBegin",
                },
                direct:true,
                content:function (){
                    'step 0'
                    var list=['递增','递减','取消'];
                    player.chooseControl(list).set('prompt',get.prompt2('h_guanchao')).set('ai',function(){
                        return [0,1].randomGet();
                    });
                    'step 1'
                    switch(result.control){
                        case '递增':{
                            player.logSkill('h_guanchao');
                            player.addTempSkill('h_guanchao_dizeng','phaseUseEnd');
                            break;
                        }
                        case '递减':{
                            player.logSkill('h_guanchao');
                            player.addTempSkill('h_guanchao_dijian','phaseUseEnd');
                            break;
                        }
                        case '取消':{
                            break;
                        }
                    }
                },
            },
            "h_xunxian":{
                usable:1,
                audio:"ext:hh_星:2",
                trigger:{
                    player:["useCardAfter","respond"],
                },
                filter:function (event,player){
                    if(get.itemtype(event.cards)!='cards'||player==_status.currentPhase) return false;
                    for(var i=0;i<event.cards.length;i++){
                        if(event.cards[i].isInPile()){
                            return true;
                        }
                    }
                    return false;
                },
                direct:true,
                content:function (){
                    'step 0'
                    player.chooseTarget(get.prompt2('h_xunxian'),function(card,player,target){
                        return target!=player&&target.countCards('h')>player.countCards('h');
                    }).set('ai',function(target){
                        var att=get.attitude(_status.event.player,target);
                        if(att<3) return 0;
                        if(target.hasJudge('lebu')){
                            att/=5;
                        }
                        if(target.hasSha()&&_status.event.sha){
                            att/=5;
                        }
                        if(_status.event.wuxie&&target.needsToDiscard(1)){
                            att/=5;
                        }
                        return att/(1+get.distance(player,target,'absolute'));
                    }).set('sha',trigger.cards[0].name=='sha').set('wuxie',trigger.cards[0].name=='wuxie');
                    'step 1'
                    if(result.bool){
                        var list=[];
                        for(var i=0;i<trigger.cards.length;i++){
                            if(trigger.cards[i].isInPile()){
                                list.push(trigger.cards[i]);
                            }
                        }
                        player.logSkill('h_xunxian',result.targets[0]);
                        result.targets[0].gain(list,'gain2');
                    }
                },
                ai:{
                    expose:0.3,
                },
            },
            "h_guanwei":{
                audio:"ext:hh_星:2",
                usable:1,
                trigger:{
                    global:"phaseUseEnd",
                },
                filter:function (event,player){
                    var history=event.player.getHistory('useCard',function(evt){
                        return evt.getParent('phaseUse')==event;
                    });
                    var num=0;
                    var suit=false;
                    for(var i=0;i<history.length;i++){
                        var suit2=get.suit(history[i].card);
                        if(!suit2) continue;
                        if(suit&&suit!=suit2) return false;
                        suit=suit2;
                        num++;
                    }
                    return num>1;
                },
                direct:true,
                content:function (){
                    'step 0'
                    player.chooseToDiscard('he',get.prompt('h_guanwei',trigger.player),'弃置一张牌，令其摸两张牌并进行一个额外的出牌阶段。').set('ai',function(card){
                        if(get.attitude(_status.event.player,_status.currentPhase)<1) return 0;
                        return 9-get.value(card);
                    }).set('logSkill','h_guanwei');
                    'step 1'
                    if(result.bool){
                        player.line(trigger.player,'green');
                        trigger.player.draw(2);
                    }else{
                        event.finish();
                    }
                    'step 2'
                    var next=trigger.player.phaseUse();
                    event.next.remove(next);
                    trigger.getParent('phase').next.push(next);
                },
                ai:{
                    expose:0.5,
                },
            },
            "h_gongqing":{
                audio:"ext:hh_星:true",
                trigger:{
                    player:["damageBegin3","damageBegin4"],
                },
                forced:true,
                filter:function (event,player,name){
                    if(!event.source) return false;
                    var range=event.source.getAttackRange();
                    if(name=='damageBegin3') return range>3;
                    return event.num>1&&range<3;
                },
                content:function (){
                    trigger.num=event.triggername=='damageBegin4'?1:trigger.num+1;
                },
                ai:{
                    filterDamage:true,
                    skillTagFilter:function(player,tag,arg){
                        if(arg&&arg.player){
                            if(arg.player.hasSkillTag('jueqing',false,player)) return false;
                            if(arg.player.getAttackRange()<3) return true;
                        }
                        return false;
                    },
                },
            },
            
        },
        translate:{
            "h_denglou":"登楼",
            "h_denglou_info":"结束阶段，你可以观看牌堆顶的两张牌，依次使用其中的所有锦囊牌（不能使用则弃置），然后获得其余非锦囊牌并弃置。",
            "h_sanwen":"散文",
            "h_sanwen_info":"每回合限一次。当你获得牌后，若你的原手牌中有与这些牌名称相同的牌，则你可以展示这些牌，弃置新得到的同名牌并摸两倍的牌。",
            "h_qiai":"七哀",
            "h_qiai_info":"限定技，当你进入濒死状态时，你可以令所有其他角色依次交给你一张牌。",
            "h_tushe":"图射",
            "h_tushe_info":"当你使用非装备牌指定目标后，若你没有基本牌，则你可以摸X张牌。（X为此牌指定的目标数）",
            "h_limu":"立牧",
            "h_limu_info":"出牌阶段限一次，你可以将一张♦牌当做【乐不思蜀】对自己使用，然后回复1点体力。只要你的判定区内有牌，你对攻击范围内的其他角色使用牌便没有次数和距离限制。",
            "h_jijun":"集军",
            "h_jijun_info":"当你于回合内使用牌指定目标后，若你是此牌的目标，你可以进行一次判定。然后，你将判定牌置于自己的武将牌上，称之为「方」。",
            "h_fangtong":"方统",
            "h_fangtong_info":"结束阶段，你可以弃置总点数之和为36的一张牌与任意张「方」，并对一名其他角色造成3点雷电伤害。",
            "h_kannan":"戡难",
            "h_kannan_info":"出牌阶段限X次，你可以与一名本回合内未成为过〖戡难〗目标的角色拼点。若你赢，你使用的下一张牌的伤害值基数+1，且你本回合内不能再发动〖戡难〗。若你没赢，其使用的下一张【杀】的伤害值基数+1。（X为你的体力值）。",
            "h_kannan_eff":"戡难",
            "h_kannan_eff_info":"",
            "h_duanfa":"断发",
            "h_duanfa_info":"出牌阶段，你可以弃置任意张黑色牌，然后摸等量的牌。（每回合内限X张，X为你的体力上限）",
            "h_youdi":"诱敌",
            "h_youdi_info":"结束阶段开始时，你可以令一名其他角色弃置你的一张手牌，若此牌：不为黑色，你摸一张牌。不为【杀】，你获得该角色的一张牌。",
            "h_weilu":"威虏",
            "h_weilu_info":"锁定技，当你受到伤害后，伤害来源获得一枚「虏」。你的下个出牌阶段开始时，所有有「虏」的角色将体力失去至1点。此阶段结束后，这些角色回复以此法失去的体力。",
            "h_weilu_effect":"威虏",
            "h_weilu_effect_info":"",
            "h_weilu_effect2":"威虏",
            "h_weilu_effect2_info":"",
            "h_zengdao":"赠刀",
            "h_zengdao_info":"限定技，出牌阶段，你可以将装备牌内的任意张牌置于一名其他角色的武将牌旁，称之为「刀」。该角色造成伤害时，其须移去一张「刀」，然后此伤害+1。",
            "h_zengdao2":"赠刀",
            "h_zengdao2_info":"",
            "h_qinguo_use":"勤国",
            "h_qinguo_use_info":"",
            "h_qinguo":"勤国",
            "h_qinguo_info":"当你使用的装备牌结算完成时，你可以视为使用一张【杀】；当你因使用或失去装备牌导致装备区内牌的数量发生变化后，若你装备区内牌的数量等于你的体力值，则你回复1点体力。",
            "h_qinguo_lose":"",
            "h_andong":"安东",
            "h_andong_info":"当你受到伤害时，你可以令伤害来源选择一项：1.令你观看其的手牌并获得其中的所有红桃牌；2.防止此伤害，然后其本回合内的红桃手牌不计入手牌上限。",
            "h_yingshi":"应势",
            "h_yingshi_info":"出牌阶段开始时，若场上的所有角色均没有「酬」，则你可以将所有的红桃牌置于一名其他角色的武将牌旁，称之为「酬」。有「酬」的角色受到「杀」的伤害/死亡时，伤害来源/你获得其中的一张/所有的「酬」。",
            "h_yingshi_heart":"应势",
            "h_yingshi_heart_info":"",
            "h_yingshi_die":"应势",
            "h_guanchao":"观潮",
            "h_guanchao_info":"出牌阶段开始时，你可以选择获得一项效果直到回合结束：1.当你使用牌时，若你此阶段使用过的所有牌的点数为递增，你摸一张牌；2.当你使用牌时，若你此阶段使用过的所有牌的点数为递减，你摸一张牌。",
            "h_xunxian":"逊贤",
            "h_xunxian_info":"每名其他角色的回合限一次，当你使用或打出的牌结算完成后，你可以将其对应的所有实体牌交给一名手牌数大于你的角色。",
            "h_guanwei":"观微",
            "h_guanwei_info":"每回合限一次。一名角色的出牌阶段结束时，若其于出牌阶段内使用过两张以上的牌且花色均相同，则你可以弃置一张牌，令其摸两张牌并进行一个额外的出牌阶段。",
            "h_gongqing":"公清",
            "h_gongqing_info":"锁定技。当你受到伤害时，若伤害来源的攻击范围：<3，则你令此伤害的数值减为1。>3，你令此伤害+1。",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_lvqian.jpg","h_wangcan.jpg","h_zhangliang.jpg","h_lvdai.jpg","h_duji.jpg","h_yanjun.jpg","h_liuyao.jpg","h_zhoufang.jpg","h_liuyan.jpg","h_panjun.jpg"],"card":[],"skill":[]}}})