import React, { Fragment, forwardRef, useRef, useImperativeHandle } from 'react';
import { 
  ArrowRight,
  BookOpen, 
  MessageCircle, 
  Lightbulb, 
  Layers, 
  Zap, 
  HelpCircle, 
  ChevronRight,
  ClipboardCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

// 莫兰迪色配置
const morandi = {
  bg: '#F5F5F3',
  pink: '#F8EDE3',
  blue: '#DFE8EB',
  green: '#E4EAD3',
  gray: '#94A3B8',
  accent: '#EAB308',
  text: '#4A5568'
};

const Preview = forwardRef(({ data }, ref) => {
  // 为每个卡片创建 ref
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);
  const card4Ref = useRef(null);
  const card5Ref = useRef(null);
  const containerRef = useRef(null);

  // 暴露 ref 给父组件
  useImperativeHandle(ref, () => ({
    getCardRefs: () => ({
      card1: card1Ref.current,
      card2: card2Ref.current,
      card3: card3Ref.current,
      card4: card4Ref.current,
      card5: card5Ref.current,
    }),
    getContainer: () => containerRef.current
  }));
  // 辅助函数：尝试对英文范文中的关键词进行高亮处理
  const highlightText = (text) => {
    const highlights = ["tidy", "minimalist", "focused and relaxed", "organized environment", "keep distractions away"];
    let parts = [text];
    
    highlights.forEach(word => {
      const newParts = [];
      parts.forEach(part => {
        if (typeof part === 'string') {
          const splitPart = part.split(new RegExp(`(${word})`, 'gi'));
          newParts.push(...splitPart);
        } else {
          newParts.push(part);
        }
      });
      parts = newParts;
    });

    return parts.map((part, i) => 
      highlights.some(h => h.toLowerCase() === part.toLowerCase()) ? 
      <span key={i} className="bg-yellow-200 px-1 rounded mx-0.5 font-medium">{part}</span> : part
    );
  };

  return (
    <div ref={containerRef} className="min-h-screen p-3 font-sans selection:bg-rose-200" style={{ backgroundColor: morandi.bg }}>
      <div className="max-w-md mx-auto space-y-4">
        
        {/* Header Section */}
        <header className="flex items-center space-x-2 border-b border-gray-200 pb-3">
          <div className="bg-indigo-400 p-1.5 rounded-lg shadow-sm">
            <BookOpen className="text-white w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold text-gray-700">MeanIt口语实验室 <span className="text-xs font-normal text-gray-400 ml-1">Topic Analysis</span></h1>
        </header>

        {/* Question Card - Part 1: Question + Logic + Sentence Skeleton */}
        <section ref={card1Ref} className="bg-white rounded-2xl shadow-sm overflow-hidden border border-rose-100">
          <div className="bg-rose-50 p-4 border-b border-rose-100">
            <div className="flex items-center space-x-1.5 text-rose-500 mb-1.5">
              <HelpCircle size={16} />
              <span className="font-bold uppercase tracking-wider text-xs">Question</span>
            </div>
            <h2 className="text-lg font-bold text-gray-800 mb-1">{data.question_english}</h2>
            <p className="text-gray-500 text-sm">{data.question_chinese}</p>
          </div>

          <div className="p-4 space-y-6">
            {/* Logic Skeleton */}
            <div>
              <div className="flex items-center space-x-1.5 text-blue-500 mb-3">
                <Layers size={16} />
                <h3 className="font-bold text-sm">答题逻辑骨架 (Logic Skeleton)</h3>
              </div>
              <div className="flex flex-wrap items-center gap-y-3">
                {data.logic_skeleton.map((item, index) => (
                  <Fragment key={index}>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-700 font-medium text-xs">{item}</span>
                    </div>
                    {index < data.logic_skeleton.length - 1 && (
                      <div className="px-1.5 text-blue-300">
                        <ArrowRight size={16} className="animate-pulse" />
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>
            </div>

            {/* Sentence Skeleton */}
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100/50">
              <div className="flex items-center space-x-1.5 text-blue-600 mb-3">
                <Zap size={16} />
                <h3 className="font-bold text-sm">万能句式 (Useful Patterns)</h3>
              </div>
              <ul className="space-y-2">
                {data.sentence_skeleton.map((item, index) => (
                  <li key={index} className="flex items-start space-x-2 text-gray-700 bg-white/60 p-2 rounded-lg border border-white">
                    <ChevronRight size={14} className="mt-0.5 text-blue-400 flex-shrink-0" />
                    <code className="text-xs font-mono">{item}</code>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Question Card - Part 2: Example Answer */}
        <section ref={card2Ref} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center space-x-1.5 text-rose-500">
            <MessageCircle size={16} />
            <h3 className="font-bold text-sm">高分范文 (Sample Answer)</h3>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-rose-50/30 rounded-xl border border-rose-100 leading-relaxed text-gray-700 italic text-sm">
              {highlightText(data.example_answer_english)}
            </div>
            <div className="p-3 bg-gray-50 rounded-lg text-xs text-gray-500 leading-relaxed">
              <span className="font-bold text-gray-400 mr-1">[中文翻译]:</span>
              {data.example_answer_chinese}
            </div>
          </div>
        </section>

        {/* Vocabulary & Expansion Section */}
        <div className="space-y-4">
          {/* Vocabulary */}
          <section ref={card3Ref} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-4">
            <div className="flex items-center space-x-1.5 text-emerald-500">
              <Sparkles size={16} />
              <h3 className="font-bold text-sm">词汇加油站 (Vocabulary)</h3>
            </div>
            
            <div className="space-y-3">
              <div>
                <p className="text-xs font-bold text-gray-400 mb-1.5 uppercase">Adjectives</p>
                <div className="flex flex-wrap gap-1.5">
                  {data.vocabulary_suggestions.adjectives?.map(v => (
                    <span key={v} className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-xs font-medium border border-emerald-100">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 mb-1.5 uppercase">Verb Phrases</p>
                <div className="flex flex-wrap gap-1.5">
                  {data.vocabulary_suggestions.verbs_phrases?.map(v => (
                    <span key={v} className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-medium border border-indigo-100">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 mb-1.5 uppercase">Connectors</p>
                <div className="flex flex-wrap gap-1.5">
                  {data.vocabulary_suggestions.connectors?.map(v => (
                    <span key={v} className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded-full text-xs font-medium border border-amber-100">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Extended Questions */}
          <section ref={card4Ref} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-1.5 text-gray-500 mb-3">
              <ClipboardCheck size={16} />
              <h3 className="font-bold text-sm">延伸提问</h3>
            </div>
            <ul className="space-y-2">
              {data.extended_questions?.map((q, i) => (
                <li key={i} className="text-xs text-gray-600 pb-1.5 border-b border-gray-50 last:border-0 hover:text-blue-500 transition-colors cursor-default">
                  • {q}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Speaking Tips Footer */}
        <footer ref={card5Ref} className="bg-yellow-50 rounded-2xl p-4 border border-yellow-100">
          <div className="flex items-center space-x-1.5 text-yellow-600 mb-4">
            <Lightbulb size={18} />
            <h2 className="text-base font-bold italic">口语技巧 (Speaking Tips)</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="text-yellow-500 mt-0.5 flex-shrink-0 w-4 h-4" />
              <div>
                <p className="font-bold text-gray-700 text-sm">使用复合句</p>
                <p className="text-xs text-gray-500">多用 which, because, since 连接观点。</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="text-yellow-500 mt-0.5 flex-shrink-0 w-4 h-4" />
              <div>
                <p className="font-bold text-gray-700 text-sm">描述细节</p>
                <p className="text-xs text-gray-500">尝试描述事物的颜色、材质、风格或情绪。</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="text-yellow-500 mt-0.5 flex-shrink-0 w-4 h-4" />
              <div>
                <p className="font-bold text-gray-700 text-sm">控制时长</p>
                <p className="text-xs text-gray-500">Part 1 建议在 30s-1min，Part 2 建议 1-2min。</p>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
});

export default Preview;
