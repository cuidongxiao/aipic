/**
 * 儿童识字小报生成器 - 主应用逻辑
 */

// 配置存储键
const STORAGE_KEY = 'nano_banana_api_key';

// Nano Banana API 配置
const NANO_BANANA_API_URL = 'https://api.kie.ai';

// DOM 元素
const elements = {
  configBtn: null,
  configModal: null,
  closeConfig: null,
  saveConfig: null,
  nanoBananaKeyInput: null,
  themeInput: null,
  titleInput: null,
  generateBtn: null,
  resetBtn: null,
  downloadBtn: null,
  errorMessage: null,
  errorText: null,
  loadingState: null,
  loadingText: null,
  inputForm: null,
  resultDisplay: null,
  resultImage: null,
  vocabularyList: null
};

// 当前状态
let currentVocabulary = null;

// 预设词库
const VOCABULARY_DATABASE = {
  '超市': {
    coreRoles: ['shou yin yuan 收银员', 'gu ke 顾客', 'huo jia 货架'],
    commonItems: ['ping guo 苹果', 'niu nai 牛奶', 'mi fan 米饭', 'ji dan 鸡蛋', 'shui guo 水果', 'shu cai 蔬菜', 'mian bao 面包', 'tui che 推车'],
    environment: ['chu kou 出口', 'ru kou 入口', 'deng 灯', 'qiang 墙', 'bao zhuang 包装']
  },
  '医院': {
    coreRoles: ['yi sheng 医生', 'hu shi 护士', 'bing ren 病人'],
    commonItems: ['yao 药', 'zhen 针', 'chuang 床', 'ti wen ji 体温计', 'yi zhen 听诊器', 'shou shu 手术', 'yi shi 医师', 'yao ping 药瓶'],
    environment: ['zhen shi 诊室', 'bing chuang 病床', 'deng 灯', 'qiang 墙', 'zhi shi pai 指示牌']
  },
  '公园': {
    coreRoles: ['yuan gong 园工', 'hai zi 孩子', 'jia ren 家人'],
    commonItems: ['hua 花', 'shu 树', 'cao 草', 'chang yi 长椅', 'qiao qiao ban 跷跷板', 'qiu qian 秋千', 'shui hu 水壶', 'che 车'],
    environment: ['lu 路', 'qiao 桥', 'shui 水', 'tian 天', 'yun 云']
  },
  '学校': {
    coreRoles: ['lao shi 老师', 'xue sheng 学生', 'jiao zhang 校长'],
    commonItems: ['shu 书', 'bi 笔', 'bi ji ben 笔记本', 'zhuo zi 桌子', 'yi zi 椅子', 'hei ban 黑板', 'zhi 纸', 'shu bao 书包'],
    environment: ['jiao shi 教室', 'qiang 墙', 'deng 灯', 'men 门', 'chuang 窗']
  },
  '动物园': {
    coreRoles: ['yuan zhang 园长', 'guan zhong yuan 饲养员', 'you ke 游客'],
    commonItems: ['lao hu 老虎', 'xiong mao 熊猫', 'hou zi 猴子', 'da xiang 大象', 'zhu 猪', 'she 蛇', 'niu 牛', 'gou 狗'],
    environment: ['long zi 笼子', 'shui 水', 'shu 树', 'qiang 墙', 'deng 灯']
  },
  '图书馆': {
    coreRoles: ['guan li yuan 管理员', 'du zhe 读者', 'bao guan yuan 保管员'],
    commonItems: ['shu 书', 'bao zhi 报纸', 'za zhi 杂志', 'shu jia 书架', 'zhuo zi 桌子', 'yi zi 椅子', 'qian bi 铅笔', 'shu bao 书包'],
    environment: ['qiang 墙', 'deng 灯', 'men 门', 'chuang 窗', 'qi li 起立']
  }
};

/**
 * 初始化应用
 */
function init() {
  elements.configBtn = document.getElementById('configBtn');
  elements.configModal = document.getElementById('configModal');
  elements.closeConfig = document.getElementById('closeConfig');
  elements.saveConfig = document.getElementById('saveConfig');
  elements.nanoBananaKeyInput = document.getElementById('nanoBananaKey');
  elements.themeInput = document.getElementById('theme');
  elements.titleInput = document.getElementById('title');
  elements.generateBtn = document.getElementById('generateBtn');
  elements.resetBtn = document.getElementById('resetBtn');
  elements.downloadBtn = document.getElementById('downloadBtn');
  elements.errorMessage = document.getElementById('errorMessage');
  elements.errorText = document.getElementById('errorText');
  elements.loadingState = document.getElementById('loadingState');
  elements.loadingText = document.getElementById('loadingText');
  elements.inputForm = document.getElementById('inputForm');
  elements.resultDisplay = document.getElementById('resultDisplay');
  elements.resultImage = document.getElementById('resultImage');
  elements.vocabularyList = document.getElementById('vocabularyList');

  loadApiKey();
  bindEvents();
}

/**
 * 绑定事件监听器
 */
function bindEvents() {
  elements.configBtn.addEventListener('click', () => {
    elements.configModal.classList.remove('hidden');
  });

  elements.closeConfig.addEventListener('click', () => {
    elements.configModal.classList.add('hidden');
  });

  elements.configModal.addEventListener('click', (e) => {
    if (e.target === elements.configModal) {
      elements.configModal.classList.add('hidden');
    }
  });

  elements.saveConfig.addEventListener('click', saveApiKey);

  elements.generateBtn.addEventListener('click', handleGenerate);

  elements.resetBtn.addEventListener('click', handleReset);

  elements.downloadBtn.addEventListener('click', handleDownload);

  elements.titleInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleGenerate();
    }
  });
}

/**
 * 从 localStorage 加载 API 密钥
 */
function loadApiKey() {
  const apiKey = localStorage.getItem(STORAGE_KEY);
  if (apiKey) {
    elements.nanoBananaKeyInput.value = apiKey;
  }
}

/**
 * 保存 API 密钥到 localStorage
 */
function saveApiKey() {
  const apiKey = elements.nanoBananaKeyInput.value.trim();
  localStorage.setItem(STORAGE_KEY, apiKey);
  elements.configModal.classList.add('hidden');
}

/**
 * 获取 API 密钥
 */
function getApiKey() {
  return localStorage.getItem(STORAGE_KEY);
}

/**
 * 显示错误消息
 */
function showError(message) {
  elements.errorText.textContent = message;
  elements.errorMessage.classList.remove('hidden');
}

/**
 * 隐藏错误消息
 */
function hideError() {
  elements.errorMessage.classList.add('hidden');
}

/**
 * 显示加载状态
 */
function showLoading(text) {
  elements.loadingText.textContent = text;
  elements.loadingState.classList.remove('hidden');
  elements.inputForm.classList.add('hidden');
  elements.resultDisplay.classList.add('hidden');
}

/**
 * 隐藏加载状态
 */
function hideLoading() {
  elements.loadingState.classList.add('hidden');
}

/**
 * 处理生成按钮点击
 */
async function handleGenerate() {
  const theme = elements.themeInput.value.trim();
  const title = elements.titleInput.value.trim();

  if (!theme || !title) {
    showError('请填写主题和标题');
    return;
  }

  hideError();

  const apiKey = getApiKey();
  if (!apiKey) {
    showError('请先配置 Nano Banana API 密钥');
    elements.configModal.classList.remove('hidden');
    return;
  }

  try {
    showLoading('正在获取词汇...');
    const vocabulary = getVocabulary(theme);
    currentVocabulary = vocabulary;

    const prompt = generatePrompt(theme, title, vocabulary);

    showLoading('正在生成图像...');
    const imageUrl = await generateImage(prompt, apiKey);

    displayResult(imageUrl, vocabulary);

  } catch (error) {
    showError(error.message || '生成失败，请重试');
    elements.inputForm.classList.remove('hidden');
    hideLoading();
  }
}

/**
 * 处理重置按钮点击
 */
function handleReset() {
  elements.resultDisplay.classList.add('hidden');
  elements.inputForm.classList.remove('hidden');
  currentVocabulary = null;
  hideError();
}

/**
 * 处理下载按钮点击
 */
function handleDownload() {
  const imageUrl = elements.resultImage.src;
  if (!imageUrl) return;

  const link = document.createElement('a');
  link.href = imageUrl;
  link.download = '识字小报-' + Date.now() + '.png';
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * 从预设词库获取词汇
 */
function getVocabulary(theme) {
  const matchedTheme = Object.keys(VOCABULARY_DATABASE).find(key =>
    theme.includes(key) || key.includes(theme)
  );

  if (matchedTheme) {
    return VOCABULARY_DATABASE[matchedTheme];
  }

  return {
    coreRoles: ['ren 人', 'wu 物', 'suo 所'],
    commonItems: ['dong xi 东西', 'wu pin 物品', 'qi ju 器具', 'gong ju 工具', 'yong pin 用品', 'shang pin 商品', 'cai 菜', 'shui 水'],
    environment: ['qiang 墙', 'di 地', 'tian 天', 'deng 灯', 'men 门']
  };
}

/**
 * 生成完整的识字小报提示词
 */
function generatePrompt(theme, title, vocabulary) {
  const coreRoles = vocabulary.coreRoles ? vocabulary.coreRoles.join('\n') : '';
  const commonItems = vocabulary.commonItems ? vocabulary.commonItems.join('\n') : '';
  const environment = vocabulary.environment ? vocabulary.environment.join('\n') : '';

  return '请生成一张儿童识字小报《' + theme + '》，竖版 A4，学习小报版式，适合 5–9 岁孩子认字与看图识物。\n\n' +
    '# 一、小报标题区（顶部）\n\n' +
    '**顶部居中大标题**：《' + title + '》\n' +
    '* **风格**：十字小报 / 儿童学习报感\n' +
    '* **文本要求**：大字、醒目、卡通手写体、彩色描边\n' +
    '* **装饰**：周围添加与 ' + theme + ' 相关的贴纸风装饰，颜色鲜艳\n\n' +
    '# 二、小报主体（中间主画面）\n\n' +
    '画面中心是一幅 **卡通插画风的「' + theme + '」场景**：\n' +
    '* **整体气氛**：明亮、温暖、积极\n' +
    '* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。\n\n' +
    '**场景分区与核心内容**\n' +
    '1.  **核心区域 A（主要对象）**：表现 ' + theme + ' 的核心活动。\n' +
    '2.  **核心区域 B（配套设施）**：展示相关的工具或物品。\n' +
    '3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。\n\n' +
    '**主题人物**\n' +
    '* **角色**：1 位可爱卡通人物（职业/身份：与 ' + theme + ' 匹配）。\n' +
    '* **动作**：正在进行与场景相关的自然互动。\n\n' +
    '# 三、必画物体与识字清单\n\n' +
    '**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**\n\n' +
    '**1. 核心角色与设施：**\n' + coreRoles + '\n\n' +
    '**2. 常见物品/工具：**\n' + commonItems + '\n\n' +
    '**3. 环境与装饰：**\n' + environment + '\n\n' +
    '*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*\n\n' +
    '# 四、识字标注规则\n\n' +
    '对上述清单中的物体，贴上中文识字标签：\n' +
    '* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。\n' +
    '* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。\n' +
    '* **排版**：标签靠近对应的物体，不遮挡主体。\n\n' +
    '# 五、画风参数\n' +
    '* **风格**：儿童绘本风 + 识字小报风\n' +
    '* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)\n' +
    '* **质量**：8k resolution, high detail, vector illustration style, clean lines.';
}

/**
 * 调用 Nano Banana API 生成图像
 */
async function generateImage(prompt, apiKey) {
  const createTaskResponse = await fetch(NANO_BANANA_API_URL + '/api/v1/jobs/createTask', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + apiKey
    },
    body: JSON.stringify({
      model: 'nano-banana-2',
      input: {
        prompt: prompt,
        aspect_ratio: '3:4',
        resolution: '2K',
        output_format: 'png'
      }
    })
  });

  if (!createTaskResponse.ok) {
    const errorData = await createTaskResponse.json();
    throw new Error(errorData.message || '创建图像生成任务失败');
  }

  const createTaskData = await createTaskResponse.json();
  const taskId = createTaskData.data.taskId;

  const maxAttempts = 60;
  const interval = 3000;

  for (let i = 0; i < maxAttempts; i++) {
    await new Promise(function(resolve) { setTimeout(resolve, interval); });

    const statusResponse = await fetch(NANO_BANANA_API_URL + '/api/v1/jobs/recordInfo?taskId=' + taskId, {
      headers: {
        'Authorization': 'Bearer ' + apiKey
      }
    });

    if (!statusResponse.ok) {
      throw new Error('查询任务状态失败');
    }

    const statusData = await statusResponse.json();
    const state = statusData.data.state;

    if (state === 'success') {
      const resultJson = JSON.parse(statusData.data.resultJson);
      return resultJson.resultUrls[0];
    } else if (state === 'fail') {
      throw new Error('图像生成失败: ' + (statusData.data.failMsg || '未知错误'));
    }
  }

  throw new Error('图像生成超时，请稍后重试');
}

/**
 * 显示结果
 */
function displayResult(imageUrl, vocabulary) {
  hideLoading();
  elements.resultImage.src = imageUrl;
  renderVocabulary(vocabulary);
  elements.resultDisplay.classList.remove('hidden');
}

/**
 * 渲染词汇列表
 */
function renderVocabulary(vocabulary) {
  let html = '';

  if (vocabulary.coreRoles && vocabulary.coreRoles.length > 0) {
    html += '<h4>核心角色与设施</h4><div class="vocabulary-tags">';
    vocabulary.coreRoles.forEach(function(word) {
      html += '<span class="vocabulary-tag">' + word + '</span>';
    });
    html += '</div>';
  }

  if (vocabulary.commonItems && vocabulary.commonItems.length > 0) {
    html += '<h4>常见物品/工具</h4><div class="vocabulary-tags">';
    vocabulary.commonItems.forEach(function(word) {
      html += '<span class="vocabulary-tag">' + word + '</span>';
    });
    html += '</div>';
  }

  if (vocabulary.environment && vocabulary.environment.length > 0) {
    html += '<h4>环境与装饰</h4><div class="vocabulary-tags">';
    vocabulary.environment.forEach(function(word) {
      html += '<span class="vocabulary-tag">' + word + '</span>';
    });
    html += '</div>';
  }

  elements.vocabularyList.innerHTML = html;
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);
