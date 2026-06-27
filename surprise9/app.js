const stateForm = document.querySelector("#stateForm");
const taskCard = document.querySelector("#taskCard");
const feedbackForm = document.querySelector("#feedbackForm");
const emptyFeedback = document.querySelector("#emptyFeedback");
const executeCard = document.querySelector("#executeCard");
const summaryCard = document.querySelector("#summaryCard");
const steps = [...document.querySelectorAll("#steps li")];
const loopCount = document.querySelector("#loopCount");
const historyCount = document.querySelector("#historyCount");
const historyList = document.querySelector("#historyList");

const taskTitle = document.querySelector("#taskTitle");
const taskReason = document.querySelector("#taskReason");
const taskTime = document.querySelector("#taskTime");
const taskHint = document.querySelector("#taskHint");
const taskBox = document.querySelector("#taskBox");
const taskActions = document.querySelector("#taskActions");
const understandingActions = document.querySelector("#understandingActions");
const analysisTitle = document.querySelector("#analysisTitle");
const energyPill = document.querySelector("#energyPill");
const executeTitle = document.querySelector("#executeTitle");
const progressBar = document.querySelector("#progressBar");
const summaryTitle = document.querySelector("#summaryTitle");
const summaryText = document.querySelector("#summaryText");

const screen2Header = document.querySelector("#screen2 .screen-header h2");

const refreshTask = document.querySelector("#refreshTask");
const rewriteAnalysis = document.querySelector("#rewriteAnalysis");
const confirmAnalysis = document.querySelector("#confirmAnalysis");
const startTask = document.querySelector("#startTask");
const finishAction = document.querySelector("#finishAction");
const partialAction = document.querySelector("#partialAction");
const skipAction = document.querySelector("#skipAction");
const nextLoop = document.querySelector("#nextLoop");
const resetButton = document.querySelector("#resetButton");
const taskChecks = [...document.querySelectorAll(".task-check")];
const startButton = document.querySelector("#startButton");
const loadingProgress = document.querySelector("#loadingProgress");
const loadingBar = document.querySelector("#loadingBar");
const progressText = document.querySelector("#progressText");
const surpriseTitle = document.querySelector(".surprise-title");
const backTo0 = document.querySelector("#backTo0");
const backTo1 = document.querySelector("#backTo1");
const backTo2 = document.querySelector("#backTo2");

const screens = [
  document.querySelector("#screen0"),
  document.querySelector("#screen1"),
  document.querySelector("#screen2"),
  document.querySelector("#screen3")
];

const appShell = document.querySelector(".app-shell");

function showScreen(n) {
  screens.forEach((screen, index) => {
    if (screen) {
      screen.classList.toggle("hidden", index !== n);
    }
  });
  if (appShell) {
    appShell.classList.toggle("show-steps", n > 0);
  }
}

const timelineToggle = document.querySelector("#timelineToggle");
const timelineModal = document.querySelector("#timelineModal");
const timelineClose = document.querySelector("#timelineClose");
const timelineList = document.querySelector("#timelineList");
const exportData = document.querySelector("#exportData");
const clearData = document.querySelector("#clearData");
const filterButtons = [...document.querySelectorAll(".filter-button")];

let currentInput = null;
let currentTask = null;
let currentAnalysis = null;
let currentEnergyLabel = null;
let completionState = "completed";
let loops = 0;
let history = [];
let sessionState = null;

// ===== 成品任务库 =====
const taskLibrary = [
  // ===== 观察型 (15条) =====
  {
    id: "observe_001",
    type: "观察型",
    duration: "一会儿",
    place: ["室内", "家里", "办公区", "通勤"],
    mood: ["无聊", "有点累", "焦躁", "需要一点新鲜感"],
    energy: "低",
    intensity: "不移动",
    title: "找出你身边一个圆形的东西，找到就停。",
    reason: "这个任务不需要准备，也不需要完成大事，只是把注意力从自动滑动里拉回来一点。",
    hint: "找到一个就停，不需要拍照，也不需要整理。"
  },
  {
    id: "observe_002",
    type: "观察型",
    duration: "一小会儿",
    place: ["室内", "家里", "办公区"],
    mood: ["无聊", "有点累", "平静"],
    energy: "低",
    intensity: "不移动",
    title: "盯着你眼前的一个小物件看一小会儿，找出一个你之前没注意到的细节。",
    reason: "观察是最省力的动作，你只需要把注意力放回当下。",
    hint: "不用思考好不好看，只看它是什么。"
  },
  {
    id: "observe_003",
    type: "观察型",
    duration: "片刻",
    place: ["室内", "家里", "办公区", "户外"],
    mood: ["焦躁", "无聊", "需要一点新鲜感"],
    energy: "低",
    intensity: "不移动",
    title: "闭上眼睛听片刻，抓住一个你能听到的声音。",
    reason: "闭上眼睛能让大脑从视觉信息里暂时解脱出来。",
    hint: "最远的声音和最近的声音，都算，抓住一个就够。"
  },
  {
    id: "observe_004",
    type: "观察型",
    duration: "3 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["有点累", "焦躁", "平静"],
    energy: "低",
    intensity: "不移动",
    title: "看看你房间里最暗的一个角落，描述一下那里有什么。",
    reason: "注意被忽略的角落，是把大脑从惯性里拉出来的好方法。",
    hint: "不用走过去，用眼睛扫一下就行。"
  },
  {
    id: "observe_005",
    type: "观察型",
    duration: "5 分钟",
    place: ["室内", "户外", "通勤"],
    mood: ["无聊", "想走走", "需要一点新鲜感"],
    energy: "中",
    intensity: "轻微移动",
    title: "去窗边站 1 分钟，找出外面最亮的一个颜色。",
    reason: "换一个视角，你会发现自己不是被困住的。",
    hint: "最亮的不一定是白色，可能是某种反射光。"
  },
  {
    id: "observe_006",
    type: "观察型",
    duration: "3 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["无聊", "有点累", "平静"],
    energy: "低",
    intensity: "不移动",
    title: "数一下你视线范围内有多少种不同的绿色。",
    reason: "绿色能让眼睛和大脑同时放松一点。",
    hint: "深绿、浅绿、黄绿，只要是绿色系都算。"
  },
  {
    id: "observe_007",
    type: "观察型",
    duration: "片刻",
    place: ["家里", "室内", "办公区"],
    mood: ["焦躁", "无聊", "需要一点新鲜感"],
    energy: "低",
    intensity: "不移动",
    title: "观察你桌面上的一个普通物品，注意它的一个细节。",
    reason: "把熟悉的东西重新看一遍，无聊感会减轻一点。",
    hint: "看一眼细节就好，不用分析。"
  },
  {
    id: "observe_008",
    type: "观察型",
    duration: "片刻",
    place: ["室内", "家里", "睡前"],
    mood: ["有点累", "焦躁", "平静"],
    energy: "低",
    intensity: "不移动",
    title: "看一下你的手，注意手指、掌纹和皮肤的纹理，看一小会儿。",
    reason: "回到自己的身体，是最直接的当下。",
    hint: "不用评判，只是看。"
  },
  {
    id: "observe_009",
    type: "观察型",
    duration: "5 分钟",
    place: ["户外", "通勤", "室内"],
    mood: ["想走走", "无聊", "需要一点新鲜感"],
    energy: "中",
    intensity: "轻微移动",
    title: "找一个你每天都会经过但从没认真看过的东西，今天看它 10 秒。",
    reason: "熟悉的地方也有被忽略的细节，这就是新鲜感的来源。",
    hint: "可能是一扇门、一盆植物，或者墙上的一个标记。"
  },
  {
    id: "observe_010",
    type: "观察型",
    duration: "3 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["有点累", "焦躁", "无聊"],
    energy: "低",
    intensity: "不移动",
    title: "看一眼你房间里的光源，描述光线落在了什么东西上面。",
    reason: "关注光线能让大脑从思考模式切换到感知模式。",
    hint: "光和影是一起出现的，有光的地方就有影子。"
  },
  {
    id: "observe_011",
    type: "观察型",
    duration: "10 分钟",
    place: ["户外", "通勤"],
    mood: ["想走走", "需要一点新鲜感", "平静"],
    energy: "中",
    intensity: "需要走动",
    title: "走一段路，数一数你遇到了多少只猫或狗。",
    reason: "走路的时候有一个小目标，路程会变得不一样。",
    hint: "没遇到也没关系，找的过程本身就是任务。"
  },
  {
    id: "observe_012",
    type: "观察型",
    duration: "5 分钟",
    place: ["家里", "室内", "办公区"],
    mood: ["无聊", "平静", "需要一点新鲜感"],
    energy: "低",
    intensity: "不移动",
    title: "从你坐的位置看出去，找出 5 个方形的东西。",
    reason: "给大脑一个简单的小任务，比空着更舒服。",
    hint: "正方形、长方形，只要四个角的都算。"
  },
  {
    id: "observe_013",
    type: "观察型",
    duration: "3 分钟",
    place: ["室内", "家里", "办公区", "睡前"],
    mood: ["有点累", "焦躁", "平静"],
    energy: "低",
    intensity: "不移动",
    title: "深呼吸一次，注意空气从进入到离开的整个过程。",
    reason: "只需要一次深呼吸，就能让心率慢下来一点点。",
    hint: "不用刻意用力，自然呼吸就好。"
  },
  {
    id: "observe_014",
    type: "观察型",
    duration: "片刻",
    place: ["家里", "室内"],
    mood: ["无聊", "需要一点新鲜感", "平静"],
    energy: "低",
    intensity: "轻微移动",
    title: "打开你最近常用的一个抽屉，看一小会儿然后关上，不用整理。",
    reason: "有时候只是看看，就能唤起一些被遗忘的小记忆。",
    hint: "只看最上面一层，不要往深处翻。"
  },
  {
    id: "observe_015",
    type: "观察型",
    duration: "3 分钟",
    place: ["室内", "办公区", "家里"],
    mood: ["焦躁", "有点累", "无聊"],
    energy: "低",
    intensity: "不移动",
    title: "找一个你觉得「丑」的东西，认真看它 20 秒，找出一个不丑的角度。",
    reason: "换个角度看熟悉的东西，大脑会建立新的连接。",
    hint: "丑和美之间，往往只差一个距离。"
  },

  // ===== 微行动型 (15条) =====
  {
    id: "micro_001",
    type: "微行动型",
    duration: "片刻",
    place: ["家里", "办公区", "室内"],
    mood: ["有点累", "焦躁", "无聊"],
    energy: "低",
    intensity: "轻微移动",
    title: "把桌面上一个散乱的东西归位，只做这一个。",
    reason: "微小的秩序感可以帮你找回可控感，不需要整理整个桌面。",
    hint: "选最碍眼的一个就好，做完就停。"
  },
  {
    id: "micro_002",
    type: "微行动型",
    duration: "一小会儿",
    place: ["家里", "室内"],
    mood: ["焦躁", "有点累", "无聊"],
    energy: "低",
    intensity: "轻微移动",
    title: "打开一个抽屉，只整理最上面能看见的一件东西。",
    reason: "把一件小东西放回原位，这个动作本身就是一种自我关怀。",
    hint: "只整理最上面一层，下面的不动。"
  },
  {
    id: "micro_003",
    type: "微行动型",
    duration: "3 分钟",
    place: ["家里", "办公区", "室内"],
    mood: ["焦躁", "有点累", "需要一点新鲜感"],
    energy: "低",
    intensity: "轻微移动",
    title: "把椅子、杯子或一本书的位置调整一下，看空间有没有轻一点。",
    reason: "改变环境的一个小细节，就是改变你此刻的状态。",
    hint: "调整完之后，站远一点看一眼。"
  },
  {
    id: "micro_004",
    type: "微行动型",
    duration: "5 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "焦躁", "平静"],
    energy: "中",
    intensity: "轻微移动",
    title: "给你桌上的一盆植物或一杯水，换一个位置放。",
    reason: "给日常的东西换一个位置，今天就有了一点点不一样。",
    hint: "换完之后看一眼，感受一下变化。"
  },
  {
    id: "micro_005",
    type: "微行动型",
    duration: "3 分钟",
    place: ["家里", "办公区", "室内"],
    mood: ["有点累", "焦躁", "无聊"],
    energy: "低",
    intensity: "轻微移动",
    title: "倒掉一个空杯子或者空瓶子，把它丢掉或收起来。",
    reason: "去掉一个多余的东西，视线会清爽一点。",
    hint: "只做这一件，做完就停。"
  },
  {
    id: "micro_006",
    type: "微行动型",
    duration: "一小会儿",
    place: ["家里", "室内"],
    mood: ["焦躁", "无聊", "需要一点新鲜感"],
    energy: "中",
    intensity: "需要走动",
    title: "在家里走一圈，把一件放错位置的东西放回原位。",
    reason: "行动不需要完美，做一个小动作就够了。",
    hint: "走一圈就够，不用搜遍每个角落。"
  },
  {
    id: "micro_007",
    type: "微行动型",
    duration: "3 分钟",
    place: ["办公区", "家里", "室内"],
    mood: ["有点累", "焦躁", "休息间隙"],
    energy: "低",
    intensity: "轻微移动",
    title: "把你现在坐着的椅子调高或调低一格。",
    reason: "改变身体的位置，就是改变大脑的状态。",
    hint: "调低或调高都可以，凭感觉选一个。"
  },
  {
    id: "micro_008",
    type: "微行动型",
    duration: "5 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "平静", "需要一点新鲜感"],
    energy: "中",
    intensity: "轻微移动",
    title: "从书架上抽一本你很久没碰的书，翻开第 23 页读第一段。",
    reason: "随手翻开的一页，有时候刚好是你今天需要的。",
    hint: "不用读完，看完第一段就可以合上。"
  },
  {
    id: "micro_009",
    type: "微行动型",
    duration: "3 分钟",
    place: ["家里", "办公区", "室内"],
    mood: ["有点累", "焦躁", "平静"],
    energy: "低",
    intensity: "轻微移动",
    title: "喝一口水，然后把水杯放到你伸手刚好够不到的位置。",
    reason: "一个小改变，下次喝水的时候你会多走一步。",
    hint: "不用太远，差一点点就够了。"
  },
  {
    id: "micro_010",
    type: "微行动型",
    duration: "10 分钟",
    place: ["家里", "室内"],
    mood: ["焦躁", "无聊", "需要一点新鲜感"],
    energy: "中",
    intensity: "需要走动",
    title: "收拾你包里的东西，丢掉没用的小票和垃圾，只留必需品。",
    reason: "包轻了，心情也会轻一点。",
    hint: "只清理包里的，口袋和别的地方不用管。"
  },
  {
    id: "micro_011",
    type: "微行动型",
    duration: "5 分钟",
    place: ["家里", "办公区", "室内"],
    mood: ["焦躁", "有点累", "无聊"],
    energy: "低",
    intensity: "轻微移动",
    title: "把你的手机屏幕擦干净，擦到能当镜子用。",
    reason: "擦屏幕的这几十秒，你和手机的关系会变一下。",
    hint: "用衣角或者纸巾都行，擦完看一眼。"
  },
  {
    id: "micro_012",
    type: "微行动型",
    duration: "3 分钟",
    place: ["家里", "睡前", "室内"],
    mood: ["有点累", "焦躁", "平静"],
    energy: "低",
    intensity: "轻微移动",
    title: "铺一下你的床，把枕头摆整齐，不用换床单。",
    reason: "睡觉的地方整齐一点，入睡会更容易。",
    hint: "铺平就好，不用酒店标准。"
  },
  {
    id: "micro_013",
    type: "微行动型",
    duration: "5 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "需要一点新鲜感", "平静"],
    energy: "中",
    intensity: "轻微移动",
    title: "找一件你很久没穿的衣服，拿出来试穿一下再放回去。",
    reason: "穿一件不常穿的衣服，像是和过去的自己打个招呼。",
    hint: "不用出门，在镜子前看一眼就好。"
  },
  {
    id: "micro_014",
    type: "微行动型",
    duration: "3 分钟",
    place: ["办公区", "家里", "室内"],
    mood: ["休息间隙", "有点累", "焦躁"],
    energy: "低",
    intensity: "轻微移动",
    title: "站起来伸一个大懒腰，手臂尽量往上伸，保持 5 秒。",
    reason: "拉伸一下，身体会告诉你它刚才有多紧。",
    hint: "伸完会舒服一点，不信试试。"
  },
  {
    id: "micro_015",
    type: "微行动型",
    duration: "一小会儿",
    place: ["家里", "室内"],
    mood: ["焦躁", "无聊", "需要一点新鲜感"],
    energy: "中",
    intensity: "轻微移动",
    title: "把你桌上的东西清掉几件，只留你现在最需要的一个。",
    reason: "桌面清空的瞬间，大脑也会松一口气。",
    hint: "可以堆在一边，不用真的收纳。"
  },

  // ===== 随机打断型 (14条) =====
  {
    id: "interrupt_001",
    type: "随机打断型",
    duration: "3 分钟",
    place: ["办公区", "家里", "室内"],
    mood: ["焦躁", "无聊", "休息间隙"],
    energy: "低",
    intensity: "需要走动",
    title: "把手机放到离手边远一点的位置，喝一口水再回来。",
    reason: "惯性会让时间悄悄溜走，这个任务帮你打破循环，哪怕只有30秒。",
    hint: "放远到需要站起来走过去才能拿到的距离。"
  },
  {
    id: "interrupt_002",
    type: "随机打断型",
    duration: "3 分钟",
    place: ["室内", "办公区", "家里"],
    mood: ["焦躁", "有点累", "无聊"],
    energy: "低",
    intensity: "轻微移动",
    title: "现在暂停你正在做的事，闭眼数 10 个数再睁开。",
    reason: "主动暂停是一种能力，不是浪费时间。",
    hint: "数慢一点，从 1 数到 10。"
  },
  {
    id: "interrupt_003",
    type: "随机打断型",
    duration: "5 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["想走走", "焦躁", "需要一点新鲜感"],
    energy: "中",
    intensity: "需要走动",
    title: "站起来，走到门口再走回来，来回 3 次。",
    reason: "有时候离开座位走几步，就能让大脑从卡住的状态里松绑。",
    hint: "不用快走，慢慢走就行。"
  },
  {
    id: "interrupt_004",
    type: "随机打断型",
    duration: "片刻",
    place: ["室内", "办公区", "家里"],
    mood: ["焦躁", "有点累", "无聊"],
    energy: "低",
    intensity: "轻微移动",
    title: "换一个姿势坐，或者站起来一小会儿。",
    reason: "换一个姿势，你会发现自己不是被困住的。",
    hint: "怎么舒服怎么换，没有标准。"
  },
  {
    id: "interrupt_005",
    type: "随机打断型",
    duration: "5 分钟",
    place: ["户外", "通勤", "室内"],
    mood: ["想走走", "无聊", "需要一点新鲜感"],
    energy: "中",
    intensity: "需要走动",
    title: "走一条你平时不会走的路，哪怕只多绕 50 米。",
    reason: "熟悉的路线会让大脑自动驾驶，换一条路就能唤醒注意力。",
    hint: "绕一栋楼、绕一个花坛，都算。"
  },
  {
    id: "interrupt_006",
    type: "随机打断型",
    duration: "3 分钟",
    place: ["室内", "办公区", "家里"],
    mood: ["焦躁", "休息间隙", "有点累"],
    energy: "低",
    intensity: "轻微移动",
    title: "把你正在刷的页面关掉，屏幕朝下扣在桌上。",
    reason: "打破信息惯性，给自己一个重新选择的机会。",
    hint: "扣上之后，深呼吸一次。"
  },
  {
    id: "interrupt_007",
    type: "随机打断型",
    duration: "5 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "焦躁", "需要一点新鲜感"],
    energy: "中",
    intensity: "需要走动",
    title: "去另一个房间待 2 分钟，什么也不做。",
    reason: "换一个空间，就是换一种心情。",
    hint: "可以站着，也可以坐着，就是别拿手机。"
  },
  {
    id: "interrupt_008",
    type: "随机打断型",
    duration: "3 分钟",
    place: ["室内", "办公区", "家里"],
    mood: ["有点累", "焦躁", "休息间隙"],
    energy: "低",
    intensity: "轻微移动",
    title: "转头看向你左边最远的地方，保持 10 秒。",
    reason: "长时间盯着近处，眼睛需要看看远方。",
    hint: "左边没有就看右边，重点是看远方。"
  },
  {
    id: "interrupt_009",
    type: "随机打断型",
    duration: "10 分钟",
    place: ["户外", "想走走"],
    mood: ["想走走", "焦躁", "需要一点新鲜感"],
    energy: "中",
    intensity: "需要走动",
    title: "出门走 10 分钟，不设目的地，走到想回来就回来。",
    reason: "没有目的的走路，是给大脑最好的放空。",
    hint: "不用带耳机，就走路。"
  },
  {
    id: "interrupt_010",
    type: "随机打断型",
    duration: "3 分钟",
    place: ["室内", "办公区", "家里"],
    mood: ["焦躁", "有点累", "无聊"],
    energy: "低",
    intensity: "轻微移动",
    title: "用力眨眼睛 10 次，然后闭眼休息 20 秒。",
    reason: "眼睛累了，大脑也会累。给眼睛放个短假。",
    hint: "眨完闭眼的时候，可以转转眼球。"
  },
  {
    id: "interrupt_011",
    type: "随机打断型",
    duration: "5 分钟",
    place: ["家里", "室内", "睡前"],
    mood: ["焦躁", "有点累", "平静"],
    energy: "低",
    intensity: "轻微移动",
    title: "用冷水洗一把脸，然后用毛巾慢慢擦干。",
    reason: "水的温度能把你从思绪里拉回当下。",
    hint: "慢慢擦，感受毛巾的触感。"
  },
  {
    id: "interrupt_012",
    type: "随机打断型",
    duration: "3 分钟",
    place: ["室内", "办公区", "家里"],
    mood: ["焦躁", "无聊", "休息间隙"],
    energy: "低",
    intensity: "轻微移动",
    title: "打开窗户 1 分钟，让新鲜空气进来，然后再关上。",
    reason: "换一下空气，也换一下心情。",
    hint: "天冷的话，开一条缝也可以。"
  },
  {
    id: "interrupt_013",
    type: "随机打断型",
    duration: "一小会儿",
    place: ["通勤", "户外", "室内"],
    mood: ["无聊", "想走走", "需要一点新鲜感"],
    energy: "中",
    intensity: "需要走动",
    title: "接下来一小会儿，故意走得比平时慢一点。",
    reason: "放慢速度，你会看到平时忽略的很多东西。",
    hint: "不用太慢，比平时稍微慢一点就行。"
  },
  {
    id: "interrupt_014",
    type: "随机打断型",
    duration: "片刻",
    place: ["室内", "家里", "办公区"],
    mood: ["焦躁", "有点累", "休息间隙"],
    energy: "低",
    intensity: "轻微移动",
    title: "双手搓热，然后捂住眼睛，保持一小会儿。",
    reason: "温热和黑暗，能让眼睛快速放松。",
    hint: "搓手的时候可以用力一点，越热越好。"
  },

  // ===== 记录型 (14条) =====
  {
    id: "record_001",
    type: "记录型",
    duration: "3 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["无聊", "平静", "需要一点新鲜感"],
    energy: "低",
    intensity: "需要书写",
    title: "在便签上写一句你今天想到的话，贴到你能看见的地方。",
    reason: "记录不是为了证明什么，而是为了让今天有一个被看见的痕迹。",
    hint: "一句话就够，不用写太多。"
  },
  {
    id: "record_002",
    type: "记录型",
    duration: "5 分钟",
    place: ["室内", "家里", "办公区", "通勤"],
    mood: ["有点累", "平静", "无聊"],
    energy: "低",
    intensity: "需要书写",
    title: "写一句你此刻的感受，写完就可以删掉，不用保存。",
    reason: "写下来的过程本身就是释放，不一定非要留着。",
    hint: "写在备忘录里，写完直接删。"
  },
  {
    id: "record_003",
    type: "记录型",
    duration: "5 分钟",
    place: ["家里", "室内", "睡前"],
    mood: ["平静", "有点累", "无聊"],
    energy: "低",
    intensity: "需要书写",
    title: "写下今天一件让你微微开心的小事，不管多小都算。",
    reason: "给未来的自己留一个标记，这是今天送给明天的小礼物。",
    hint: "一杯好喝的水、一阵舒服的风，都算。"
  },
  {
    id: "record_004",
    type: "记录型",
    duration: "片刻",
    place: ["室内", "办公区", "家里"],
    mood: ["焦躁", "有点累", "无聊"],
    energy: "低",
    intensity: "需要书写",
    title: "在纸上画一个随便的形状，然后给它涂上颜色。",
    reason: "乱画不是浪费时间，是让大脑从逻辑里松绑。",
    hint: "画得丑也没关系，没人会看。"
  },
  {
    id: "record_005",
    type: "记录型",
    duration: "10 分钟",
    place: ["家里", "室内"],
    mood: ["平静", "无聊", "需要一点新鲜感"],
    energy: "中",
    intensity: "需要书写",
    title: "给一年后的自己写一句话，存到备忘录里。",
    reason: "此刻的你，是未来的你的一个锚点。",
    hint: "一句话就够，不用写长信。"
  },
  {
    id: "record_006",
    type: "记录型",
    duration: "一小会儿",
    place: ["室内", "家里", "办公区"],
    mood: ["焦躁", "无聊", "平静"],
    energy: "低",
    intensity: "需要书写",
    title: "回想一件今天已经完成的小事，写下来。",
    reason: "我们总盯着没做完的事，却忘了已经做了很多。",
    hint: "起床、刷牙、喝水，都算。"
  },
  {
    id: "record_007",
    type: "记录型",
    duration: "3 分钟",
    place: ["室内", "户外", "通勤"],
    mood: ["无聊", "需要一点新鲜感", "平静"],
    energy: "低",
    intensity: "需要书写",
    title: "用一个词形容你现在的状态，写在手上。",
    reason: "把感受命名，就是和它保持一点距离。",
    hint: "写在手腕内侧，只有你自己知道。"
  },
  {
    id: "record_008",
    type: "记录型",
    duration: "5 分钟",
    place: ["家里", "室内", "睡前"],
    mood: ["平静", "有点累", "无聊"],
    energy: "低",
    intensity: "需要书写",
    title: "写一个你最近注意到的、别人身上的小优点。",
    reason: "发现别人的好，也会让自己的心情变好。",
    hint: "不用发给那个人，自己知道就行。"
  },
  {
    id: "record_009",
    type: "记录型",
    duration: "片刻",
    place: ["室内", "办公区", "家里"],
    mood: ["焦躁", "有点累", "无聊"],
    energy: "低",
    intensity: "需要书写",
    title: "在手机备忘录里写一个词，形容你现在的心情。",
    reason: "有时候只需要一个词，就能把混乱的感受理清一点。",
    hint: "写完可以立刻锁上手机。"
  },
  {
    id: "record_010",
    type: "记录型",
    duration: "10 分钟",
    place: ["家里", "室内"],
    mood: ["平静", "需要一点新鲜感", "无聊"],
    energy: "中",
    intensity: "需要书写",
    title: "画一张你今天的心情地图，用颜色和线条就好，不用写字。",
    reason: "用图像表达情绪，是绕过理性大脑的好方法。",
    hint: "随便画，画完自己能看懂就行。"
  },
  {
    id: "record_011",
    type: "记录型",
    duration: "5 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["无聊", "平静", "需要一点新鲜感"],
    energy: "低",
    intensity: "需要书写",
    title: "写一句感谢的话，可以发给对方，也可以自己留着。",
    reason: "感恩不是鸡汤，是真的能让心情变好的小练习。",
    hint: "感谢一杯好喝的咖啡也行。"
  },
  {
    id: "record_012",
    type: "记录型",
    duration: "3 分钟",
    place: ["室内", "家里", "睡前"],
    mood: ["平静", "有点累", "焦躁"],
    energy: "低",
    intensity: "需要书写",
    title: "写一个你明天想做的最小的事，小到不可能失败。",
    reason: "有一个微小的期待，今天的结束会更温柔。",
    hint: "比如「喝一杯温水」，越小越好。"
  },
  {
    id: "record_013",
    type: "记录型",
    duration: "5 分钟",
    place: ["室内", "办公区", "家里"],
    mood: ["焦躁", "无聊", "需要一点新鲜感"],
    energy: "低",
    intensity: "需要书写",
    title: "把你脑子里现在转的念头，统统写下来，不用整理。",
    reason: "倒出来就不占内存了，大脑可以休息一下。",
    hint: "写得乱没关系，反正也没人看。"
  },
  {
    id: "record_014",
    type: "记录型",
    duration: "3 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["平静", "无聊", "有点累"],
    energy: "低",
    intensity: "需要书写",
    title: "在便签纸上画一个笑脸，贴到一个你明天会看到的地方。",
    reason: "给明天的自己留一个小小的惊喜。",
    hint: "画得丑也没关系，是笑脸就行。"
  },

  // ===== 感官型 (13条) =====
  {
    id: "sensory_001",
    type: "感官型",
    duration: "一小会儿",
    place: ["室内", "家里", "办公区"],
    mood: ["有点累", "焦躁", "平静"],
    energy: "低",
    intensity: "不移动",
    title: "听一下你现在最先注意到的一个声音，听一小会儿。",
    reason: "用听觉代替视觉，大脑会切换到另一种模式。",
    hint: "不用判断好不好听，只是听。"
  },
  {
    id: "sensory_002",
    type: "感官型",
    duration: "3 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["焦躁", "有点累", "无聊"],
    energy: "低",
    intensity: "轻微移动",
    title: "找一个有触感的东西握在手里，感受它的温度和质感。",
    reason: "触摸是最直接的回到当下的方式。",
    hint: "杯子、石头、钥匙，什么都行。"
  },
  {
    id: "sensory_003",
    type: "感官型",
    duration: "5 分钟",
    place: ["家里", "室内"],
    mood: ["平静", "无聊", "需要一点新鲜感"],
    energy: "低",
    intensity: "轻微移动",
    title: "泡一杯茶或咖啡，认真闻它的香气 3 次。",
    reason: "嗅觉和情绪直接相连，好闻的味道能瞬间改变心情。",
    hint: "不用懂茶，好闻就行。"
  },
  {
    id: "sensory_004",
    type: "感官型",
    duration: "3 分钟",
    place: ["室内", "户外", "通勤"],
    mood: ["焦躁", "有点累", "无聊"],
    energy: "低",
    intensity: "不移动",
    title: "感受一下空气接触你皮肤的感觉，是凉的还是暖的。",
    reason: "注意皮肤的感觉，就是回到身体的当下。",
    hint: "可以感受脸、手，或者任何露出来的皮肤。"
  },
  {
    id: "sensory_005",
    type: "感官型",
    duration: "5 分钟",
    place: ["家里", "室内"],
    mood: ["焦躁", "有点累", "平静"],
    energy: "低",
    intensity: "轻微移动",
    title: "吃一样小东西，慢慢嚼，尝出它的每一层味道。",
    reason: "慢慢吃一口，比狼吞虎咽吃十口更满足。",
    hint: "一颗糖、一块饼干、一口水果，都可以。"
  },
  {
    id: "sensory_006",
    type: "感官型",
    duration: "片刻",
    place: ["室内", "家里", "睡前"],
    mood: ["有点累", "焦躁", "平静"],
    energy: "低",
    intensity: "不移动",
    title: "闭上眼睛，注意你现在能感觉到的一个身体感受。",
    reason: "从思绪回到身体，焦虑会减轻一点。",
    hint: "肩膀紧、脚凉、心跳，找一个就好。"
  },
  {
    id: "sensory_007",
    type: "感官型",
    duration: "5 分钟",
    place: ["户外", "通勤", "室内"],
    mood: ["想走走", "需要一点新鲜感", "无聊"],
    energy: "中",
    intensity: "需要走动",
    title: "走的时候，感受脚踩在地面上的感觉，走 20 步。",
    reason: "感受脚底是最接地气的冥想，走路也能变成休息。",
    hint: "不用走快，感受脚跟、脚掌、脚趾依次落地。"
  },
  {
    id: "sensory_008",
    type: "感官型",
    duration: "3 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "平静", "需要一点新鲜感"],
    energy: "低",
    intensity: "轻微移动",
    title: "找一块布料摸一摸，感受它的纹理，是软的还是滑的。",
    reason: "触觉能让人慢下来，回到身体里。",
    hint: "衣服、毛巾、床单，什么都行。"
  },
  {
    id: "sensory_009",
    type: "感官型",
    duration: "一小会儿",
    place: ["室内", "家里", "办公区"],
    mood: ["焦躁", "有点累", "无聊"],
    energy: "低",
    intensity: "不移动",
    title: "听一首歌的开头一小会儿，只听乐器，不听歌词。",
    reason: "专注于乐器，大脑会从语言模式里休息一下。",
    hint: "选一首你熟悉的歌，更容易听出细节。"
  },
  {
    id: "sensory_010",
    type: "感官型",
    duration: "3 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["有点累", "焦躁", "平静"],
    energy: "低",
    intensity: "轻微移动",
    title: "搓一搓你的手，直到发热，然后捂在脸上。",
    reason: "自己的体温，是最方便的安慰。",
    hint: "多搓一会儿，越热越舒服。"
  },
  {
    id: "sensory_011",
    type: "感官型",
    duration: "5 分钟",
    place: ["户外", "通勤"],
    mood: ["想走走", "无聊", "需要一点新鲜感"],
    energy: "中",
    intensity: "需要走动",
    title: "深呼吸一口外面的空气，闻一闻今天是什么味道。",
    reason: "每一天的空气味道都不一样，只是你平时没注意。",
    hint: "可能是泥土味、树叶味，或者什么特别的味道。"
  },
  {
    id: "sensory_012",
    type: "感官型",
    duration: "3 分钟",
    place: ["家里", "室内", "睡前"],
    mood: ["平静", "有点累", "焦躁"],
    energy: "低",
    intensity: "不移动",
    title: "闭上眼睛，感受你身体和椅子/床接触的所有部位。",
    reason: "感受支撑你的东西，会让人更有安全感。",
    hint: "从脚到头扫一遍，哪里有支撑就注意哪里。"
  },
  {
    id: "sensory_013",
    type: "感官型",
    duration: "片刻",
    place: ["家里", "室内"],
    mood: ["无聊", "平静", "需要一点新鲜感"],
    energy: "低",
    intensity: "轻微移动",
    title: "打开冰箱闻一下里面的味道，注意你闻到的一个气味。",
    reason: "日常的味道里藏着很多信息，只是我们习惯了忽略。",
    hint: "不用想太久，第一反应是什么就是什么。"
  },

  // ===== 拍照型 (13条) =====
  {
    id: "photo_001",
    type: "拍照型",
    duration: "5 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["无聊", "需要一点新鲜感", "平静"],
    energy: "低",
    intensity: "需要拍照",
    title: "从桌面上选一个最普通的东西，给它拍一张像海报一样的照片。",
    reason: "给普通的东西一点仪式感，今天就有了一个小亮点。",
    hint: "试试靠近一点，或者换个角度。"
  },
  {
    id: "photo_002",
    type: "拍照型",
    duration: "5 分钟",
    place: ["室内", "户外", "通勤"],
    mood: ["无聊", "需要一点新鲜感", "想走走"],
    energy: "中",
    intensity: "需要拍照",
    title: "拍下一个你今天差点忽略的细节，不需要发给任何人。",
    reason: "拍下来，就是你今天对世界多了一点点注意力。",
    hint: "角落里的东西、地上的影子，都算。"
  },
  {
    id: "photo_003",
    type: "拍照型",
    duration: "3 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["无聊", "需要一点新鲜感", "焦躁"],
    energy: "低",
    intensity: "需要拍照",
    title: "拍一张你房间里的光影，只拍光和影，不拍具体的东西。",
    reason: "光影是房间的情绪，每天都不一样。",
    hint: "可以是阳光、灯光，或者影子的形状。"
  },
  {
    id: "photo_004",
    type: "拍照型",
    duration: "10 分钟",
    place: ["户外", "通勤"],
    mood: ["想走走", "需要一点新鲜感", "无聊"],
    energy: "中",
    intensity: "需要拍照",
    title: "走出去，拍一张你觉得颜色很好看的东西。",
    reason: "找颜色的过程，本身就是在给眼睛做按摩。",
    hint: "不一定要好看的东西，颜色好看就行。"
  },
  {
    id: "photo_005",
    type: "拍照型",
    duration: "5 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "平静", "需要一点新鲜感"],
    energy: "低",
    intensity: "需要拍照",
    title: "拍一张你最喜欢的一个角落的照片，就像给它画肖像。",
    reason: "你喜欢的角落，一定有它特别的地方，拍下来证明你注意到了。",
    hint: "不用拍全，拍你最喜欢的那部分。"
  },
  {
    id: "photo_006",
    type: "拍照型",
    duration: "3 分钟",
    place: ["室内", "办公区", "家里"],
    mood: ["焦躁", "无聊", "需要一点新鲜感"],
    energy: "低",
    intensity: "需要拍照",
    title: "用手机拍一张你现在的影子，就拍影子。",
    reason: "你和你的影子，每天都在一起，但你很少看它。",
    hint: "可以做一个手势，让影子有趣一点。"
  },
  {
    id: "photo_007",
    type: "拍照型",
    duration: "5 分钟",
    place: ["家里", "室内", "办公区"],
    mood: ["无聊", "需要一点新鲜感", "平静"],
    energy: "低",
    intensity: "需要拍照",
    title: "找一个对称的东西，拍一张对称构图的照片。",
    reason: "对称有一种天然的满足感，拍的时候大脑会很专注。",
    hint: "门、窗、杯子，什么对称拍什么。"
  },
  {
    id: "photo_008",
    type: "拍照型",
    duration: "10 分钟",
    place: ["户外", "通勤"],
    mood: ["想走走", "无聊", "需要一点新鲜感"],
    energy: "中",
    intensity: "需要拍照",
    title: "拍一张你今天走过的路，选一个你觉得最有意思的角度。",
    reason: "每天走的路，换个角度看就不一样了。",
    hint: "可以从下往上拍，或者拍影子。"
  },
  {
    id: "photo_009",
    type: "拍照型",
    duration: "5 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["无聊", "平静", "需要一点新鲜感"],
    energy: "低",
    intensity: "需要拍照",
    title: "拍一张只有一种主色调的照片，整幅画面尽量是同一个颜色。",
    reason: "限制条件会让创造力冒出来，颜色也会变得更好看。",
    hint: "蓝色、绿色、黄色，选一个你今天喜欢的颜色。"
  },
  {
    id: "photo_010",
    type: "拍照型",
    duration: "3 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["焦躁", "无聊", "有点累"],
    energy: "低",
    intensity: "需要拍照",
    title: "拍一张你现在脚边的东西，就拍脚边。",
    reason: "你很少低头看自己脚边，但那里可能有惊喜。",
    hint: "站着拍就行，不用蹲下。"
  },
  {
    id: "photo_011",
    type: "拍照型",
    duration: "5 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "需要一点新鲜感", "平静"],
    energy: "低",
    intensity: "需要拍照",
    title: "翻出一张老照片，拍一下它现在的样子。",
    reason: "老照片会带你回到某个时刻，今天就和过去打个招呼。",
    hint: "手机里的也行，实体照片也行。"
  },
  {
    id: "photo_012",
    type: "拍照型",
    duration: "10 分钟",
    place: ["户外", "通勤"],
    mood: ["想走走", "需要一点新鲜感", "无聊"],
    energy: "中",
    intensity: "需要拍照",
    title: "拍一张天空的照片，不管是晴天阴天还是晚上。",
    reason: "抬头看天的时候，所有的事都会变小一点。",
    hint: "不用找好看的云，天空是什么样就拍什么样。"
  },
  {
    id: "photo_013",
    type: "拍照型",
    duration: "5 分钟",
    place: ["室内", "家里", "办公区"],
    mood: ["无聊", "需要一点新鲜感", "焦躁"],
    energy: "低",
    intensity: "需要拍照",
    title: "拍一张你今天重复用得最多的东西。",
    reason: "你用得最多的东西，最值得被看见一次。",
    hint: "手机、键盘、杯子，都可能是答案。"
  },

  // ===== 通勤 / 户外 / 无聊场景补充 (10条) =====
  {
    id: "commute_001",
    type: "观察型",
    duration: "10 分钟",
    place: ["户外", "通勤"],
    mood: ["无聊", "想走走", "需要一点新鲜感"],
    energy: "中",
    intensity: "需要走动",
    title: "在公园长椅上坐 10 分钟，观察路过的 3 个人，不评价，只看他们的动作。",
    reason: "观察路人是最低成本的旅行，你能看到不同的人在不同状态下的样子。",
    hint: "只看动作，不看脸，不评价穿什么或好不好看。"
  },
  {
    id: "commute_002",
    type: "观察型",
    duration: "5 分钟",
    place: ["通勤", "户外"],
    mood: ["无聊", "需要一点新鲜感"],
    energy: "中",
    intensity: "轻微移动",
    title: "在通勤路上找 3 个拿着饮料的人，猜猜他们今天要去哪里。",
    reason: "猜测是一种有趣的注意力练习，而且永远不会有人知道你猜对了没有。",
    hint: "只是猜，不是在跟踪任何人。"
  },
  {
    id: "commute_003",
    type: "观察型",
    duration: "片刻",
    place: ["户外", "通勤"],
    mood: ["想走走", "平静", "需要一点新鲜感"],
    energy: "低",
    intensity: "轻微移动",
    title: "走到最近的一棵树旁边，观察它的树皮纹理一小会儿。",
    reason: "树皮是时间的地图，每一道裂纹都是一段历史。",
    hint: "不用摸，用眼睛看就够了。"
  },
  {
    id: "commute_004",
    type: "观察型",
    duration: "3 分钟",
    place: ["户外", "通勤"],
    mood: ["无聊", "想走走"],
    energy: "低",
    intensity: "不移动",
    title: "在路边停 1 分钟，数一数经过你面前的白色车辆。",
    reason: "有时候停下来数东西，比一直走更能让大脑休息。",
    hint: "数完就可以走了，不需要更多动作。"
  },
  {
    id: "commute_005",
    type: "感官型",
    duration: "5 分钟",
    place: ["户外", "通勤"],
    mood: ["想走走", "平静", "无聊"],
    energy: "中",
    intensity: "需要走动",
    title: "找一个能坐下的地方，坐 5 分钟，听周围最明显的声音。",
    reason: "听觉是常常被忽视的感官，换一种感官接收世界会有新发现。",
    hint: "不用特意找安静的地方，就听最明显的声音就好。"
  },
  {
    id: "commute_006",
    type: "观察型",
    duration: "5 分钟",
    place: ["户外", "通勤"],
    mood: ["想走走", "无聊", "需要一点新鲜感"],
    energy: "低",
    intensity: "轻微移动",
    title: "走到一个路口，观察红绿灯变化一轮再离开。",
    reason: "红绿灯是我们每天都在看但从没认真看过的东西。",
    hint: "只看一轮就好，不需要等很久。"
  },
  {
    id: "commute_007",
    type: "观察型",
    duration: "一小会儿",
    place: ["通勤", "户外"],
    mood: ["无聊", "需要一点新鲜感"],
    energy: "低",
    intensity: "不移动",
    title: "在地铁或公交上找一个颜色好看的包，只看颜色，不盯着人看。",
    reason: "颜色是一种不说谎的语言，它能告诉你很多关于一个人的故事。",
    hint: "只看包的颜色，不看品牌，不看人脸。"
  },
  {
    id: "commute_008",
    type: "观察型",
    duration: "3 分钟",
    place: ["户外", "通勤"],
    mood: ["无聊", "想走走", "需要一点新鲜感"],
    energy: "低",
    intensity: "轻微移动",
    title: "走到最近的便利店门口，看一眼今天货架上最显眼的颜色。",
    reason: "便利店的货架是消费主义的画廊，有时候能发现一些有趣的东西。",
    hint: "不用进去，就在门口看一眼就好。"
  },

  // ===== 家里 / 无聊 / 时间较长场景补充 (8条) =====
  {
    id: "home_001",
    type: "微行动型",
    duration: "10 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "需要一点新鲜感"],
    energy: "中",
    intensity: "轻微移动",
    title: "选一个你很久没打开的柜子，只整理最外面一层。",
    reason: "很久没打开的柜子里往往藏着被遗忘的小东西，整理它们就像和过去的自己对话。",
    hint: "只整理最外面一层，不要深入挖掘。"
  },
  {
    id: "home_002",
    type: "微行动型",
    duration: "10 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "平静", "需要一点新鲜感"],
    energy: "中",
    intensity: "轻微移动",
    title: "从房间里找出 5 个已经不属于这里的东西，把它们放回大概正确的位置。",
    reason: "东西乱放是因为它还没有找到它的位置，帮你它回家也是一种秩序感练习。",
    hint: "放回大概位置就好，不需要很精确的收纳。"
  },
  {
    id: "home_003",
    type: "拍照型",
    duration: "一小会儿",
    place: ["家里", "室内"],
    mood: ["无聊", "需要一点新鲜感", "平静"],
    energy: "低",
    intensity: "不移动",
    title: "给桌面上的一个普通物品换一个角度拍一张照片，让它看起来像海报。",
    reason: "普通的东西换个角度可能很不普通，拍完你可能会有惊喜。",
    hint: "换一个角度试试，拍完看一眼。"
  },
  {
    id: "home_004",
    type: "感官型",
    duration: "5 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "平静", "需要一点新鲜感"],
    energy: "低",
    intensity: "轻微移动",
    title: "打开衣柜，只挑出 1 件你很久没穿但还喜欢的衣服，试一下再放回去。",
    reason: "和过去的自己打个招呼，看看那些曾经喜欢的东西现在还合不合身。",
    hint: "不用出门，就在镜子前试一下就好。"
  },
  {
    id: "home_005",
    type: "观察型",
    duration: "5 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "平静", "需要一点新鲜感"],
    energy: "低",
    intensity: "不移动",
    title: "从书架或抽屉里找出一个你差点忘记的小物件，看它 1 分钟。",
    reason: "每个小物件都有一段小历史，看它的时候可能会想起一些有趣的事。",
    hint: "找出之后，认真看它 1 分钟，想想它是怎么到你手里的。"
  },
  {
    id: "home_006",
    type: "微行动型",
    duration: "5 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "焦躁", "需要一点新鲜感"],
    energy: "低",
    intensity: "轻微移动",
    title: "选一个角落，清出一块手掌大小的空白区域。",
    reason: "空白是一种美，也是让大脑休息的一种方式。",
    hint: "只清一小块，不要大规模整理。"
  },
  {
    id: "home_007",
    type: "观察型",
    duration: "5 分钟",
    place: ["家里", "室内"],
    mood: ["无聊", "平静", "需要一点新鲜感"],
    energy: "低",
    intensity: "轻微移动",
    title: "给水杯、台灯或一本书换一个位置，观察房间有没有一点变化。",
    reason: "一个小东西换个位置，整个房间的感觉可能就不一样了。",
    hint: "换个位置之后，远一点看一眼，感受一下。"
  },
  {
    id: "home_008",
    type: "微行动型",
    duration: "一小会儿",
    place: ["家里", "室内"],
    mood: ["无聊", "焦躁", "平静"],
    energy: "中",
    intensity: "轻微移动",
    title: "找一个已经用不上的包装、纸张或小票，把它处理掉。",
    reason: "这些小东西留着没用，丢掉之后桌面会清爽很多。",
    hint: "直接丢进垃圾桶就好，不用拆开或整理。"
  }
];

// ===== 最近任务记录（去重 + 特征追踪） =====
const recentTaskIds = [];
const MAX_RECENT_TASKS = 5;

// ===== 最近任务特征记录 =====
const recentPatterns = {
  numbers: [],      // 最近使用的数字：如 "3", "5", "30秒", "1分钟"
  types: [],        // 最近的任务类型：如 "观察型", "微行动型"
  verbs: [],        // 最近的高频动词：如 "观察", "写下", "感受", "找", "听"
  structures: [],   // 最近的任务结构：如 "清单式", "步骤式", "一个动作型"
  durations: [],    // 最近的时间表达：如 "3分钟", "一小会儿", "片刻"
};
const MAX_PATTERN_HISTORY = 5;

// ===== 从任务文本中提取特征 =====
function extractTaskFeatures(task) {
  const features = {
    numbers: [],
    verbs: [],
    structure: "一个动作型",
    duration: task.duration
  };

  const text = (task.title || "") + " " + (task.hint || "");

  // 提取数字
  const numberPatterns = /\b(1|2|3|4|5|10|20|30|45|50|一|二|三|四|五|十|一个|两个|三个|四个|五个|十分钟|20秒|30秒|45秒|50秒|1分钟|2分钟|5分钟)\b/g;
  const numberMatches = text.match(numberPatterns);
  if (numberMatches) {
    features.numbers = numberMatches.slice(0, 3);
  }

  // 提取高频动词
  const verbPatterns = /(观察|看|听|找|写|画|拍|摸|闻|感受|注意|数|换|调整|整理|做|走|站|闭|睁|搓|洗|打开|关上)/g;
  const verbMatches = text.match(verbPatterns);
  if (verbMatches) {
    features.verbs = verbMatches.slice(0, 3);
  }

  // 判断任务结构
  if (text.includes("列出") || text.includes("清单") || text.includes("找出") && (text.includes("3个") || text.includes("三个") || text.includes("几个"))) {
    features.structure = "清单式";
  } else if (text.includes("第一步") || text.includes("第二步") || text.includes("先") && text.includes("再") || text.includes("然后") && text.includes("最后")) {
    features.structure = "步骤式";
  } else if (text.includes("观察") && text.includes("写下") || text.includes("做") && text.includes("记录")) {
    features.structure = "观察记录式";
  } else {
    features.structure = "一个动作型";
  }

  return features;
}

// ===== 更新最近任务特征 =====
function updateRecentPatterns(task) {
  const features = extractTaskFeatures(task);

  // 更新数字记录
  features.numbers.forEach(num => {
    if (!recentPatterns.numbers.includes(num)) {
      recentPatterns.numbers.push(num);
      if (recentPatterns.numbers.length > MAX_PATTERN_HISTORY) {
        recentPatterns.numbers.shift();
      }
    }
  });

  // 更新任务类型
  if (!recentPatterns.types.includes(task.type)) {
    recentPatterns.types.push(task.type);
    if (recentPatterns.types.length > MAX_PATTERN_HISTORY) {
      recentPatterns.types.shift();
    }
  }

  // 更新动词
  features.verbs.forEach(verb => {
    if (!recentPatterns.verbs.includes(verb)) {
      recentPatterns.verbs.push(verb);
      if (recentPatterns.verbs.length > MAX_PATTERN_HISTORY) {
        recentPatterns.verbs.shift();
      }
    }
  });

  // 更新结构
  if (!recentPatterns.structures.includes(features.structure)) {
    recentPatterns.structures.push(features.structure);
    if (recentPatterns.structures.length > MAX_PATTERN_HISTORY) {
      recentPatterns.structures.shift();
    }
  }

  // 更新时间表达
  if (!recentPatterns.durations.includes(features.duration)) {
    recentPatterns.durations.push(features.duration);
    if (recentPatterns.durations.length > MAX_PATTERN_HISTORY) {
      recentPatterns.durations.shift();
    }
  }
}

// ===== 自由文本分析 =====
function analyzeFreeText(text) {
  const analysis = {
    wantsOutdoor: false,
    wantsMovement: false,
    feelsTired: false,
    feelsAnxious: false,
    feelsBored: false,
    wantsSomethingNew: false,
    hasShortTime: false,
    hasLongTime: false,
    wantsPhoto: false,
    wantsRecord: false,
    wantsObserve: false,
    placeOverride: null,
    energyOverride: null,
    durationOverride: null
  };

  if (!text || !text.trim()) return analysis;

  const lower = text.toLowerCase();

  if (lower.includes("出去") || lower.includes("户外") || lower.includes("外面") || lower.includes("散步") || lower.includes("走走") || lower.includes("出门")) {
    analysis.wantsOutdoor = true;
    analysis.wantsMovement = true;
    analysis.placeOverride = "户外";
  }
  if (lower.includes("累") || lower.includes("没力气") || lower.includes("疲惫") || lower.includes("困") || lower.includes("不想动") || lower.includes("不想做大事") || lower.includes("没精神")) {
    analysis.feelsTired = true;
    analysis.energyOverride = "低";
    analysis.hasShortTime = true;
  }
  if (lower.includes("焦躁") || lower.includes("烦躁") || lower.includes("烦") || lower.includes("焦虑") || lower.includes("静不下心") || lower.includes("坐不住")) {
    analysis.feelsAnxious = true;
  }
  if (lower.includes("无聊") || lower.includes("没事") || lower.includes("不知道做什么") || lower.includes("没什么事") || lower.includes("空虚")) {
    analysis.feelsBored = true;
  }
  if (lower.includes("新鲜") || lower.includes("特别") || lower.includes("不一样") || lower.includes("换换") || lower.includes("变化")) {
    analysis.wantsSomethingNew = true;
  }
  if (lower.includes("一点点") || lower.includes("短") || lower.includes("很快") || lower.includes("几分钟") || lower.includes("3分钟") || lower.includes("三分钟") || lower.includes("5分钟") || lower.includes("五分钟")) {
    analysis.hasShortTime = true;
    if (lower.includes("3") || lower.includes("三")) analysis.durationOverride = "3 分钟";
    else if (lower.includes("5") || lower.includes("五")) analysis.durationOverride = "5 分钟";
  }
  if (lower.includes("半天") || lower.includes("一天") || lower.includes("有空") || lower.includes("完整") || lower.includes("一下午") || lower.includes("一整个")) {
    analysis.hasLongTime = true;
  }
  if (lower.includes("拍") || lower.includes("照片") || lower.includes("拍照") || lower.includes("相机") || lower.includes("拍一张")) {
    analysis.wantsPhoto = true;
  }
  if (lower.includes("写") || lower.includes("记录") || lower.includes("记下来") || lower.includes("便签") || lower.includes("画")) {
    analysis.wantsRecord = true;
  }
  if (lower.includes("看") || lower.includes("观察") || lower.includes("注意") || lower.includes("看看") || lower.includes("找")) {
    analysis.wantsObserve = true;
  }
  if (lower.includes("家里") || lower.includes("在家") || lower.includes("房间") || lower.includes("卧室") || lower.includes("客厅")) {
    analysis.placeOverride = "家里";
  }
  if (lower.includes("办公室") || lower.includes("工位") || lower.includes("上班") || lower.includes("办公") || lower.includes("公司")) {
    analysis.placeOverride = "办公区";
  }
  if (lower.includes("通勤") || lower.includes("路上") || lower.includes("地铁") || lower.includes("公交") || lower.includes("车上")) {
    analysis.placeOverride = "通勤";
  }
  if (lower.includes("睡前") || lower.includes("睡觉") || lower.includes("准备睡") || lower.includes("躺下")) {
    analysis.placeOverride = "睡前";
  }
  if (lower.includes("休息") || lower.includes("间隙") || lower.includes("摸鱼") || lower.includes("歇会儿")) {
    if (!analysis.placeOverride) analysis.placeOverride = "休息间隙";
  }

  return analysis;
}

// ===== 从用户输入提取场景列表 =====
function extractScenes(input, textAnalysis) {
  const scenes = [];
  
  if (textAnalysis.placeOverride) {
    scenes.push(textAnalysis.placeOverride);
  }
  
  if (input.place) scenes.push(input.place);
  if (input.time === "休息间隙") scenes.push("休息间隙");
  if (input.time === "睡前") scenes.push("睡前");
  
  if (input.place === "室内") {
    scenes.push("家里", "办公区");
  }
  
  return [...new Set(scenes)];
}

// ===== 从用户输入提取心情列表 =====
function extractMoods(input, textAnalysis) {
  const moods = [];
  
  if (textAnalysis.feelsTired) moods.push("有点累");
  if (textAnalysis.feelsAnxious) moods.push("焦躁");
  if (textAnalysis.feelsBored) moods.push("无聊");
  if (textAnalysis.wantsSomethingNew) moods.push("需要一点新鲜感");
  if (textAnalysis.wantsMovement) moods.push("想走走");
  
  if (input.mood && !moods.includes(input.mood)) {
    moods.push(input.mood);
  }
  
  if (moods.length === 0) {
    moods.push("平静");
  }
  
  return moods;
}

// ===== 确定能量等级 =====
function determineEnergy(input, textAnalysis) {
  if (textAnalysis.energyOverride) return textAnalysis.energyOverride;
  
  if (textAnalysis.feelsTired || textAnalysis.feelsAnxious) return "低";
  if (input.mood === "有点累" || input.mood === "焦躁") return "低";
  if (input.time === "睡前" || input.time === "休息间隙") return "低";
  if (input.mood === "想走走") return "中";
  if (input.duration === "30 分钟" || input.duration === "一整个下午") return "高";
  
  return "低";
}

// ===== 确定可用时间 =====
function determineDuration(input, textAnalysis) {
  if (textAnalysis.durationOverride) return textAnalysis.durationOverride;
  
  if (textAnalysis.hasShortTime || textAnalysis.feelsTired) {
    return textAnalysis.feelsTired ? "3 分钟" : "5 分钟";
  }
  
  if (input.time === "睡前" || input.time === "休息间隙") return "3 分钟";
  if (input.time === "午后低电量") return "5 分钟";
  if (input.time === "上班前") return "10 分钟";
  if (input.time === "下班后") return "30 分钟";
  
  if (input.duration === "5 分钟") return "5 分钟";
  if (input.duration === "10 分钟") return "10 分钟";
  if (input.duration === "30 分钟") return "30 分钟";
  if (input.duration === "一整个下午") return "半天";
  
  return "5 分钟";
}

// ===== 时长权重转换 =====
function getDurationWeight(taskDuration, targetDuration) {
  const order = ["3 分钟", "5 分钟", "10 分钟", "30 分钟", "半天", "一天"];
  const taskIdx = order.indexOf(taskDuration);
  const targetIdx = order.indexOf(targetDuration);
  
  if (taskIdx === -1 || targetIdx === -1) return 0;
  
  const diff = Math.abs(taskIdx - targetIdx);
  if (diff === 0) return 10;
  if (diff === 1) return 6;
  if (diff === 2) return 2;
  return 0;
}

// ===== 给任务打分 =====
function scoreTask(task, input, textAnalysis, scenes, moods, energy, targetDuration, excludeType) {
  let score = 0;

  const sceneMatch = task.place.some(p => scenes.includes(p));
  if (sceneMatch) score += 15;

  const moodMatch = task.mood.some(m => moods.includes(m));
  if (moodMatch) score += 12;

  if (task.energy === energy) score += 10;
  else if (energy === "低" && task.energy === "中") score += 3;
  else if (energy === "中" && task.energy === "低") score += 5;

  score += getDurationWeight(task.duration, targetDuration) * 1.2;

  if (textAnalysis.wantsPhoto && task.type === "拍照型") score += 20;
  if (textAnalysis.wantsRecord && task.type === "记录型") score += 15;
  if (textAnalysis.wantsObserve && task.type === "观察型") score += 10;
  if (textAnalysis.wantsMovement && (task.intensity === "需要走动" || task.intensity === "轻微移动")) score += 8;

  if (excludeType && task.type === excludeType) score -= 15;

  const recentIndex = recentTaskIds.indexOf(task.id);
  if (recentIndex !== -1) {
    const penalty = (MAX_RECENT_TASKS - recentIndex) * 8;
    score -= penalty;
  }

  // ===== 新增：基于任务特征的惩罚 =====
  const features = extractTaskFeatures(task);

  // 惩罚最近出现过的数字（特别是"3"）
  features.numbers.forEach(num => {
    if (recentPatterns.numbers.includes(num)) {
      // "3"和"30秒"的惩罚更重
      if (num === "3" || num === "三" || num === "三个" || num === "30秒" || num === "30") {
        score -= 12;
      } else {
        score -= 6;
      }
    }
  });

  // 惩罚最近出现过的任务类型
  if (recentPatterns.types.includes(task.type)) {
    score -= 10;
  }

  // 惩罚最近出现过的动词（高频动词惩罚更重）
  features.verbs.forEach(verb => {
    if (recentPatterns.verbs.includes(verb)) {
      // "观察"、"写下"、"感受"惩罚更重
      if (verb === "观察" || verb === "写下" || verb === "感受") {
        score -= 8;
      } else {
        score -= 4;
      }
    }
  });

  // 惩罚最近出现过的结构（清单式、步骤式惩罚更重）
  if (recentPatterns.structures.includes(features.structure)) {
    if (features.structure === "清单式" || features.structure === "步骤式") {
      score -= 15;
    } else {
      score -= 8;
    }
  }

  // 惩罚最近出现过的时长表达
  if (recentPatterns.durations.includes(task.duration)) {
    score -= 5;
  }

  score += Math.random() * 6;

  return score;
}

// ===== 主任务生成函数 =====
function createTask(input, options = {}) {
  const textAnalysis = analyzeFreeText(input.note);
  const scenes = extractScenes(input, textAnalysis);
  const moods = extractMoods(input, textAnalysis);
  const energy = determineEnergy(input, textAnalysis);
  const targetDuration = determineDuration(input, textAnalysis);
  const excludeType = options.excludeType || null;
  
  const scoredTasks = taskLibrary.map(task => ({
    task,
    score: scoreTask(task, input, textAnalysis, scenes, moods, energy, targetDuration, excludeType)
  }));
  
  scoredTasks.sort((a, b) => b.score - a.score);
  
  const topCount = Math.min(8, scoredTasks.length);
  const topTasks = scoredTasks.slice(0, topCount);
  
  const totalWeight = topTasks.reduce((sum, t) => sum + Math.max(1, t.score), 0);
  let random = Math.random() * totalWeight;
  let selected = topTasks[0].task;
  
  for (const t of topTasks) {
    random -= Math.max(1, t.score);
    if (random <= 0) {
      selected = t.task;
      break;
    }
  }
  
  recentTaskIds.push(selected.id);
  if (recentTaskIds.length > MAX_RECENT_TASKS) {
    recentTaskIds.shift();
  }

  // ===== 新增：更新任务特征记录 =====
  updateRecentPatterns(selected);

  return {
    id: selected.id,
    title: selected.title,
    reason: selected.reason,
    time: selected.duration,
    hint: selected.hint,
    type: selected.type,
    intensity: selected.intensity
  };
}

// ===== 生成 AI 理解文案 =====
function generateAnalysis(input, textAnalysis, moods, energy, duration) {
  const hasFreeText = input.note && input.note.trim();
  
  const templates = {
    tired_low: [
      "你现在不是需要一个大计划，而是需要一个足够小、不会压垮你的入口。低能量的时候，最小的行动反而最有力。",
      "我注意到你有点累。这时候不需要做大事，只需要一个能让你从惯性里轻轻跳出来的小动作。",
      "你的状态更像是卡在启动前，适合用一个现实里的小动作把注意力牵回来。越轻越好。"
    ],
    anxious: [
      "焦躁的时候，大脑容易往前冲。一个具体、有边界的小动作，可以帮你把注意力拉回当下。",
      "你现在有点坐不住，这很正常。我们不追求平静，只做一件能立刻开始、也能立刻结束的事。",
      "脑子里转个不停的时候，最好的办法不是让它停下来，而是给它一个具体的小东西去处理。"
    ],
    bored: [
      "无聊不是空白，是你的大脑在找新的刺激。给它一个轻量级的任务，比继续往下刷更有用。",
      "你现在有点不知道做什么。那就从一件很小的事开始，做着做着就知道了。",
      "无聊的时刻其实是礼物——它意味着你有空余的注意力，可以用在一些平时忽略的地方。"
    ],
    want_move: [
      "你想动一动，这是身体发出的好信号。我们找一个能让你动起来、但又不需要太大的任务。",
      "身体想走走，那就走。不用走很远，动起来就够了。",
      "想出去的念头不要压着，哪怕只走几步，也是对自己的回应。"
    ],
    calm: [
      "平静的时候做一件小事，像是给今天加一个温柔的标点。",
      "你现在状态不错，适合用一个小任务给今天留一个小标记。",
      "平静不是停滞，你可以用一个小动作让今天更有轮廓一点。"
    ],
    fresh: [
      "想要一点新鲜感，不一定要去很远的地方。换一个视角，熟悉的环境里也能找到新东西。",
      "新鲜感是注意力的礼物。你只需要把注意力放到一个平时忽略的地方。",
      "想有点不一样？那我们从一个小小的变化开始，不用太大。"
    ]
  };
  
  let key = "calm";
  if (textAnalysis.feelsTired || energy === "低") key = "tired_low";
  else if (textAnalysis.feelsAnxious) key = "anxious";
  else if (textAnalysis.feelsBored) key = "bored";
  else if (textAnalysis.wantsMovement) key = "want_move";
  else if (textAnalysis.wantsSomethingNew) key = "fresh";
  
  const variants = templates[key] || templates.calm;
  let analysis = variants[Math.floor(Math.random() * variants.length)];
  
  if (hasFreeText) {
    analysis = `我读到了你写的"${input.note.trim().slice(0, 30)}${input.note.trim().length > 30 ? '……' : ''}"。${analysis}`;
  }
  
  return analysis;
}

// ===== 步骤高亮 =====
function setStep(activeStep) {
  steps.forEach((step) => {
    const number = Number(step.dataset.step);
    step.classList.toggle("active", number === activeStep);
    step.classList.toggle("done", number < activeStep);
  });
}

// ===== 表单数据提取 =====
function getFormData(form) {
  return Object.fromEntries(new FormData(form).entries());
}

// ===== 渲染任务卡片 =====
function renderTask(task, showTask = false) {
  analysisTitle.textContent = currentAnalysis || "你需要一个低压力的小切口";
  energyPill.textContent = currentEnergyLabel || "轻任务";
  taskTitle.textContent = task.title;
  taskReason.textContent = task.reason;

  // ===== 优化时间显示，去掉固定格式 =====
  const durationDisplay = task.time;
  if (durationDisplay === "一会儿" || durationDisplay === "一小会儿" || durationDisplay === "片刻") {
    taskTime.textContent = durationDisplay + "就好";
  } else if (durationDisplay === "3 分钟" || durationDisplay === "5 分钟") {
    taskTime.textContent = "大概" + durationDisplay;
  } else if (durationDisplay === "10 分钟" || durationDisplay === "30 分钟") {
    taskTime.textContent = durationDisplay + "左右";
  } else if (durationDisplay === "半天" || durationDisplay === "一整个下午") {
    taskTime.textContent = "今天有空时";
  } else {
    taskTime.textContent = durationDisplay;
  }

  taskHint.textContent = task.hint;
  taskCard.classList.remove("hidden");
  taskBox.classList.toggle("hidden", !showTask);
  taskActions.classList.toggle("hidden", !showTask);
  understandingActions.classList.toggle("hidden", showTask);
  executeCard.classList.add("hidden");
  summaryCard.classList.add("hidden");

  if (screen2Header) {
    screen2Header.textContent = showTask ? "今日彩蛋已出现" : "我先理解一下你现在的状态";
  }

  setStep(2);
}

// ===== 显示任务（点击确认后） =====
function revealTask() {
  taskBox.classList.remove("hidden");
  taskActions.classList.remove("hidden");
  understandingActions.classList.add("hidden");
  if (screen2Header) {
    screen2Header.textContent = "今日彩蛋已出现";
  }
}

// ===== 进入执行页 =====
function unlockFeedback() {
  emptyFeedback.classList.add("hidden");
  executeCard.classList.remove("hidden");
  feedbackForm.classList.add("hidden");
  executeTitle.textContent = currentTask.title;
  taskChecks.forEach((check) => {
    check.checked = false;
  });
  updateProgress();
  setStep(3);
}

// ===== 显示反馈表单 =====
function showFeedbackForm(state = "completed") {
  completionState = state;
  executeCard.classList.add("hidden");
  feedbackForm.classList.remove("hidden");
  const resultBox = feedbackForm.elements.result;
  if (state === "partial") {
    resultBox.placeholder = "我做了一半，停在……";
  } else if (state === "skipped") {
    resultBox.placeholder = "我今天先跳过，因为……";
  } else {
    resultBox.placeholder = "我看见/做了/想到……";
  }
  setStep(4);
}

// ===== 更新执行进度 =====
function updateProgress() {
  const completed = taskChecks.filter((check) => check.checked).length;
  progressBar.style.width = `${(completed / taskChecks.length) * 100}%`;
}

// ===== 历史记录 =====
function addHistory(entry) {
  const timestamp = new Date().toISOString();
  const enrichedEntry = {
    ...entry,
    timestamp,
    id: Date.now(),
    date: new Date(timestamp).toLocaleDateString('zh-CN'),
    time: new Date(timestamp).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    input: currentInput
  };

  history = [enrichedEntry, ...history];

  try {
    localStorage.setItem("eggHistory", JSON.stringify(history));
    localStorage.setItem("eggLoops", String(loops));
  } catch (e) {
    console.error('保存历史记录失败:', e);
  }

  renderHistory();
  historyCount.textContent = `${history.length} 条`;
}

function renderHistory() {
  historyList.replaceChildren();
  const recentHistory = history.slice(0, 20);

  recentHistory.forEach((item) => {
    const row = document.createElement("li");

    const timeDiv = document.createElement("div");
    timeDiv.className = "history-time";
    timeDiv.textContent = item.date && item.time ? `${item.date} ${item.time}` : '';

    const title = document.createElement("strong");
    title.className = "history-task";
    title.textContent = item.task;

    const resultDiv = document.createElement("div");
    resultDiv.className = "history-result";
    resultDiv.textContent = item.result;

    const stateTag = document.createElement("span");
    stateTag.className = "history-state-tag";
    if (item.state === 'completed') {
      stateTag.textContent = '已完成';
      stateTag.style.background = 'rgba(79, 154, 101, 0.14)';
      stateTag.style.color = '#4f9a65';
    } else if (item.state === 'partial') {
      stateTag.textContent = '做了一半';
      stateTag.style.background = 'rgba(245, 188, 53, 0.14)';
      stateTag.style.color = '#9b6a00';
    } else {
      stateTag.textContent = '已跳过';
      stateTag.style.background = 'rgba(107, 111, 118, 0.14)';
      stateTag.style.color = '#6b6f76';
    }

    row.appendChild(timeDiv);
    row.appendChild(title);
    row.appendChild(resultDiv);
    row.appendChild(stateTag);

    historyList.append(row);
  });

  if (history.length > 20) {
    const moreItem = document.createElement("li");
    moreItem.className = "history-more";
    moreItem.textContent = `还有 ${history.length - 20} 条更早的记录...`;
    moreItem.style.textAlign = "center";
    moreItem.style.color = "var(--muted)";
    moreItem.style.fontStyle = "italic";
    historyList.append(moreItem);
  }
}

// ===== 会话状态保存/恢复 =====
function restoreHistory() {
  try {
    history = JSON.parse(localStorage.getItem("eggHistory") || "[]");
    loops = Number(localStorage.getItem("eggLoops") || "0");
    sessionState = JSON.parse(localStorage.getItem("eggSession") || "null");
  } catch (e) {
    console.error('恢复历史记录失败:', e);
    history = [];
    loops = 0;
    sessionState = null;
  }

  loopCount.textContent = loops;
  renderHistory();
  historyCount.textContent = `${history.length} 条`;

  if (sessionState && sessionState.currentTask && sessionState.step >= 2) {
    showSessionRecoveryDialog();
  }
}

function showSessionRecoveryDialog() {
  const shouldRecover = confirm(`检测到上次未完成的任务：\n\n"${sessionState.currentTask.title}"\n\n是否恢复上次进度？`);

  if (shouldRecover) {
    recoverSession();
  } else {
    clearSessionState();
  }
}

function recoverSession() {
  if (!sessionState) return;

  currentInput = sessionState.currentInput;
  currentTask = sessionState.currentTask;
  currentAnalysis = sessionState.currentAnalysis || null;
  currentEnergyLabel = sessionState.currentEnergyLabel || null;
  completionState = sessionState.completionState || "completed";

  if (sessionState.step === 2) {
    renderTask(currentTask, true);
    showScreen(2);
  } else if (sessionState.step === 3) {
    renderTask(currentTask, true);
    unlockFeedback();
    showScreen(3);
  } else if (sessionState.step === 4) {
    renderTask(currentTask, true);
    unlockFeedback();
    showFeedbackForm(completionState);
    showScreen(3);
  }
}

function saveSessionState(step) {
  if (!currentTask) return;

  sessionState = {
    currentInput,
    currentTask,
    currentAnalysis,
    currentEnergyLabel,
    completionState,
    step,
    timestamp: new Date().toISOString()
  };

  try {
    localStorage.setItem("eggSession", JSON.stringify(sessionState));
  } catch (e) {
    console.error('保存会话状态失败:', e);
  }
}

function clearSessionState() {
  sessionState = null;
  localStorage.removeItem("eggSession");
}

// ===== 时间线功能 =====
let currentFilter = 'all';

function openTimelineModal() {
  timelineModal.classList.remove("hidden");
  renderTimeline();
  updateStats();
}

function closeTimelineModal() {
  timelineModal.classList.add("hidden");
}

function renderTimeline() {
  timelineList.innerHTML = '';

  let filteredHistory = history;

  if (currentFilter !== 'all') {
    filteredHistory = history.filter(item => item.state === currentFilter);
  }

  if (filteredHistory.length === 0) {
    timelineList.innerHTML = '<p class="timeline-empty">还没有记录</p>';
    return;
  }

  const groupedByDate = {};
  filteredHistory.forEach(item => {
    const dateKey = item.date || '未知日期';
    if (!groupedByDate[dateKey]) {
      groupedByDate[dateKey] = [];
    }
    groupedByDate[dateKey].push(item);
  });

  Object.keys(groupedByDate).reverse().forEach(date => {
    const dateSection = document.createElement("div");
    dateSection.className = "timeline-date-section";

    const dateHeader = document.createElement("div");
    dateHeader.className = "timeline-date-header";
    dateHeader.textContent = date;
    dateSection.appendChild(dateHeader);

    groupedByDate[date].forEach(item => {
      const entry = createTimelineEntry(item);
      dateSection.appendChild(entry);
    });

    timelineList.appendChild(dateSection);
  });
}

function createTimelineEntry(item) {
  const entry = document.createElement("div");
  entry.className = "timeline-entry";

  const dot = document.createElement("div");
  dot.className = `timeline-dot timeline-dot-${item.state}`;

  const content = document.createElement("div");
  content.className = "timeline-content";

  const time = document.createElement("div");
  time.className = "timeline-time";
  time.textContent = item.time || '';
  content.appendChild(time);

  const task = document.createElement("div");
  task.className = "timeline-task";
  task.textContent = item.task;
  content.appendChild(task);

  if (item.result) {
    const result = document.createElement("div");
    result.className = "timeline-result";
    result.textContent = item.result;
    content.appendChild(result);
  }

  const stateTag = document.createElement("span");
  stateTag.className = `timeline-tag timeline-tag-${item.state}`;
  stateTag.textContent = getStateLabel(item.state);
  content.appendChild(stateTag);

  if (item.input) {
    const inputInfo = document.createElement("div");
    inputInfo.className = "timeline-input";
    inputInfo.innerHTML = `<small>地点：${item.input.place || '未知'} | 心情：${item.input.mood || '未知'} | 时长：${item.input.duration || '未知'}</small>`;
    content.appendChild(inputInfo);
  }

  entry.appendChild(dot);
  entry.appendChild(content);

  return entry;
}

function getStateLabel(state) {
  switch (state) {
    case 'completed': return '已完成';
    case 'partial': return '做了一半';
    case 'skipped': return '已跳过';
    default: return '未知';
  }
}

function updateStats() {
  const statTotal = document.querySelector("#statTotal");
  const statCompleted = document.querySelector("#statCompleted");
  const statRate = document.querySelector("#statRate");

  if (!statTotal || !statCompleted || !statRate) return;

  const total = history.length;
  const completed = history.filter(item => item.state === 'completed').length;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  statTotal.textContent = total;
  statCompleted.textContent = completed;
  statRate.textContent = `${rate}%`;
}

function exportTimelineData() {
  const data = {
    exportDate: new Date().toISOString(),
    totalLoops: loops,
    history: history
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `彩蛋记录_${new Date().toLocaleDateString('zh-CN')}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

// ===== 时间线事件监听 =====
if (timelineToggle) {
  timelineToggle.addEventListener("click", openTimelineModal);
}

if (timelineClose) {
  timelineClose.addEventListener("click", closeTimelineModal);
}

if (timelineModal) {
  timelineModal.addEventListener("click", (e) => {
    if (e.target === timelineModal) {
      closeTimelineModal();
    }
  });
}

if (exportData) {
  exportData.addEventListener("click", exportTimelineData);
}

if (clearData) {
  clearData.addEventListener("click", () => {
    if (confirm("确定要清空所有历史记录吗？此操作无法撤销。")) {
      history = [];
      loops = 0;
      localStorage.removeItem("eggHistory");
      localStorage.removeItem("eggLoops");
      loopCount.textContent = "0";
      historyCount.textContent = "0 条";
      historyList.innerHTML = "";
      renderTimeline();
      updateStats();
    }
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderTimeline();
  });
});

// ===== 根据任务类型和完成状态获取 emoji =====
function getTaskEmoji(taskType, completionState) {
  if (completionState === "skipped") return "🫧";
  if (completionState === "partial") return "🌱";
  
  const typeEmojiMap = {
    "观察型": "🔍",
    "微行动型": "🧩",
    "随机打断型": "⏸️",
    "记录型": "📝",
    "感官型": "🖐️",
    "拍照型": "📷"
  };
  
  return typeEmojiMap[taskType] || "✨";
}

// ===== AI 反馈生成（三层结构：复述 + 观察 + 轻微扩张） =====
function generateAIFeedback(task, result, feeling, state, input) {
  const textAnalysis = analyzeFreeText(input.note);
  const allText = (input.note || "") + result;

  // 第一层：复述
  const retellingTemplates = [
    `你完成了「${task.title}」，然后告诉我："${result}"。`,
    `我读到你完成了「${task.title}」，你的反馈是："${result}"。`,
    `「${task.title}」——你完成了它，并且留下了："${result}"。`,
    `你选择了「${task.title}」这个任务，并完成了它。你说："${result}"。`,
    `这个彩蛋任务「${task.title}」，你完成了。你的反馈是："${result}"。`
  ];
  const retelling = retellingTemplates[Math.floor(Math.random() * retellingTemplates.length)];

  // 第二层：观察
  let observation = "你完成了这个动作，这本身就是一种值得记录的状态。";
  
  const observationSets = [
    {
      conditions: ["累", "疲惫", "没力气", "困", "不想动", "不想做大事"],
      texts: [
        "我注意到你说你有点累，但你还是开始了。哪怕只是一点点，也是从 0 到 1 的跨越。",
        "你说你累，不想做大事，但你仍然完成了这个小动作。你没有被疲惫推着走。",
        "状态是疲惫的，但你还是做了一次现实中的切换。这比看起来更有力量。",
        "你说没力气，但还是完成了它。低能量的时候，越小的行动越珍贵。"
      ]
    },
    {
      conditions: ["焦躁", "烦躁", "焦虑", "烦", "静不下心", "坐不住"],
      texts: [
        "你刚才有点焦躁，但你让自己停下来做了一件小事。这就是主动选择，不是被情绪推着走。",
        "焦躁的时候，大脑容易停不下来，但你选择了一个小切口，把注意力放了进去。",
        "你没有被焦躁推着继续刷下去，而是做了一次主动的暂停。这很不容易。",
        "心里乱的时候，做一件具体的小事，就是在给自己找锚点。你找到了。"
      ]
    },
    {
      conditions: ["无聊", "没事", "不知道做什么", "空虚"],
      texts: [
        "无聊不是空白，你用一个小动作给它填了一点内容。总比继续往下刷要好。",
        "从无所事事到做了一件小事，这本身就是一种变化。你主动选择了方向。",
        "你没有让无聊继续，而是用一个行动打断了它。无聊的时间变成了有痕迹的时间。",
        "无聊的时刻最容易被浪费，但你把它用在了一个真实的动作上。"
      ]
    },
    {
      conditions: ["想走走", "出去", "散步", "出门", "动一动"],
      texts: [
        "你想出去走走，于是你真的让自己动了起来。念头变成了行动，这就是好的开始。",
        "想走走的念头没有被压下去，你听从了身体的信号。这是对自己的好。",
        "你身体想动，你就给了它一个出口。这种回应很重要。"
      ]
    },
    {
      conditions: ["平静", "还好", "不错"],
      texts: [
        "平静的时候做一件小事，像是给今天加了一个温柔的标点。",
        "你在平静中完成了这个任务，没有匆忙，没有焦虑。这种状态本身就很少见。",
        "平静不是停滞，你用一个小动作证明了这一点。你在主动地生活。"
      ]
    },
    {
      conditions: ["短", "很快", "一点点", "3分钟", "5分钟", "小"],
      texts: [
        "你选择了一个很短的行动，但它仍然是一次有效的切换。时间长短不重要，重要的是你做了。",
        "任务很小，时间很短，但你完成了一次从想做到在做的跨越。这就够了。",
        "短时间里做一件小事，这本身就很有意义。它证明你随时可以重新开始。",
        "小小的行动，也是行动。不要因为它小就看不起它。"
      ]
    },
    {
      conditions: ["拍", "照片", "拍照"],
      texts: [
        "你用镜头重新看了一遍身边的世界。同一个东西，拍下来的时候就不一样了。",
        "拍照不是为了发出来，是为了让你真的看一次。你做到了。",
        "你选择了用眼睛去发现，用镜头去记录。这是一种很好的和世界相处的方式。"
      ]
    }
  ];

  for (const obs of observationSets) {
    if (obs.conditions.some(c => allText.includes(c))) {
      observation = obs.texts[Math.floor(Math.random() * obs.texts.length)];
      break;
    }
  }

  // 第三层：轻微扩张
  const expansionTemplates = [
    "这类小动作的意义也许不在完成，而在于你在某一刻重新注意到了自己在做什么。",
    "行动不需要大，只要能把你从惯性里拉出来一点点就够了。你已经做到了。",
    "完成一个微小的任务，不是为了证明什么，而是为了让今天有一个被标记的瞬间。",
    "你没有做大事，但你完成了一次现实切换。这种切换本身就是一种自我关怀。",
    "有时候最小的行动反而最有力——它让你意识到，你仍然可以主动选择。",
    "这个动作很小，但它意味着你没有让自己被时间推着走。你握住了这几十秒。",
    "留下这个反馈，说明你不仅完成了任务，还完成了对自己的观察。这是双重收获。",
    "你今天多了一个真实的小记忆，而不是又一段被刷掉的时间。这就够了。",
    "每一次这样的小行动，都是在练习「主动选择」的肌肉。练多了就会越来越自然。",
    "也许明天你会忘记这件事，但你此刻完成它的感觉，会留在你身体里。"
  ];
  const expansion = expansionTemplates[Math.floor(Math.random() * expansionTemplates.length)];
  const emoji = getTaskEmoji(task.type, state);

  return `${retelling}\n\n${observation}\n\n${expansion}${emoji}`;
}

function generateSkipFeedback(task, result) {
  const titles = ["跳过也可以是一条有效反馈", "停下来也是一种选择", "今天不需要强迫自己"];
  const texts = [
    `你今天没有强迫自己完成「${task.title}」，而是留下了："${result}"。这不是失败，它帮我理解：什么任务在此刻仍然太重。有时候停下来比硬撑更需要勇气。\n\n诚实比坚持更重要。你知道自己现在需要什么，这本身就是一种能力。下一次我会试着给你更轻的任务。🫧`,
    `「${task.title}」——你选择了跳过它，并告诉我："${result}"。跳过不是放弃，而是一种诚实的自我观察。我会记住这一点，下次会尝试更合适的任务。\n\n知道自己什么时候不需要行动，和知道什么时候该行动同样重要。你没有做错什么。🫧`,
    `我读到你选择跳过「${task.title}」，你的理由是："${result}"。这是一条很好的反馈。\n\n不是每天都要做些什么的。有些日子，能停下来就是胜利。你不需要为今天的状态道歉。🫧`
  ];
  
  return {
    title: titles[Math.floor(Math.random() * titles.length)],
    text: texts[Math.floor(Math.random() * texts.length)]
  };
}

function generatePartialFeedback(task, result, feeling) {
  const titles = ["做了一半，说明你已经启动了", "完成一部分也是完成", "启动就是成功"];
  const texts = [
    `你尝试了「${task.title}」，并留下了："${result}"。你说你现在的感受是「${feeling}」，这很好。\n\n做了一半不是失败，它说明你已经从想做的状态走到了在做的状态。很多人连这一步都到不了。下一次可以把任务再拆小一点，但今天，你已经赢了。🌱`,
    `「${task.title}」——你做了一半，但这已经很了不起了。你说："${result}"，还说感受是「${feeling}」。\n\n启动本身就是一种胜利。剩下的不一定要今天做完，你已经完成了最难的那一步——开始。🌱`,
    `我注意到你完成了「${task.title}」的一部分，留下了："${result}"。你说「${feeling}」，这说明你没有放弃，只是选择了一个更舒适的节奏。\n\n不必每次都做到百分之百。做到哪里算哪里，这也是一种和自己相处的方式。🌱`
  ];
  
  return {
    title: titles[Math.floor(Math.random() * titles.length)],
    text: texts[Math.floor(Math.random() * texts.length)]
  };
}

// ===== 主事件绑定 =====
stateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  currentInput = getFormData(stateForm);
  
  // 生成 AI 理解和能量标签（只生成一次）
  const textAnalysis = analyzeFreeText(currentInput.note);
  const moods = extractMoods(currentInput, textAnalysis);
  const energy = determineEnergy(currentInput, textAnalysis);
  const duration = determineDuration(currentInput, textAnalysis);
  currentAnalysis = generateAnalysis(currentInput, textAnalysis, moods, energy, duration);
  currentEnergyLabel = energy === "低" ? "低能量友好" : energy === "中" ? "轻任务" : "活力任务";
  
  currentTask = createTask(currentInput);
  renderTask(currentTask, false);
  saveSessionState(2);
  showScreen(2);
});

refreshTask.addEventListener("click", () => {
  if (!currentInput) return;
  const currentType = currentTask ? currentTask.type : null;
  currentTask = createTask(currentInput, { excludeType: currentType });
  renderTask(currentTask, true);
  saveSessionState(2);
});

rewriteAnalysis.addEventListener("click", () => {
  if (!currentTask || !currentInput) return;
  const textAnalysis = analyzeFreeText(currentInput.note);
  const moods = extractMoods(currentInput, textAnalysis);
  const energy = determineEnergy(currentInput, textAnalysis);
  const duration = determineDuration(currentInput, textAnalysis);
  
  let newAnalysis;
  let attempts = 0;
  do {
    newAnalysis = generateAnalysis(currentInput, textAnalysis, moods, energy, duration);
    attempts++;
  } while (newAnalysis === currentAnalysis && attempts < 5);
  
  currentAnalysis = newAnalysis;
  analysisTitle.textContent = currentAnalysis;
});

confirmAnalysis.addEventListener("click", () => {
  revealTask();
});

startTask.addEventListener("click", () => {
  unlockFeedback();
  saveSessionState(3);
  showScreen(3);
});

taskChecks.forEach((check) => {
  check.addEventListener("change", updateProgress);
});

finishAction.addEventListener("click", () => {
  taskChecks.forEach((check) => {
    check.checked = true;
  });
  updateProgress();
  showFeedbackForm("completed");
  saveSessionState(4);
});

partialAction.addEventListener("click", () => {
  showFeedbackForm("partial");
  saveSessionState(4);
});

skipAction.addEventListener("click", () => {
  showFeedbackForm("skipped");
  saveSessionState(4);
});

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const feedback = getFormData(feedbackForm);
  const fallback = completionState === "skipped"
    ? "我今天先跳过了，但知道自己卡在哪里。"
    : completionState === "partial"
      ? "我做了一半，也算启动了一次。"
      : "我完成了这个小行动。";
  const result = feedback.result.trim() || fallback;
  if (completionState !== "skipped") {
    loops += 1;
  }
  loopCount.textContent = loops;

  if (completionState === "skipped") {
    const skipFeedback = generateSkipFeedback(currentTask, result);
    summaryTitle.textContent = skipFeedback.title;
    summaryText.textContent = skipFeedback.text;
  } else if (completionState === "partial") {
    const partialFeedback = generatePartialFeedback(currentTask, result, feedback.feeling);
    summaryTitle.textContent = partialFeedback.title;
    summaryText.textContent = partialFeedback.text;
  } else {
    summaryTitle.textContent = "这就是今天被你捡起来的一小块注意力";
    summaryText.textContent = generateAIFeedback(currentTask, result, feedback.feeling, completionState, currentInput);
  }
  summaryCard.classList.remove("hidden");
  executeCard.classList.add("hidden");
  feedbackForm.reset();
  feedbackForm.classList.add("hidden");
  addHistory({ task: currentTask.title, result, state: completionState });
  setStep(5);
  clearSessionState();
});

nextLoop.addEventListener("click", () => {
  taskCard.classList.add("hidden");
  taskBox.classList.add("hidden");
  taskActions.classList.add("hidden");
  understandingActions.classList.remove("hidden");
  executeCard.classList.add("hidden");
  summaryCard.classList.add("hidden");
  emptyFeedback.classList.remove("hidden");
  setStep(1);
  stateForm.querySelector("textarea").focus();
  clearSessionState();
  currentAnalysis = null;
  currentEnergyLabel = null;
  showScreen(1);
});

resetButton.addEventListener("click", () => {
  if (confirm("确定要重置所有数据吗？这将清除所有历史记录和循环次数。")) {
    currentInput = null;
    currentTask = null;
    currentAnalysis = null;
    currentEnergyLabel = null;
    loops = 0;
    history = [];
    stateForm.reset();
    feedbackForm.reset();
    taskCard.classList.add("hidden");
    taskBox.classList.add("hidden");
    taskActions.classList.add("hidden");
    understandingActions.classList.remove("hidden");
    executeCard.classList.add("hidden");
    feedbackForm.classList.add("hidden");
    summaryCard.classList.add("hidden");
    emptyFeedback.classList.remove("hidden");
    loopCount.textContent = "0";
    historyCount.textContent = "0 条";
    historyList.innerHTML = "";
    localStorage.removeItem("eggHistory");
    localStorage.removeItem("eggLoops");
    localStorage.removeItem("eggSession");
    setStep(1);
    showScreen(0);
    if (loadingBar && progressText && startButton && surpriseTitle) {
      loadingBar.style.width = "0%";
      progressText.textContent = "0%";
      surpriseTitle.textContent = "正在准备今日彩蛋";
      startButton.classList.add("disabled");
      startButton.style.animation = "";
      setTimeout(startLoadingAnimation, 100);
    }
  }
});

if (startButton) {
  startButton.addEventListener("click", () => {
    if (startButton.classList.contains("disabled")) return;
    showScreen(1);
    setStep(1);
  });
}

// ===== Loading 动画（1.2秒从0到100%） =====
function startLoadingAnimation() {
  if (!loadingBar || !progressText || !startButton || !surpriseTitle) return;

  const duration = 1200;
  const startTime = Date.now();

  loadingBar.style.transition = "none";
  loadingBar.style.width = "0%";
  progressText.textContent = "0%";
  startButton.classList.add("disabled");

  requestAnimationFrame(() => {
    loadingBar.style.transition = `width ${duration}ms cubic-bezier(0.2, 0.8, 0.2, 1)`;
    loadingBar.style.width = "100%";
  });

  const updateText = () => {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const percent = Math.round(eased * 100);
    progressText.textContent = `${percent}%`;

    if (progress < 1) {
      requestAnimationFrame(updateText);
    } else {
      progressText.textContent = "100%";
      setTimeout(() => {
        surpriseTitle.textContent = "今日彩蛋准备好了";
        surpriseTitle.style.opacity = "1";
        startButton.classList.remove("disabled");
        startButton.style.animation = "fadeInUp 0.5s ease-out";
      }, 50);
    }
  };

  requestAnimationFrame(updateText);
}

// ===== 返回按钮 =====
if (backTo0) {
  backTo0.addEventListener("click", () => {
    showScreen(0);
  });
}

if (backTo1) {
  backTo1.addEventListener("click", () => {
    showScreen(1);
    setStep(1);
  });
}

if (backTo2) {
  backTo2.addEventListener("click", () => {
    showScreen(2);
    setStep(2);
    renderTask(currentTask, true);
  });
}

// ===== 初始化 =====
restoreHistory();
startLoadingAnimation();
