import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import XiaoZhi from './XiaoZhi';
import DialogBox from './DialogBox';

// ====== 类型定义 ======
type StepType = 'intro' | 'compare' | 'matching' | 'quiz' | 'result';

interface QuizQuestion {
  id: number;
  question: string;
  options: { label: string; correct: boolean }[];
}

// ====== 数据 ======
const SCENES = [
  { id: 'shop', emoji: '🛒', label: '网上购物', appId: 'recommend' },
  { id: 'video', emoji: '🎬', label: '视频App', appId: 'guess' },
  { id: 'email', emoji: '📧', label: '电子邮箱', appId: 'spam' },
  { id: 'car', emoji: '🚗', label: '自动驾驶', appId: 'drive' },
];

const APPS = [
  { id: 'recommend', label: '推荐你可能喜欢的商品' },
  { id: 'guess', label: '猜你喜欢看什么视频' },
  { id: 'spam', label: '自动过滤垃圾邮件' },
  { id: 'drive', label: '识别路上的行人和车辆' },
];

const QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question: '机器学习是人工智能的什么？',
    options: [
      { label: '敌人', correct: false },
      { label: '一个分支', correct: true },
      { label: '游戏', correct: false },
    ],
  },
  {
    id: 2,
    question: '机器学习和传统编程最大的区别是？',
    options: [
      { label: '机器学习更贵', correct: false },
      { label: '机器学习自己从数据找规律', correct: true },
      { label: '机器学习不需要电脑', correct: false },
    ],
  },
  {
    id: 3,
    question: '下面哪个用了机器学习？（多选）',
    options: [
      { label: '计算器', correct: false },
      { label: '抖音推荐视频', correct: true },
      { label: '用计算器算1+1', correct: false },
      { label: '手机相册自动分类照片', correct: true },
    ],
  },
];

// ====== 组件 ======
export default function Level1_1() {
  const [step, setStep] = useState<StepType>('intro');
  const [dialogIdx, setDialogIdx] = useState(0);
  const [showCompareDetail, setShowCompareDetail] = useState<'none' | 'traditional' | 'ml'>('none');
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [selectedScene, setSelectedScene] = useState<string | null>(null);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [shaking, setShaking] = useState(false);
  const [stars, setStars] = useState(0);

  // 开场对话
  const introDialogs = [
    '欢迎来到AI侦探学院！我是你的搭档小智！🤖',
    '在这里，我们要学习一种超级厉害的破案方法——\n机器学习！',
    '机器学习是人工智能的一个分支，\n让计算机能从数据里自己学习规律！',
  ];

  const handleNextDialog = () => {
    if (dialogIdx < introDialogs.length - 1) {
      setDialogIdx(dialogIdx + 1);
    } else {
      setStep('compare');
    }
  };

  // 配对游戏
  const handleSceneClick = (sceneId: string) => {
    setSelectedScene(sceneId);
  };

  const handleAppClick = (appId: string) => {
    if (!selectedScene) return;
    const scene = SCENES.find((s) => s.id === selectedScene);
    if (scene && scene.appId === appId) {
      setMatches({ ...matches, [selectedScene]: appId });
    }
    setSelectedScene(null);
  };

  const allMatched = Object.keys(matches).length === SCENES.length;

  // 测验
  const currentQ = QUIZ[quizIdx];
  const isMultiSelect = currentQ.options.filter((o) => o.correct).length > 1;

  const handleAnswerSelect = (optIndex: number) => {
    if (showFeedback !== 'none') return;

    if (isMultiSelect) {
      const next = selectedAnswers.includes(optIndex)
        ? selectedAnswers.filter((i) => i !== optIndex)
        : [...selectedAnswers, optIndex];
      setSelectedAnswers(next);
    } else {
      setSelectedAnswers([optIndex]);
    }
  };

  const handleConfirmAnswer = () => {
    if (selectedAnswers.length === 0) return;

    const correctIndices = currentQ.options
      .map((o, i) => (o.correct ? i : -1))
      .filter((i) => i !== -1);

    const isCorrect =
      selectedAnswers.length === correctIndices.length &&
      selectedAnswers.every((i) => correctIndices.includes(i));

    if (isCorrect) {
      setShowFeedback('correct');
      setQuizScore(quizScore + 1);
    } else {
      setShowFeedback('wrong');
      setShaking(true);
      setTimeout(() => setShaking(false), 400);
    }

    setTimeout(() => {
      if (quizIdx < QUIZ.length - 1) {
        setQuizIdx(quizIdx + 1);
        setSelectedAnswers([]);
        setShowFeedback('none');
      } else {
        const s = quizScore + (isCorrect ? 1 : 0);
        setStars(s === 3 ? 3 : s === 2 ? 2 : 1);
        setStep('result');
      }
    }, 1500);
  };

  // ====== 渲染 ======
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* 顶部状态栏 */}
      <div className="w-full max-w-3xl flex justify-between items-center mb-4 px-2">
        <span className="text-lg">🏠</span>
        <div className="flex gap-4 text-base">
          <span>💎 0</span>
          <span>⭐ 0</span>
        </div>
        <span className="text-lg">⚙</span>
      </div>

      {/* 主舞台 */}
      <div className="w-full max-w-3xl relative">
        <AnimatePresence mode="wait">
          {/* ====== 开场 ====== */}
          {step === 'intro' && (
            <motion.div
              key="intro"
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* 学院背景 SVG */}
              <div className="w-full h-64 md:h-80 mb-4 relative flex items-center justify-center">
                <svg viewBox="0 0 600 300" className="w-full h-full">
                  {/* 天空 */}
                  <rect x="0" y="0" width="600" height="300" fill="#E8F4FD" rx="20" />
                  {/* 云朵 */}
                  <ellipse cx="100" cy="60" rx="40" ry="20" fill="#FFFFFF" opacity="0.8" />
                  <ellipse cx="130" cy="55" rx="30" ry="18" fill="#FFFFFF" opacity="0.8" />
                  <ellipse cx="500" cy="80" rx="45" ry="22" fill="#FFFFFF" opacity="0.8" />
                  {/* 学院建筑 */}
                  <rect x="200" y="120" width="200" height="120" fill="#7B68EE" rx="8" opacity="0.3" />
                  <rect x="200" y="120" width="200" height="120" fill="none" stroke="#2C2C2C" strokeWidth="2.5" rx="8" />
                  <polygon points="180,120 300,60 420,120" fill="#FFE082" stroke="#2C2C2C" strokeWidth="2.5" />
                  <rect x="250" y="160" width="40" height="40" fill="#FFFFFF" stroke="#2C2C2C" strokeWidth="2" rx="4" />
                  <rect x="310" y="160" width="40" height="40" fill="#FFFFFF" stroke="#2C2C2C" strokeWidth="2" rx="4" />
                  <rect x="280" y="210" width="40" height="30" fill="#4A90D9" stroke="#2C2C2C" strokeWidth="2" rx="4" />
                  {/* 牌子 */}
                  <rect x="220" y="75" width="160" height="30" fill="#FFFFFF" stroke="#2C2C2C" strokeWidth="2" rx="8" />
                  <text x="300" y="95" textAnchor="middle" fontSize="14" fill="#2C2C2C" fontFamily="ZCOOL KuaiLe, sans-serif">
                    AI侦探学院
                  </text>
                  {/* 无人机 */}
                  <ellipse cx="480" cy="50" rx="15" ry="6" fill="#C0C0C0" stroke="#2C2C2C" strokeWidth="1.5" />
                  <line x1="465" y1="50" x2="455" y2="45" stroke="#2C2C2C" strokeWidth="1.5" />
                  <line x1="495" y1="50" x2="505" y2="45" stroke="#2C2C2C" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="w-full">
                <DialogBox
                  text={introDialogs[dialogIdx]}
                  speaker="小智"
                  onNext={handleNextDialog}
                />
              </div>

              <div className="mt-4">
                <XiaoZhi mood="happy" size={100} />
              </div>
            </motion.div>
          )}

          {/* ====== 对比 ====== */}
          {step === 'compare' && (
            <motion.div
              key="compare"
              className="flex flex-col items-center"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-sketch-ink mb-6">
                传统编程 vs 机器学习
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-6">
                {/* 传统编程 */}
                <motion.button
                  className={`sketch-card p-5 text-left ${showCompareDetail === 'traditional' ? 'sketch-selected' : ''}`}
                  onClick={() => setShowCompareDetail(showCompareDetail === 'traditional' ? 'none' : 'traditional')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-3xl mb-2">📜</div>
                  <h3 className="text-xl font-bold mb-2">传统编程</h3>
                  <p className="text-sketch-pencil">
                    {showCompareDetail === 'traditional'
                      ? '程序员要写清楚每一步规则。比如识别苹果：写"圆形"+"红色"+"有柄"...但遇到青苹果、黄苹果就认不出了！'
                      : '点击看看传统编程是怎么工作的 →'}
                  </p>
                  {showCompareDetail === 'traditional' && (
                    <motion.div
                      className="mt-3 p-3 bg-red-50 rounded-sketch-sm border-2 border-red-200"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                    >
                      <p className="text-sm text-red-700">❌ 规则太多写不完，遇到新情况就失效！</p>
                    </motion.div>
                  )}
                </motion.button>

                {/* 机器学习 */}
                <motion.button
                  className={`sketch-card p-5 text-left ${showCompareDetail === 'ml' ? 'sketch-selected' : ''}`}
                  onClick={() => setShowCompareDetail(showCompareDetail === 'ml' ? 'none' : 'ml')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-3xl mb-2">🧠</div>
                  <h3 className="text-xl font-bold mb-2">机器学习</h3>
                  <p className="text-sketch-pencil">
                    {showCompareDetail === 'ml'
                      ? '给计算机看成千上万张苹果照片，告诉它"这是苹果"。计算机自己找规律：原来是这种形状、颜色、纹理...'
                      : '点击看看机器学习是怎么工作的 →'}
                  </p>
                  {showCompareDetail === 'ml' && (
                    <motion.div
                      className="mt-3 p-3 bg-green-50 rounded-sketch-sm border-2 border-green-200"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                    >
                      <p className="text-sm text-green-700">✅ 自己找规律，遇到新品种也能适应！</p>
                    </motion.div>
                  )}
                </motion.button>
              </div>

              <motion.button
                className="sketch-btn px-8 py-3 text-lg"
                onClick={() => setStep('matching')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                我已经明白了，开始游戏！🎮
              </motion.button>
            </motion.div>
          )}

          {/* ====== 配对游戏 ====== */}
          {step === 'matching' && (
            <motion.div
              key="matching"
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-sketch-ink mb-2">
                生活中的机器学习 🔍
              </h2>
              <p className="text-sketch-pencil mb-6 text-center">
                把左边的场景和右边的应用连起来！
              </p>

              <div className="grid grid-cols-2 gap-6 md:gap-12 w-full">
                {/* 场景 */}
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg font-bold text-center mb-2">场景</h3>
                  {SCENES.map((scene) => {
                    const isMatched = matches[scene.id];
                    const isSelected = selectedScene === scene.id;
                    return (
                      <motion.button
                        key={scene.id}
                        className={`sketch-card p-4 text-center transition-all ${
                          isMatched
                            ? 'bg-green-50 border-green-400 opacity-50'
                            : isSelected
                            ? 'sketch-selected'
                            : ''
                        }`}
                        onClick={() => !isMatched && handleSceneClick(scene.id)}
                        whileHover={!isMatched ? { scale: 1.03 } : {}}
                        whileTap={!isMatched ? { scale: 0.97 } : {}}
                      >
                        <div className="text-3xl mb-1">{scene.emoji}</div>
                        <div className="font-bold">{scene.label}</div>
                        {isMatched && (
                          <motion.div
                            className="text-green-600 text-sm mt-1"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                          >
                            ✅ 已完成
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* 应用 */}
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg font-bold text-center mb-2">应用</h3>
                  {APPS.map((app) => {
                    const isMatched = Object.values(matches).includes(app.id);
                    return (
                      <motion.button
                        key={app.id}
                        className={`sketch-card p-4 text-center ${
                          isMatched ? 'bg-green-50 border-green-400 opacity-50' : ''
                        } ${!selectedScene || isMatched ? 'cursor-default' : 'cursor-pointer'}`}
                        onClick={() => !isMatched && handleAppClick(app.id)}
                        whileHover={!isMatched && selectedScene ? { scale: 1.03 } : {}}
                        whileTap={!isMatched && selectedScene ? { scale: 0.97 } : {}}
                      >
                        <div className="text-sm md:text-base font-bold leading-snug">
                          {app.label}
                        </div>
                        {isMatched && (
                          <motion.div
                            className="text-green-600 text-sm mt-1"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                          >
                            ✅
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* 提示 */}
              <AnimatePresence>
                {selectedScene && (
                  <motion.p
                    className="mt-4 text-detective-purple font-bold"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    现在点击右边的应用进行配对！
                  </motion.p>
                )}
              </AnimatePresence>

              {/* 完成提示 */}
              <AnimatePresence>
                {allMatched && (
                  <motion.div
                    className="mt-6 text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <p className="text-xl font-bold text-green-600 mb-3">
                      🎉 太棒了！全部配对成功！
                    </p>
                    <motion.button
                      className="sketch-btn px-8 py-3 text-lg"
                      onClick={() => setStep('quiz')}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      来做小测验！✏️
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ====== 测验 ====== */}
          {step === 'quiz' && (
            <motion.div
              key="quiz"
              className={`flex flex-col items-center w-full ${shaking ? 'shake' : ''}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="w-full flex justify-between items-center mb-4">
                <span className="text-sketch-pencil">
                  题目 {quizIdx + 1} / {QUIZ.length}
                </span>
                <div className="flex gap-1">
                  {QUIZ.map((_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-full border-2 border-sketch-ink ${
                        i < quizIdx ? 'bg-green-400' : i === quizIdx ? 'bg-detective-purple' : 'bg-white'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="sketch-card p-5 md:p-6 w-full mb-4">
                <h3 className="text-lg md:text-xl font-bold mb-4">
                  {currentQ.question}
                  {isMultiSelect && (
                    <span className="text-sm font-normal text-sketch-pencil ml-2">
                      （多选）
                    </span>
                  )}
                </h3>

                <div className="flex flex-col gap-3">
                  {currentQ.options.map((opt, i) => {
                    const isSelected = selectedAnswers.includes(i);
                    let btnClass = 'sketch-card p-3 text-left w-full ';
                    if (showFeedback !== 'none') {
                      if (opt.correct) {
                        btnClass += 'bg-green-100 border-green-500 ';
                      } else if (isSelected && !opt.correct) {
                        btnClass += 'bg-red-100 border-red-400 ';
                      }
                    } else if (isSelected) {
                      btnClass += 'sketch-selected ';
                    }

                    return (
                      <motion.button
                        key={i}
                        className={btnClass}
                        onClick={() => handleAnswerSelect(i)}
                        whileHover={showFeedback === 'none' ? { scale: 1.01 } : {}}
                        whileTap={showFeedback === 'none' ? { scale: 0.99 } : {}}
                        disabled={showFeedback !== 'none'}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-6 h-6 border-2 border-sketch-ink flex items-center justify-center ${
                              isMultiSelect ? 'rounded-sketch-sm' : 'rounded-full'
                            } ${isSelected ? 'bg-detective-purple border-detective-purple' : 'bg-white'}`}
                          >
                            {isSelected && (
                              <motion.span
                                className="text-white text-sm"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                              >
                                ✓
                              </motion.span>
                            )}
                          </div>
                          <span className="text-base">{opt.label}</span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* 反馈 */}
                <AnimatePresence>
                  {showFeedback !== 'none' && (
                    <motion.div
                      className={`mt-4 p-3 rounded-sketch-sm border-2 text-center font-bold ${
                        showFeedback === 'correct'
                          ? 'bg-green-50 border-green-400 text-green-700'
                          : 'bg-red-50 border-red-300 text-red-600'
                      }`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {showFeedback === 'correct'
                        ? '🎉 答对了！你真聪明！'
                        : '😅 不对哦，再想想看~'}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 确认按钮 */}
              {showFeedback === 'none' && (
                <motion.button
                  className="sketch-btn px-8 py-3 text-lg"
                  onClick={handleConfirmAnswer}
                  disabled={selectedAnswers.length === 0}
                  style={{ opacity: selectedAnswers.length === 0 ? 0.5 : 1 }}
                  whileHover={selectedAnswers.length > 0 ? { scale: 1.05 } : {}}
                  whileTap={selectedAnswers.length > 0 ? { scale: 0.95 } : {}}
                >
                  确认答案 ✓
                </motion.button>
              )}
            </motion.div>
          )}

          {/* ====== 结算 ====== */}
          {step === 'result' && (
            <motion.div
              key="result"
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 15 }}
            >
              <h2 className="text-3xl font-bold text-sketch-ink mb-4">
                🎉 第一章完成！
              </h2>

              <div className="flex gap-2 mb-4">
                {[1, 2, 3].map((s) => (
                  <motion.span
                    key={s}
                    className="text-4xl"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: s * 0.2, type: 'spring' }}
                  >
                    {s <= stars ? '⭐' : '☆'}
                  </motion.span>
                ))}
              </div>

              <div className="sketch-card p-5 w-full max-w-md mb-4">
                <p className="text-lg mb-2">
                  获得积分：<span className="text-detective-purple font-bold">+{30 + quizScore * 10}</span>
                </p>
                <p className="text-sketch-pencil">
                  答对 {quizScore} / {QUIZ.length} 题
                </p>
              </div>

              <motion.div
                className="sketch-card bg-yellow-50 border-yellow-400 p-4 mb-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <div className="text-3xl mb-2">🏅</div>
                <div className="font-bold text-yellow-700">初出茅庐</div>
                <div className="text-sm text-yellow-600">完成第一个关卡</div>
              </motion.div>

              <div className="flex gap-3">
                <motion.button
                  className="sketch-btn-secondary sketch-btn px-6 py-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.reload()}
                >
                  重玩本章 🔄
                </motion.button>
                <motion.button
                  className="sketch-btn px-6 py-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  继续冒险 →
                </motion.button>
              </div>

              <div className="mt-6">
                <XiaoZhi mood="happy" size={80} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 底部小智 */}
      {step !== 'intro' && step !== 'result' && (
        <div className="fixed bottom-4 left-4 z-10">
          <XiaoZhi mood={showFeedback === 'wrong' ? 'sad' : 'happy'} size={80} />
        </div>
      )}
    </div>
  );
}
