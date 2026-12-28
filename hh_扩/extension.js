game.import("extension",function(lib,game,ui,get,ai,_status){return {name:"hh_扩",content:function(config,pack){
    
},precontent:function(){
    
},help:{},config:{},package:{
    character:{
        character:{
            "h_qingjie":["male","qun",3,["h_shuwei","h_zhizhong"],[]],
            "zhh_hangchun":["male","qun",4,["h_tianlei","h_mitian"],[]],
            "h_duyou":["male","qun",4,["h_baoli"],[]],
            "h_dongsicaidan":["female","qun",3,["ex_liangqin","ex_jiuyi"],[]],
            "h_simayue":["male","jin",3,["h_smfquanlue"],["des:字元超，河内温县（今河南省温县）人，晋宣帝司马懿四弟曹魏东武城侯司马馗之孙，高密文献王司马泰长子（晋书记为次子，然史书未记载司马泰长子，应为笔误）。晋武帝司马炎从兄弟。西晋宗室，晋惠帝至晋怀帝时期权臣，八王之乱的参与者之一。"]],
        },
        translate:{
            "h_qingjie":"秦颉",
            "zhh_hangchun":"张举张纯",
            "h_duyou":"督邮",
            "h_dongsicaidan":"董祀蔡琰",
            "h_simayue":"司马越",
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
            "h_shuwei":{
                trigger:{
                    target:"useCardToTargeted",
                },
                audio:"ext:hh_扩:true",
                filter:function (event,player){
        if(event.card&&event.card.name=='wanjian'&&player==event.target) return true;
        if(event.card&&event.card.name=='nanman'&&player==event.target) return true;
return false;
    },
                content:function (){
             player.draw();
},
                group:["h_shuwei2"],
            },
            "h_shuwei2":{
                trigger:{
                    global:"useCardToTargeted",
                },
                audio:"h_shuwei",
                filter:function (event,player,trigger,target){
        if(event.card&&event.card.name=='sha') return true;
    },
                check:function(event,player){ 
        return get.attitude(player,event.target)>0; 
    },
                logTarget:"target",
                content:function (){
if(player!==trigger.target){
if(player.countCards('he')>0) player.chooseToDiscard('he',true);
else player.loseHp();
};
trigger.target.gain(get.cardPile(function(card){ 
            return get.type(card,'basic' )=='basic'; 
        }),'gain2'); 
},
                ai:{
                    threaten:0.6,
                },
            },
            "h_zhizhong":{
                marktext:"冢",
                intro:{
                    name:"止冢",
                    "name2":"冢",
                    content:"当前有#个“冢”",
                },
                trigger:{
                    player:"dying",
                },
                forced:true,
                audio:"ext:hh_扩:true",
                content:function (){
         player.gain(get.cardPile(function(card){ 
            return get.color(card)=='red'; 
        }),'gain2'); 
         player.logSkill('h_zhizhong');
        player.addMark('h_zhizhong',1);
    },
                group:["h_zhizhong2"],
            },
            "h_zhizhong2":{
                audio:"h_zhizhong",
                trigger:{
                    player:"dieBefore",
                },
                content:function (){ 
        'step 0' 
        player.draw(); 
        'step 1' 
        var card=result[0]; 
        if(card&&game.hasPlayer(function(current){ 
            return player.canUse(card,current); 
        })&&get.owner(card)==player){ 
            player.chooseToUse({ 
                prompt:'是否使用'+get.translation(card)+'？', 
                filterCard:function(cardx,player,target){ 
                    return cardx==_status.event.cardx; 
                },                
                cardx:card, 
            }); 
        }
player.removeMark('h_zhizhong',1);
if(player.countMark('h_zhizhong')>0) event.goto(0);     
    },
            },
            "h_tianlei":{
                audio:"ext:hh_扩:true",
                trigger:{
                    player:["useCard","respond"],
                },
                filter:function(event,player){ 
        return event.card.name=='shan'; 
    },
                direct:true,
                content:function () {
'step 0'
        player.logSkill('h_tianlei'); 
          player.judge(function(card){ 
            return get.color(card)=='black'?1:-1; 
        }); 
        'step 1' 
        if(result.bool){
        game.countPlayer(function(current){
            if(current!=player){ 
                player.line(current,'green'); 
                 current.damage(true,'thunder'); 
            }  
          
        }); 
}
        else { 
            event.finish(); 
        } 
},
            },
            "h_mitian":{
                audio:"ext:hh_扩:true",
                trigger:{
                    global:"phaseUseAfter",
                    player:"phaseUseAfter",
                },
                direct:true,
                filter:function(event,player){
        return player.getStat('damage')
    },
                content:function(){
        player.logSkill('h_mitian');
        game.countPlayer(function(current){ 
            if(current!=player){ 
                player.line(current,'green'); 
           current.link(true)
 } 
        }); 
},
            },
            "h_baoli":{
                audio:"ext:hh_扩:true",
                trigger:{
                    global:["gameDrawAfter","dieAfter"],
                },
                forced:true,
                filter:function (event, player, name){ 
        if (name == 'dieAfter') {
            return game.players.length>1&&event.player.hasSkill('h_baoli2');
        }
        return true;
    },
                content:function (){ 
        'step 0' 
        player.chooseTarget('选择【暴戾】的目标',lib.translate.h_baoli_info,true,function(card,player,target){ 
            return target!=player&&!target.hasSkill('h_baoli2'); 
        }).set('ai',function(target){ 
            var att=get.attitude(_status.event.player,target); 
            if(att<0) return -att+3; 
            return Math.random(); 
        }); 
        'step 1' 
        if(result.bool){ 
            var target=result.targets[0]; 
            player.line(target,'green'); 
            game.log(target,'成为了','【暴戾】','的目标'); 
            target.storage.h_baoli2=player; 
            target.addSkill('h_baoli2'); 
        } 
    },
            },
            "h_baoli2":{
                mark:"character",
                intro:{
                    content:"当该角色受到伤害时伤害来源摸一张牌",
                },
                nopop:true,
                trigger:{
                    player:["damageAfter"],
                },
                forced:true,
                popup:false,
                usable:1,
                content:function (){
                    'step 0'
                    player.logSkill('h_baoli');
                    trigger.source.draw(2);
                },
                onremove:true,
            },
            "h_smfquanlue":{
                audio:"ext:hh_扩:2",
                trigger:{
                    player:["phaseUseBegin","damageEnd"],
                },
                filter:function (event,player){
        return player.num("h");
    },
                content:function (){
         "step 0"
        event.list = [];
        for(var i=0;i<player.num("h");i++){
            if(event.list.contains(get.suit(player.getCards('h')[i])))continue;
            event.list.push(get.suit(player.getCards('h')[i]));
            game.print(event.list);
        }
        player.showHandcards();
        "step 1"
        player.chooseControl(event.list,function(event,player){
            return event.list.randomGet();
        }).prompt="权略：请选择一种花色";
        "step 2"
        player.draw(Math.min(5,player.countCards("h",{suit:result.control})));
        player.storage.h_smfquanlue = result.control;
        player.addSkill("h_smfquanlue_effect");
    },
                subSkill:{
                    effect:{
                        trigger:{
                            player:"phaseUseAfter",
                        },
                        forced:true,
                        content:function (){
                "step 0"
                player.showHandcards();
                "step 1"
                player.discard(player.getCards("h",function(card){
                    return get.suit(card) == player.storage.h_smfquanlue;
                }));
                "step 2"
                player.removeSkill("h_smfquanlue_effect");
            },
                        sub:true,
                    },
                },
                ai:{
                    maixie:true,
                    "maixie_hp":true,
                    effect:{
                        target:function(card,player,target){ 
                if(get.tag(card,'damage')){ 
                    if(player.hasSkillTag('jueqing',false,target)) return [1,-2]; 
                    if(!target.hasFriend()) return; 
                    var num=1; 
                    if(get.attitude(player,target)>0){ 
                        if(player.needsToDiscard()){ 
                            num=0.7; 
                        } 
                        else{ 
                            num=0.5; 
                        } 
                    } 
                    if(target.hp>=4) return [1,num*2]; 
                    if(target.hp==3) return [1,num*1.5]; 
                    if(target.hp==2) return [1,num*0.5]; 
                } 
            },
                    },
                },
            },
            "ex_liangqin":{
                audio:"ext:hh_扩:2",
                enable:"phaseUse",
                usable:1,
                selectCard:2,
                complexCard:true,
                filterCard:function (card) {
        if(ui.selected.cards.length) {
          return get.color(card) !== get.color(ui.selected.cards[0]);
        }
        return true;
      },
                position:"he",
                selectTarget:-1,
                filterTarget:true,
                check:function (card) {
        return 5 - get.value(card);
      },
                contentBefore:function () {
        'step 0'
        player.storage.ex_liangqin = false;
        player.chooseControl('失去体力', '回复体力', function (event, player) {
          var mehp = game.players.reduce(function (hps, current) {
            if(get.attitude(player, current) > 0) return hps + current.hp;
            return hps;
          }, 0), emhp = game.players.reduce(function (hps, current) {
            if(get.attitude(player, current) < 0) return hps + current.hp;
            return hps;
          }, 0);
          game.log(emhp, mehp, mehp < emhp ? '回复体力' : '失去体力');
          return mehp < emhp ? '回复体力' : '失去体力';
        });
        'step 1'
        player.storage.ex_liangqin = (result.control === '回复体力');
      },
                content:function () {
        if(player.storage.ex_liangqin) {
          target.recover();
        } else {
          target.loseHp();
        }
      },
                ai:{
                    order:2,
                    result:{
                        player:1,
                    },
                },
            },
            "ex_jiuyi":{
                audio:"ext:hh_扩:2",
                trigger:{
                    global:"discardAfter",
                },
                filter:function (event, player) {
        if(player === event.player) return false;
        event.$cards = event.cards.filter(function (card){
          return get.position(card) === 'd';
        });
        return event.$cards.filter(function (card) {
          return player.countCards('h', function (c) {
            return get.suit(c) === get.suit(card);
          }) === 0;
        }).length;
      },
                direct:true,
                content:function () {
        'step 0'
        var dialog = ui.create.dialog('是否发动久意？', trigger.$cards);
        player.chooseButton([1, Infinity], dialog).set('filterButton', function(button){
          var suit = get.suit(button.link);
          if(player.countCards('h', { suit: suit })) return false;
          if(ui.selected.buttons.filter(function (b) {
            return get.suit(b.link) === suit;
          }).length) return false;
          return true;
        }).set('ai', function (button) {
          return get.value(button.link);
        });
        'step 1'
        if(result.bool) {
          player.logSkill('ex_jiuyi');
          player.gain(result.links);
          player.$gain2(result.links);
        }
      },
            },
        },
        translate:{
            "h_zhizhong":"止冢",
            "h_zhizhong_info":"当你濒死时你摸一张红色牌并增加一个“冢”标记，当你死亡前可以依次使用“冢”数量的牌",
            "h_zhizhong2":"止冢",
            "h_zhizhong2_info":"",
            "h_shuwei":"戍卫",
            "h_shuwei_info":" 当有角色被【杀】指定为目标时你可以弃置一张牌让该角色摸一张基本牌，（若你没有手牌则改为你流失一点体力，若该角色是你则不弃）；当你被【万箭齐发】或【南蛮入侵】指定为目标时你可以摸一张牌。",
            "h_shuwei2":"戍卫",
            "h_shuwei2_info":"",
            "h_tianlei":"天雷",
            "h_tianlei_info":"当你使用闪或打出闪时可进行一次判定若为黑色，则对其他所有角色造成1点雷电伤害",
            "h_mitian":"弥天",
            "h_mitian_info":"若你于本回合造成伤害，回合结束阶段，横置除你以外的所有角色",
            "h_baoli":"暴戾",
            "h_baoli_info":"游戏开始时你指定一名角色，每回合限一次当该角色受到伤害时伤害来源摸两张牌，当该角色死亡时你可以重新指定一名角色。",
            "h_baoli2":"暴戾",
            "h_baoli2_info":"",
            "h_smfquanlue":"权略",
            "h_smfquanlue_info":"当你受到伤害时和出牌阶段开始时，你可以展示所有手牌并选择其中一种花色的手牌，然后摸X张牌（X为选择的花色的手牌数量且最多为5）。若如此做，你出牌阶段结束时，你须展示手牌并弃置最后一次选择的所有花色的手牌。",
            "ex_liangqin":"良情",
            "ex_liangqin_info":"出牌阶段限一次，你可以弃置两张颜色不同的牌，然后令所有角色各失去或回复一点体力。",
            "ex_jiuyi":"久意",
            "ex_jiuyi_info":"当其他角色的牌因弃置而进入弃牌堆时，你可以获得其中与你所有手牌花色均不相同的牌（每种花色各一张）。",
        },
    },
    intro:"",
    author:"无名玩家",
    diskURL:"",
    forumURL:"",
    version:"1.0",
},files:{"character":["zhh_hangchun.jpg","h_duyou.jpg","h_dongsicaidan.jpg","h_qingjie.jpg","h_simayue.jpg"],"card":[],"skill":[]}}})