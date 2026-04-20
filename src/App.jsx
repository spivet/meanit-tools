import React, { useState, useRef } from 'react';
import { Download } from 'lucide-react';
import { toPng } from 'html-to-image';
import Preview from './components/Preview';
import Edit from './components/Edit';

// 初始数据
const initialData = {
  "question_english": "Can you describe your desk?",
  "question_chinese": "你能描述一下你的书桌吗？",
  "logic_skeleton": [
    "桌面状态",
    "核心物品与方位",
    "使用场景",
    "个人感受与原因"
  ],
  "sentence_skeleton": [
    "My desk is currently... (status: messy/tidy/organized/cluttered)",
    "On the left, there is a... , while on the right, there is a...",
    "I usually use my desk for..., which makes me feel... because..."
  ],
  "example_answer_english": "My desk is currently tidy, with a minimalist design that makes the space feel calm. On the left, there's a small, white lamp and a few notebooks neatly stacked, while on the right, my laptop sits beside a cup filled with colorful pens. I usually spend my evenings here doing homework or reading. Sitting at this desk makes me feel both focused and relaxed because the organized environment helps me think clearly and keeps distractions away.",
  "example_answer_chinese": "我的书桌目前很整洁，采用极简风格，让空间显得很安静。左边有一盏小白台灯和几本整齐叠放的笔记本，右边是我的笔记本电脑，旁边还有一杯装满彩色笔的笔筒。我通常在这里完成作业或阅读。坐在这张桌子前让我既专注又放松，因为整齐的环境帮助我清晰思考，并避免干扰。",
  "extended_questions": [
    "Why do you arrange your desk this way?",
    "How often do you clean or organize your desk?",
    "Has your desk changed over time? How?",
    "If you could change one thing about your desk, what would it be?",
    "Do you prefer working at a tidy desk or a messy one? Why?"
  ],
  "vocabulary_suggestions": {
    "adjectives": ["tidy", "messy", "cluttered", "cozy", "minimalist", "well-lit", "spacious"],
    "verbs_phrases": ["feel focused", "feel relaxed", "help me concentrate", "inspire creativity", "keep distractions away"],
    "connectors": ["because", "since", "which", "as well as", "in addition to", "what's more"]
  }
};

const App = () => {
  const [data, setData] = useState(initialData);
  const previewRef = useRef(null);

  const handleDataChange = (newData) => {
    setData(newData);
  };

  const handleDownloadAll = async () => {
    const container = previewRef.current?.getContainer();
    if (!container) return;
    
    try {
      const dataUrl = await toPng(container, {
        quality: 1,
        pixelRatio: 2,
        backgroundColor: '#F5F5F3'
      });
      
      const link = document.createElement('a');
      link.download = `口语题目-${data.question_english.slice(0, 20)}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('下载图片失败:', err);
      alert('下载图片失败，请重试');
    }
  };

  const handleDownloadCard = async (cardName, filename) => {
    const refs = previewRef.current?.getCardRefs();
    if (!refs || !refs[cardName]) return;
    
    try {
      const dataUrl = await toPng(refs[cardName], {
        quality: 1,
        pixelRatio: 2,
        backgroundColor: '#ffffff'
      });
      
      const link = document.createElement('a');
      link.download = `${filename}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('下载图片失败:', err);
      alert('下载图片失败，请重试');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 顶部导航 */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold text-gray-800">MeanIt 口语题目编辑器</h1>
          <div className="flex items-center space-x-2">
            <select
              onChange={(e) => {
                if (e.target.value) {
                  const [cardName, filename] = e.target.value.split('|');
                  handleDownloadCard(cardName, filename);
                  e.target.value = '';
                }
              }}
              className="px-3 py-2 text-black bg-white border border-gray-300 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">下载单个卡片...</option>
              <option value="card1|1-题目逻辑句式">1. 题目 + 逻辑 + 句式</option>
              <option value="card2|2-高分范文">2. 高分范文</option>
              <option value="card3|3-词汇加油站">3. 词汇加油站</option>
              <option value="card4|4-延伸提问">4. 延伸提问</option>
              <option value="card5|5-口语技巧">5. 口语技巧</option>
            </select>
            <button
              onClick={handleDownloadAll}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Download size={16} />
              <span>下载全部</span>
            </button>
          </div>
        </div>
      </header>

      {/* 左右布局 */}
      <div className="flex h-[calc(100vh-56px)] gap-6 p-6">
        {/* 左侧：编辑区 */}
        <div className="flex-1 h-full overflow-hidden rounded-2xl shadow-lg border border-gray-200">
          <Edit data={data} onChange={handleDataChange} />
        </div>

        {/* 右侧：手机预览区 */}
        <div className="flex-1 h-full bg-gray-100 rounded-2xl flex items-center justify-center overflow-auto">
          {/* 手机外框 */}
          <div className="relative shadow-2xl">
            {/* 手机顶部 */}
            <div className="w-[375px] h-[40px] bg-gray-800 rounded-t-[40px] flex items-center justify-center">
              <div className="w-[120px] h-[25px] bg-black rounded-b-[12px]"></div>
            </div>
            {/* 手机屏幕 */}
            <div className="w-[375px] h-[750px] bg-white overflow-hidden relative">
              <div className="w-full h-full overflow-y-auto">
                <Preview ref={previewRef} data={data} />
              </div>
            </div>
            {/* 手机底部 */}
            <div className="w-[375px] h-[40px] bg-gray-800 rounded-b-[40px] flex items-center justify-center">
              <div className="w-[120px] h-[4px] bg-gray-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;