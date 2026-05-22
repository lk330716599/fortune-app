import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Stars } from 'lucide-react';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { fortuneTell } from '../utils/ai';
import { TAROT_PROMPT } from '../utils/prompts';

const TAROT_CARDS = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  symbol: ['🃏', '🌙', '☀️', '⭐', '🔥', '💧', '🌿', '🌪️', '👑', '🔮'][i],
}));

export default function Tarot() {
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shuffling, setShuffling] = useState(false);

  const handleCardClick = async (id: number) => {
    if (selectedCards.length >= 3 || flipped.includes(id) || loading) return;

    setFlipped((prev) => [...prev, id]);

    if (!selectedCards.includes(id)) {
      const newSelected = [...selectedCards, id];
      setSelectedCards(newSelected);

      // 选完 3 张后调用 AI
      if (newSelected.length === 3) {
        setLoading(true);
        setError(null);

        const { content, error: err } = await fortuneTell(
          TAROT_PROMPT,
          '请为我占卜近期运势。'
        );

        setLoading(false);
        if (err) {
          setError(err);
        } else {
          setResult(content);
        }
      }
    }
  };

  const handleShuffle = () => {
    setShuffling(true);
    setSelectedCards([]);
    setFlipped([]);
    setResult(null);
    setError(null);

    setTimeout(() => {
      setShuffling(false);
    }, 1500);
  };

  if (shuffling) {
    return (
      <Layout title="塔罗占卜">
        <div className="flex flex-col items-center justify-center py-20">
          <motion.div
            className="flex gap-2"
            animate={{ x: [0, 50, -50, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {['🃏', '🔮', '⭐', '🌙', '☀️'].map((s, i) => (
              <motion.span
                key={i}
                className="text-4xl"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
              >
                {s}
              </motion.span>
            ))}
          </motion.div>
          <p className="mt-6 font-title text-gold animate-pulse">洗牌中...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="塔罗占卜">
      <div className="space-y-6">
        <p className="text-sm text-red-primary/60">
          {selectedCards.length === 0
            ? '请从下方选择 3 张牌，分别代表过去、现在、未来'
            : selectedCards.length === 1
              ? '已选 1 张，再选 2 张'
              : selectedCards.length === 2
                ? '已选 2 张，再选 1 张'
                : '占卜中...'}
        </p>

        {/* 牌阵 - 过去现在未来 */}
        <div className="flex justify-center gap-4">
          {[0, 1, 2].map((pos) => (
            <div key={pos} className="text-center">
              <div className="text-xs text-red-primary/50 mb-2">
                {['过去', '现在', '未来'][pos]}
              </div>
              <div
                onClick={() => handleCardClick(pos)}
                className={`w-20 h-28 rounded-xl cursor-pointer transition-all duration-500 relative ${
                  flipped.includes(pos)
                    ? 'bg-gradient-to-br from-gold/20 to-red-primary/20 border-2 border-gold'
                    : selectedCards.length < 3
                      ? 'bg-gradient-to-br from-red-primary to-red-dark border-2 border-gold/30 hover:border-gold hover:shadow-lg hover:shadow-gold/20'
                      : 'bg-red-primary/10 border-2 border-red-primary/10'
                }`}
              >
                <AnimatePresence>
                  {flipped.includes(pos) ? (
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ rotateY: 180, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <span className="text-3xl">{TAROT_CARDS[pos].symbol}</span>
                    </motion.div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Stars className="w-6 h-6 text-gold-light/60" />
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>

        {/* 洗牌按钮 */}
        <div className="text-center">
          <button
            onClick={handleShuffle}
            className="btn-fortune"
            disabled={loading}
          >
            🔄 重新洗牌
          </button>
        </div>

        {/* 加载 */}
        {loading && <LoadingSpinner />}

        {/* 错误 */}
        {error && (
          <div className="card-fortune border-red-primary/30 text-center">
            <p className="text-red-primary">{error}</p>
          </div>
        )}

        {/* 结果 */}
        <AnimatePresence>
          {result && (
            <motion.div
              className="card-fortune"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="prose prose-sm max-w-none">
                {result.split('\n').map((line, i) => {
                  const isHeader = line.startsWith('【');
                  const isCardName = /^【(过去|现在|未来)】/.test(line);
                  return (
                    <p
                      key={i}
                      className={
                        isCardName
                          ? 'text-gold font-title text-base mt-4 mb-1'
                          : isHeader
                            ? 'text-red-primary font-title text-base mt-3 mb-1'
                            : line.includes('牌面描述') || line.includes('解读')
                              ? 'text-red-dark/70 text-sm ml-2'
                              : 'text-red-dark/80 text-sm leading-relaxed'
                      }
                    >
                      {line || ' '}
                    </p>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
