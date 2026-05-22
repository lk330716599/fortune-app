import { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { fortuneTell } from '../utils/ai';
import { NAME_TEST_PROMPT } from '../utils/prompts';

export default function NameTest() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const input = `姓名：${lastName}${firstName}，性别：${gender === 'male' ? '男' : '女'}`;

    const { content, error: err } = await fortuneTell(NAME_TEST_PROMPT, input);

    setLoading(false);
    if (err) {
      setError(err);
    } else {
      setResult(content);
    }
  };

  return (
    <Layout title="姓名测试">
      <form onSubmit={handleSubmit} className="space-y-4">
        <p className="text-sm text-red-primary/60 mb-4">
          输入您的姓名，AI 将从五格数理、字义等角度为您解读名字的奥秘
        </p>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-red-primary/70 mb-1">姓</label>
            <input
              type="text"
              placeholder="如：张"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="input-fortune"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-red-primary/70 mb-1">名</label>
            <input
              type="text"
              placeholder="如：三"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="input-fortune"
              required
            />
          </div>
        </div>

        {/* 性别选择 */}
        <div>
          <label className="block text-sm text-red-primary/70 mb-2">性别</label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setGender('male')}
              className={`flex-1 py-2 rounded-lg border-2 transition-all ${
                gender === 'male'
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-red-primary/20 text-red-primary/60 hover:border-red-primary/40'
              }`}
            >
              男
            </button>
            <button
              type="button"
              onClick={() => setGender('female')}
              className={`flex-1 py-2 rounded-lg border-2 transition-all ${
                gender === 'female'
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-red-primary/20 text-red-primary/60 hover:border-red-primary/40'
              }`}
            >
              女
            </button>
          </div>
        </div>

        <button type="submit" className="btn-fortune w-full" disabled={loading}>
          开始测算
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
                      : line.startsWith('总分')
                        ? 'text-red-primary font-title text-lg text-center my-3'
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
