import { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { fortuneTell } from '../utils/ai';
import { DREAM_PROMPT } from '../utils/prompts';

export default function Dream() {
  const [keywords, setKeywords] = useState('');
  const [detail, setDetail] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const input = `梦境关键词：${keywords}\n梦境详情：${detail || '无详细描述'}`;

    const { content, error: err } = await fortuneTell(DREAM_PROMPT, input);

    setLoading(false);
    if (err) {
      setError(err);
    } else {
      setResult(content);
    }
  };

  return (
    <Layout title="周公解梦">
      <form onSubmit={handleSubmit} className="space-y-4">
        <p className="text-sm text-red-primary/60 mb-4">
          描述您的梦境，AI 将结合传统《周公解梦》与现代心理学为您解析
        </p>

        <div>
          <label className="block text-sm text-red-primary/70 mb-1">
            梦境关键词
          </label>
          <input
            type="text"
            placeholder="如：蛇、水、飞翔、坠落..."
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            className="input-fortune"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-red-primary/70 mb-1">
            梦境详情 <span className="text-red-primary/40">（选填）</span>
          </label>
          <textarea
            placeholder="请详细描述您的梦境..."
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            className="input-fortune min-h-[120px] resize-none"
            rows={4}
          />
        </div>

        <button type="submit" className="btn-fortune w-full" disabled={loading}>
          解梦
        </button>
      </form>

      {loading && <LoadingSpinner />}

      {error && (
        <div className="card-fortune mt-6 border-red-primary/30 text-center">
          <p className="text-red-primary">{error}</p>
        </div>
      )}

      {result && (
        <motion.div
          className="card-fortune mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="prose prose-sm max-w-none">
            {result.split('\n').map((line, i) => {
              const isHeader = line.startsWith('【');
              return (
                <p
                  key={i}
                  className={
                    isHeader
                      ? 'text-gold font-title text-base mt-3 mb-1'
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
    </Layout>
  );
}
