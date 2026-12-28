game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_将6",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_guohuanghou":["female","wei",3,["h_jiaozhao","h_danxin"],[]],
            "h_sundeng":["male","wu",4,["h_kuangbi"],[]],
        },
        translate:{
            "h_guohuanghou":"郭皇后",
            "h_sundeng":"孙登",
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
            "h_jiaozhao":{
                enable:"phaseUse",
                usable:1,
                audio:"ext:hh_将6:2",
                check:function(card){
                    return 8-get.value(card);
                },
                filterCard:true,
                discard:false,
                lose:false,
                delay:false,
                content:function(){
                    'step 0'
                    player.showCards(cards);
                    'step 1'
                    if(player.storage.h_jiaozhao2){
                        event.target=player;
                    }
                    else{
                        var targets=game.filterPlayer();
                        targets.remove(player);
                        targets.sort(function(a,b){
                            return Math.max(1,get.distance(player,a))-Math.max(1,get.distance(player,b));
                        });
                        var distance=Math.max(1,get.distance(player,targets[0]));
                        for(var i=1;i<targets.length;i++){
                            if(Math.max(1,get.distance(player,targets[i]))>distance){
                                targets.splice(i);break;
                            }
                        }
                        player.chooseTarget(true,function(card,player,target){
                            return _status.event.targets.contains(target);
                        }).set('ai',function(target){
                            return get.attitude(_status.event.player,target);
                        }).set('targets',targets);
                    }
                    'step 2'
                    if(!event.target){
                        event.target=result.targets[0];
                        player.line(result.targets,'green');
                    }
                    if(!event.target){
                        event.finish();
                        return;
                    }
                    var list=['sha','sha','sha','shan','tao','jiu'];
                    if(player.storage.h_jiaozhao1){
                        list=list.concat(['taoyuan','wugu','juedou','huogong','jiedao','tiesuo','guohe','shunshou','wuzhong','wanjian','nanman']);
                    }
                    for(var i=0;i<list.length;i++){
                        if(i<=6){
                            if(i==1){
                                list[i]=['基本','',list[i],'fire'];
                            }
                            else if(i==2){
                                list[i]=['基本','',list[i],'thunder'];
                            }
                            else{
                                list[i]=['基本','',list[i]];
                            }
                        }
                        else{
                            list[i]=['锦囊','',list[i]];
                        }
                    }
                    var choice;
                    if(get.attitude(event.target,player)<=0){
                        choice='shan';
                    }
                    else{
                        if(!player.storage.h_jiaozhao1){
                            var nh=player.countCards('h');
                            if(nh>=5){
                                choice='jiu';
                            }
                            else if(nh<=2){
                                choice='sha';
                            }
                            else{
                                choice=Math.random()<0.5?'sha':'jiu';
                            }
                        }
                        else{
                            var recover=0,lose=1,players=game.filterPlayer();
                            for(var i=0;i<players.length;i++){
                                if(!players[i].isOut()&&players[i]!=player){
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
                            if(lose>recover&&lose>0){
                                choice=Math.random()<0.7?'nanman':'wanjian';
                            }
                            else if(lose<recover&&recover>0){
                                choice='taoyuan';
                            }
                            else{
                                choice=Math.random()<0.5?'guohe':'shunshou';
                            }
                        }
                    }
                    event.target.chooseButton(['矫诏',[list,'vcard']],true).set('ai',function(button){
                        return button.link[2]==_status.event.choice?1:0;
                    }).set('choice',choice);
                    'step 3'
                    var chosen=result.links[0][2];
                    var nature=result.links[0][3];
                    var fakecard={name:chosen,suit:cards[0].suit,number:cards[0].number,nature:nature};
                    event.target.showCards(game.createCard(fakecard),get.translation(event.target)+'声明了'+get.translation(chosen));
                    player.storage.h_jiaozhao=cards[0];
                    player.storage.h_jiaozhao_card=fakecard;
                    game.broadcastAll(function(name){
                        lib.skill.h_jiaozhao2.viewAs=fakecard;
                    },fakecard);
                    var next=game.createEvent('h_jiaozhao3');
                    event.next.remove(next);
                    event.getParent(3).after.push(next);
                    next.player=player;
                    next.setContent(lib.skill.h_jiaozhao3.content);
                },
                ai:{
                    order:9,
                    result:{
                        player:1,
                    },
                },
                intro:{
                    content:function(storage,player){
                        if(player.storage.h_jiaozhao2){
                            return '出牌阶段限一次，你可以展示一张手牌，然后你声明一张基本牌或普通锦囊牌的牌名。在此出牌阶段内，你可以将此手牌当声明的牌使用且你不能被选择为目标';
                        }
                        else{
                            return '出牌阶段限一次，你可以展示一张手牌，然后选择距离最近的一名其他角色，该角色声明一张基本牌或普通锦囊牌的牌名。在此出牌阶段内，你可以将此手牌当声明的牌使用且你不能被选择为目标';
                        }
                    },
                },
                group:["h_jiaozhao2"],
            },
            "h_jiaozhao2":{
                enable:"phaseUse",
                audio:"h_jiaozhao",
                filter:function(event,player){
                    if(!player.storage.h_jiaozhao) return false;
                    var name=player.storage.h_jiaozhao_card.name;
                    if(name=='tao'||name=='shan'||name=='wuzhong'||name=='jiu') return false;
                    return player.getCards('h').contains(player.storage.h_jiaozhao)&&game.checkMod(player.storage.h_jiaozhao,player,'unchanged','cardEnabled2',player)!==false;
                },
                filterCard:function(card,player){
                    return card==player.storage.h_jiaozhao;
                },
                selectCard:-1,
                popname:true,
                filterTarget:function(card,player,target){
                    var info=get.info(player.storage.h_jiaozhao_card);
                    if((!info.singleCard||!ui.selected.targets.length)&&player==target) return false;
                    return lib.filter.filterTarget(player.storage.h_jiaozhao_card,player,target);
                },
                check:function(card){
                    return 8-get.value(card);
                },
                ai:{
                    order:6,
                },
            },
            "h_jiaozhao3":{
                trigger:{
                    player:"phaseJieshuBegin",
                },
                silent:true,
                content:function(){
                    delete player.storage.h_jiaozhao;
                    delete player.storage.h_jiaozhao_card;
                },
                forced:true,
                popup:false,
            },
            "h_danxin":{
                trigger:{
                    player:"damageEnd",
                },
                frequent:true,
                audio:"ext:hh_将6:2",
                content:function(){
                    'step 0'
                    if(player.storage.h_jiaozhao1&&player.storage.h_jiaozhao2){
                        player.draw(2);
                        event.finish();
                    }
                    else{
                        var list=['draw_card','更改描述'];
                        var prompt;
                        if(player.storage.h_jiaozhao1){
                            prompt='摸两张牌或摸一张牌并更改矫诏的描述<br><br><div class="text">更改描述：将“选择距离最近的一名其他角色，该角色”改为“你”';
                        }
                        else{
                            prompt='摸两张牌或摸一张牌并更改矫诏的描述<br><br><div class="text">更改描述：将“基本牌”改为“基本牌或普通锦囊牌”';
                        }
                        player.chooseControl(list,function(){
                                                        player.draw();
                            if(!_status.event.player.hasSkill('h_jiaozhao')) return 'draw_card';
                            return '更改描述';
                        }).set('prompt',prompt);
                    }
                    'step 1'
                    if(result.control=='draw_card'){
                        player.draw(2);
                    }
                    else{
                                                player.draw();
                        game.log(player,'更改了','【矫诏】','的描述');
                        player.popup('更改描述');
                        player.markSkill('h_jiaozhao');
                        if(player.storage.h_jiaozhao1){
                            player.storage.h_jiaozhao2=true;
                        }
                        else{
                            player.storage.h_jiaozhao1=true;
                        }
                    }
                },
            },
            "h_kuangbi":{
                enable:"phaseUse",
                usable:1,
                audio:"ext:hh_将6:2",
                filterTarget:function(card,player,target){
                    return target!=player&&target.countCards('he')>0;
                },
                content:function(){
                    'step 0'
                    target.chooseCard('he',[1,5],'匡弼：将1~5张牌置于'+get.translation(player)+'的武将牌上',true).set('ai',function(card){
                        if(get.attitude(_status.event.player,_status.event.getParent().player)>0){
                            return 7-get.value(card);
                        }
                        return -get.value(card);
                    });
                    'step 1'
                    if(result.bool){
                        target.$give(result.cards.length,player,false);
                        target.lose(result.cards,ui.special,'toStorage');
                        if(!player.storage.h_kuangbi_draw) player.storage.h_kuangbi_draw=[];
                        player.storage.h_kuangbi_draw.push([result.cards,target]);
                        player.addSkill('h_kuangbi_draw');
                        player.syncStorage('h_kuangbi_draw');
                        player.updateMarks('h_kuangbi_draw');
                    }
                },
                ai:{
                    order:1,
                    result:{
                        target:function(player,target){
                            if(get.attitude(player,target)>0){
                                return Math.sqrt(target.countCards('he'));
                            }
                            return 0;
                        },
                        player:1,
                    },
                },
                subSkill:{
                    draw:{
                        trigger:{
                            player:"phaseZhunbeiBegin",
                        },
                        forced:true,
                        mark:true,
                        charlotte:true,
                        audio:"h_kuangbi",
                        intro:{
                            onunmark:function(storage,player){
                                var cards=[];
                                while(storage.length){
                                    cards.addArray(storage.shift()[0]);
                                }
                                if(cards.length){
                                    game.cardsDiscard(cards);
                                    player.$throw(cards,1000);
                                    game.log(cards,'被置入了弃牌堆');
                                }
                            },
                            markcount:function(content){
                                var cards=[];
                                for(var i=0;i<content.length;i++){
                                    cards.addArray(content[i][0]);
                                }
                                return cards.length;
                            },
                            mark:function(dialog,content,player){
                                if(content&&content.length){
                                    var cards=[];
                                    for(var i=0;i<content.length;i++){
                                        cards.addArray(content[i][0]);
                                    }
                                    dialog.addText('共有'+get.cnNumber(cards.length)+'张牌');
                                }
                            },
                        },
                        content:function(){
                            var storage=player.storage.h_kuangbi_draw;
                            if(storage.length){
                                var next=storage.shift();
                                player.gain(next[0],'gain2','fromStorage');
                                var target=next[1];
                                if(target&&target.isAlive()){
                                    target.draw(next[0].length);
                                }
                                event.redo();
                            }
                            else player.removeSkill('h_kuangbi_draw');
                        },
                        sub:true,
                    },
                },
            },
        },
        translate:{
            "h_jiaozhao":"矫诏",
            "h_jiaozhao2":"矫诏",
            "h_jiaozhao3":"矫诏",
            "h_jiaozhao_info":"出牌阶段限一次，你可以展示一张手牌，然后选择距离最近的一名其他角色，该角色声明一张基本牌的牌名。在此出牌阶段内，你可以将此手牌当声明的牌使用且你不能被选择为目标",
            "h_danxin":"殚心",
            "h_danxin_info":"当你受到伤害后，你可以摸两张牌，或摸一张牌对“矫诏”的描述依次执行下列一项修改：1.将“基本牌”改为“基本牌或普通锦囊牌”；2.将“选择距离最近的一名其他角色，该角色”改为“你”",
            "h_kuangbi":"匡弼",
            "h_kuangbi_info":"出牌阶段限一次，你可以选择一名有牌的其他角色，该角色将其的一至五张牌置于你的武将牌上。若如此做，你的下个准备阶段，你获得武将牌上的所有牌，然后其摸等量的牌。",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["h_guohuanghou.jpg","h_sundeng.jpg"],"card":[],"skill":[]}}})