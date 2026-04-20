import React, { useState, useEffect } from 'react';

const Edit = ({ data, onChange }) => {
  const [jsonText, setJsonText] = useState('');
  const [error, setError] = useState(null);

  // 当外部数据变化时，更新文本框
  useEffect(() => {
    setJsonText(JSON.stringify(data, null, 2));
  }, [data]);

  const handleChange = (e) => {
    const text = e.target.value;
    setJsonText(text);

    try {
      const parsed = JSON.parse(text);
      setError(null);
      onChange(parsed);
    } catch (err) {
      setError('JSON 格式错误: ' + err.message);
    }
  };

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(jsonText);
      const formatted = JSON.stringify(parsed, null, 2);
      setJsonText(formatted);
      setError(null);
    } catch (err) {
      setError('无法格式化: ' + err.message);
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* 工具栏 */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
        <div>
          <h2 className="text-sm font-bold text-gray-800">JSON 数据编辑</h2>
          <p className="text-xs text-gray-500">直接编辑 JSON，右侧实时预览</p>
        </div>
        <button
          onClick={handleFormat}
          className="px-3 py-1.5 bg-blue-500 text-white text-xs rounded-lg hover:bg-blue-600 transition-colors"
        >
          格式化
        </button>
      </div>

      {/* 错误提示 */}
      {error && (
        <div className="px-4 py-2 bg-red-50 border-b border-red-100">
          <p className="text-xs text-red-600">{error}</p>
        </div>
      )}

      {/* 文本编辑区 */}
      <div className="flex-1 p-4 overflow-hidden">
        <textarea
          value={jsonText}
          onChange={handleChange}
          className="w-full h-full p-4 font-mono text-sm text-black bg-white border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          spellCheck={false}
        />
      </div>
    </div>
  );
};

export default Edit;
