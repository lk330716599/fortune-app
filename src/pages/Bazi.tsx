import { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { fortuneTell } from '../utils/ai';
import { BAZI_PROMPT } from '../utils/prompts';

export default function Bazi() {
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [hour, setHour] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const dateStr = `${year}年${month}月${day}日 ${hour}时`;
    const input = `出生时间：${dateStr}，性别：${gender === 'male' ? '男' : '女'}`;

    const { content, error: err } = await fortuneTell(BAZI_PROMPT, input);

    setLoading(false);
    if (err) {
      setError(err);
    } else {
      setResult(content);
    }
  };

  return (
    <Layout title="八字算命">
      <form onSubmit={handleSubmit} className="space-y-4">
        <p className="text-sm text-red-primary/60 mb-4">
          请输入您的出生信息，AI 将为您排出八字、分析命运格局
        </p>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-red-primary/70 mb-1">出生年</label>
            <input
              type="number"
              placeholder="如 1990"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="input-fortune"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-red-primary/70 mb-1">出生月</label>
            <input
              type="number"
              placeholder="1-12"
              min={1}
              max={12}
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="input-fortune"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-red-primary/70 mb-1">出生日</label>
            <input
              type="number"
              placeholder="1-31"
              min={1}
              max={31}
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="input-fortune"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-red-primary/70 mb-1">出生时辰</label>
            <select
              value={hour}
              onChange={(e) => setHour(e.target.value)}
              className="input-fortune"
              required
            >
              <option value="">选择时辰</option>
              {[
                { value: '23', label: '子时 (23:00-00:59)' },
                { value: '1', label: '丑时 (01:00-02:59)' },
                { value: '3', label: '寅时 (03:00-04:59)' },
                { value: '5', label: '卯时 (05:00-06:59)' },
                { value: '7', label: '辰时 (07:00-08:59)' },
                { value: '9', label: '巳时 (09:00-10:59)' },
                { value: '11', label: '午时 (11:00-12:59)' },
                { value: '13', label: '未时 (13:00-14:59)' },
                { value: '15', label: '申时 (15:00-16:59)' },
                { value: '17', label: '酉时 (17:00-18:59)' },
                { value: '19', label: '戌时 (19:00-20:59)' },
                { value: '21', label: '亥时 (21:00-22:59)' },
              ].map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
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
          批八字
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
                      : line.startsWith('年柱') || line.startsWith('月柱') || line.startsWith('日柱') || line.startsWith('时柱')
                        ? 'text-red-primary font-title text-center inline-block mx-2'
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
