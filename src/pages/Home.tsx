import Layout from '../components/Layout';
import FortuneCard from '../components/FortuneCard';
import { ScrollText, Sparkles, Stars, User, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    title: '灵签占卜',
    description: '抽取灵签，AI 为您解签答疑，指点迷津',
    icon: ScrollText,
    to: '/draw-lot',
    gradient: 'from-red-primary to-red-dark',
  },
  {
    title: '八字算命',
    description: '输入生辰八字，AI 大师为您批命论运',
    icon: Sparkles,
    to: '/bazi',
    gradient: 'from-red-dark to-amber-900',
  },
  {
    title: '塔罗占卜',
    description: '三牌阵占卜，探寻过去现在未来',
    icon: Stars,
    to: '/tarot',
    gradient: 'from-purple-900 to-red-dark',
  },
  {
    title: '姓名测试',
    description: 'AI 分析姓名五行数理，解读名字奥秘',
    icon: User,
    to: '/name-test',
    gradient: 'from-amber-800 to-red-primary',
  },
  {
    title: '周公解梦',
    description: '解析梦境寓意，传统与现代心理学结合',
    icon: Moon,
    to: '/dream',
    gradient: 'from-indigo-900 to-red-dark',
  },
];

export default function Home() {
  return (
    <Layout showBack={false}>
      {/* 标题区 */}
      <motion.div
        className="text-center py-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* 装饰线 */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold" />
          <div className="w-2 h-2 rotate-45 bg-gold" />
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold" />
        </div>

        {/* 标题 */}
        <h1 className="font-title text-4xl md:text-5xl text-red-primary mb-2 tracking-wider">
          神机妙算
        </h1>
        <p className="font-title text-lg text-gold mb-1">AI 智能命理</p>

        {/* 装饰线 */}
        <div className="flex items-center justify-center gap-3 mt-4">
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold" />
          <div className="w-2 h-2 rotate-45 bg-gold" />
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold" />
        </div>

        <p className="mt-4 text-sm text-red-primary/50 font-body">
          传统文化 &times; 人工智能
        </p>
      </motion.div>

      {/* 功能卡片网格 */}
      <div className="space-y-4 mt-4">
        {features.map((feature, index) => (
          <motion.div
            key={feature.to}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <FortuneCard {...feature} />
          </motion.div>
        ))}
      </div>
    </Layout>
  );
}
