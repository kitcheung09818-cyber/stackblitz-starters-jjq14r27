'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';

// --- 雙語翻譯字典 (擴充選單與新功能) ---
const DICT = {
  en: {
    protocol: 'TRAINING PROTOCOL', nutrition: 'NUTRITION PLAN', supplements: 'SUPPLEMENTS', settings: '1RM SETTINGS',
    discipline: 'DISCIPLINE', goal: 'PERFORMANCE GOAL', freq: 'TRAINING FREQUENCY', bio: 'BIOMETRICS', 
    weight: 'Weight (kg)', height: 'Height (cm)', target: 'TARGET PHASE', age: 'Age', gender: 'Gender', male: 'Male', female: 'Female',
    targets: { bulk: 'BULK / MASS GAIN', lean: 'LEAN & DEFINED', court: 'ATHLETIC PEAK' },
    log: '/ Daily Log', day: 'DAY', ratio: 'RATIO', reps: 'REPS',
    energy: 'ENERGY TARGET', amino: 'AMINO PROFILE', kcal: 'KCAL', protein: 'G PROTEIN', carbs: 'G CARBS', fats: 'G FATS',
    mealSeq: '7-DAY DYNAMIC NUTRITION PLAN',
    weekdays: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'],
    meals: ['Breakfast', 'Lunch', 'Dinner'],
    startWorkout: 'START WORKOUT', finishWorkout: 'FINISH', restTimer: 'REST TIMER',
    oneRmSettings: '1RM CALIBRATION (KG)', squatRm: 'Squat 1RM', benchRm: 'Bench 1RM', deadliftRm: 'Deadlift 1RM',
    suppTitle: 'SUPPLEMENT PROTOCOL', preWorkout: 'PRE-WORKOUT (30 mins prior)', intraWorkout: 'INTRA-WORKOUT', postWorkout: 'POST-WORKOUT (Within 30 mins)',
    sports: { 
      basketball: 'BASKETBALL', soccer: 'SOCCER', sprints: 'SPRINTS', bodybuilding: 'BODYBUILDING', combat: 'COMBAT', 
      tennis: 'TENNIS', swimming: 'SWIMMING', powerlifting: 'POWERLIFTING', cycling: 'CYCLING', volleyball: 'VOLLEYBALL', 
      gymnastics: 'GYMNASTICS', rugby: 'RUGBY', climbing: 'ROCK CLIMBING', badminton: 'BADMINTON', baseball: 'BASEBALL', 
      golf: 'GOLF', surfing: 'SURFING'
    },
    goals: {}, actions: {} 
  },
  zh: {
    protocol: '訓練計畫', nutrition: '營養科學', supplements: '補劑策略', settings: '1RM 設定',
    discipline: '專項運動', goal: '表現目標', freq: '訓練頻率', bio: '生理數據', 
    weight: '體重 (kg)', height: '身高 (cm)', target: '階段目標', age: '年齡', gender: '性別', male: '男', female: '女',
    targets: { bulk: '增肌肥大', lean: '精實減脂', court: '競技巔峰' },
    log: '/ 訓練日誌', day: '第', ratio: '科學配重', reps: '次',
    energy: '每日總熱量', amino: '蛋白質', kcal: '大卡', protein: '克', carbs: '克 碳水', fats: '克 脂肪',
    mealSeq: '七日動態精準飲食計畫 (依據目標精算)',
    weekdays: ['星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日'],
    meals: ['早餐 (啟動代謝)', '午餐 (能量儲備)', '晚餐 (黃金修復)'],
    startWorkout: '開始實戰訓練', finishWorkout: '結束訓練', restTimer: '組間休息',
    oneRmSettings: '單次極限重量校正 (1RM - KG)', squatRm: '深蹲 1RM', benchRm: '臥推 1RM', deadliftRm: '硬舉 1RM',
    suppTitle: '黃金補劑策略', preWorkout: '訓練前 (前 30 分鐘)', intraWorkout: '訓練中 (持續補水)', postWorkout: '訓練後 (黃金 30 分鐘內)',
    sports: { 
      basketball: '籃球', soccer: '足球', sprints: '短跑', bodybuilding: '健美', combat: '格鬥', 
      tennis: '網球', swimming: '游泳', powerlifting: '力量舉', cycling: '自行車', volleyball: '排球', 
      gymnastics: '體操', rugby: '橄欖球', climbing: '攀岩', badminton: '羽毛球', baseball: '棒球', 
      golf: '高爾夫', surfing: '衝浪'
    },
    goals: {
      "Vertical Pop": "垂直爆發力", "Lateral Quickness": "橫向敏捷", "Rim Protection": "護框防守", "Shooting Stability": "投籃穩定", "Contact Resilience": "肢體對抗性",
      "Sprinting Speed": "衝刺極速", "Agility/Cutting": "變向切入", "90-Min Endurance": "90分鐘耐力", "Tackle Power": "拼搶對抗",
      "Block Start": "起跑爆發", "Drive Phase": "加速階段", "Max Velocity": "最大速度", "Speed Endurance": "速度耐力",
      "Chest Mass": "胸肌維度", "Back Width": "背部寬度", "Leg Density": "下肢密度", "Arm Peak": "手臂肌峰",
      "Punch Force": "出拳爆發", "Takedown Defense": "防摔對抗", "Clinch Strength": "纏抱力量", "Gas Tank": "體能儲備",
      "Rotational Power": "核心旋轉爆發", "Serve Velocity": "發球球速", "Court Endurance": "賽場耐力", "Shoulder Stability": "肩關節穩定",
      "Lats Pulling Power": "背闊肌拉力", "Kick Propulsion": "打水推進力", "VO2 Max": "最大攝氧量", "Core Streamline": "核心流線型",
      "Squat Max": "深蹲極限", "Bench Press Max": "臥推極限", "Deadlift Max": "硬舉極限", "Grip Strength": "握力強化",
      "Sprint Power": "衝刺瓦數", "Climb Endurance": "爬坡耐力", "Aerobic Base": "有氧基底", "Lactate Tolerance": "乳酸耐受",
      "Spike Height": "扣球高度", "Block Reaction": "攔網反應", "Dive Agility": "魚躍敏捷", "Core Hang Time": "核心滯空",
      "Static Hold": "靜力支撐", "Tumbling Power": "翻滾爆發", "Extreme Flexibility": "極限柔軟度", "Balance Control": "平衡控制",
      "Scrum Power": "列陣推擠", "Tackle Impact": "擒抱衝擊", "Sidestep Agility": "側滑步", "Breakaway Speed": "突破極速",
      "Finger Grip Strength": "指力強化", "Pull-up Endurance": "引體耐力", "Dynamic Reach": "動態發力", "Core Tension": "核心張力",
      "Smash Power": "殺球爆發", "Court Agility": "全場步伐", "Wrist Snap": "手腕鞭打", "Match Stamina": "多拍耐力",
      "Swing Speed": "揮棒速度", "Throwing Velocity": "投擲球速", "Base Stealing": "盜壘啟動", "Core Anti-Rotation": "核心抗扭轉",
      "Drive Distance": "開球距離", "Hip Rotation": "髖部旋轉", "Posture Stability": "站姿穩定", "Mental Focus": "專注力儲備",
      "Paddle Power": "划水推進", "Pop-up Speed": "起乘爆發", "Wave Carving": "轉向切水", "Breath Hold": "閉氣耐受"
    } as Record<string, string>,
    actions: {
      "Zercher Squat": "澤奇深蹲", "Sandbag Carry": "沙袋搬運", "Weighted Plank": "負重平板撐", "Neck Bridge": "頸橋抗力",
      "Heavy Rack Pull": "大重量高架硬舉", "Bulgarian Split Squat": "保加利亞分腿蹲", "Medicine Ball Impact": "藥球抗衝擊砸擊",
      "Overhead Yoke Carry": "過頭農夫走", "Deficit Deadlift": "墊高硬舉", "Barbell Hip Thrust": "槓鈴臀推", "Turkish Get-Up": "土耳其起立",
      "Hang Clean": "懸垂翻", "Box Jump": "高箱跳躍", "Nordic Curl": "北歐捲腿", "Trap Bar Deadlift": "菱形槓硬舉",
      "Depth Jump": "深度跳下", "Pogo Jump": "腳踝彈簧跳", "Sled Push": "雪橇推行", "Z-Press": "Z字坐姿推舉", 
      "Copenhagen Plank": "哥本哈根平板撐", "Cable Woodchopper": "滑輪伐木", "Lat Pulldown": "滑輪下拉", "Pull-up": "引體向上", 
      "Barbell Squat": "槓鈴深蹲", "Bench Press": "槓鈴臥推", "Farmer's Walk": "農夫行走", "Battle Ropes": "戰繩爆發", 
      "Russian Twist": "俄羅斯轉體", "Kettlebell Swing": "壺鈴擺盪", "Front Squat": "頸前深蹲", "Overhead Press": "過頭肩推", 
      "Dumbbell Flyes": "啞鈴飛鳥", "Bicep Curls": "二頭彎舉", "Leg Press": "腿推舉", "Wattbike Sprint": "瓦特車衝刺", 
      "Broad Jump": "立定跳遠", "Single Arm Snatch": "單臂啞鈴抓舉", "Lateral Lunge": "側弓步", "Planche Lean": "俄挺前傾", 
      "Ring Dips": "吊環雙槓", "Hangboard Dead Hang": "指力板懸吊", "Push Press": "借力推舉", "Landmine Rotation": "地雷管旋轉"
    } as Record<string, string>
  }
};

const SPORTS_CONFIG = {
  basketball: ["Vertical Pop", "Lateral Quickness", "Rim Protection", "Shooting Stability", "Contact Resilience"],
  soccer: ["Sprinting Speed", "Agility/Cutting", "90-Min Endurance", "Tackle Power"],
  sprints: ["Block Start", "Drive Phase", "Max Velocity", "Speed Endurance"],
  bodybuilding: ["Chest Mass", "Back Width", "Leg Density", "Arm Peak"],
  combat: ["Punch Force", "Takedown Defense", "Clinch Strength", "Gas Tank"],
  tennis: ["Rotational Power", "Serve Velocity", "Court Endurance", "Shoulder Stability"],
  swimming: ["Lats Pulling Power", "Kick Propulsion", "Core Streamline", "VO2 Max"],
  powerlifting: ["Squat Max", "Bench Press Max", "Deadlift Max", "Grip Strength"],
  cycling: ["Sprint Power", "Climb Endurance", "Aerobic Base", "Lactate Tolerance"],
  volleyball: ["Spike Height", "Block Reaction", "Dive Agility", "Core Hang Time"],
  gymnastics: ["Static Hold", "Tumbling Power", "Extreme Flexibility", "Balance Control"],
  rugby: ["Scrum Power", "Tackle Impact", "Sidestep Agility", "Breakaway Speed"],
  climbing: ["Finger Grip Strength", "Pull-up Endurance", "Dynamic Reach", "Core Tension"],
  badminton: ["Smash Power", "Court Agility", "Wrist Snap", "Match Stamina"],
  baseball: ["Swing Speed", "Throwing Velocity", "Base Stealing", "Core Anti-Rotation"],
  golf: ["Drive Distance", "Hip Rotation", "Posture Stability", "Mental Focus"],
  surfing: ["Paddle Power", "Pop-up Speed", "Wave Carving", "Breath Hold"]
};

// 保持原本的分化動作庫不變
const SPORT_ACTIONS: Record<string, Record<string, string[]>> = {
  basketball: {
    "Contact Resilience": [
      "Zercher Squat", "Heavy Rack Pull", "Weighted Plank", "Farmer's Walk", "Neck Bridge", "Medicine Ball Impact",
      "Bulgarian Split Squat", "Landmine Rotation", "Sandbag Carry", "Turkish Get-Up", "Copenhagen Plank", "Single Arm Snatch",
      "Deficit Deadlift", "Barbell Hip Thrust", "Sled Push", "Overhead Yoke Carry", "Russian Twist", "Kettlebell Swing",
      "Front Squat", "Push Press", "Trap Bar Deadlift", "Battle Ropes", "Z-Press", "Broad Jump"
    ],
    "default": [
      "Depth Jump", "Hang Clean", "Box Jump", "Pogo Jump", "Bulgarian Split Squat", "Copenhagen Plank",
      "Trap Bar Deadlift", "Single Arm Snatch", "Lateral Lunge", "Nordic Curl", "Russian Twist", "Cable Woodchopper",
      "Front Squat", "Push Press", "Broad Jump", "Battle Ropes", "Kettlebell Swing", "Weighted Plank",
      "Barbell Hip Thrust", "Sled Push", "Medicine Ball Impact", "Z-Press", "Farmer's Walk", "Pull-up"
    ]
  },
  bodybuilding: {
    "default": [
      "Bench Press", "Dumbbell Flyes", "Overhead Press", "Lateral Lunge", "Push Press", "Z-Press",
      "Lat Pulldown", "Pull-up", "Barbell Squat", "Front Squat", "Bulgarian Split Squat", "Nordic Curl",
      "Heavy Rack Pull", "Deficit Deadlift", "Bicep Curls", "Ring Dips", "Leg Press", "Barbell Hip Thrust",
      "Trap Bar Deadlift", "Cable Woodchopper", "Russian Twist", "Weighted Plank", "Farmer's Walk", "Hang Clean"
    ]
  },
  "default": {
    "default": [
      "Barbell Squat", "Bench Press", "Heavy Rack Pull", "Pull-up", "Overhead Press", "Farmer's Walk",
      "Bulgarian Split Squat", "Lat Pulldown", "Nordic Curl", "Push Press", "Russian Twist", "Sled Push",
      "Trap Bar Deadlift", "Single Arm Snatch", "Copenhagen Plank", "Z-Press", "Broad Jump", "Battle Ropes",
      "Front Squat", "Hang Clean", "Box Jump", "Kettlebell Swing", "Weighted Plank", "Cable Woodchopper"
    ]
  }
};

const DIET_TEMPLATES = [
  { b: { c: '燕麥片 (Oats)', p: '全蛋 (Whole Eggs)' }, l: { p: '雞胸肉 (Chicken Breast)', c: '白飯 (White Rice)', v: '花椰菜' }, d: { p: '鮭魚 (Salmon)', c: '烤地瓜 (Sweet Potato)', v: '蘆筍' } },
  { b: { c: '全麥吐司 (Whole Wheat)', p: '希臘優格+乳清 (Greek Yogurt)' }, l: { p: '瘦牛肉 (Lean Beef)', c: '義大利麵 (Pasta)', v: '菠菜' }, d: { p: '鯛魚 (White Fish)', c: '藜麥 (Quinoa)', v: '櫛瓜' } },
  { b: { c: '貝果 (Bagel)', p: '炒蛋白+火雞肉 (Egg Whites & Turkey)' }, l: { p: '火雞胸肉 (Turkey Breast)', c: '糙米 (Brown Rice)', v: '四季豆' }, d: { p: '沙朗牛排 (Sirloin Steak)', c: '烤馬鈴薯 (Baked Potato)', v: '生菜沙拉' } },
  { b: { c: '高蛋白鬆餅 (Protein Pancakes)', p: '荷包蛋 (Fried Eggs)' }, l: { p: '里肌豬肉 (Pork Loin)', c: '蕎麥麵 (Soba Noodles)', v: '高麗菜' }, d: { p: '秋刀魚 (Mackerel)', c: '南瓜 (Pumpkin)', v: '秋葵' } },
  { b: { c: '麥片粥 (Porridge)', p: '水煮蛋 (Boiled Eggs)' }, l: { p: '蝦仁 (Shrimps)', c: '五穀米 (Mixed Grain Rice)', v: '空心菜' }, d: { p: '烤雞腿肉-去皮 (Chicken Thigh)', c: '紫薯 (Purple Yam)', v: '青椒' } },
  { b: { c: '地瓜泥 (Mashed Sweet Potato)', p: '雞肉腸 (Chicken Sausage)' }, l: { p: '鮪魚罐頭-水煮 (Tuna)', c: '全麥捲餅 (Whole Wheat Wrap)', v: '番茄' }, d: { p: '牛腱肉 (Beef Shank)', c: '玉米 (Corn)', v: '洋蔥蘑菇' } },
  { b: { c: '雜糧麵包 (Multigrain Bread)', p: '茅屋起司 (Cottage Cheese)' }, l: { p: '鴨胸肉 (Duck Breast)', c: '地瓜粉絲 (Sweet Potato Noodles)', v: '海帶' }, d: { p: '干貝/花枝 (Scallops/Squid)', c: '十穀米 (Ten Grain Rice)', v: '豆芽菜' } }
];

const playTickSound = (type = 'tick') => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type === 'done' ? 'sine' : 'triangle'; 
    osc.frequency.setValueAtTime(type === 'done' ? 600 : 300, ctx.currentTime);
    if(type === 'done') osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.2);
    else osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.04);
    
    gain.gain.setValueAtTime(0.04, ctx.currentTime); 
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (type === 'done' ? 0.3 : 0.04));
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + (type === 'done' ? 0.3 : 0.04));
  } catch (e) {}
};

// 滾輪組件
const WheelPicker = ({ options, value, onChange, formatLabel }: { options: string[], value: string, onChange: (val: string) => void, formatLabel?: (val: string) => string }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ITEM_HEIGHT = 40; 
  const [activeIndex, setActiveIndex] = useState(options.indexOf(value));
  const [isDragging, setIsDragging] = useState(false);
  const startY = useRef(0), startScrollTop = useRef(0);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const scrollY = containerRef.current.scrollTop;
    const newIndex = Math.round(scrollY / ITEM_HEIGHT);
    if (newIndex !== activeIndex && newIndex >= 0 && newIndex < options.length) {
      setActiveIndex(newIndex); onChange(options[newIndex]); playTickSound();
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    setIsDragging(true); startY.current = e.pageY; startScrollTop.current = containerRef.current.scrollTop;
    containerRef.current.style.scrollSnapType = 'none'; 
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault(); const walk = (e.pageY - startY.current) * 1.5; 
    containerRef.current.scrollTop = startScrollTop.current - walk;
  };
  const handleMouseUpOrLeave = () => {
    if (isDragging && containerRef.current) { setIsDragging(false); containerRef.current.style.scrollSnapType = 'y mandatory'; }
  };

  useEffect(() => { setActiveIndex(options.indexOf(value)); }, [value, options]);

  return (
    <div style={{ position: 'relative', height: '120px', background: 'rgba(30, 33, 40, 0.4)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.3)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '40px', background: 'linear-gradient(to bottom, rgba(40, 44, 52, 0.95), transparent)', zIndex: 2, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40px', background: 'linear-gradient(to top, rgba(40, 44, 52, 0.95), transparent)', zIndex: 2, pointerEvents: 'none' }} />
      <div ref={containerRef} onScroll={handleScroll} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUpOrLeave} onMouseLeave={handleMouseUpOrLeave} style={{ height: '100%', overflowY: 'scroll', scrollSnapType: 'y mandatory', scrollbarWidth: 'none', cursor: isDragging ? 'grabbing' : 'grab', userSelect: 'none' }} className="hide-scrollbar">
        <div style={{ height: `${ITEM_HEIGHT}px`, flexShrink: 0 }} />
        {options.map((opt, i) => {
          const isActive = i === activeIndex;
          return (
            <div key={opt} style={{ height: `${ITEM_HEIGHT}px`, display: 'flex', alignItems: 'center', justifyContent: 'center', scrollSnapAlign: 'center', fontSize: isActive ? '13px' : '12px', fontWeight: isActive ? 600 : 400, color: isActive ? '#E5E7EB' : '#6B7280', transition: 'all 0.3s ease', transform: isActive ? 'scale(1.05)' : 'scale(0.95)', textAlign: 'center', padding: '0 10px' }}>
              {formatLabel ? formatLabel(opt) : opt.toUpperCase()}
            </div>
          );
        })}
        <div style={{ height: `${ITEM_HEIGHT}px`, flexShrink: 0 }} />
      </div>
    </div>
  );
};

export default function KineticLab() {
  const [lang, setLang] = useState<'en' | 'zh'>('zh'); 
  const [view, setView] = useState<'train' | 'diet' | 'supplements' | 'settings'>('train');
  const [isMenuOpen, setIsMenuOpen] = useState(false); // 漢堡選單狀態

  const [sport, setSport] = useState('basketball');
  const [goal, setGoal] = useState('Vertical Pop');
  const [freq, setFreq] = useState(3);
  const [activeDay, setActiveDay] = useState(0); 
  const [user, setUser] = useState({ weight: 75, height: 180, gender: 'male', target: 'bulk', age: 25 });
  
  // 1RM 設定
  const [oneRM, setOneRM] = useState({ squat: 100, bench: 80, deadlift: 120 });

  // 實戰訓練模式狀態
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [checkedSets, setCheckedSets] = useState<Record<number, boolean>>({});
  const [restTimer, setRestTimer] = useState(-1);

  const t = DICT[lang];

  useEffect(() => {
    if (!SPORTS_CONFIG[sport as keyof typeof SPORTS_CONFIG].includes(goal)) { setGoal(SPORTS_CONFIG[sport as keyof typeof SPORTS_CONFIG][0]); }
  }, [sport]);

  // 計時器邏輯
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (restTimer > 0) {
      interval = setInterval(() => setRestTimer(prev => prev - 1), 1000);
    } else if (restTimer === 0) {
      playTickSound('done'); // 時間到提示音
      setRestTimer(-1);
    }
    return () => clearInterval(interval);
  }, [restTimer]);

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .hide-scrollbar::-webkit-scrollbar { display: none; }
      @keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
      .slate-bg { background: linear-gradient(135deg, #1A1D24 0%, #242831 50%, #111318 100%); background-size: 400% 400%; animation: gradientShift 20s ease infinite; }
      .glass-card { background: rgba(35, 39, 47, 0.75); backdrop-filter: blur(30px); -webkit-backdrop-filter: blur(30px); border: 1px solid rgba(255, 255, 255, 0.06); border-top: 1px solid rgba(255, 255, 255, 0.12); box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(255,255,255,0.02); }
      .smooth-transition { animation: smoothFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      @keyframes smoothFade { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } }
      input::-webkit-outer-spin-button, input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
      
      /* 自訂 Checkbox 樣式 */
      .custom-checkbox { width: 24px; height: 24px; border-radius: 6px; border: 2px solid #60A5FA; appearance: none; outline: none; cursor: pointer; position: relative; transition: 0.2s; background: rgba(0,0,0,0.2); }
      .custom-checkbox:checked { background: #60A5FA; }
      .custom-checkbox:checked::after { content: ''; position: absolute; left: 7px; top: 3px; width: 6px; height: 12px; border: solid #111827; border-width: 0 2px 2px 0; transform: rotate(45deg); }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  const handleSetCheck = (index: number) => {
    setCheckedSets(prev => {
      const newState = !prev[index];
      if (newState) setRestTimer(60); // 勾選後啟動 60 秒休息計時
      return { ...prev, [index]: newState };
    });
    playTickSound();
  };

  const switchMenu = (newView: any) => {
    setView(newView);
    setIsMenuOpen(false);
    setActiveDay(0);
    setIsWorkoutActive(false);
    playTickSound();
  };

  // --- 訓練計畫生成 (結合 1RM 校正) ---
  const trainingData = useMemo(() => {
    return Array.from({ length: freq }).map((_, dayIndex) => {
      const sportData = SPORT_ACTIONS[sport] || SPORT_ACTIONS["default"];
      const pool = sportData[goal] || sportData["default"] || SPORT_ACTIONS["default"]["default"];
      
      const startIndex = (dayIndex * 6) % pool.length;
      let dayActions = pool.slice(startIndex, startIndex + 6);
      if (dayActions.length < 6) dayActions = [...dayActions, ...pool.slice(0, 6 - dayActions.length)];

      return dayActions.map((name) => {
        const isBulk = user.target === 'bulk', isLean = user.target === 'lean';
        const intensity = isBulk ? 75 : isLean ? 65 : 88;
        const reps = isBulk ? "8-12" : isLean ? "15-20" : "3-5";
        
        // 1RM 判斷邏輯
        let calculatedWeight = 0;
        if (name === "Barbell Squat" || name === "Front Squat" || name === "Zercher Squat") calculatedWeight = oneRM.squat * (intensity / 100);
        else if (name === "Bench Press") calculatedWeight = oneRM.bench * (intensity / 100);
        else if (name.includes("Deadlift") || name === "Heavy Rack Pull") calculatedWeight = oneRM.deadlift * (intensity / 100);
        else calculatedWeight = user.weight * (intensity / 100) * (user.gender === 'male' ? 1.25 : 0.95);

        const weightStr = `${calculatedWeight.toFixed(1)} KG`;
        const translatedName = lang === 'zh' ? (t.actions[name as keyof typeof t.actions] || name) : name;
        return { name: translatedName, reps, weight: weightStr, intensity: `${intensity}%` };
      });
    });
  }, [sport, goal, freq, user, oneRM, lang, t]);

  const nutrition = useMemo(() => {
    const bmr = (10 * user.weight) + (6.25 * user.height) - (5 * user.age) + (user.gender === 'male' ? 5 : -161);
    const multiplier = freq >= 5 ? 1.725 : freq >= 3 ? 1.55 : 1.375;
    const tdee = bmr * multiplier;
    
    const calories = user.target === 'bulk' ? tdee + 450 : user.target === 'lean' ? tdee - 500 : tdee;
    const p = Math.round(user.weight * (user.target === 'lean' ? 2.4 : 2.0)); 
    const f = Math.round((calories * 0.25) / 9); 
    const c = Math.round((calories - (p * 4) - (f * 9)) / 4); 

    const bCarbG = Math.round((c * 0.25) / 0.6); const bProtQty = Math.max(1, Math.round((p * 0.15) / 6));
    const lProtG = Math.round((p * 0.4) / 0.25); const lCarbG = Math.round((c * 0.4) / 0.28);
    const dProtG = Math.round((p * 0.45) / 0.22); const dCarbG = Math.round((c * 0.35) / 0.25);

    const weeklyMeals = DIET_TEMPLATES.map((tmpl) => {
      const cleanStr = (str: string) => lang === 'en' ? (str.match(/\(([^)]+)\)/)?.[1] || str) : str.replace(/\s*\([^)]*\)/g, '');
      return [
        { name: t.meals[0], food: `${cleanStr(tmpl.b.c)} ${bCarbG}g + ${cleanStr(tmpl.b.p)} ${bProtQty}${lang==='zh'?'份/顆':'x'} + ${lang==='zh'?'黑咖啡':'Coffee'}`, macros: `P: ${Math.round(p*0.15)}g | C: ${Math.round(c*0.25)}g` },
        { name: t.meals[1], food: `${cleanStr(tmpl.l.p)} ${lProtG}g + ${cleanStr(tmpl.l.c)} ${lCarbG}g + ${cleanStr(tmpl.l.v)} 150g`, macros: `P: ${Math.round(p*0.4)}g | C: ${Math.round(c*0.4)}g` },
        { name: t.meals[2], food: `${cleanStr(tmpl.d.p)} ${dProtG}g + ${cleanStr(tmpl.d.c)} ${dCarbG}g + ${cleanStr(tmpl.d.v)} 150g`, macros: `P: ${Math.round(p*0.45)}g | C: ${Math.round(c*0.35)}g` }
      ];
    });

    return { kcal: Math.round(calories), p, c, f, weeklyMeals };
  }, [user, freq, lang, t]);

  // 補劑建議邏輯
  const getSupplements = () => {
    const isPower = ['basketball', 'sprints', 'combat', 'powerlifting', 'volleyball', 'rugby', 'gymnastics', 'baseball'].includes(sport);
    return {
      pre: isPower ? `${lang==='zh'?'200mg 咖啡因 + 5g 肌酸 (爆發啟動)':'200mg Caffeine + 5g Creatine'}` : `${lang==='zh'?'150mg 咖啡因 + 30g 碳水 (耐力啟動)':'150mg Caffeine + 30g Carbs'}`,
      intra: isPower ? `${lang==='zh'?'電解質水 + 5g EAA (防分解)':'Electrolytes + 5g EAA'}` : `${lang==='zh'?'等滲透壓運動飲料 (每小時30g碳水)':'Isotonic Drink (30g Carbs/hr)'}`,
      post: user.target === 'lean' ? `${lang==='zh'?'30g 分離乳清 (純修復)':'30g Isolate Whey'}` : `${lang==='zh'?'30g 乳清蛋白 + 40g 快速碳水 (香蕉/麥芽糊精)':'30g Whey + 40g Fast Carbs'}`
    };
  };

  return (
    <main className="slate-bg" style={styles.main}>
      
      {/* 漢堡選單 Overlay */}
      {isMenuOpen && (
        <div style={styles.menuOverlay} onClick={() => setIsMenuOpen(false)}>
          <div style={styles.menuPanel} onClick={e => e.stopPropagation()}>
            <div style={{marginBottom: '40px', color: '#F3F4F6', letterSpacing: '0.2em', fontWeight: 700}}>MENU</div>
            <button onClick={() => switchMenu('train')} style={styles.menuBtn(view === 'train')}>{t.protocol}</button>
            <button onClick={() => switchMenu('diet')} style={styles.menuBtn(view === 'diet')}>{t.nutrition}</button>
            <button onClick={() => switchMenu('supplements')} style={styles.menuBtn(view === 'supplements')}>{t.supplements}</button>
            <button onClick={() => switchMenu('settings')} style={styles.menuBtn(view === 'settings')}>{t.settings}</button>
          </div>
        </div>
      )}

      {/* 浮動倒數計時器 (實戰模式) */}
      {restTimer >= 0 && (
        <div style={styles.floatingTimer}>
          <div style={{fontSize: '11px', color: '#9CA3AF', marginBottom: '2px'}}>{t.restTimer}</div>
          <div style={{fontSize: '28px', fontWeight: 700, color: restTimer <= 5 ? '#EF4444' : '#F9FAFB'}}>{restTimer}s</div>
        </div>
      )}

      <div className="glass-card" style={styles.container}>
        <nav style={styles.nav}>
          {/* 左上角漢堡圖示 */}
          <div style={{cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '5px', padding: '5px'}} onClick={() => { setIsMenuOpen(true); playTickSound(); }}>
            <div style={{width: '24px', height: '2px', background: '#F3F4F6'}} />
            <div style={{width: '24px', height: '2px', background: '#F3F4F6'}} />
            <div style={{width: '16px', height: '2px', background: '#F3F4F6'}} />
          </div>

          <div style={styles.logo}>KINETIC <span style={{fontWeight: 300, color: '#9CA3AF'}}>LAB</span></div>
          
          <div style={styles.navLinks}>
            <div style={styles.langToggle}>
              <span onClick={() => setLang('en')} style={styles.langBtn(lang === 'en')}>EN</span>
              <span style={{color: '#4B5563'}}>|</span>
              <span onClick={() => setLang('zh')} style={styles.langBtn(lang === 'zh')}>繁</span>
            </div>
          </div>
        </nav>

        <div style={styles.grid}>
          {/* 左側面板：參數調整區 */}
          <aside style={styles.sidebar}>
            <div style={styles.group}>
              <label style={styles.label}>{t.discipline}</label>
              <WheelPicker options={Object.keys(SPORTS_CONFIG)} value={sport} onChange={setSport} formatLabel={(val) => t.sports[val as keyof typeof t.sports] || val} />
            </div>
            <div style={styles.group}>
              <label style={styles.label}>{t.goal}</label>
              <WheelPicker options={SPORTS_CONFIG[sport as keyof typeof SPORTS_CONFIG]} value={goal} onChange={setGoal} formatLabel={(val) => lang === 'zh' ? t.goals[val] : val} />
            </div>
            {(view === 'train' || view === 'diet' || view === 'supplements') && (
              <div style={styles.group}>
                <label style={styles.label}>{t.freq}</label>
                <div style={styles.freqRow}>
                  {[2, 3, 4, 5, 6].map(f => (
                    <button key={f} onClick={() => {setFreq(f); setActiveDay(0); playTickSound();}} style={styles.freqBtn(freq === f)}>{f}</button>
                  ))}
                </div>
              </div>
            )}
            <div style={styles.group}>
              <label style={styles.label}>{t.bio}</label>
              <div style={{display: 'flex', gap: '8px', marginBottom: '8px'}}>
                <div style={styles.inputBox}>
                  <span style={styles.unitHint}>{t.age}</span>
                  <input type="number" value={user.age} onChange={e => setUser({...user, age: +e.target.value})} style={styles.input} />
                </div>
                <div style={styles.inputBox}>
                  <span style={styles.unitHint}>{t.gender}</span>
                  <select value={user.gender} onChange={e => setUser({...user, gender: e.target.value})} style={{...styles.input, appearance: 'none', cursor: 'pointer'}}>
                    <option value="male" style={{color: '#000'}}>{t.male}</option>
                    <option value="female" style={{color: '#000'}}>{t.female}</option>
                  </select>
                </div>
              </div>
              <div style={{display: 'flex', gap: '8px'}}>
                <div style={styles.inputBox}>
                  <span style={styles.unitHint}>{t.weight}</span>
                  <input type="number" value={user.weight} onChange={e => setUser({...user, weight: +e.target.value})} style={styles.input} />
                </div>
                <div style={styles.inputBox}>
                  <span style={styles.unitHint}>{t.height}</span>
                  <input type="number" value={user.height} onChange={e => setUser({...user, height: +e.target.value})} style={styles.input} />
                </div>
              </div>
              <div style={{marginTop: '15px'}}>
                <WheelPicker options={['bulk', 'lean', 'court']} value={user.target} onChange={(v) => setUser({...user, target: v})} formatLabel={(val) => t.targets[val as keyof typeof t.targets]} />
              </div>
            </div>
          </aside>

          {/* 右側面板：內容顯示區 */}
          <section style={styles.mainContent}>
            
            {/* 視圖 1: 訓練計畫 */}
            {view === 'train' && (
              <div key={`train-${sport}-${goal}-${lang}`} className="smooth-transition">
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '35px'}}>
                  <h1 style={styles.heroTitle}>{lang === 'zh' ? t.goals[goal] : goal} <span style={{color: '#6B7280', fontWeight: 300, fontSize: '32px'}}>{t.log}</span></h1>
                  <button onClick={() => { setIsWorkoutActive(!isWorkoutActive); setCheckedSets({}); setRestTimer(-1); playTickSound(); }} style={styles.actionBtn(isWorkoutActive)}>
                    {isWorkoutActive ? t.finishWorkout : t.startWorkout}
                  </button>
                </div>
                
                <div style={styles.dayTabs}>
                  {Array.from({ length: freq }).map((_, i) => (
                    <button key={i} onClick={() => { setActiveDay(i); playTickSound(); }} style={styles.dayTab(activeDay === i)}>
                      {lang === 'zh' ? `${t.day} 0${i + 1} 天` : `${t.day} 0${i + 1}`}
                    </button>
                  ))}
                </div>

                <div style={styles.workoutList}>
                  {trainingData[activeDay]?.map((ex, i) => (
                    <div key={i} style={{...styles.row, opacity: checkedSets[i] ? 0.4 : 1, transition: '0.3s'}}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                        {isWorkoutActive && (
                          <input type="checkbox" className="custom-checkbox" checked={!!checkedSets[i]} onChange={() => handleSetCheck(i)} />
                        )}
                        <div>
                          <div style={styles.exName}>{ex.name}</div>
                          <div style={styles.exMeta}>{t.ratio}: {ex.intensity}</div>
                        </div>
                      </div>
                      <div style={{textAlign: 'right'}}>
                        <div style={styles.exWeight}>{ex.weight}</div>
                        <div style={styles.exReps}>{ex.reps} {t.reps}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 視圖 2: 飲食計畫 */}
            {view === 'diet' && (
              <div key={`diet-${user.weight}-${user.target}-${lang}`} className="smooth-transition">
                <h1 style={styles.heroTitle}>{lang==='en'?'Fueling':'營養科學'} <span style={{color: '#6B7280', fontWeight: 300}}>{lang==='en'?'Precision.':'精算'}</span></h1>
                
                <div style={styles.macroGrid}>
                  <div style={styles.macroCard}>
                    <label style={styles.label}>{t.energy}</label>
                    <div style={styles.macroVal}>{nutrition.kcal} <small style={{fontSize: '14px', color: '#9CA3AF'}}>{t.kcal}</small></div>
                  </div>
                  <div style={styles.macroCard}>
                    <label style={styles.label}>{t.amino}</label>
                    <div style={styles.macroVal}>{nutrition.p} <small style={{fontSize: '14px', color: '#9CA3AF'}}>{t.protein}</small></div>
                  </div>
                  <div style={styles.macroCard}>
                    <label style={styles.label}>{lang==='en'?'CARBS':'碳水化合物'}</label>
                    <div style={styles.macroVal}>{nutrition.c} <small style={{fontSize: '14px', color: '#9CA3AF'}}>{t.protein}</small></div>
                  </div>
                </div>

                <div style={{display: 'flex', gap: '15px', marginTop: '40px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '15px', overflowX: 'auto'}} className="hide-scrollbar">
                  {t.weekdays.map((dayName, i) => (
                    <button key={i} onClick={() => { setActiveDay(i); playTickSound(); }} style={{...styles.dayTab(activeDay === i), fontSize: '13px', whiteSpace: 'nowrap'}}>
                      {dayName}
                    </button>
                  ))}
                </div>
                
                <div style={{marginTop: '10px'}}>
                  {nutrition.weeklyMeals[activeDay].map((m, i) => (
                    <div key={i} style={{...styles.row, alignItems: 'flex-start', padding: '20px 0'}}>
                      <div style={{width: '140px', color: '#60A5FA', fontWeight: 600, fontSize: '13px', marginTop: '2px', letterSpacing: '0.05em'}}>{m.name}</div>
                      <div style={{flex: 1, paddingLeft: '10px'}}>
                        <div style={{color: '#F3F4F6', fontSize: '15px', fontWeight: 500, marginBottom: '8px'}}>{m.food}</div>
                        <div style={{fontSize: '11px', color: '#9CA3AF', letterSpacing: '0.05em', background: 'rgba(255,255,255,0.05)', display: 'inline-block', padding: '5px 12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.03)'}}>{m.macros}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 視圖 3: 補劑策略 */}
            {view === 'supplements' && (
              <div className="smooth-transition">
                 <h1 style={styles.heroTitle}>{lang==='en'?'Supplements':'科學補劑'} <span style={{color: '#6B7280', fontWeight: 300}}>{lang==='en'?'Protocol.':'策略'}</span></h1>
                 <div style={{marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '20px'}}>
                    <div style={styles.macroCard}>
                      <div style={{color: '#60A5FA', fontWeight: 600, fontSize: '12px', letterSpacing: '0.1em', marginBottom: '10px'}}>{t.preWorkout}</div>
                      <div style={{fontSize: '18px', color: '#F9FAFB', fontWeight: 500}}>{getSupplements().pre}</div>
                    </div>
                    <div style={styles.macroCard}>
                      <div style={{color: '#60A5FA', fontWeight: 600, fontSize: '12px', letterSpacing: '0.1em', marginBottom: '10px'}}>{t.intraWorkout}</div>
                      <div style={{fontSize: '18px', color: '#F9FAFB', fontWeight: 500}}>{getSupplements().intra}</div>
                    </div>
                    <div style={styles.macroCard}>
                      <div style={{color: '#60A5FA', fontWeight: 600, fontSize: '12px', letterSpacing: '0.1em', marginBottom: '10px'}}>{t.postWorkout}</div>
                      <div style={{fontSize: '18px', color: '#F9FAFB', fontWeight: 500}}>{getSupplements().post}</div>
                    </div>
                 </div>
              </div>
            )}

            {/* 視圖 4: 1RM 設定 */}
            {view === 'settings' && (
              <div className="smooth-transition">
                 <h1 style={styles.heroTitle}>{lang==='en'?'Calibration':'參數校正'} <span style={{color: '#6B7280', fontWeight: 300}}>1RM</span></h1>
                 <p style={{color: '#9CA3AF', fontSize: '14px', marginBottom: '30px', lineHeight: 1.6}}>
                   {lang==='zh'?'輸入您的單次極限重量，系統將改用真實 1RM 來精算深蹲、臥推、硬舉的訓練重量，取代原本的體重推算法。':'Input your 1 Rep Max to allow the engine to calculate precise loads for heavy compounds instead of using bodyweight estimations.'}
                 </p>
                 <div style={{display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '400px'}}>
                    <div style={styles.inputBox}>
                      <span style={styles.unitHint}>{t.squatRm}</span>
                      <input type="number" value={oneRM.squat} onChange={e => setOneRM({...oneRM, squat: +e.target.value})} style={styles.input} />
                    </div>
                    <div style={styles.inputBox}>
                      <span style={styles.unitHint}>{t.benchRm}</span>
                      <input type="number" value={oneRM.bench} onChange={e => setOneRM({...oneRM, bench: +e.target.value})} style={styles.input} />
                    </div>
                    <div style={styles.inputBox}>
                      <span style={styles.unitHint}>{t.deadliftRm}</span>
                      <input type="number" value={oneRM.deadlift} onChange={e => setOneRM({...oneRM, deadlift: +e.target.value})} style={styles.input} />
                    </div>
                 </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

// ⚠️ 這裡已經把會導致 StackBlitz 報錯的型別標記 (React.CSSProperties) 拿掉了
const styles: Record<string, any> = {
  main: { minHeight: '100vh', color: '#E5E7EB', padding: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter, -apple-system, sans-serif' },
  container: { width: '100%', maxWidth: '1280px', height: '88vh', borderRadius: '24px', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 10, overflow: 'hidden' },
  nav: { padding: '25px 45px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.06)' },
  logo: { letterSpacing: '0.3em', fontWeight: 700, fontSize: '15px', color: '#F3F4F6', position: 'absolute', left: '50%', transform: 'translateX(-50%)' },
  navLinks: { display: 'flex', gap: '30px', alignItems: 'center' },
  langToggle: { display: 'flex', gap: '10px', padding: '6px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: '20px', fontSize: '11px', fontWeight: 600 },
  
  langBtn: (active: boolean) => ({ color: active ? '#F3F4F6' : '#4B5563', cursor: 'pointer', transition: '0.3s' }),
  
  menuOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)', zIndex: 999, display: 'flex' },
  menuPanel: { width: '300px', height: '100%', background: '#1A1D24', borderRight: '1px solid rgba(255,255,255,0.1)', padding: '50px 40px', display: 'flex', flexDirection: 'column', gap: '25px', animation: 'slideIn 0.3s ease forwards' },
  menuBtn: (active: boolean) => ({ background: 'none', border: 'none', color: active ? '#60A5FA' : '#9CA3AF', fontSize: '14px', fontWeight: active ? 600 : 400, letterSpacing: '0.1em', textAlign: 'left', cursor: 'pointer', transition: '0.2s' }),
  
  floatingTimer: { position: 'fixed', bottom: '40px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(30, 34, 42, 0.9)', backdropFilter: 'blur(10px)', padding: '15px 30px', borderRadius: '50px', border: '1px solid #60A5FA', boxShadow: '0 10px 25px rgba(0,0,0,0.5), 0 0 15px rgba(96,165,250,0.2)', zIndex: 100, textAlign: 'center', animation: 'smoothFade 0.3s ease' },
  
  actionBtn: (active: boolean) => ({ background: active ? 'rgba(239,68,68,0.1)' : 'rgba(96,165,250,0.1)', color: active ? '#EF4444' : '#60A5FA', border: active ? '1px solid rgba(239,68,68,0.3)' : '1px solid rgba(96,165,250,0.3)', padding: '10px 20px', borderRadius: '12px', fontSize: '12px', fontWeight: 600, letterSpacing: '0.05em', cursor: 'pointer', transition: '0.3s' }),

  grid: { display: 'grid', gridTemplateColumns: '320px 1fr', flexGrow: 1, overflow: 'hidden' },
  sidebar: { padding: '35px 45px', borderRight: '1px solid rgba(255,255,255,0.06)', overflowY: 'auto' },
  group: { marginBottom: '25px' },
  label: { fontSize: '10px', color: '#9CA3AF', letterSpacing: '0.1em', display: 'block', marginBottom: '10px', fontWeight: 600 },
  inputBox: { flex: 1, background: 'rgba(0,0,0,0.2)', padding: '10px 15px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.04)', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.1)' },
  unitHint: { fontSize: '10px', color: '#6B7280', display: 'block', marginBottom: '2px' },
  input: { width: '100%', background: 'transparent', border: 'none', color: '#F3F4F6', fontSize: '16px', fontWeight: 600, outline: 'none' },
  freqRow: { display: 'flex', gap: '6px' },
  
  freqBtn: (active: boolean) => ({ flex: 1, padding: '10px 0', background: active ? '#3B82F6' : 'rgba(255,255,255,0.05)', color: active ? '#FFF' : '#9CA3AF', border: active ? 'none' : '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '12px', fontWeight: active ? 600 : 400, cursor: 'pointer', transition: '0.2s', boxShadow: active ? '0 4px 12px rgba(59,130,246,0.3)' : 'none' }),
  
  mainContent: { padding: '45px 70px', overflowY: 'auto' },
  heroTitle: { fontSize: '42px', fontWeight: 700, letterSpacing: '-0.02em', margin: 0, lineHeight: 1.1, color: '#F9FAFB' },
  dayTabs: { display: 'flex', gap: '25px', marginBottom: '25px' },
  
  dayTab: (active: boolean) => ({ background: 'none', border: 'none', borderBottom: active ? '2px solid #60A5FA' : '2px solid transparent', color: active ? '#F3F4F6' : '#6B7280', fontWeight: active ? 600 : 400, fontSize: '13px', padding: '6px 0', cursor: 'pointer', transition: '0.2s' }),
  
  workoutList: { display: 'flex', flexDirection: 'column' },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' },
  exName: { fontSize: '16px', fontWeight: 600, color: '#F3F4F6' },
  exMeta: { fontSize: '11px', color: '#9CA3AF', marginTop: '4px', letterSpacing: '0.05em' },
  exWeight: { fontSize: '18px', fontWeight: 700, color: '#60A5FA' },
  exReps: { fontSize: '12px', color: '#9CA3AF', marginTop: '4px', fontWeight: 500 },
  macroGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' },
  macroCard: { background: 'rgba(0,0,0,0.15)', padding: '25px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.03)', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  macroVal: { fontSize: '38px', fontWeight: 600, marginTop: '10px', color: '#F9FAFB', letterSpacing: '-0.02em' },
};