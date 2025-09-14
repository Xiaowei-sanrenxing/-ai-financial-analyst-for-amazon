
import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const renderLine = (line: string, index: number) => {
    // 处理水平分隔线
    if (line.trim() === '---') {
        return <hr key={index} className="my-6 border-stone-300" />;
    }
    
    // 处理 H1 标题 (# )
    if (line.startsWith('# ')) {
        return <h1 key={index} className="text-3xl font-bold mt-8 mb-4 text-stone-800 border-b border-stone-200 pb-2">{line.substring(2)}</h1>;
    }
    
    // 处理 H2 标题 (## )
    if (line.startsWith('## ')) {
        return <h2 key={index} className="text-2xl font-semibold mt-7 mb-4 text-orange-600">{line.substring(3)}</h2>;
    }
    
    // 处理 H3 标题 (### )
    if (line.startsWith('### ')) {
        return <h3 key={index} className="text-xl font-semibold mt-6 mb-3 text-orange-700">{line.substring(4)}</h3>;
    }
    
    // 处理特殊格式的列表项 (- **文本**：内容)
    if (line.startsWith('- **')) {
        const boldEnd = line.indexOf('**:') || line.indexOf('**：');
        if (boldEnd !== -1) {
            const boldText = line.substring(4, boldEnd);
            const restOfText = line.substring(boldEnd + (line.charAt(boldEnd + 2) === '：' ? 3 : 2));
            return (
                <div key={index} className="mb-3 pl-4 border-l-2 border-orange-200 bg-orange-50 rounded-r-lg p-3">
                    <strong className="text-orange-800 text-lg">{boldText}</strong>
                    <span className="text-stone-700">{restOfText}</span>
                </div>
            );
        }
    }
    
    // 处理普通列表项 (- )
    if (line.startsWith('- ')) {
        const content = line.substring(2);
        // 处理粗体文本
        const parts = content.split('**');
        const renderedParts = parts.map((part, i) =>
            i % 2 === 1 ? <strong key={i} className="font-semibold text-stone-800">{part}</strong> : part
        );
        return <li key={index} className="ml-5 list-disc mb-2 text-stone-700 leading-relaxed">{renderedParts}</li>;
    }
    
    // 处理嵌套列表项 (  - )
    if (line.startsWith('  - ')) {
        const content = line.substring(4);
        const parts = content.split('**');
        const renderedParts = parts.map((part, i) =>
            i % 2 === 1 ? <strong key={i} className="font-medium text-stone-700">{part}</strong> : part
        );
        return <li key={index} className="ml-10 list-disc text-sm text-stone-600 mb-1 leading-relaxed">{renderedParts}</li>;
    }
    
    // 处理特殊格式段落 (**文本**：内容)
    if (line.includes('**') && (line.includes('：') || line.includes(':'))) {
        const parts = line.split('**');
        const renderedParts = [];
        for (let i = 0; i < parts.length; i++) {
            if (i % 2 === 1) {
                // 这是粗体部分
                renderedParts.push(<strong key={i} className="font-semibold text-stone-800 text-lg">{parts[i]}</strong>);
            } else {
                // 普通文本部分
                renderedParts.push(parts[i]);
            }
        }
        return <p key={index} className="mb-3 leading-relaxed text-stone-700">{renderedParts}</p>;
    }
    
    // 处理普通段落，包含粗体文本
    const parts = line.split('**');
    const renderedParts = parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i} className="font-semibold text-stone-800">{part}</strong> : part
    );

    // 检查是否为空行或只包含表情符号的行
    if (line.trim() === '') {
        return null;
    }
    
    // 为包含特殊标记的段落添加特殊样式
    let className = "mb-2 leading-relaxed text-stone-700";
    
    // 检查是否包含表情符号或特殊标记
    if (line.includes('✅') || line.includes('⚠️') || line.includes('🚨')) {
        className += " font-medium";
    }
    
    // 检查是否为提示文本
    if (line.includes('💡 提示：') || line.includes('💭 分析思路：')) {
        className = "mb-3 p-3 bg-blue-50 border-l-4 border-blue-400 text-blue-800 rounded-r-lg italic";
    }

    return <p key={index} className={className}>{renderedParts}</p>;
};

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const lines = content.split('\n').filter(line => line.trim() !== '');
  
  return (
    <div>
      {lines.map(renderLine)}
    </div>
  );
};
