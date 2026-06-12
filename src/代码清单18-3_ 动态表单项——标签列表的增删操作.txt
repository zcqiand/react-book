// src/components/TagInput.tsx
// 动态表单项：用数组 state 管理可增删的标签列表
// 关键：每项带唯一 id，保证列表操作（删除、重排）的 key 稳定

import { useState, type KeyboardEvent } from 'react';

interface Tag {
  id: string;
  value: string;
}

function TagInput() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [inputValue, setInputValue] = useState('');

  // 生成唯一 id：时间戳 + 随机数
  const generateId = (): string =>
    `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  // 添加标签：不重复、不为空
  const addTag = (text: string): void => {
    const trimmed = text.trim();
    if (!trimmed) return;
    if (tags.some((tag) => tag.value === trimmed)) return;

    setTags((prev) => [...prev, { id: generateId(), value: trimmed }]);
    setInputValue('');
  };

  // 删除标签：按 id 精确移除，不用 index
  const removeTag = (id: string): void => {
    setTags((prev) => prev.filter((tag) => tag.id !== id));
  };

  // 回车添加标签
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag(inputValue);
    }
  };

  return (
    <div>
      <label htmlFor="tag-input">标签</label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {tags.map((tag) => (
          <span
            key={tag.id}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              padding: '0.25rem 0.5rem',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          >
            {tag.value}
            <button
              type="button"
              onClick={() => removeTag(tag.id)}
              aria-label={`删除标签 ${tag.value}`}
              style={{ border: 'none', background: 'none', cursor: 'pointer' }}
            >
              x
            </button>
          </span>
        ))}
      </div>
      <input
        id="tag-input"
        value={inputValue}
        onChange={(e) => setInputValue(e.currentTarget.value)}
        onKeyDown={handleKeyDown}
        placeholder="输入标签后按回车添加"
      />
    </div>
  );
}

export default TagInput;