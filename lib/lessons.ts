import expanded from '../public/data/mansions.json';
export type Star={id:string;name:string;x:number;y:number;r:number;red?:boolean;cluster?:boolean;hitRadius?:number};
export const north:Star[]=[{id:'merak',name:'天璇',x:570,y:424,r:3},{id:'dubhe',name:'天枢',x:552,y:374,r:4},{id:'phecda',name:'天玑',x:653,y:438,r:3},{id:'megrez',name:'天权',x:672,y:383,r:2.8},{id:'alioth',name:'玉衡',x:750,y:345,r:3.6},{id:'mizar',name:'开阳',x:816,y:362,r:3.2},{id:'alkaid',name:'摇光',x:872,y:324,r:3.4},{id:'polaris',name:'北极星',x:462,y:124,r:4}];
export const heart:Star[]=[{id:'heart1',name:'心宿一',x:374,y:382,r:3.2},{id:'antares',name:'心宿二',x:498,y:344,r:5,red:true},{id:'heart3',name:'心宿三',x:615,y:289,r:3.5},{id:'extra1',name:'背景亮星',x:712,y:458,r:2.5},{id:'extra2',name:'背景亮星',x:275,y:234,r:2.8}];
export const paths=[[0,1],[0,2],[2,3],[3,1],[3,4],[4,5],[5,6]];
const baseLessons=[{title:'循斗辨北',sub:'观星入门',text:'先找到北斗的两颗指极星，再沿着它们的方向寻找北极星。',targets:['merak','dubhe','polaris'],steps:['点击斗口下方的天璇','接着，点击天枢','从天璇经过天枢，延长约五倍，寻找北极星'],hints:['勺斗左侧的两颗星中，选择下面那颗。','天枢就在天璇的左上方。','沿虚线向左上寻找。北极星并不是全天最亮的星。'],note:'从天璇向天枢延长约五倍两星间距，可以找到北极星。北斗属于星官，不属于二十八宿。'}, {title:'青龙之心',sub:'二十八宿',text:'三颗星排列成青龙的心脏。找出其中偏红的亮星，再认识它的邻居。',targets:['antares','heart1','heart3'],steps:['找到偏红的心宿二','寻找心宿二左下方的心宿一','寻找心宿二右上方的心宿三'],hints:['留意中央偏红、最醒目的亮星。','它与心宿二相邻，位于左下方。','沿着前两颗星的排列方向，向右上寻找。'],note:'心宿属于东方青龙七宿。心宿二又称大火，是一颗红超巨星。“七月流火”中的火指大火星。'}, {title:'古图寻踪',sub:'敦煌星图',text:'观察真实的敦煌星图北极区，再辨认与这一片天区对应的熟悉星群。',targets:[],steps:[],hints:[],note:'敦煌星图的星图部分包括十二幅分区图和一幅北极区图。古图中的极区与现代星空要结合年代与绘图方式理解。'}];
export const groups=[['东方青龙','角 亢 氐 房 心 尾 箕'],['北方玄武','斗 牛 女 虚 危 室 壁'],['西方白虎','奎 娄 胃 昴 毕 觜 参'],['南方朱雀','井 鬼 柳 星 张 翼 轸']];

const corner:Star[]=[{id:'spica',name:'角宿一',x:520,y:431,r:5},{id:'heze',name:'角宿二',x:474,y:239,r:2.9},{id:'extra1',name:'背景亮星',x:704,y:305,r:2.3},{id:'extra2',name:'背景亮星',x:298,y:416,r:2.5}];
const orion:Star[]=[{id:'alnitak',name:'参宿一',x:428,y:365,r:3.2},{id:'alnilam',name:'参宿二',x:503,y:345,r:3.5},{id:'mintaka',name:'参宿三',x:575,y:322,r:3},{id:'betelgeuse',name:'参宿四',x:365,y:177,r:4.8,red:true},{id:'bellatrix',name:'参宿五',x:638,y:191,r:3.7},{id:'saiph',name:'参宿六',x:406,y:540,r:3},{id:'rigel',name:'参宿七',x:674,y:497,r:5.2}];
const pleiades:Star[]=[{id:'pleiades',name:'昴星团 · M45',x:524,y:305,r:4,cluster:true},{id:'extra1',name:'背景亮星',x:736,y:450,r:5},{id:'extra2',name:'背景亮星',x:243,y:207,r:3},{id:'extra3',name:'背景亮星',x:318,y:486,r:3.4}];
const emptiness:Star[]=[{id:'sadalsuud',name:'虚宿一',x:445,y:437,r:3.8},{id:'kitalpha',name:'虚宿二',x:569,y:242,r:2.7},{id:'extra1',name:'背景亮星',x:304,y:313,r:2.1},{id:'extra2',name:'背景亮星',x:727,y:366,r:2.3}];
const newLessons=[
 {title:'初见龙角',sub:'角宿 · 东方青龙',text:'从一明一暗的两颗星，认识青龙的双角。先看亮度，再看相对位置。',targets:['spica','heze'],steps:['找到这一片天区最醒目的角宿一','寻找它上方较暗的角宿二'],hints:['这一颗在画面偏下方，明显比它上方的星更亮。','沿角宿一向上寻找，稍稍偏左。'],note:'角宿是东方青龙七宿的第一宿。角星官的角宿一、角宿二分别对应室女座 α、ζ。先找明亮的角宿一，再辨认较暗的另一只龙角。'},
 {title:'三星照冬夜',sub:'参宿 · 西方白虎',text:'参宿的腰带三星几乎排成直线，再用一红一蓝的亮星，记住它周围的轮廓。',targets:['alnilam','betelgeuse','rigel'],steps:['找到腰带三星中间的参宿二','找到偏红的参宿四','找到另一侧明亮的参宿七'],hints:['先找中央几乎等距排列的三颗星，再点中间的一颗。','留意腰带左上方偏红的亮星。','从偏红的参宿四斜向右下寻找，另一颗亮星是参宿七。'],note:'参宿一、二、三组成醒目的腰带三星；参宿四偏红，参宿七呈蓝白色。参宿属于西方白虎，主体位于现代猎户座。参在这里读 shēn。'},
 {title:'一簇小星光',sub:'昴宿 · 西方白虎',text:'有些目标要把它当作一个整体来认。寻找那一小簇密集的星光，而不是最亮的一颗。',targets:['pleiades'],steps:['点击聚在一起的昴星团'],hints:['它像一小撮聚集的星光。点击星团中的任意一颗亮星即可。'],note:'昴星团也叫 M45、七姊妹星团，位于金牛座。星团成员远不止七颗；肉眼能分辨多少颗，取决于天空条件与视力。昴读 mǎo。'},
 {title:'玄武的双星',sub:'虚宿 · 北方玄武',text:'虚宿的两颗代表星并不耀眼。用亮暗差异和两星的相对位置，认识玄武的一小片天区。',targets:['sadalsuud','kitalpha'],steps:['找到两颗代表星中较亮的虚宿一','寻找它右上方的虚宿二'],hints:['留意画面下方偏左的亮星。','从虚宿一向右上寻找，第二颗要暗一些。'],note:'虚宿是北方玄武七宿的第四宿。虚宿一对应宝瓶座 β，虚宿二对应小马座 α。四象的方位名称不等于它们此刻在地平线上的方向。'}
];
export const lessons=[...baseLessons,...newLessons,...expanded.map(e=>e.lesson)];

export const mansionLevels:Record<string,number>={'心':1,'角':3,'参':4,'昴':5,'虚':6,...Object.fromEntries(expanded.map((e,i)=>[e.name,i+7]))};
export const journey=[0,...groups.flatMap(([,list])=>list.split(' ').map(n=>mansionLevels[n])),2];
export const starSets:Star[][]=[north,heart,north,corner,orion,pleiades,emptiness,...expanded.map(e=>e.stars)];
export const lineSets:number[][][]=[paths,[[0,1],[1,2]],paths,[[0,1]],[[0,1],[1,2],[3,0],[2,4],[0,5],[2,6]],[],[[0,1]],...expanded.map(e=>e.lines)];
export const reviewTargets=[['polaris','dubhe'],['antares','heart1'],[],['spica','heze'],['alnilam','betelgeuse'],['pleiades','pleiades'],['sadalsuud','kitalpha'],...expanded.map(e=>e.review)];
export const regions=['北天 · 极区','东方 · 青龙','北天 · 极区','东方 · 青龙','西方 · 白虎','西方 · 白虎','北方 · 玄武',...expanded.map(e=>e.group)];
export const pronunciations=['北斗 běi dǒu','心宿 xīn xiù','敦煌星图','角宿 jiǎo xiù','参宿 shēn xiù','昴宿 mǎo xiù','虚宿 xū xiù',...expanded.map(e=>e.pronunciation)];
export const quizzes=[
 {q:'寻找北极星时，应该沿哪个方向延长？',options:['从天璇经过天枢','从天枢经过天璇','总是朝向最亮的一颗星'],answer:0,why:'从天璇经过天枢，延长约五倍两星间距。北极星并不是全天最亮的星。'},
 {q:'心宿二又被称为什么？',options:['天狼','大火','织女'],answer:1,why:'心宿二又称大火。这里的“火”指恒星，不是火星。'},
 {q:'古图中的星点，能直接当作今天的精确实时星空吗？',options:['可以，星图永远不变','不可以，要考虑年代与绘图方式','只要把图片旋转就可以'],answer:1,why:'古图和现代星空之间需要考虑年代、岁差及绘图方式，不能直接重合。'},
 {q:'辨认青龙的双角时，哪颗星更适合先找？',options:['较暗的角宿二','两颗亮度完全一样','较亮的角宿一'],answer:2,why:'角宿一更亮，适合作为寻找角宿二的起点。'},
 {q:'参宿的腰带三星是什么形状？',options:['几乎等距排成一线','紧密挤成一团','组成一个大圆'],answer:0,why:'参宿一、二、三几乎等距排成一线，是识别参宿的好线索。'},
 {q:'“七姊妹星团”是否真的只有七颗恒星？',options:['是，永远只有七颗','不是，星团成员远不止七颗','它其实是一颗星'],answer:1,why:'昴星团有大量成员；名称不代表总数，肉眼能看到的数量也因条件而异。'},
 {q:'“北方玄武”意味着虚宿始终在地面正北方吗？',options:['是，任何时候都在正北','只在白天是这样','不是，它是传统天区分类'],answer:2,why:'四象是传统天区分组；实际方位会随地点和观测时间变化。'},...expanded.map(e=>e.quiz)
];
// Selectable broad regions in the photographed artifact, not celestial coordinates.
// NASA APOD 2009-06-19 identifies the Big Dipper along the bottom of this image.
export const atlasZones=[{name:'甲',x:275,y:15,w:300,h:145},{name:'乙',x:240,y:220,w:300,h:130},{name:'丙',x:290,y:365,w:305,h:165}];
