// ========== 灵签数据（32 签） ==========

interface Lot {
  id: number;
  name: string;
  poem: string;
  luck: '上签' | '中签' | '下签';
  interpretation: string;
  advice: string;
}

const LOTS: Lot[] = [
  { id: 1, name: '姜太公钓鱼', poem: '渭水河边垂钓竿，文王梦里访贤才。一朝得遇风云会，万里江山入袖来。', luck: '上签', interpretation: '此签主遇贵人，时来运转。犹如姜太公垂钓渭水，终遇文王。', advice: '事业上将有贵人提携，感情上良缘将至。宜静心等待，不可急躁。' },
  { id: 2, name: '韩信点兵', poem: '多多益善将兵才，暗度陈仓妙计开。百战功成封万户，谁知末路叹悲哀。', luck: '中签', interpretation: '此签主才能得展，但须防盛极而衰。', advice: '事业运佳，但切忌骄傲自满。感情上需多沟通，避免误会。' },
  { id: 3, name: '苏武牧羊', poem: '北海牧羊十九秋，节旄落尽志难休。归鸿不寄家书至，雪地冰天白了头。', luck: '下签', interpretation: '此签主困顿守志，暂时艰难，但坚持必有转机。', advice: '当前处境虽难，不可轻言放弃。感情上需要耐心等待。' },
  { id: 4, name: '张生煮海', poem: '一片痴心可煮海，千般磨难不回头。石人见了也垂泪，终得龙王送宝球。', luck: '上签', interpretation: '此签主诚心感天，精诚所至金石为开。', advice: '只要坚持初心，事业感情皆可如愿。好事多磨，勿忘初心。' },
  { id: 5, name: '陶渊明采菊', poem: '采菊东篱下悠然，南山入眼自清闲。功名利禄皆尘土，不如归去种田园。', luck: '中签', interpretation: '此签主淡泊明志，宜退守求安。', advice: '事业上不宜冒进，稳中求进为上。感情上平平淡淡才是真。' },
  { id: 6, name: '诸葛亮借东风', poem: '七星坛上借东风，赤壁江心火映红。不是天公来作美，周郎妙计也成空。', luck: '上签', interpretation: '此签主天时地利人和，诸事皆宜。', advice: '运势极佳，事业上有大展拳脚之机。感情上春风得意。' },
  { id: 7, name: '孟姜女哭长城', poem: '万里寻夫路漫漫，长城脚下哭声寒。一朝哭倒城千里，不见夫君骨已残。', luck: '下签', interpretation: '此签主悲欢离合，情路坎坷。', advice: '感情上需经历考验，事业上可能遇到阻碍。宜静不宜动。' },
  { id: 8, name: '鲤鱼跳龙门', poem: '黄河三月浪滔滔，锦鲤争游志气高。一跃龙门飞九天，从此不是池中物。', luck: '上签', interpretation: '此签主功成名就，平步青云。', advice: '考运、事业运俱佳，是晋升的好时机。感情上也有突破。' },
  { id: 9, name: '牛郎织女', poem: '一道天河隔两边，年年七夕得团圆。人间自有真情在，何惧风霜雨雪天。', luck: '中签', interpretation: '此签主异地情缘，经得起考验的感情方为真。', advice: '事业上可能需要出差或调动。感情上异地需多维系。' },
  { id: 10, name: '包青天断案', poem: '铁面无私坐开封，明镜高悬照心中。善恶到头终有报，只争来早与来迟。', luck: '上签', interpretation: '此签主是非分明，公道自在人心。', advice: '工作中若有争议，将会得到公正解决。感情上坦诚相待为上。' },
  { id: 11, name: '林黛玉葬花', poem: '花谢花飞花满天，红消香断有谁怜。一抔净土掩风流，质本洁来还洁去。', luck: '下签', interpretation: '此签主多愁善感，易为情困。', advice: '近期情绪低落，宜调整心态。感情上勿钻牛角尖，顺其自然。' },
  { id: 12, name: '孙悟空大闹天宫', poem: '金箍一棒定乾坤，十万天兵不足论。闹罢天宫归去后，方知自在是修行。', luck: '中签', interpretation: '此签主能力出众但不免冲动，需学会收放自如。', advice: '能力足够但需注意方式方法。感情上不要太强势。' },
  { id: 13, name: '梁祝化蝶', poem: '同窗三载两无猜，无奈人间礼法摧。生不能同衾共枕，死化蝴蝶比翼飞。', luck: '中签', interpretation: '此签主情感真挚，但可能遭遇外界阻力。', advice: '感情路上或有波折，真心相爱必能克服。事业上需坚持。' },
  { id: 14, name: '岳飞精忠报国', poem: '三十功名尘与土，八千里路云和月。莫须有罪含冤死，留取丹心照汗青。', luck: '中签', interpretation: '此签主忠义正直，但需防范小人。', advice: '工作中需提防小人。感情上忠诚可贵，但也要懂得保护自己。' },
  { id: 15, name: '白蛇传', poem: '千年修炼化人身，断桥相遇雨纷纷。法海无情拆鸳鸯，雷峰塔下锁痴魂。', luck: '下签', interpretation: '此签主人妖殊途，缘分受阻。', advice: '近期可能有阻碍，不宜强求。感情上随缘莫强求。' },
  { id: 16, name: '郑和下西洋', poem: '宝船七下西洋去，万里波涛若等闲。异域珍奇收满舵，归来天子笑开颜。', luck: '上签', interpretation: '此签主远行吉利，开拓事业。', advice: '适合外出发展，出差或旅行皆有收获。感情上远距离也可能开花结果。' },
  { id: 17, name: '司马光砸缸', poem: '急中生智破缸来，一水流出救小孩。临危不乱真胆识，从小看大是奇才。', luck: '上签', interpretation: '此签主遇事有智，化险为夷。', advice: '遇到困难能想出解决办法。事业上有急智可用。' },
  { id: 18, name: '昭君出塞', poem: '马上琵琶行万里，汉家宫阙渐迷离。和亲一计安天下，青冢至今人未识。', luck: '中签', interpretation: '此签主为大局牺牲个人，舍小取大。', advice: '可能需要为团队或家庭做出牺牲，长远来看是值得的。' },
  { id: 19, name: '鲁班造木鸢', poem: '巧手鲁班造木鸢，九天云外任盘旋。匠心独运惊天地，技艺流传数千年。', luck: '上签', interpretation: '此签主技艺精进，创新有成。', advice: '适合学习新技能或开展创意项目。工作中将有亮眼表现。' },
  { id: 20, name: '花木兰从军', poem: '替父从军十二年，戎装不解卧鞍眠。归来天子赏功日，对镜梳妆是女娟。', luck: '上签', interpretation: '此签主巾帼不让须眉，勇敢担当。', advice: '勇于承担重任，必将获得认可。感情上真诚待人自有良缘。' },
  { id: 21, name: '庄子梦蝶', poem: '庄周梦里化为蝶，栩栩如生自在飞。醒来不知身是客，物我两忘是与非。', luck: '中签', interpretation: '此签主世事如梦，不必太过执着。', advice: '有些事情看开些反而有转机。顺其自然，不必强求。' },
  { id: 22, name: '荆轲刺秦王', poem: '风萧萧兮易水寒，壮士一去不复还。图穷匕见惊天事，虽败犹荣照汗青。', luck: '下签', interpretation: '此签主明知不可为而为之，勇气可嘉但需防风险。', advice: '当前不宜做风险太大的决定。谋定而后动。' },
  { id: 23, name: '文成公主进藏', poem: '远嫁吐蕃万里行，唐蕃古道起歌声。和亲一诺安边塞，雪域高原留美名。', luck: '上签', interpretation: '此签主远行吉利，姻缘美满。', advice: '适合异地发展或远行。感情上异地缘分也是好姻缘。' },
  { id: 24, name: '后羿射日', poem: '十日并出焦大地，后羿张弓射九日。救民水火功无量，求得嫦娥伴月栖。', luck: '上签', interpretation: '此签主能力挽狂澜，解决难题。', advice: '近期可能有难题需要你出手解决。感情上主动出击有望成功。' },
  { id: 25, name: '夸父逐日', poem: '夸父逐日不知疲，渴饮河渭不足兮。虽死犹存追光志，留与后人说传奇。', luck: '下签', interpretation: '此签主目标过高，力不从心。', advice: '目标虽好但需量力而行。适当调整期望值。' },
  { id: 26, name: '项羽破釜沉舟', poem: '破釜沉舟百二关，巨鹿一战定江山。八千子弟今犹在，不过乌江不肯还。', luck: '中签', interpretation: '此签主背水一战，有进无退。', advice: '当前形势需要你下定决心。感情上宜果断。' },
  { id: 27, name: '西施浣纱', poem: '苎萝山下浣纱溪，鱼见沉鱼雁落西。一朝入吴为间谍，功成身退五湖栖。', luck: '上签', interpretation: '此签主美貌与智慧并存，大事可成。', advice: '事业上凭借才智可获成功。感情上魅力四射。' },
  { id: 28, name: '钟馗捉鬼', poem: '豹头环眼铁面髯，手持宝剑斩妖邪。人间若有不平事，钟馗在此谁敢惹。', luck: '上签', interpretation: '此签主驱邪避凶，正气凛然。', advice: '邪不压正，坚持做正确的事。工作中有望解决顽疾。' },
  { id: 29, name: '嫦娥奔月', poem: '偷食灵药飞月宫，广寒宫里寂寥中。碧海青天夜夜心，不如人间烟火浓。', luck: '中签', interpretation: '此签主得失相伴，高处不胜寒。', advice: '追求理想的同时，不要忽略身边的美好。' },
  { id: 30, name: '大禹治水', poem: '三过家门不入内，九年治水患终平。疏导百川归大海，功成万世颂圣明。', luck: '上签', interpretation: '此签主勤劳功高，终成大业。', advice: '坚持不懈必有大成。事业上付出终有回报，感情上需平衡工作与家庭。' },
  { id: 31, name: '黛玉焚稿', poem: '诗稿焚尽断痴情，泪洒潇湘竹影清。木石前盟终是梦，不如归去守孤零。', luck: '下签', interpretation: '此签主心灰意冷，宜静养调整。', advice: '近期运势低迷，宜保守。感情上需要放下执念。' },
  { id: 32, name: '桃园三结义', poem: '桃园一拜生死同，三国英雄气如虹。不求同年同月日，但求义字在心中。', luck: '上签', interpretation: '此签主友谊长存，贵人相助。', advice: '朋友即贵人，多与人交往。事业上合作运佳，适合合伙。' },
];


// ========== 塔罗数据（22 张大阿尔卡纳） ==========

interface TarotCard {
  id: number;
  name: string;
  nameEn: string;
  upright: string;
  reversed: string;
  uprightMeaning: string;
  reversedMeaning: string;
}

const TAROT_CARDS: TarotCard[] = [
  { id: 0, name: '愚者', nameEn: 'The Fool', upright: '新的开始、冒险、天真', reversed: '鲁莽、愚蠢、冒险失败', uprightMeaning: '新的旅程即将开始，带着纯真和勇气向前走。放下过去的包袱，拥抱未知的可能。', reversedMeaning: '需谨慎行动，不要过于冲动。你的计划可能还不够周全，重新审视再做决定。' },
  { id: 1, name: '魔术师', nameEn: 'The Magician', upright: '创造、能力、自信', reversed: '欺骗、才能浪费、诈骗', uprightMeaning: '你拥有实现目标所需的一切资源和能力。善用你的智慧和工具，心想事成。', reversedMeaning: '小心被人欺骗或利用。你的才能可能没有被好好发挥，需要重新聚焦。' },
  { id: 2, name: '女祭司', nameEn: 'The High Priestess', upright: '直觉、潜意识、神秘', reversed: '压抑直觉、秘密泄露、冷漠', uprightMeaning: '倾听内心的声音，答案就在你心中。静下心来，直觉会指引你正确的方向。', reversedMeaning: '你可能在忽视自己的直觉，或有意隐藏某些事情。是时候坦诚面对了。' },
  { id: 3, name: '女皇', nameEn: 'The Empress', upright: '丰收、母性、自然、美丽', reversed: '依赖、空虚、创作受阻', uprightMeaning: '丰饶和美好的时期。感情稳定，事业有成，生活中的各方面都在蓬勃发展。', reversedMeaning: '可能感到创造力枯竭或情感空虚。多接触大自然，找回内心的平静。' },
  { id: 4, name: '皇帝', nameEn: 'The Emperor', upright: '权威、父亲、稳定、领导', reversed: '专横、缺乏纪律、软弱', uprightMeaning: '建立秩序和结构的时候。用理性和权威来领导，但也要注意倾听他人的意见。', reversedMeaning: '过于专制或相反地缺乏领导力。需要在权威和弹性之间找到平衡。' },
  { id: 5, name: '教皇', nameEn: 'The Hierophant', upright: '传统、教诲、信仰、导师', reversed: '叛逆、打破常规、质疑', uprightMeaning: '寻求智慧的指引。跟随传统和已有规范会带来稳定。适合学习深造。', reversedMeaning: '是时候打破陈规了。不要盲从权威，找到属于自己的路。' },
  { id: 6, name: '恋人', nameEn: 'The Lovers', upright: '爱情、和谐、选择', reversed: '关系破裂、错误的决定、分离', uprightMeaning: '面临重要的感情选择。跟随内心，选择真正重要的东西。关系将更加深入。', reversedMeaning: '感情上可能遇到考验或需要做出艰难的选择。沟通是解决问题的关键。' },
  { id: 7, name: '战车', nameEn: 'The Chariot', upright: '胜利、决心、征服、意志', reversed: '缺乏方向、失控、挫折', uprightMeaning: '凭着坚强的意志力，你必将克服困难取得胜利。控制好你的情绪和冲动。', reversedMeaning: '可能感到失控或缺乏方向。停下来重新制定计划，不要蛮干。' },
  { id: 8, name: '力量', nameEn: 'Strength', upright: '勇气、力量、耐心、慈悲', reversed: '软弱、胆小、失去信心', uprightMeaning: '真正的力量来自内心。用温柔和耐心面对挑战，你比想象中更坚强。', reversedMeaning: '可能暂时感到力不从心。不要勉强，寻求朋友和家人的支持。' },
  { id: 9, name: '隐士', nameEn: 'The Hermit', upright: '内省、寻找真理、孤独', reversed: '孤立、迷失、退回', uprightMeaning: '需要一段独处的时光来寻找内心的答案。冥想和反思将带来智慧。', reversedMeaning: '过度的孤立会让你迷失方向。适度与他人交流，不要完全封闭自己。' },
  { id: 10, name: '命运之轮', nameEn: 'Wheel of Fortune', upright: '转变、命运、循环、机遇', reversed: '厄运、倒退、错失机会', uprightMeaning: '命运的齿轮正在转动，好运即将到来。抓住机遇，顺应变化。', reversedMeaning: '暂时的低谷，厄运不会永远持续。保持耐心，转机就在前方。' },
  { id: 11, name: '正义', nameEn: 'Justice', upright: '公正、诚实、因果、平衡', reversed: '不公、欺骗、逃避责任', uprightMeaning: '真相将大白，公平的结果即将到来。你的付出将得到应有的回报。', reversedMeaning: '可能遭遇不公或需要承担后果。检查自己的行为是否问心无愧。' },
  { id: 12, name: '倒吊人', nameEn: 'The Hanged Man', upright: '牺牲、放下、新视角', reversed: '拖延、抗拒、无谓牺牲', uprightMeaning: '换一个角度看问题。暂时的牺牲和等待是必要的，忍耐将带来新的领悟。', reversedMeaning: '你在抗拒必要的改变。拖延只会让情况更糟，是时候行动了。' },
  { id: 13, name: '死神', nameEn: 'Death', upright: '结束、转变、新生', reversed: '抗拒改变、停滞、不进则退', uprightMeaning: '旧的即将结束，新的即将开始。放下过去，才能迎接新生。不是真正的死亡，而是蜕变。', reversedMeaning: '抗拒必要的改变只会带来更多的痛苦。顺其自然，接受转变。' },
  { id: 14, name: '节制', nameEn: 'Temperance', upright: '平衡、适度、和谐', reversed: '失衡、极端、浪费', uprightMeaning: '一切都在适度的平衡中。保持耐心和节制，事情会自然而然地圆满。', reversedMeaning: '生活失去了平衡。注意不要走极端，找到中间道路。' },
  { id: 15, name: '恶魔', nameEn: 'The Devil', upright: '束缚、物质、欲望、沉迷', reversed: '解脱、觉醒、摆脱束缚', uprightMeaning: '你可能被物质或欲望所束缚。认清自己的执念，才能获得真正的自由。', reversedMeaning: '觉醒的时刻到了。你正在摆脱不健康的关系或习惯，重获自由。' },
  { id: 16, name: '高塔', nameEn: 'The Tower', upright: '剧变、崩塌、觉醒', reversed: '避免灾难、延迟的危机', uprightMeaning: '突如其来的变化可能会打破现状。虽然痛苦，但这是重建更坚固基础的契机。', reversedMeaning: '你正在努力避免一场危机。但某些崩塌也许是必要的。' },
  { id: 17, name: '星星', nameEn: 'The Star', upright: '希望、灵感、平静、治愈', reversed: '绝望、失去信念、失望', uprightMeaning: '希望的曙光就在前方。保持信念，治愈和新的灵感即将到来。', reversedMeaning: '可能暂时感到失望或迷茫。不要放弃，希望仍在，只是需要时间。' },
  { id: 18, name: '月亮', nameEn: 'The Moon', upright: '幻觉、恐惧、潜意识', reversed: '释放恐惧、看清真相', uprightMeaning: '事情可能不像表面看起来那样。警惕幻觉和误解，相信你的直觉。', reversedMeaning: '恐惧正在消散，真相即将浮出水面。你终于可以看清一切。' },
  { id: 19, name: '太阳', nameEn: 'The Sun', upright: '快乐、成功、活力、成就', reversed: '暂时的沮丧、快乐受阻', uprightMeaning: '最积极的牌之一！成功、快乐、活力充满你的生活。享受这段美好的时光。', reversedMeaning: '暂时的挫折或快乐受阻，但太阳终将出来。保持乐观。' },
  { id: 20, name: '审判', nameEn: 'Judgement', upright: '重生、觉醒、因果报应', reversed: '自我怀疑、拒绝觉醒', uprightMeaning: '一个重要的时刻。过去的经验将带来新的领悟，是时候做出改变和重生了。', reversedMeaning: '你可能在逃避重要的决定或自我反省。面对真实的自己。' },
  { id: 21, name: '世界', nameEn: 'The World', upright: '完成、成就、圆满、旅行', reversed: '未完成、停滞、捷径失败', uprightMeaning: '一个圆满的结束，目标达成。你完成了一个重要的阶段，准备迎接新的循环。', reversedMeaning: '离完成还有最后一步。不要急于求成，确保一切都妥善完善。' },
];


// ========== 解梦词典（60 个常见梦境象征） ==========

interface DreamSymbol {
  keyword: string[];
  classification: '吉梦' | '凶梦' | '中性';
  traditional: string;
  psychology: string;
}

const DREAMS: DreamSymbol[] = [
  { keyword: ['蛇'], classification: '中性', traditional: '梦见蛇， traditionally 有"蛇入怀中主贵子"之说。青龙入梦，主有财运或贵人。', psychology: '蛇常象征潜意识中的恐惧或性暗示，也可能代表智慧与治愈。' },
  { keyword: ['水', '河', '江', '海', '湖', '游泳'], classification: '中性', traditional: '梦大水者，主财运将至。清水吉利，浊水主烦恼。', psychology: '水代表情感和潜意识。清澈的水象征情绪平静，汹涌的水表示内心不安。' },
  { keyword: ['飞', '飞翔', '飞行', '天空'], classification: '吉梦', traditional: '梦飞翔者，主志向高远，事业腾达。', psychology: '飞翔代表渴望自由和摆脱束缚，反映你希望超越目前的困境。' },
  { keyword: ['坠落', '掉下', '跌落'], classification: '凶梦', traditional: '梦坠落者，主根基不稳，需防小人。', psychology: '坠落感常反映现实中的不安全感或失控感，可能面临压力或失去控制。' },
  { keyword: ['牙齿', '牙', '掉牙'], classification: '中性', traditional: '梦落牙者，主骨肉分离或长辈有疾。', psychology: '掉牙梦常与焦虑、无力感有关，或担心自己的外表和衰老。' },
  { keyword: ['考试', '上学', '教室', '老师'], classification: '中性', traditional: '梦见考试，主近期有重要事情需要面对。', psychology: '考试梦常见于面临考核或评判的时刻，反映压力和自我怀疑。' },
  { keyword: ['死', '死亡', '去世'], classification: '中性', traditional: '梦死亡者，主长寿或新生。梦已故之人，主思念。', psychology: '死亡在梦中常象征转变和结束，预示旧阶段的结束和新阶段的开始。' },
  { keyword: ['婴儿', '小孩', '孩子'], classification: '吉梦', traditional: '梦见小孩，主喜事将至。梦婴儿者，主新希望。', psychology: '婴儿代表新的开始、创造力和纯真，可能暗示新的项目或想法。' },
  { keyword: ['火', '大火', '火灾'], classification: '中性', traditional: '梦大火者，主财运兴旺。但火势过旺，也主口舌之争。', psychology: '火象征激情、愤怒或转变。小火温暖，大火则预示情绪失控。' },
  { keyword: ['追', '追赶', '被追', '逃跑'], classification: '凶梦', traditional: '梦被追赶者，主有烦恼事避之不及。', psychology: '被追赶的梦是常见的焦虑梦，反映你正在逃避某些问题或情绪。' },
  { keyword: ['猫'], classification: '中性', traditional: '梦见猫，主有小人是非。猫入怀，主感情纠葛。', psychology: '猫象征独立、神秘和女性直觉。也可能代表需要放松和享受生活。' },
  { keyword: ['狗'], classification: '吉梦', traditional: '梦狗者，主朋友来助。狗亲近者，主得人心。', psychology: '狗代表忠诚、友谊和保护。可能暗示你重视的关系或需要更多的社交。' },
  { keyword: ['鱼'], classification: '吉梦', traditional: '梦鱼者，主有余财。鱼跃龙门，主功名成就。', psychology: '鱼在潜意识中常象征丰饶、情感和创造力。' },
  { keyword: ['雨', '下雨'], classification: '中性', traditional: '梦细雨者，主贵人降临。梦大雨者，主阻碍将消。', psychology: '雨代表情绪的释放和净化。雨后终将天晴，暗示困难即将过去。' },
  { keyword: ['雪', '下雪'], classification: '中性', traditional: '梦雪者，主洁净和丰收。雪中行路，主艰难将过。', psychology: '雪象征纯洁、宁静，但也可能代表情感的冻结或压抑。' },
  { keyword: ['龙'], classification: '吉梦', traditional: '梦龙者，大吉之兆。见龙在天，主贵人相助，事业大成。', psychology: '龙象征力量、智慧和至高成就。代表你内心的强大潜能。' },
  { keyword: ['花', '花开', '花园'], classification: '吉梦', traditional: '梦花开者，主好事将近。桃花运至，感情有望。', psychology: '花代表美丽、成长和回报。盛开的花暗示你的努力即将得到回报。' },
  { keyword: ['血', '流血'], classification: '凶梦', traditional: '梦血者，主有灾伤或破财。但见血也主见红，未必皆凶。', psychology: '血代表生命力和能量流失。可能暗示精神或体力上的消耗。' },
  { keyword: ['坟墓', '棺材', '墓地'], classification: '中性', traditional: '梦棺者，主升官发财。梦坟墓，主祖先庇佑。', psychology: '坟墓象征过去的事情已经结束，是放下和释怀的信号。' },
  { keyword: ['桥', '过桥'], classification: '中性', traditional: '梦过桥者，主渡过难关。桥断者，主中途有阻。', psychology: '桥代表过渡和连接。过桥暗示你正在经历人生的转折点。' },
  { keyword: ['山', '爬山', '登山'], classification: '中性', traditional: '梦登山者，主事业上升。山顶者，主功成名就。', psychology: '山代表目标和挑战。爬山的过程反映你追求成就的努力。' },
  { keyword: ['钱', '金钱', '金子', '财宝'], classification: '吉梦', traditional: '梦得财者，主实际有支出。散财者，反主得财。', psychology: '金钱梦不一定代表财富，更常反映自我价值和安全感的需求。' },
  { keyword: ['结婚', '婚礼', '嫁娶'], classification: '吉梦', traditional: '梦婚礼者，主喜事临门。未婚者主姻缘将至。', psychology: '婚礼象征结合与承诺，可能代表内在的整合或重要的合作关系。' },
  { keyword: ['裸体', '没穿衣服'], classification: '凶梦', traditional: '梦裸体者，主有羞耻之事或被人看穿。', psychology: '裸体梦反映内心的脆弱感，担心自己的缺陷被人发现。' },
  { keyword: ['迷路', '找不到路'], classification: '凶梦', traditional: '梦迷路者，主前途不明，需谨慎行事。', psychology: '迷路梦反映现实中的迷茫感，需要在某个决定上获得更清晰的方向。' },
  { keyword: ['吃饭', '食物', '宴席'], classification: '吉梦', traditional: '梦美食者，主丰衣足食。宴请宾客，主社交顺利。', psychology: '食物代表滋养和满足。可能暗示情感或精神上的需求需要被满足。' },
  { keyword: ['马'], classification: '吉梦', traditional: '梦马者，主事业奔腾。骑马者，主得势。', psychology: '马代表力量、自由和前进的动力。反映你追求目标的热情。' },
  { keyword: ['鬼', '鬼怪', '妖怪'], classification: '凶梦', traditional: '梦鬼者，主心中有愧或恐惧之事。鬼怪退散，主困扰将除。', psychology: '鬼怪常代表未解决的心结或压抑的负面情绪。面对它们是治愈的开始。' },
  { keyword: ['地震', '地动'], classification: '凶梦', traditional: '梦地震者，主根基动摇，有大变将至。', psychology: '地震梦反映生活中的不稳定感，可能面临重大变化或失去安全感。' },
  { keyword: ['穿衣服', '衣服', '着装'], classification: '中性', traditional: '梦新衣者，主新气象。旧衣者，主念旧情。', psychology: '衣服代表外在形象和社会角色。换衣服暗示想要改变自我形象。' },
  { keyword: ['数字', '号码'], classification: '中性', traditional: '梦数字者，按数字吉凶解。吉利数字主好兆头。', psychology: '数字梦中常含有个人意义，可能与年龄、日期或重要事件相关。' },
  { keyword: ['彩虹'], classification: '吉梦', traditional: '梦彩虹者，风雨过后见祥瑞，主好运将至。', psychology: '彩虹象征希望和承诺，预示困难时期即将结束，光明在前。' },
  { keyword: ['月亮'], classification: '中性', traditional: '梦月者，主阴晴圆缺。满月主圆满，残月主分离。', psychology: '月亮代表情感、直觉和潜意识。月相变化反映情绪的起伏。' },
  { keyword: ['太阳'], classification: '吉梦', traditional: '梦太阳者，大吉。旭日东升主事业兴旺。', psychology: '太阳象征活力、自信和清晰。代表积极向上的心态和能量。' },
  { keyword: ['星星'], classification: '吉梦', traditional: '梦星辰者，主有贵人指引。流星者，主愿望成真。', psychology: '星星代表希望、灵感和精神指引。提醒你保持信念。' },
  { keyword: ['车站', '火车', '飞机', '旅行'], classification: '中性', traditional: '梦出行者，主有变动。车船顺利主行程如意。', psychology: '车站和交通工具象征人生旅程和即将到来的变化。' },
  { keyword: ['房子', '屋子', '房间'], classification: '中性', traditional: '梦新房者，主新生活。老宅者，主怀旧。', psychology: '房子象征自我和内心世界。不同的房间代表不同的心理层面。' },
  { keyword: ['门', '窗户'], classification: '中性', traditional: '梦开门者，主机遇来临。闭门者，主受阻。', psychology: '门代表机会和选择。开着的门是新可能性的信号。' },
  { keyword: ['头发', '剪发', '长发'], classification: '中性', traditional: '梦剪发者，主断烦恼。发长者，主思虑多。', psychology: '头发象征力量、思想和个性。剪发可能表示想要改变或放下某些负担。' },
  { keyword: ['打架', '战争', '打斗'], classification: '凶梦', traditional: '梦争斗者，主有口舌之争或竞争激烈。', psychology: '打斗梦反映内心的冲突或现实中的竞争压力。' },
  { keyword: ['音乐', '唱歌', '跳舞'], classification: '吉梦', traditional: '梦闻乐者，主喜事将至。歌舞升平，主生活如意。', psychology: '音乐和舞蹈代表情感的表达和内心的和谐。' },
  { keyword: ['寺庙', '佛像', '烧香'], classification: '吉梦', traditional: '梦见寺庙者，主有佛缘。烧香拜佛，主心愿可成。', psychology: '寺庙象征内心的宁静和对精神层面的追求。' },
  { keyword: ['蜘蛛', '虫子', '昆虫'], classification: '凶梦', traditional: '梦虫者，主有小烦扰。蜘蛛者，主有牵绊。', psychology: '虫子常代表令人烦恼的小事或内心的不安。蜘蛛也可能代表创造力。' },
  { keyword: ['黄金', '宝藏', '珠宝'], classification: '吉梦', traditional: '梦得宝藏者，主有意外之喜或潜能被发现。', psychology: '宝藏代表你尚未开发的潜能和内在价值。' },
  { keyword: ['上厕所', '厕所'], classification: '中性', traditional: '梦见厕者，主除旧纳新，排泄烦恼。', psychology: '厕所梦常与释放和清洁有关，可能暗示需要放下负面情绪。' },
  { keyword: ['迷', '雾', '看不清'], classification: '中性', traditional: '梦雾中行，主前途不明，需等待时机。', psychology: '雾代表困惑和不确定。提醒你暂时不要做重大决定。' },
  { keyword: ['血光', '受伤', '伤口'], classification: '凶梦', traditional: '梦受伤者，主有损失或人际摩擦。', psychology: '受伤梦反映情感上的伤害或现实中感到被攻击。' },
  { keyword: ['船', '航行'], classification: '中性', traditional: '梦乘船者，主生活顺遂。风浪中行船，主艰难。', psychology: '船代表人生旅程。平稳航行表示生活顺利，风浪则预示挑战。' },
  { keyword: ['鹿'], classification: '吉梦', traditional: '梦鹿者，主禄位高升。鹿象征福禄。', psychology: '鹿代表温和、优雅和直觉。提醒你以温和的方式处理问题。' },
  { keyword: ['凤', '凤凰'], classification: '吉梦', traditional: '梦凤凰者，大吉。主有贵人相助，事业重生。', psychology: '凤凰象征浴火重生，代表经历困难后的新生和强大。' },
];


// ========== 姓名五格数理简表 ==========

const WUGE_JI_JI: Record<string, { score: number; meaning: string }> = {
  '1': { score: 90, meaning: '太极之数，万物开泰，生发无穷' },
  '2': { score: 50, meaning: '两仪之数，混沌未开，进退保守' },
  '3': { score: 85, meaning: '三阳开泰，吉人天相，事业昌隆' },
  '4': { score: 45, meaning: '四象之数，待于生发，万事谨慎' },
  '5': { score: 88, meaning: '五行之数，循环生机，福寿双全' },
  '6': { score: 82, meaning: '六爻之数，发展变化，天赋美德' },
  '7': { score: 85, meaning: '七政之数，精悍严谨，天赋之力' },
  '8': { score: 88, meaning: '八卦之数，乾坎艮震，智勇双全' },
  '9': { score: 50, meaning: '大成之数，蕴含凶险，宜静不宜动' },
  '10': { score: 45, meaning: '终结之数，雪暗飘零，偶或有成' },
  '11': { score: 90, meaning: '旱苗逢雨，万物更新，发展壮大' },
  '12': { score: 48, meaning: '掘井无泉，无理之数，薄弱无力' },
  '13': { score: 88, meaning: '春日牡丹，智能超群，博学多才' },
  '14': { score: 46, meaning: '破兆之数，沦落天涯，呕心沥血' },
  '15': { score: 90, meaning: '福寿双全，圆满之数，涵养雅量' },
  '16': { score: 90, meaning: '厚重载德，安富尊荣，财富双美' },
  '17': { score: 85, meaning: '刚强劲健，权威刚强，突破万难' },
  '18': { score: 85, meaning: '有志竟成，智勇兼备，排除万难' },
  '19': { score: 50, meaning: '风云蔽月，辛苦重来，虽有智谋' },
  '20': { score: 42, meaning: '非业破运，灾难重重，进退维谷' },
  '21': { score: 90, meaning: '明月光照，独立权威，步步高升' },
  '22': { score: 48, meaning: '秋草逢霜，百事不如意，需谨慎' },
  '23': { score: 88, meaning: '壮丽之数，威势冲天，功名显达' },
  '24': { score: 90, meaning: '掘藏得金，金钱丰盈，白手起家' },
  '25': { score: 85, meaning: '资性英敏，刚毅果断，功名成就' },
  '26': { score: 70, meaning: '变怪之谜，英雄豪杰，波澜重叠' },
  '27': { score: 72, meaning: '欲望无止，自我强烈，多受毁谤' },
  '28': { score: 45, meaning: '阔水浮萍，遭难之数，漂泊不定' },
  '29': { score: 85, meaning: '智谋优秀，财力归集，名闻天下' },
  '30': { score: 55, meaning: '吉凶参半，得失相伴，投机取巧' },
  '31': { score: 90, meaning: '智勇兼备，意志坚固，成就大业' },
  '32': { score: 88, meaning: '幸运之数，贵人得助，财帛丰裕' },
  '33': { score: 85, meaning: '旭日升天，鸾凤相会，名扬天下' },
  '34': { score: 45, meaning: '破家之数，辛苦不断，事不随心的' },
  '35': { score: 85, meaning: '温和之数，优雅发展，温良和顺' },
  '36': { score: 52, meaning: '波澜重叠，常陷穷困，动不如静' },
  '37': { score: 88, meaning: '猛虎出林，权威显达，发展基业' },
  '38': { score: 55, meaning: '意志薄弱，刻意经营，才识不凡' },
  '39': { score: 88, meaning: '富贵之数，德泽四方，财源广进' },
  '40': { score: 50, meaning: '退安之数，谨慎保守，智谋胆略' },
  '41': { score: 90, meaning: '德望高重，事事如意，富贵双全' },
  '42': { score: 48, meaning: '寒蝉在柳，博识多能，十艺不成' },
  '43': { score: 45, meaning: '散财之数，须防邪途，华而不实' },
  '44': { score: 42, meaning: '烦闷之数，家业渐退，辛苦不绝' },
  '45': { score: 85, meaning: '顺风扬帆，新生泰和，智谋经纬' },
  '46': { score: 48, meaning: '浪里淘金，难遇善缘，辛苦一生' },
  '47': { score: 88, meaning: '点石成金，花开之象，万事如意' },
  '48': { score: 90, meaning: '青松立鹤，德智兼备，刚毅果断' },
  '49': { score: 50, meaning: '吉凶难分，需谨慎行事，三思而行' },
  '50': { score: 48, meaning: '船行水面，成败不保，先成后败' },
  '51': { score: 72, meaning: '盛衰交加，先得后失，宜守不宜进' },
  '52': { score: 85, meaning: '卓识达眼，先见之明，一举成名' },
  '53': { score: 50, meaning: '忧愁困苦，盛衰起伏，外观幸福' },
  '54': { score: 42, meaning: '多难之数，屡逢险阻，难望成功' },
  '55': { score: 55, meaning: '善恶杂混，吉凶难分，外美内苦' },
  '56': { score: 45, meaning: '浪里行舟，历尽艰辛，失败破家' },
  '57': { score: 85, meaning: '日照青松，吉祥之数，天赋幸运' },
  '58': { score: 55, meaning: '浮沉多端，祸福无常，先苦后甜' },
  '59': { score: 42, meaning: '犹豫不决，缺乏决断，坐失良机' },
  '60': { score: 40, meaning: '黑暗无光，心神不宁，意志消沉' },
  '61': { score: 82, meaning: '牡丹芙蓉，名利双收，大有成就' },
  '62': { score: 45, meaning: '基础薄弱，外祥内苦，百事不如意' },
  '63': { score: 88, meaning: '富贵荣华，万事如意，心想事成' },
  '64': { score: 42, meaning: '骨肉分离，孤独之数，多愁多悲' },
  '65': { score: 85, meaning: '天长地久，家运隆昌，福寿绵长' },
  '66': { score: 40, meaning: '孤独之数，身家破灭，烦闷多忧' },
  '67': { score: 88, meaning: '涌泉出水，德智兼备，事业通达' },
  '68': { score: 85, meaning: '顺风扬帆，智谋周密，越发展越大' },
  '69': { score: 45, meaning: '非业之数，坐立不安，进退失据' },
  '70': { score: 42, meaning: '家运衰退，晚景凄凉，辛苦一生' },
  '71': { score: 50, meaning: '徒具虚名，缺乏实质，劳而无功' },
  '72': { score: 52, meaning: '劳苦之数，阴云蔽月，生计艰难' },
  '73': { score: 72, meaning: '志高力微，浑浑噩噩，难成大事' },
  '74': { score: 42, meaning: '残花经霜，秋叶落寞，鸡犬不宁' },
  '75': { score: 50, meaning: '退守之数，安分守己，吉凶参半' },
  '76': { score: 40, meaning: '倾覆之数，破败之象，有始无终' },
  '77': { score: 55, meaning: '先苦后甜，半凶半吉，宜守不宜进' },
  '78': { score: 72, meaning: '福祸共存，智能可依，晚景略好' },
  '79': { score: 42, meaning: '云遮月光，辛苦一生，缺乏助力' },
  '80': { score: 42, meaning: '辛苦一生，失败之数，不见光明' },
  '81': { score: 90, meaning: '万物回春，还元复始，仍归吉数' },
};


// ========== 五行与天干地支数据 ==========

const TIAN_GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const DI_ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const SHENG_XIAO = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];
const WU_XING_GAN: Record<string, string> = { '甲': '木', '乙': '木', '丙': '火', '丁': '火', '戊': '土', '己': '土', '庚': '金', '辛': '金', '壬': '水', '癸': '水' };
const WU_XING_ZHI: Record<string, string> = { '子': '水', '丑': '土', '寅': '木', '卯': '木', '辰': '土', '巳': '火', '午': '火', '未': '土', '申': '金', '酉': '金', '戌': '土', '亥': '水' };
const WU_XING_LIST = ['金', '木', '水', '火', '土'] as const;

// 月支索引（正月=寅=2）
const MONTH_TO_ZHI = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1]; // 1月=寅(2), 12月=丑(1)

// 月干起始表：根据年干查月干起始索引
const MONTH_STEM_START = [2, 4, 6, 8, 0]; // 甲(0)->丙(2), 乙(1)->戊(4), 丙(2)->庚(6), 丁(3)->壬(8), 戊(4)->甲(0)

// 时干起始表：根据日干查时干起始索引（子时）
const HOUR_STEM_START = [0, 2, 4, 6, 8]; // 甲/己->甲子, 乙/庚->丙子, 丙/辛->戊子, 丁/壬->庚子, 戊/癸->壬子


// ========== 核心函数 ==========

/** 获取随机整数 [min, max] */
function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** 从数组中随机取一个 */
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}


// ---------- 灵签占卜 ----------

export function localDrawLot(): string {
  const lot = pick(LOTS);
  return `【第${lot.id}签 · ${lot.name}】
签诗：
${lot.poem}
吉凶：${lot.luck}
解签：${lot.interpretation}
运势指引：${lot.advice}
⚠️ 仅供娱乐参考`;
}


// ---------- 塔罗占卜 ----------

export function localTarot(): string {
  const positions = ['过去', '现在', '未来'];
  const selected = [...TAROT_CARDS].sort(() => Math.random() - 0.5).slice(0, 3);

  return selected
    .map((card, i) => {
      const isUpright = Math.random() > 0.3; // 70% 正位
      const direction = isUpright ? '正位' : '逆位';
      const keywords = isUpright ? card.upright : card.reversed;
      const meaning = isUpright ? card.uprightMeaning : card.reversedMeaning;
      return `【${positions[i]}】${card.name}（${direction}）
${card.nameEn}
关键词：${keywords}
解读：${meaning}`;
    })
    .join('\n\n') + '\n\n⚠️ 仅供娱乐参考';
}


// ---------- 周公解梦 ----------

export function localDream(input: string): string {
  // 在输入中查找关键词
  const matched = DREAMS.filter(d =>
    d.keyword.some(k => input.includes(k))
  );

  if (matched.length === 0) {
    return `【梦境分类】
中性

【周公解梦】
此梦较为罕见，古籍中未有明确记载。从梦境象征来看，或许是您近期的经历和思绪在梦中的反映。

【心理学视角】
梦境往往是对日常生活的整理和加工。建议您回想一下最近是否有什么特别的事情或情绪。

【温馨提示】
梦境不必过于较真，安心休息，保持良好心态。
⚠️ 仅供娱乐参考，梦境解析不必过于较真`;
  }

  const result = matched.slice(0, 3); // 最多取 3 个
  const classifications = result.map(r => r.classification);
  const mainClassification =
    classifications.includes('吉梦') ? '吉梦' :
    classifications.filter(c => c === '凶梦').length >= 2 ? '凶梦' : '中性';

  const tradParts = result.map(r => r.traditional).join('\n');
  const psyParts = result.map(r => r.psychology).join('\n');

  return `【梦境分类】
${mainClassification}

【周公解梦】
${tradParts}

【心理学视角】
${psyParts}

【现实关联】
您在梦中见到的这些意象，可能与最近的生活经历或内心思考有关。建议关注自己的情绪变化，保持身心平衡。

【温馨提示】
梦境是潜意识的表达，不必过于担忧。保持良好的作息和心态最重要。
⚠️ 仅供娱乐参考，梦境解析不必过于较真`;
}


// ---------- 八字计算引擎 ----------

function calcDayPillar(year: number, month: number, day: number): { stem: number; branch: number } {
  // 使用基姆拉尔森公式计算从 1900-01-01 起的天数
  // 已知 1900-01-01 为甲子日（sexagenary index 0）
  const days = (year - 1900) * 365 +
    Math.floor((year - 1900) / 4) -
    Math.floor((year - 1900) / 100) +
    Math.floor((year - 1900) / 400);

  const monthDays = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let total = days;
  for (let i = 1; i < month; i++) total += monthDays[i];
  if (month > 2 && ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0)) total += 1;
  total += day - 1;

  const idx = ((total % 60) + 60) % 60;
  return { stem: idx % 10, branch: idx % 12 };
}

export function localBazi(year: number, month: number, day: number, hour: number, gender: string): string {
  // 年柱
  const yearStem = ((year - 4) % 10 + 10) % 10;
  const yearBranch = ((year - 4) % 12 + 12) % 12;

  // 月柱（以节气为界，简化使用月份）
  const monthIdx = month - 1; // 0-based
  const monthZhi = MONTH_TO_ZHI[monthIdx];
  const monthStem = (MONTH_STEM_START[yearStem % 5] + monthIdx) % 10;

  // 日柱
  const dayPillar = calcDayPillar(year, month, day);

  // 时柱
  const hourBranch = Math.floor(((hour + 1) % 24) / 2); // 时辰地支
  const hourStem = (HOUR_STEM_START[dayPillar.stem % 5] + hourBranch) % 10;

  // 四柱
  const pillars = [
    { name: '年柱', gan: yearStem, zhi: yearBranch },
    { name: '月柱', gan: monthStem, zhi: monthZhi },
    { name: '日柱', gan: dayPillar.stem, zhi: dayPillar.branch },
    { name: '时柱', gan: hourStem, zhi: hourBranch },
  ];

  // 五行统计
  const wxCount: Record<string, number> = { '金': 0, '木': 0, '水': 0, '火': 0, '土': 0 };
  const dayWx = WU_XING_GAN[TIAN_GAN[dayPillar.stem]];

  pillars.forEach(p => {
    const gWx = WU_XING_GAN[TIAN_GAN[p.gan]];
    const zWx = WU_XING_ZHI[DI_ZHI[p.zhi]];
    if (wxCount[gWx] !== undefined) wxCount[gWx]++;
    if (wxCount[zWx] !== undefined) wxCount[zWx]++;
  });

  // 找最多和最少的五行
  const sorted = [...WU_XING_LIST].sort((a, b) => wxCount[b] - wxCount[a]);
  const most = sorted[0];
  const least = sorted[sorted.length - 1];

  // 五行制化
  const KE: Record<string, string> = { '金': '木', '木': '土', '土': '水', '水': '火', '火': '金' };
  const SHENG: Record<string, string> = { '金': '水', '水': '木', '木': '火', '火': '土', '土': '金' };
  const xi = KE[least] || '火'; // 弱则补所克
  const ji = SHENG[most] || '水';

  // 性格、事业、感情、健康模板
  const wxPersonality: Record<string, string> = {
    '金': '刚毅果断，意志坚强，重义气',
    '木': '仁慈宽厚，有同情心，正直不阿',
    '水': '聪明灵活，善于变通，情感丰富',
    '火': '热情开朗，行动力强，急公好义',
    '土': '稳重踏实，诚信可靠，有包容力',
  };
  const wxCareer: Record<string, string> = {
    '金': '适合从事金融、法律、医疗、军警等需要决断力的行业',
    '木': '适合教育、文化、设计、环保、农林等创造性行业',
    '水': '适合贸易、物流、传媒、旅游、IT等流动性行业',
    '火': '适合餐饮、能源、演艺、销售等热情型行业',
    '土': '适合房地产、建筑、农业、管理等稳定性行业',
  };
  const wxLove: Record<string, string> = {
    '金': '在感情中较为理性，需要一个懂得包容的伴侣',
    '木': '在感情中温柔体贴，但有时优柔寡断',
    '水': '在感情中浪漫多情，需注意专一',
    '火': '在感情中热烈奔放，但需控制脾气',
    '土': '在感情中稳重可靠，是最好的依靠',
  };
  const wxHealth: Record<string, string> = {
    '金': '注意呼吸系统、肺部健康，避免过度劳累',
    '木': '注意肝胆健康，保持良好作息，避免熬夜',
    '水': '注意肾脏、泌尿系统，适度运动增强体质',
    '火': '注意心脏、血液循环，避免暴饮暴食',
    '土': '注意脾胃消化系统，饮食规律最重要',
  };

  const pillarLines = pillars.map(p =>
    `${p.name}：${TIAN_GAN[p.gan]}${DI_ZHI[p.zhi]}`
  ).join('    ');

  const wxLine = WU_XING_LIST.map(w => `${w}${wxCount[w]}个`).join('、');

  // 生肖
  const shengXiao = SHENG_XIAO[yearBranch];

  return `【八字排盘】
${pillarLines}
生肖：${shengXiao}

【五行分析】
日主（日干）：${TIAN_GAN[dayPillar.stem]}（${dayWx}）
五行统计：${wxLine}
${gender === 'male' ? '乾' : '坤'}造：日主${dayWx}命
喜用神：${xi}（补${xi}为吉）
忌神：${ji}（忌${ji}过旺）

【性格分析】
${wxPersonality[dayWx] || '性格平和，随遇而安'}。日主${dayWx}者，${dayWx === '金' ? '刚毅果断' : dayWx === '木' ? '仁慈正直' : dayWx === '水' ? '聪明圆融' : dayWx === '火' ? '热情大方' : '稳重踏实'}。命中${most}旺，${least}弱，需注意在人际交往中保持平衡。

【事业运势】
${wxCareer[dayWx] || '适合多种行业发展，关键在于坚持'}。
财运方面，${rand(60, 90)}分，正财稳定，偏财${Math.random() > 0.5 ? '亦有可观' : '需谨慎对待'}。

【感情姻缘】
${wxLove[dayWx] || '感情宜顺其自然，不强求'}。
${gender === 'male' ? '妻星' : '夫星'}在${Math.random() > 0.5 ? '旺位，姻缘较好' : '平位，需耐心等待'}。

【健康提示】
${wxHealth[dayWx] || '注意保持规律作息，适度运动'}。
特别关注：${sorted.slice(0, 2).map(w => `${w}对应的脏腑`).join('和')}。

⚠️ 仅供娱乐参考，命运掌握在自己手中`;
}


// ---------- 姓名测试 ----------

// 简易笔画（常用字笔画简化版）
const STROKES: Record<string, number> = {
  '一': 1, '二': 2, '三': 3, '四': 5, '五': 4, '六': 4, '七': 2, '八': 2, '九': 2, '十': 2,
  '王': 4, '大': 3, '小': 3, '张': 7, '李': 7, '刘': 6, '陈': 7, '杨': 7, '赵': 9, '黄': 11,
  '周': 8, '吴': 7, '徐': 10, '孙': 6, '马': 3, '朱': 6, '胡': 9, '郭': 10, '何': 7, '高': 10,
  '林': 8, '罗': 8, '郑': 8, '梁': 11, '宋': 7, '唐': 10, '许': 6, '韩': 12, '冯': 5, '邓': 4,
  '曹': 11, '彭': 12, '曾': 12, '肖': 7, '田': 5, '董': 12, '潘': 15, '蔡': 14, '蒋': 12, '余': 7,
  '于': 3, '叶': 5, '程': 12, '苏': 7, '吕': 6, '丁': 2, '魏': 17, '任': 6, '沈': 7, '姚': 9,
  '卢': 5, '傅': 12, '钟': 9, '崔': 11, '谭': 14, '廖': 14, '范': 8, '汪': 7, '陆': 7, '金': 8,
  '石': 5, '戴': 17, '贾': 13, '夏': 10, '韦': 4, '方': 4, '白': 5, '孟': 8, '毛': 4, '秦': 10,
  '江': 6, '史': 5, '薛': 16, '贺': 9, '汤': 6, '龙': 5, '段': 9, '雷': 13, '钱': 10, '万': 3,
  '文': 4, '武': 8, '安': 6, '康': 11, '洪': 9, '常': 11, '尹': 4, '乔': 6, '龚': 11,
  '明': 8, '华': 6, '强': 12, '杰': 8, '磊': 15, '军': 6, '勇': 9, '伟': 6, '刚': 6, '力': 2,
  '志': 7, '国': 8, '建': 8, '平': 5, '成': 6, '功': 5, '峰': 10, '俊': 9, '飞': 3, '翔': 12,
  '丽': 7, '艳': 10, '芳': 7, '娟': 10, '婷': 12, '静': 14, '秀': 7, '美': 9, '红': 6, '梅': 11,
  '雪': 11, '冰': 6, '兰': 5, '琴': 12, '云': 4, '萍': 11, '莲': 10, '英': 8, '玲': 9, '凤': 4,
  '子': 3, '学': 8, '天': 4, '宇': 6, '长': 4, '春': 9, '玉': 5, '宝': 8, '新': 13, '永': 5,
  '光': 6, '海': 10, '山': 3, '和': 8, '生': 5, '行': 6, '德': 15, '清': 11, '中': 4,
  '正': 5, '义': 3, '善': 12, '仁': 4, '信': 9, '礼': 5, '智': 12, '孝': 7, '忠': 8, '诚': 9,
  '福': 13, '禄': 12, '寿': 7, '喜': 12, '财': 7, '富': 12, '贵': 9, '荣': 9, '昌': 8, '盛': 11,
  '嘉': 14, '瑞': 13, '祥': 10, '祺': 12, '宁': 5, '泰': 10, '健': 10, '好': 6,
  '欣': 8, '悦': 10, '乐': 5, '欢': 6, '甜': 11, '晴': 12, '暖': 13, '阳': 6, '月': 4, '星': 9,
  '博': 12, '雅': 12, '慧': 15, '思': 9, '念': 8, '爱': 10, '心': 4, '意': 13, '想': 13, '梦': 11,
  '帆': 6, '航': 10, '涛': 10, '波': 8, '澜': 15, '浩': 10, '然': 12, '慕': 14, '容': 10, '若': 8,
  '语': 9, '诗': 8, '词': 7, '赋': 12, '书': 4, '画': 8, '歌': 14, '声': 7, '影': 15, '花': 7,
  '竹': 6, '菊': 11, '荷': 10, '薇': 16, '芷': 7, '蓉': 13, '萱': 13, '芬': 7,
  '毅': 14, '恒': 9, '坚': 7, '锋': 12, '锐': 12,
  '亮': 9, '辉': 12, '煌': 13, '耀': 20, '照': 13, '昱': 9, '晟': 10, '旭': 6,
  '洁': 9, '净': 8, '纯': 10, '真': 10,
};

function getStroke(char: string): number {
  return STROKES[char] || 5 + Math.floor(Math.random() * 5); // 未知字随机 5-9 画
}

export function localNameTest(lastName: string, firstName: string, gender: string): string {
  const ln1 = lastName.charAt(0);
  const fn1 = firstName.charAt(0);
  const fn2 = firstName.charAt(1) || '';

  const s1 = getStroke(ln1);
  const s2 = getStroke(fn1);
  const s3 = fn2 ? getStroke(fn2) : 0;

  // 五格计算
  const tianGe = s1 + 1; // 天格：姓+1
  const renGe = s1 + s2; // 人格：姓首+名首
  const diGe = fn2 ? s2 + s3 : s2 + 1; // 地格：名笔画和或名首+1
  const waiGe = fn2 ? s3 + 1 : 2; // 外格简化
  const zongGe = fn2 ? s1 + s2 + s3 : s1 + s2; // 总格

  // 查数理吉凶
  const tianScore = WUGE_JI_JI[String(tianGe)] || { score: 65, meaning: '吉凶未定，需结合其他因素' };
  const renScore = WUGE_JI_JI[String(renGe)] || { score: 65, meaning: '吉凶未定' };
  const diScore = WUGE_JI_JI[String(diGe)] || { score: 65, meaning: '吉凶未定' };
  const waiScore = WUGE_JI_JI[String(waiGe)] || { score: 65, meaning: '吉凶未定' };
  const zongScore = WUGE_JI_JI[String(zongGe)] || { score: 65, meaning: '吉凶未定' };

  // 综合评分
  const total = Math.round((tianScore.score + renScore.score * 2 + diScore.score * 1.5 + waiScore.score + zongScore.score * 1.5) / 7);

  // 五行属性（简化）
  const wxName = pick(['金', '木', '水', '火', '土']);

  const nameChars = lastName + firstName;
  const wxAnalysis = nameChars.split('').map(c => {
    const w = pick(['金', '木', '水', '火', '土']);
    return `"${c}"属${w}`;
  }).join('，');

  const level = total >= 85 ? '大吉' : total >= 70 ? '中吉' : total >= 55 ? '中平' : '末吉';

  const goodMeaning = pick(['聪慧过人', '温和敦厚', '才华横溢', '坚毅果敢', '文雅大方']);
  const badMeaning = pick(['需防刚强过盛', '宜培养耐心', '注意人际和谐', '需增强自信心']);

  return `【姓名打分】
总分：${total}/100（${level}）

【五行数理】
${wxAnalysis}
各文字五行均衡，整体偏向${wxName}。

【五格解析】
天格（${tianGe}）：${tianScore.meaning}
人格（${renGe}）：${renScore.meaning}
地格（${diGe}）：${diScore.meaning}
外格（${waiGe}）：${waiScore.meaning}
总格（${zongGe}）：${zongScore.meaning}

【性格暗示】
此名给人的印象是${goodMeaning}。
${total >= 70 ? '名字格局开阔，有助于事业发展和社会交往。' : badMeaning}

【建议】
${total >= 80 ? '此名字整体优良，无需更改。' : total >= 60 ? '名字尚可，如想提升可以考虑调整用字。' : '建议选择笔画更协调的用字。'}
${gender === 'male' ? '男性用名宜阳刚大气。' : '女性用名宜柔美端庄。'}

⚠️ 仅供娱乐参考`;
}
