import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollText, RotateCcw } from 'lucide-react';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { fortuneTell } from '../utils/ai';
import { DRAW_LOT_PROMPT } from '../utils/prompts';

export default function DrawLot() {
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);

  const handleDraw = async () => {
    setShaking(true);
    setError(null);
    setResult(null);

    // 摇签动画持续 2 秒
    setTimeout(async () => {
      setShaking(false);
      setLoading(true);

      const { content, error: err } = await fortuneTell(
        DRAW_LOT_PROMPT,
        '我最近运势如何？请为我指点迷津。'
      );

      setLoading(false);
      if (err) {
        setError(err);
      } else {
        setResult(content);
      }
    }, 2000);
  };

  return (
    <Layout title="灵签占卜">
      <div className="space-y-6">
        {/* 签筒 */}
        <div className="flex flex-col items-center py-8">
          <motion.div
            className="relative w-32 h-44 cursor-pointer select-none"
            onClick={handleDraw}
            animate={shaking ? { rotate: [0, 5, -5, 5, 0] } : {}}
            transition={shaking ? { duration: 0.5, repeat: Infinity } : {}}
          >
            {/* 签筒 */}
            <div className="absolute bottom-0 w-full h-36 bg-gradient-to-b from-red-primary to-red-dark rounded-t-full rounded-b-lg shadow-xl">
              <div className="absolute inset-x-2 top-4 h-0.5 bg-gold/30" />
              <div className="absolute inset-x-2 top-8 h-0.5 bg-gold/20" />
              <div className="absolute inset-x-2 top-12 h-0.5 bg-gold/10" />

              {/* 签文装饰 */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                <ScrollText className="w-8 h-8 text-gold-light opacity-60" />
              </div>
            </div>

            {/* 签底 */}
            <div className="absolute -bottom-1 w-full h-3 bg-red-dark rounded-b-lg" />

            {/* 签 */}
            <AnimatePresence>
              {!result && !loading && (
                <motion.div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 w-1.5 h-16 bg-gold rounded-full origin-bottom"
                  animate={shaking ? { y: [0, -3, 0] } : {}}
                  transition={shaking ? { duration: 0.3, repeat: Infinity } : {}}
                />
              )}
            </AnimatePresence>
          </motion.div>

          <p className="mt-4 text-sm text-red-primary/60 font-body">
            {result
              ? '点击签筒重新求签'
              : loading
                ? '正在解签中...'
                : '点击签筒摇一签'}
          </p>
        </div>

        {/* 摇签按钮 */}
        {!loading && !result && (
          <div className="text-center">
            <button
              onClick={handleDraw}
              className="btn-fortune"
              disabled={shaking}
            >
              <RotateCcw className="w-4 h-4 inline mr-2" />
              摇签
            </button>
          </div>
        )}

        {/* 加载中 */}
        {loading && <LoadingSpinner />}

        {/* 错误提示 */}
        {error && (
          <div className="card-fortune border-red-primary/30 text-center">
            <p className="text-red-primary">{error}</p>
          </div>
        )}

        {/* 结果展示 */}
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
                  const isPoem = line.includes('签诗') || (line.length <= 20 && line.trim() && !line.startsWith('【') && !line.startsWith('⚠') && !line.startsWith('吉凶'));
                  return (
                    <p
                      key={i}
                      className={
                        isHeader
                          ? 'text-gold font-title text-base mt-3 mb-1'
                          : isPoem
                            ? 'text-red-primary font-title italic text-center my-2 leading-relaxed'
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
