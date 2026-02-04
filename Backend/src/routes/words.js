const express = require('express');
const router = express.Router();
// const wordController = require('../controllers/wordController');

// Word categories with sample words
const WORD_CATEGORIES = {
  animals: {
    en: ['dog', 'cat', 'elephant', 'lion', 'tiger', 'bird', 'fish', 'monkey'],
    yue: ['狗', '貓', '象', '獅', '虎', '鳥', '魚', '猴'],
    zh: ['狗', '猫', '象', '狮', '虎', '鸟', '鱼', '猴']
  },
  food: {
    en: ['apple', 'banana', 'pizza', 'rice', 'chicken', 'bread', 'cheese', 'milk'],
    yue: ['蘋果', '香蕉', '披薩', '米', '雞', '麵包', '芝士', '奶'],
    zh: ['苹果', '香蕉', '披萨', '米', '鸡', '面包', '奶酪', '牛奶']
  },
  colors: {
    en: ['red', 'blue', 'green', 'yellow', 'black', 'white', 'orange', 'purple'],
    yue: ['紅', '藍', '綠', '黃', '黑', '白', '橙', '紫'],
    zh: ['红', '蓝', '绿', '黄', '黑', '白', '橙', '紫']
  },
  'body-parts': {
    en: ['head', 'arm', 'leg', 'hand', 'foot', 'eye', 'nose', 'mouth'],
    yue: ['頭', '手臂', '腿', '手', '腳', '眼', '鼻', '口'],
    zh: ['头', '手臂', '腿', '手', '脚', '眼', '鼻', '嘴']
  },
  countries: {
    en: ['china', 'japan', 'korea', 'france', 'germany', 'india', 'australia', 'canada'],
    yue: ['中國', '日本', '南韓', '法國', '德國', '印度', '澳洲', '加拿大'],
    zh: ['中国', '日本', '韩国', '法国', '德国', '印度', '澳大利亚', '加拿大']
  },
  objects: {
    en: ['car', 'chair', 'table', 'phone', 'computer', 'book', 'pen', 'bag'],
    yue: ['車', '椅子', '桌子', '電話', '電腦', '書', '筆', '袋'],
    zh: ['车', '椅子', '桌子', '电话', '电脑', '书', '笔', '袋']
  },
  custom: {
    en: [],
    yue: [],
    zh: []
  }
};

/**
 * GET /api/v1/words/categories
 * Get all word categories
 */
router.get('/categories', (req, res) => {
  try {
    const categories = Object.keys(WORD_CATEGORIES).map(category => ({
      id: category,
      name: category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' '),
      description: `${category.charAt(0).toUpperCase() + category.slice(1)} words for racing`
    }));
    
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: error.message }
    });
  }
});

/**
 * GET /api/v1/words
 * Get words by category and language
 * Query params: category, language, count
 */
router.get('/', (req, res) => {
  try {
    const { category = 'animals', language = 'en', count = 10 } = req.query;
    
    // Validate category
    if (!WORD_CATEGORIES[category]) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_INPUT', message: 'Invalid category' }
      });
    }
    
    // Validate language
    const words = WORD_CATEGORIES[category][language];
    if (!words) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_INPUT', message: 'Language not supported for this category' }
      });
    }
    
    // Return requested number of words
    const selectedWords = words.slice(0, Math.min(parseInt(count), words.length));
    
    res.json({
      success: true,
      data: {
        category,
        language,
        total: selectedWords.length,
        words: selectedWords.map((word, index) => ({
          id: `word_${category}_${index}`,
          text: word,
          category,
          language
        }))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: error.message }
    });
  }
});

/**
 * POST /api/v1/words/validate
 * Validate a spoken word against target word
 * Body: { submittedWord, targetWord, confidence }
 */
router.post('/validate', (req, res) => {
  try {
    const { submittedWord, targetWord, confidence = 1.0 } = req.body;
    
    if (!submittedWord || !targetWord) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_INPUT', message: 'submittedWord and targetWord required' }
      });
    }
    
    // Normalize words for comparison (case-insensitive)
    const submitted = submittedWord.toLowerCase().trim();
    const target = targetWord.toLowerCase().trim();
    
    // Check for exact match
    const isMatch = submitted === target;
    
    // Check confidence threshold (80% minimum)
    const isValid = isMatch && confidence >= 0.8;
    
    res.json({
      success: true,
      data: {
        submittedWord,
        targetWord,
        isMatch,
        isValid,
        confidence,
        message: isValid ? 'Word accepted' : 'Word rejected'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: error.message }
    });
  }
});

module.exports = router;
