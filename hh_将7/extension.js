game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_将7",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_caojie":["female","qun",3,["h_huimin","h_shouxi"],[]],
            "h_xushi":["female","wu",3,["h_wengua","h_fuzhu"],[]],
        },
        translate:{
            "h_caojie":"曹节",
            "h_xushi":"徐氏",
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
            "h_shouxi":{
                audio:"ext:hh_将7:2",
                trigger:{
                    target:"useCardToTargeted",
                },
                direct:true,
                init:function(player){
                    if(!player.storage.h_shouxi) player.storage.h_shouxi=[];
                },
                filter:function(event,player){
                    return event.card.name=='sha'||event.card.name=='sha'||event.card.name=='huogong'&&event.player.isAlive();
                },
                content:function(){
                    'step 0'
                    var list=['sha','shan','tao','jiu','taoyuan','wugu','juedou','huogong','jiedao','tiesuo','guohe','shunshou','wuzhong','wanjian','nanman','lebu','bingliang','shandian','bagua','jueying','dilu','zhuahuang','chitu','dawan','zixin','zhuge','cixiong','qinggang','qinglong','zhangba','guanshi','fangtian','muniu','renwang','hanbing','qilin','tengjia','baiyin','guding','hualiu'];
                    for(var i=0;i<player.storage.h_shouxi.length;i++){
                        list.remove(player.storage.h_shouxi[i]);
                    }
                    for(var i=0;i<list.length;i++){
                        list[i]=[get.type(list[i]),'',list[i]];
                    }
                    player.chooseButton([get.prompt('h_shouxi',trigger.player),[list,'vcard']]).set('ai',function(button){
                        return Math.random();
                    });
                    'step 1'
                    if(result.bool){
                        player.logSkill('h_shouxi');
                        var name=result.links[0][2];
                        event.vcard=result.links;
                        event.cardname=name;
                        player.storage.h_shouxi.add(name);
                    }
                    else{
                        event.finish();
                    }
                    'step 2'
                    var name=event.cardname;
                    trigger.player.chooseToDiscard(function(card){
                        return card.name==_status.event.cardname;
                    }).set('ai',function(card){
                        if(_status.event.att<0){
                            return 10-get.value(card);
                        }
                        return 0;
                    }).set('att',get.attitude(trigger.player,player)).set('cardname',name).set('dialog',['守玺：请弃置一张【'+get.translation(name)+'】，否则此【杀】对'+get.translation(player)+'无效',[event.vcard,'vcard']]);
                    'step 3'
                    if(result.bool==false){
                        trigger.excluded.push(player);
                                                player.draw();
                    }
                    else{
                        trigger.player.gainPlayerCard(player);
                    }
                },
                ai:{
                    effect:{
                        target:function(card,player,target,current){
                            if(card.name=='sha'||card.name=='juedou'||card.name=='huogong'&&get.attitude(player,target)<0){
                                return 0.3;
                            }
                        },
                    },
                },
            },
            "h_huimin":{
                audio:"ext:hh_将7:2",
                trigger:{
                    player:"phaseJieshuBegin",
                },
                check:function(event,player){
                    return game.countPlayer(function(current){
                        if(current.countCards('h')<current.hp){
                            return get.sgn(get.attitude(player,current));
                        }
                    })>=0;
                },
                filter:function(event,player){
                    return game.hasPlayer(function(current){
                        return current.countCards('h')<current.hp;
                    });
                },
                content:function(){
                    'step 0'
                    event.list=game.filterPlayer(function(current){
                        return current.countCards('h')<current.hp;
                    }).sortBySeat();
                    player.draw(event.list.length);
                    'step 1'
                    player.chooseTarget(true,function(card,player,target){
                        var list=_status.event.list;
                        return list.contains(target);
                    },'选择一名角色作为分牌起点').set('ai',function(target){
                        var player=_status.event.player;
                        var att=get.attitude(player,target);
                        if(att<=0) return att;
                        var list=_status.event.list;
                        var index=list.indexOf(target);
                        var prev;
                        if(index==0){
                            prev=list[list.length-1];
                        }
                        else{
                            prev=list[index-1];
                        }
                        if(get.attitude(player,prev)<0) return att;
                        return 0;
                    }).set('list',event.list);
                    'step 2'
                    var index=event.list.indexOf(result.targets[0]);
                    if(index<0) index=0;
                    var tmp=event.list.splice(index);
                    event.list=tmp.concat(event.list);
                    player.line(result.targets,'green');
                    player.chooseCard('h','选择要分配的手牌',event.list.length,true);
                    'step 3'
                    var cards=result.cards;
                    player.lose(cards,ui.special);
                    event.togain=cards;
                    if(result.bool&&cards.length){
                        var dialog=ui.create.dialog('惠民',cards,true);
                        _status.dieClose.push(dialog);
                        dialog.videoId=lib.status.videoId++;
                        event.dialogID=dialog.videoId;
                        game.addVideo('cardDialog',null,['惠民',get.cardsInfo(cards),dialog.videoId]);
                        game.broadcast(function(cards,id){
                            var dialog=ui.create.dialog('惠民',cards,true);
                            _status.dieClose.push(dialog);
                            dialog.videoId=id;
                        },cards,dialog.videoId);
                    }
                    else{
                        event.finish();
                    }
                    'step 4'
                    game.delay();
                    'step 5'
                    if(event.list.length&&event.togain.length){
                        event.current=event.list.shift();
                        var next=event.current.chooseButton(true,function(button){
                            return get.value(button.link,_status.event.player);
                        });
                        next.set('dialog',event.dialogID);
                        next.set('closeDialog',false);
                        next.set('dialogdisplay',true);
                        next.set('cardFilter',event.togain.slice(0));
                        next.set('filterButton',function(button){
                            return _status.event.cardFilter.contains(button.link);
                        })
                    }
                    else{
                        for(var i=0;i<ui.dialogs.length;i++){
                            if(ui.dialogs[i].videoId==event.dialogID){
                                var dialog=ui.dialogs[i];
                                dialog.close();
                                _status.dieClose.remove(dialog);
                                break;
                            }
                        }
                        if(event.togain.length){
                            game.cardsDiscard(event.togain);
                        }
                        game.broadcast(function(id){
                            var dialog=get.idDialog(id);
                            if(dialog){
                                dialog.close();
                                _status.dieClose.remove(dialog);
                            }
                        },event.dialogID);
                        game.addVideo('cardDialog',null,event.dialogID);
                        event.finish();
                    }
                    'step 6'
                    var card=result.links[0];
                    if(card){
                        event.current.gain(card);
                        event.current.$gain2(card);
                        event.togain.remove(card);
                    }
                    game.log(event.current,'选择了',card);
                    game.delay();
                    if(event.togain.length) event.goto(5);
                },
            },
            "h_fuzhu":{
                audio:"ext:hh_将7:2",
                trigger:{
                    global:"phaseJieshuBegin",
                },
                filter:function(event,player){
                    return event.player!=player&&event.player.sex=='male'&&ui.cardPile.childElementCount<=player.hp*10;
                },
                check:function(event,player){
                    return get.attitude(player,event.player)<0&&get.effect(event.player,{name:'sha'},player,player)>0;
                },
                logTarget:"player",
                skillAnimation:true,
                animationColor:"wood",
                onWash:function(){
                    _status.event.getParent('h_fuzhu').washed=false;
                    return 'remove';
                },
                content:function(){
                    'step 0'
                    event.washed=false;
                    lib.onwash.push(lib.skill.h_fuzhu.onWash);
                    event.total=40;
                    'step 1'
                    event.total--;
                    var card=get.cardPile2(function(card){
                        return card.name=='sha'&&player.canUse(card,trigger.player,false);
                    });
                    if(card){
                        card.remove();
                        game.updateRoundNumber();
                        player.useCard(card,trigger.player,false);
                    }
                    'step 2'
                    if(event.total>0&&!event.washed&&ui.cardPile.childElementCount<=player.hp*10&&trigger.player.isAlive()) event.goto(1);
                    'step 3'
                    lib.onwash.remove(lib.skill.h_fuzhu.onWash);
                    var cards=get.cards(ui.cardPile.childElementCount+1);
                    for(var i=0;i<cards.length;i++){
                        ui.cardPile.insertBefore(cards[i],ui.cardPile.childNodes[get.rand(ui.cardPile.childElementCount)]);
                    }
                    game.updateRoundNumber();
                },
                ai:{
                    threaten:1.5,
                },
            },
            "h_wengua":{
                global:"h_wengua2",
                audio:"ext:hh_将7:4",
            },
            "h_wengua2":{
                audio:"h_wengua",
                enable:"phaseUse",
                filter:function(event,player){
                    if(player.hasSkill('h_wengua3')) return false;
                    return player.countCards('he')&&game.hasPlayer(function(current){
                        return current.hasSkill('h_wengua');
                    });
                },
                direct:true,
                delay:false,
                filterCard:true,
                discard:false,
                lose:false,
                position:"he",
                prompt:function(){
                    var player=_status.event.player;
                    var list=game.filterPlayer(function(current){
                        return current.hasSkill('h_wengua');
                    });
                    var str='将一张牌交给'+get.translation(list);
                    if(list.length>1) str+='中的一人';
                    return str;
                },
                check:function(card){
                    if(card.name=='sha') return 5;
                    return 8-get.value(card);
                },
                content:function(){
                    "step 0"
                    var targets=game.filterPlayer(function(current){
                        return current.hasSkill('h_wengua');
                    });
                    if(targets.length==1){
                        event.target=targets[0];
                        event.goto(2);
                    }
                    else if(targets.length>0){
                        player.chooseTarget(true,'选择【问卦】的目标',function(card,player,target){
                            return _status.event.list.contains(target);
                        }).set('list',targets).set('ai',function(target){
                            var player=_status.event.player;
                            return get.attitude(player,target);
                        });
                    }
                    else{
                        event.finish();
                    }
                    "step 1"
                    if(result.bool&&result.targets.length){
                        event.target=result.targets[0];
                    }
                    else{
                        event.finish();
                    }
                    "step 2"
                    if(event.target){
                        player.logSkill('h_wengua',event.target);
                        player.addTempSkill('h_wengua3','phaseUseEnd');
                        event.card=cards[0];
                        if(event.target!=player){
                            player.give(cards,event.target);
                        }
                    }
                    else{
                        event.finish();
                    }
                    "step 3"
                    if(event.target.getCards('he').contains(event.card)){
                        event.target.chooseControlList('问卦','将'+get.translation(event.card)+'置于牌堆顶','将'+get.translation(event.card)+'置于牌堆底',event.target==player,function(){
                            if(get.attitude(event.target,player)<0) return 2;
                            return 1;
                        });
                    }
                    else{
                        event.finish();
                    }
                    "step 4"
                    event.index=result.index;
                    if(event.index==0||event.index==1){
                    event.target.lose(event.card,ui.special);
                    game.broadcastAll(function(player){
                        var cardx=ui.create.card();
                        cardx.classList.add('infohidden');
                        cardx.classList.add('infoflip');
                        player.$throw(cardx,1000,'nobroadcast');
                    },event.target);
                    }
                    else event.finish();
                    "step 5"
                    game.delay();
                    "step 6"
                    event.card.fix();
                    if(event.index==1){
                        game.log(event.target,'将获得的牌置于牌堆底');
                        ui.cardPile.appendChild(event.card);
                        if(ui.cardPile.childElementCount==1||player==event.target){
                            player.draw();
                        }
                        else{
                            game.asyncDraw([player,target],null,null);
                        }
                    }
                    else if(event.index==0){
                        game.log(player,'将获得的牌置于牌堆顶');
                        ui.cardPile.insertBefore(event.card,ui.cardPile.firstChild);
                        if(ui.cardPile.childElementCount==1||player==event.target){
                            player.draw('bottom');
                        }
                        else{
                            game.asyncDraw([player,target],null,null,true);
                        }
                    }
                },
                ai:{
                    order:12,
                    threaten:1.5,
                    result:{
                        player:function(player,target){ 
                var target=game.findPlayer(function(current){ 
                    return current.hasSkill('h_wengua'); 
                }); 
                if(target){ 
                    return get.attitude(player,target); 
                } 
            },
                    },
                },
            },
            "h_wengua3":{
            },
        },
        translate:{
            "h_shouxi":"守玺",
            "h_shouxi_info":"当你成为【杀】【决斗】【火攻】的目标后，你可声明一种未以此法声明过的牌名。若使用者弃置一张你声明的牌，其获得你的一张牌；若否，则此【杀】【决斗】【火攻】对你无效然后你摸一张牌",
            "h_huimin":"惠民",
            "h_huimin_info":"结束阶段，你可以摸X张牌并展示X张手牌（X为手牌数小于其体力值的角色数），然后从你指定的一名角色开始这些角色依次选择并获得其中一张",
            "h_wengua":"问卦",
            "h_wengua2":"问卦",
            "h_wengua3":"问卦",
            "h_wengua_info":"其他角色/你的出牌阶段限一次，其可以交给你一张牌，(若当前回合角色为你，则跳过此步骤)，你可以将此牌/一张牌置于牌堆顶或牌堆底，然后你与其/你从另一端摸一张牌",
            "h_fuzhu":"伏诛",
            "h_fuzhu_info":"一名男性角色的结束阶段，若牌堆剩余牌数不大于你体力值的十倍，则你可以依次对其使用牌堆中所有的【杀】，然后洗牌",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_caojie.jpg","h_xushi.jpg"],"card":[],"skill":[]}}})