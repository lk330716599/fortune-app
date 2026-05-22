import {
  localDrawLot, localTarot, localBazi, localDream, localNameTest,
} from './fortuneData';

interface AIResponse {
  content: string;
  error: string | null;
}

const API_KEY = import.meta.env.VITE_DASHSCOPE_API_KEY || '';

// ========== 阿里云 DashScope（通义千问）API ==========

async function callDashScope(prompt: string): Promise<AIResponse> {
  try {
    const response = await fetch(
      'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: 'qwen-plus',
          input: {
            messages: [{ role: 'user', content: prompt }],
          },
          parameters: {
            result_format: 'message',
            max_tokens: 2048,
            temperature: 0.9,
          },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.text().catch(() => '');
      return { content: '', error: `API 调用失败: ${response.status} ${err}` };
    }

    const data = await response.json();
    const text = data.output?.choices?.[0]?.message?.content;
    if (text) {
      return { content: text, error: null };
    }
    return { content: '', error: 'API 返回了意外的响应格式' };
  } catch (err) {
    return {
      content: '',
      error: `网络错误: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}


// ========== 路由分发 ==========

function routeLocally(promptTemplate: string, userInput: string): AIResponse {
  if (promptTemplate.startsWith('你是一位塔罗')) {
    return { content: localTarot(), error: null };
  }
  if (promptTemplate.startsWith('你是一位精通中国传统命理')) {
    return { content: localDrawLot(), error: null };
  }
  if (promptTemplate.startsWith('你是一位精通子平八字')) {
    const yearMatch = userInput.match(/(\d+)年/);
    const monthMatch = userInput.match(/(\d+)月/);
    const dayMatch = userInput.match(/(\d+)日/);
    const hourMatch = userInput.match(/(\d+)时/);
    const isMale = userInput.includes('男');
    return {
      content: localBazi(
        yearMatch ? parseInt(yearMatch[1]) : 2000,
        monthMatch ? parseInt(monthMatch[1]) : 1,
        dayMatch ? parseInt(dayMatch[1]) : 1,
        hourMatch ? parseInt(hourMatch[1]) : 12,
        isMale ? 'male' : 'female'
      ),
      error: null,
    };
  }
  if (promptTemplate.startsWith('你是一位精通姓名学')) {
    const nameMatch = userInput.match(/姓名：(\S+)/);
    const isMale = userInput.includes('男');
    const fullName = nameMatch ? nameMatch[1] : '张三';
    return {
      content: localNameTest(fullName.charAt(0), fullName.slice(1) || '三', isMale ? 'male' : 'female'),
      error: null,
    };
  }
  if (promptTemplate.startsWith('你是一位精通《周公解梦》')) {
    const kwMatch = userInput.match(/梦境关键词：(.+)/);
    const detailMatch = userInput.match(/梦境详情：(.+)/);
    const searchText = (kwMatch ? kwMatch[1] : '') + ' ' + (detailMatch ? detailMatch[1] : '');
    return { content: localDream(searchText.trim() || userInput), error: null };
  }
  return { content: localDrawLot(), error: null };
}


// ========== 统一入口：有 API Key 就走 AI，否则离线 ==========

export async function fortuneTell(promptTemplate: string, userInput: string): Promise<AIResponse> {
  if (!API_KEY) {
    return routeLocally(promptTemplate, userInput);
  }

  // 用 AI 生成
  const fullPrompt = `${promptTemplate}\n\n用户输入：${userInput}`;
  const result = await callDashScope(fullPrompt);

  // API 失败时自动降级到本地
  if (result.error) {
    console.warn('AI API 调用失败，降级到本地引擎:', result.error);
    return routeLocally(promptTemplate, userInput);
  }

  return result;
}
