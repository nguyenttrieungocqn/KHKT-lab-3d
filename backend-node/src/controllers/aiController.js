const { CohereClient } = require("cohere-ai");
const path = require("path");
const fs = require("fs");
const axios = require("axios");
const { lookupBuiltinMolecule, detectSubstanceInText } = require("../data/moleculeLibrary");
const prisma = require('../prisma');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const { lookupReaction, detectReactionInText } = require("../data/reactionLibrary");

let genAI;
if (process.env.GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
} else {
  console.log("Warning: GEMINI_API_KEY not found in .env. Gemini features will be disabled.");
}

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});

const CACHE_DIR = path.join(__dirname, "../../data/molecule-cache");
const QUIZ_CACHE_DIR = path.join(__dirname, "../../data/quiz-cache");

[CACHE_DIR, QUIZ_CACHE_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const sanitizeFilename = (name) => {
  return name.toLowerCase().trim().replace(/[^a-z0-9]/g, "_");
};

const getFromCache = (substance) => {
  const filename = path.join(CACHE_DIR, `${sanitizeFilename(substance)}.json`);
  if (fs.existsSync(filename)) {
    try {
      return JSON.parse(fs.readFileSync(filename, 'utf8'));
    } catch (e) {
      return null;
    }
  }
  return null;
};

const saveToCache = (substance, data) => {
  const filename = path.join(CACHE_DIR, `${sanitizeFilename(substance)}.json`);
  fs.writeFileSync(filename, JSON.stringify(data, null, 2));
};

const tryParseJSON = (text) => {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch (e) {
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      const candidate = text.substring(firstBrace, lastBrace + 1);
      try {
        return JSON.parse(candidate);
      } catch (e2) {}
    }
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch (e3) {}
    }
    console.error("Failed to parse JSON. Raw text snippet:", text.substring(0, 200));
    throw e;
  }
};

const callCohereChatSimplifed = async (message, systemPrompt, jsonMode = false) => {
  try {
    console.log(`Cohere V1: Calling with model command-r-08-2024 and jsonMode=${jsonMode}`);
    const result = await cohere.chat({
      model: "command-r-08-2024",
      message: message,
      preamble: systemPrompt,
      maxTokens: jsonMode ? 2000 : 1000
    });

    if (!result || !result.text) {
      console.error("Cohere V1: Invalid response text", result);
      throw new Error("Invalid AI response");
    }

    let text = result.text;
    if (jsonMode) {
      if (text.includes('```json')) {
        text = text.split('```json')[1].split('```')[0].trim();
      } else if (text.includes('```')) {
        text = text.split('```')[1].split('```')[0].trim();
      }
    }
    return text;
  } catch (error) {
    console.error("Cohere API Error:", error);
    throw error;
  }
};

const generateMoleculeSDF = async (englishName, formula) => {
  try {
    console.log(`AI SDF: Generating for ${englishName} (${formula})...`);
    const systemPrompt = `You are a molecular structure expert.
Generate a valid V2000 SDF file content for: ${englishName} (${formula}).
Rules:
1. Output ONLY the raw SDF text. No markdown, no intro.
2. Must be valid V2000 format.
3. End with "$$$$".`;
    const message = `Generate V2000 SDF content for ${englishName}.`;
    const startTime = Date.now();
    let sdfText = "";
    if (process.env.COHERE_API_KEY) {
      sdfText = await callCohereChatSimplifed(message, systemPrompt, false);
    } else if (process.env.GEMINI_API_KEY) {
      const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
      const result = await model.generateContent(systemPrompt + "\n\n" + message);
      sdfText = result.response.text();
    }
    let cleanSDF = sdfText.trim();
    if (cleanSDF.includes('```')) {
      const parts = cleanSDF.split('```');
      cleanSDF = (parts.length > 1) ? parts[1] : parts[0];
      if (cleanSDF.startsWith('sdf') || cleanSDF.startsWith('text') || cleanSDF.startsWith('v2000')) {
        cleanSDF = cleanSDF.replace(/^(sdf|text|v2000|mol)\n/i, '');
      }
    }
    return cleanSDF;
  } catch (error) {
    console.error("Error generating AI SDF:", error);
    return null;
  }
};

const chatWithAI = async (req, res) => {
  try {
    const { message, conversationHistory } = req.body;
    const isStream = req.body.stream === true || req.body.stream === 'true';

    if (!message) return res.status(400).json({ error: "Vui lòng nhập câu hỏi" });

    const systemPrompt = `Bạn là một Cố vấn Hóa học chuyên nghiệp trong phòng thí nghiệm ảo ChemLab.
    QUY TẮC CỐT LÕI:
    1. Kiến thức theo chuẩn chương trình hóa học phổ thông hiện hành của Việt Nam (Tuyệt đối KHÔNG nhắc đến cụm từ "GDPT 2018" hay "2018" trong câu trả lời).
    2. BẮT BUỘC dùng TIẾNG ANH cho toàn bộ thuật ngữ hóa học (Ví dụ: orbital, electron, shell, bond, hybridization, oxide, acid, base, salt, ...).
    3. Công thức hóa học: Dùng văn bản thuần (VD: H2O, H2SO4), TUYỆT ĐỐI KHÔNG dùng ký hiệu $ hay LaTeX.
    4. Ngôn ngữ giao tiếp: Tiếng Việt CÓ DẤU đầy đủ, chuẩn xác. Trả lời ngắn gọn, tập trung vào bản chất hóa học.
    5. TUYỆT ĐỐI KHÔNG sử dụng định dạng Markdown (KHÔNG dùng dấu ** để in đậm, KHÔNG dùng dấu * để in nghiêng). Chỉ viết văn bản bình thường.`;

    // Instant substance detection
    let substanceData = detectSubstanceInText(message);
    if (substanceData) {
      const responseText = `Đây là thông tin về ${substanceData.name} (${substanceData.formula}):\n\n` +
        `Mô tả: ${substanceData.description}\n\n` +
        `Thông số cơ bản:\n` +
        `- Khối lượng mol: ${substanceData.molarMass}\n` +
        `- Trạng thái: ${substanceData.state}\n` +
        (substanceData.properties ? substanceData.properties.map(p => `- ${p.label}: ${p.value}`).join('\n') : "");
      
      if (isStream) {
        res.setHeader('Content-Type', 'text/event-stream');
        res.write(`data: ${JSON.stringify({ text: responseText })}\n\n`);
        res.write('data: [DONE]\n\n');
        return res.end();
      }
      return res.json({ success: true, text: responseText, response: responseText });
    }

    if (process.env.COHERE_API_KEY) {
      const cohereHistory = [];
      if (conversationHistory && Array.isArray(conversationHistory)) {
        conversationHistory.forEach(msg => {
          if (msg.content && msg.role) {
            cohereHistory.push({
              role: msg.role === "assistant" ? "CHATBOT" : "USER",
              message: msg.content
            });
          }
        });
      }

      if (isStream) {
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');

        const stream = await cohere.chatStream({
          model: "command-r-08-2024",
          preamble: systemPrompt,
          message: message,
          chatHistory: cohereHistory,
        });

        for await (const chunk of stream) {
          if (chunk.eventType === "text-generation") {
            res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
          }
        }
        res.write('data: [DONE]\n\n');
        return res.end();
      } else {
        const responseText = await callCohereWithRetry(message, systemPrompt, false);
        return res.json({ success: true, text: responseText, response: responseText });
      }
    } else if (process.env.GEMINI_API_KEY) {
      const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview", systemInstruction: systemPrompt });
      
      const chatHistory = [];
      if (conversationHistory && Array.isArray(conversationHistory)) {
        for (const msg of conversationHistory) {
          if (!msg.content) continue;
          const role = msg.role === "assistant" ? "model" : "user";
          
          if (chatHistory.length === 0 && role === "model") {
            continue; // Gemini requires the first history message to be 'user'
          }
          
          if (chatHistory.length > 0 && chatHistory[chatHistory.length - 1].role === role) {
            // merge consecutive messages of the same role
            chatHistory[chatHistory.length - 1].parts[0].text += "\n" + msg.content;
          } else {
            chatHistory.push({
              role: role,
              parts: [{ text: msg.content }]
            });
          }
        }
        
        // Ensure the last message in history is "model" so the new message can be "user"
        if (chatHistory.length > 0 && chatHistory[chatHistory.length - 1].role === "user") {
           chatHistory.pop();
        }
      }

      const chat = model.startChat({ history: chatHistory });

      if (isStream) {
        res.setHeader('Content-Type', 'text/event-stream');
        const result = await chat.sendMessageStream(message);
        for await (const chunk of result.stream) {
          res.write(`data: ${JSON.stringify({ text: chunk.text() })}\n\n`);
        }
        res.write('data: [DONE]\n\n');
        return res.end();
      } else {
        const result = await chat.sendMessage(message);
        const responseText = result.response.text();
        return res.json({ success: true, text: responseText, response: responseText });
      }
    } else {
      return res.status(500).json({ error: "Không tìm thấy API Key" });
    }
  } catch (error) {
    console.error("Chat AI Error:", error);
    if (!res.headersSent) {
      res.status(500).json({ error: "Lỗi kết nối hệ thống: " + error.message });
    } else {
      res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`);
      res.end();
    }
  }
};

const getCachedQuiz = (key) => {
  const filename = path.join(QUIZ_CACHE_DIR, `${sanitizeFilename(key)}.json`);
  if (fs.existsSync(filename)) {
    try {
      const cached = JSON.parse(fs.readFileSync(filename, 'utf8'));
      if (Date.now() - cached.timestamp < 3600000) return cached.data;
    } catch (e) { return null; }
  }
  return null;
};

const setCachedQuiz = (key, data) => {
  const filename = path.join(QUIZ_CACHE_DIR, `${sanitizeFilename(key)}.json`);
  try {
    fs.writeFileSync(filename, JSON.stringify({ data, timestamp: Date.now() }, null, 2));
  } catch (e) {}
};

const callCohereWithRetry = async (message, systemPrompt, jsonMode = false, retries = 2) => {
  let lastError;
  for (let i = 0; i < retries; i++) {
    try {
      return await callCohereChatSimplifed(message, systemPrompt, jsonMode);
    } catch (error) {
      lastError = error;
      if (i < retries - 1) await new Promise(resolve => setTimeout(resolve, 2000));
      else throw error;
    }
  }
  throw lastError;
};

const generateQuiz = async (req, res) => {
  try {
    const { reactionTitle, reactionDescription, numberOfQuestions = 10, customPrompt = "" } = req.body;
    if (!reactionTitle) return res.status(400).json({ error: 'reactionTitle là bắt buộc' });

    const cacheKey = `${reactionTitle.toLowerCase().trim()}_${numberOfQuestions}`;
    const cachedData = getCachedQuiz(cacheKey);
    if (cachedData) return res.json({ success: true, data: cachedData });

    const CHEMISTRY_EXPERT_PROMPT = `Bạn là một chuyên gia Hóa học sư phạm theo chương trình giáo dục phổ thông hiện hành của Việt Nam. Nhiệm vụ của bạn là tạo bài kiểm tra HÓA HỌC hoàn toàn bằng TIẾNG VIỆT.
    ĐỀ THI PHẢI BAO GỒM CÁC DẠNG SAU:
    1. Multiple Choice (type: "multiple_choice"): 4 lựa chọn A, B, C, D.
    2. True/False (type: "true_false"): Lựa chọn Đúng hoặc Sai.
    3. Short Answer (type: "short_answer"): Đáp án là một từ hoặc số ngắn gọn.
    
    QUY TẮC NGÔN NGỮ BẮT BUỘC:
    - Câu hỏi, đáp án lựa chọn & Giải thích: PHẢI HOÀN TOÀN bằng TIẾNG VIỆT.
    - Tên dụng cụ, tên gọi phải dịch sang tiếng Việt (ví dụ: ống nghiệm, cốc thủy tinh, bình tam giác, buret, pipet, bình định mức, kính hiển vi...).
    - Tên chất hóa học: Dùng tên tiếng Việt (ví dụ: axit sunfuric, natri clorua, canxi cacbonat...) hoặc công thức hóa học latin (H2SO4, NaCl, CaCO3).
    - TUYỆT ĐỐI KHÔNG dùng từ tiếng Anh trong câu hỏi hay đáp án (không dùng: Beaker, Flask, Pipette, Cylinder, Oxygen, Hydrogen, Acid, Base, Sodium, reaction...).
    - Không dùng ký hiệu $ hay LaTeX.
    
    Trả về định dạng JSON duy nhất: {"questions": [{"type": "...", "question": "...", "options": ["..."], "correctAnswer": 0, "explanation": "..."}]}`;

    const userMessage = `Hãy tạo đúng ${numberOfQuestions} câu hỏi trắc nghiệm (bao gồm cả Đúng/Sai và Trả lời ngắn) về chủ đề "${reactionTitle}".
    Mô tả thêm: ${reactionDescription || 'Kiến thức THPT chuyên sâu'}. ${customPrompt || ''}`;

    let quizData;
    let isFallback = false;

    try {
      if (process.env.COHERE_API_KEY) {
        const jsonText = await callCohereWithRetry(userMessage, CHEMISTRY_EXPERT_PROMPT, true);
        quizData = tryParseJSON(jsonText);
      } else if (process.env.GEMINI_API_KEY) {
        const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
        const result = await model.generateContent(CHEMISTRY_EXPERT_PROMPT + "\n\n" + userMessage);
        quizData = tryParseJSON(result.response.text());
      }
      if (!quizData || !quizData.questions || quizData.questions.length < 3) throw new Error("AI failed");
    } catch (e) {
      console.error("Quiz AI error, using fallback:", e);
      isFallback = true;
      quizData = {
        questions: [
          {
            type: "multiple_choice",
            question: "Trong phòng thí nghiệm, khí oxi được điều chế bằng cách đun nóng hợp chất nào sau đây?",
            options: ["KMnO4", "CaCO3", "NaCl", "CuO"],
            correctAnswer: 0,
            explanation: "Kali pemanganat (KMnO4) là chất giàu oxi và dễ bị nhiệt phân hủy tạo ra khí oxi."
          },
          {
            type: "true_false",
            question: "Bạc (Ag) là kim loại dẫn điện tốt nhất trong tất cả các kim loại.",
            options: ["Đúng", "Sai"],
            correctAnswer: 0,
            explanation: "Bạc có độ dẫn điện cao nhất trong tất cả các kim loại ở điều kiện tiêu chuẩn."
          },
          {
            type: "short_answer",
            question: "Công thức hóa học của axit sunfuric là gì?",
            correctAnswer: "H2SO4",
            explanation: "H2SO4 là công thức của axit sunfuric (axit sulfuric)."
          },
          {
            type: "multiple_choice",
            question: "Hợp chất nào sau đây là axit mạnh?",
            options: ["CH3COOH", "HCl", "H2S", "HF"],
            correctAnswer: 1,
            explanation: "HCl (axit clohidric) phân ly hoàn toàn trong nước nên là axit mạnh."
          },
          {
            type: "true_false",
            question: "Liên kết trong phân tử NaCl là liên kết cộng hóa trị.",
            options: ["Đúng", "Sai"],
            correctAnswer: 1,
            explanation: "Liên kết trong NaCl là liên kết ion giữa ion Na+ và Cl-, không phải liên kết cộng hóa trị."
          },
          {
            type: "short_answer",
            question: "Ký hiệu hóa học của nguyên tố vàng là gì?",
            correctAnswer: "Au",
            explanation: "Vàng có ký hiệu hóa học là Au (từ tiếng Latin Aurum)."
          },
          {
            type: "multiple_choice",
            question: "Kim loại nào sau đây ở trạng thái lỏng ở điều kiện thường?",
            options: ["Sắt (Fe)", "Vàng (Au)", "Thủy ngân (Hg)", "Bạc (Ag)"],
            correctAnswer: 2,
            explanation: "Thủy ngân (Hg) là kim loại duy nhất ở trạng thái lỏng ở nhiệt độ phòng (nhiệt độ nóng chảy -39°C)."
          },
          {
            type: "true_false",
            question: "Khí metan (CH4) là thành phần chính của khí thiên nhiên.",
            options: ["Đúng", "Sai"],
            correctAnswer: 0,
            explanation: "Metan (CH4) chiếm tỷ lệ lớn nhất (70-90%) trong thành phần khí thiên nhiên."
          },
          {
            type: "short_answer",
            question: "Số proton trong hạt nhân nguyên tử cacbon là bao nhiêu?",
            correctAnswer: "6",
            explanation: "Cacbon có số hiệu nguyên tử Z = 6, tức là có 6 proton trong hạt nhân."
          },
          {
            type: "multiple_choice",
            question: "Phản ứng giữa axit và bazơ tạo thành muối và nước được gọi là phản ứng gì?",
            options: ["Phản ứng oxi hóa – khử", "Phản ứng trung hòa", "Phản ứng cộng", "Phản ứng tách"],
            correctAnswer: 1,
            explanation: "Phản ứng giữa axit và bazơ tạo muối và nước được gọi là phản ứng trung hòa."
          }
        ]
      };
    }

    if (quizData && quizData.questions && req.user && req.user.role === 'admin') {
      try {
        const newQuiz = await prisma.quiz.create({
          data: {
            title: reactionTitle,
            description: reactionDescription || "Tự động sinh",
            createdBy: req.user.id,
              questions: {
                create: quizData.questions.map(q => ({
                  text: q.question,
                  type: q.type || 'multiple_choice',
                  options: JSON.stringify(q.options || []),
                  correctAnswerIndex: q.type === 'short_answer' ? null : (typeof q.correctAnswer === 'number' ? q.correctAnswer : 0),
                  correctAnswerString: q.type === 'short_answer' ? String(q.correctAnswer) : null,
                  difficulty: 'medium',
                  explanation: q.explanation || ''
                }))
              }
          }
        });
        quizData.quizId = newQuiz.id;
      } catch (dbErr) { console.error("DB error:", dbErr); }
    }

    res.json({ success: true, data: quizData, isFallback });
  } catch (error) {
    console.error('Critical error:', error);
    res.status(500).json({ error: 'Lỗi hệ thống' });
  }
};

const generateFeedback = async (req, res) => {
  try {
    const { score, questions, userAnswers, assignmentId } = req.body;

    // Map questions to include their order index (Câu 1, Câu 2...) for AI to reference correctly
    const questionAnalysisData = questions.map((q, idx) => {
      const userAnswer = userAnswers[q.id];
      let isCorrect = false;
      if (q.type === 'short_answer') {
          const ua = String(userAnswer || '').toLowerCase().trim();
          const ca = String(q.correctAnswer || q.correctAnswerString || '').toLowerCase().trim();
          isCorrect = ua === ca && ca !== '';
      } else {
          isCorrect = userAnswer === q.correctAnswerIndex;
      }
      
      return {
        order: idx + 1,
        text: q.text,
        topic: q.topic || 'Chung',
        isCorrect,
        userAnswer: userAnswer !== undefined ? userAnswer : 'Bỏ trống'
      };
    });

    const systemPrompt = `Bạn là một Giáo viên Hóa học ảo tận tâm và giàu kinh nghiệm. 
    Dựa trên kết quả bài thi của học sinh, hãy phân tích chi tiết:
    1. Điểm mạnh: Những chủ đề hoặc dạng câu hỏi học sinh làm tốt.
    2. Điểm yếu: Những kiến thức còn hổng hoặc sai lầm thường gặp. CHỈ RÕ CÂU NÀO HỌC SINH LÀM SAI VÀ THIẾU KIẾN THỨC GÌ Ở CÂU ĐÓ.
       LƯU Ý: Phải sử dụng số thứ tự câu hỏi (Câu 1, Câu 2,...) dựa trên dữ liệu cung cấp, TUYỆT ĐỐI không sử dụng ID từ cơ sở dữ liệu.
    3. Lời khuyên: Các bước cụ thể để cải thiện (ví dụ: xem lại bài học nào, luyện tập thêm dạng gì).
    
    QUY TẮC BẮT BUỘC: 
    - Phản hồi bằng Tiếng Việt.
    - KHÔNG SỬ DỤNG LaTeX hay ký hiệu $ hoặc $$ cho công thức hóa học (ví dụ: viết H2SO4, KMnO4, không viết $H_2SO_4$).
    - Trình bày đẹp mắt bằng Markdown cơ bản (dùng bold, list, emoji). 
    - Giọng văn khích lệ, chuyên nghiệp. Tránh nhận xét quá chung chung.`;
    const userMessage = `Điểm: ${score}%. Chi tiết các câu hỏi theo thứ tự: ${JSON.stringify(questionAnalysisData)}`;
    
    let feedbackText = "";
    if (process.env.COHERE_API_KEY) {
      feedbackText = await callCohereWithRetry(userMessage, systemPrompt, false);
    } else if (process.env.GEMINI_API_KEY) {
      const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
      const result = await model.generateContent(systemPrompt + "\n\n" + userMessage);
      feedbackText = result.response.text();
    }
    const finalFeedback = feedbackText.trim();

    // Lưu vào database nếu có assignmentId
    if (assignmentId && req.user) {
      const { PrismaClient } = require('@prisma/client');
      const prismaLocal = new PrismaClient();
      
      const assignment = await prismaLocal.assignment.findUnique({ where: { id: parseInt(assignmentId) }});
      if (assignment) {
        const examResult = await prismaLocal.examResult.findFirst({
            where: { userId: req.user.id, quizId: assignment.quizId },
            orderBy: { createdAt: 'desc' }
        });
        if (examResult) {
            await prismaLocal.examResult.update({ 
                where: { id: examResult.id }, 
                data: { aiFeedback: finalFeedback }
            });
        }
      }
      await prismaLocal.$disconnect();
    }

    res.json({ success: true, feedback: finalFeedback });
  } catch (error) {
    res.status(500).json({ error: "Lỗi tạo phản hồi" });
  }
};

const generateFallbackFeedback = (score) => {
  if (score >= 80) return "Tốt lắm!";
  if (score >= 50) return "Khá ổn, cần cố gắng.";
  return "Cần ôn tập kỹ hơn.";
};

const runAlchemist = async (req, res) => {
  try {
    const { element1, element2 } = req.body;
    if (!element1 || !element2) {
      return res.status(400).json({ error: "Vui lòng cung cấp 2 chất phản ứng" });
    }

    console.log(`Alchemist: Mixing "${element1}" and "${element2}"`);

    // 1. Try library lookup first for speed
    const builtinResult = lookupReaction(element1, element2);
    if (builtinResult.found) {
      console.log('Alchemist: Found in library');
      return res.json(builtinResult.data);
    }

    console.log('Alchemist: Not in library, calling AI...');

    // 2. Use AI if not in library
    const CHEMISTRY_PROMPT = `Bạn là một giáo viên hóa học khắt khe theo chương trình phổ thông hiện hành.
    QUY TẮC BẮT BUỘC:
    1. Đầu vào phải là tên hoặc công thức hóa học cơ bản, chuẩn xác (KHÔNG chứa hệ số cân bằng như "3HNO3", KHÔNG phải từ ngữ vô nghĩa, KHÔNG phải hợp chất hữu cơ quá phức tạp ngẫu nhiên).
    2. Hai chất này PHẢI có phản ứng thực tế và PHỔ BIẾN trong chương trình hóa học phổ thông (ví dụ: acid + base, kim loại + acid, phản ứng thế, nhiệt phân cơ bản...).
    3. Nếu đầu vào có chứa hệ số (như 3HNO3), hoặc 2 chất không có phản ứng đặc trưng trong sách giáo khoa phổ thông, hoặc là phản ứng oxy hóa hữu cơ ngẫu nhiên (cháy, oxi hóa bởi HNO3/H2SO4 với chất lạ), bạn PHẢI TỪ CHỐI và trả về:
    {
      "resultName": "Không có phản ứng",
      "equation": "Không xảy ra phản ứng phổ thông",
      "phenomenon": "Hai chất này không phản ứng với nhau trong điều kiện thường, hoặc đây không phải phản ứng cơ bản trong chương trình học.",
      "explanation": "Vui lòng nhập các chất hóa học vô cơ hoặc hữu cơ cơ bản (không kèm hệ số) để thử nghiệm.",
      "safety": "An toàn",
      "emoji": "🚫"
    }
    4. Chỉ trả về phản ứng thật nếu nó rất phổ biến:
    {
      "resultName": "Tên sản phẩm chính",
      "equation": "Phương trình hóa học cân bằng",
      "phenomenon": "Hiện tượng (màu sắc, kết tủa, khí...)",
      "explanation": "Giải thích ngắn gọn bản chất hóa học",
      "safety": "Cảnh báo an toàn (nếu có)",
      "emoji": "Một biểu tượng cảm xúc đại diện"
    }
    LƯU Ý: KHÔNG CÓ BẤT KỲ VĂN BẢN NÀO NGOÀI JSON. Không cố gắng cân bằng phản ứng cho các chất ngẫu nhiên không phổ biến.`;

    const userMessage = `Phản ứng giữa "${element1}" và "${element2}"`;

    let reactionData;
    try {
      if (process.env.COHERE_API_KEY) {
        const jsonText = await callCohereWithRetry(userMessage, CHEMISTRY_PROMPT, true);
        reactionData = tryParseJSON(jsonText);
      } else if (process.env.GEMINI_API_KEY) {
        const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
        const result = await model.generateContent(CHEMISTRY_PROMPT + "\n\n" + userMessage);
        reactionData = tryParseJSON(result.response.text());
      }
    } catch (aiError) {
      console.error("Alchemist AI API Error:", aiError);
    }

    if (!reactionData || !reactionData.resultName) {
      console.log('Alchemist: Using fallback result');
      reactionData = {
        resultName: "Không có phản ứng",
        equation: `${element1} + ${element2} -> ?`,
        phenomenon: "Không quan sát thấy hiện tượng gì đặc biệt hoặc AI đang bận.",
        explanation: "Hệ thống không tìm thấy phản ứng này trong cơ sở dữ liệu và AI không thể trả về kết quả lúc này.",
        safety: "Luôn cẩn thận khi thí nghiệm thực tế.",
        emoji: "🤔"
      };
    }

    res.json(reactionData);
  } catch (error) {
    console.error("Alchemist AI Error:", error);
    res.status(500).json({ error: "Lỗi xử lý phản ứng" });
  }
};

const getMoleculeInfo = async (req, res) => {
  try {
    const { substance } = req.body;
    if (!substance || !substance.trim()) {
      return res.json({ valid: false, error: 'Vui lòng nhập tên chất cần tìm kiếm.' });
    }

    const builtinResult = lookupBuiltinMolecule(substance);
    if (builtinResult.found) return res.json(builtinResult.data);
    
    // Try AI if not in library
    try {
      const systemPrompt = `Bạn là chuyên gia hóa học. Nếu chất được yêu cầu là hợp lệ về mặt hóa học, trả về JSON: {"valid": true, "name": "Tên tiếng Việt", "formula": "Công thức hóa học", "description": "Mô tả bằng tiếng Việt ngắn gọn", "properties": [{"label": "Tên thuộc tính", "value": "Giá trị"}]}. Nếu không phải chất hóa học hợp lệ, trả về: {"valid": false}. Chỉ trả về JSON thuần, không có markdown.`;
      let resultText;
      if (process.env.COHERE_API_KEY) {
        resultText = await callCohereWithRetry(`Thông tin chất hóa học: ${substance}`, systemPrompt, true);
      } else if (process.env.GEMINI_API_KEY) {
        const model = genAI.getGenerativeModel({ model: 'gemini-3-flash-preview' });
        const response = await model.generateContent(systemPrompt + '\n\nThông tin chất hóa học: ' + substance);
        resultText = response.response.text();
      } else {
        return res.json({ valid: false, error: `Không tìm thấy chất "${substance}" trong cơ sở dữ liệu.` });
      }

      const parsed = tryParseJSON(resultText);
      if (parsed && parsed.valid === true && parsed.name && parsed.formula) {
        return res.json(parsed);
      } else {
        return res.json({ valid: false, error: `Không tìm thấy thông tin về "${substance}". Vui lòng thử tên khác hoặc công thức hóa học.` });
      }
    } catch (aiErr) {
      console.error('AI lookup failed for:', substance, aiErr.message);
      return res.json({ valid: false, error: `Không tìm thấy thông tin về "${substance}". Vui lòng kiểm tra lại tên chất hoặc công thức.` });
    }
  } catch (error) { 
    console.error('getMoleculeInfo error:', error);
    res.json({ valid: false, error: 'Đã xảy ra lỗi. Vui lòng thử lại.' }); 
  }
};

const getMoleculeStructure = async (req, res) => {
  try {
    const { substance, englishName, formula } = req.body;
    let structure = await generateMoleculeSDF(englishName || substance, formula || "");
    res.json({ success: true, moleculeStructure: structure });
  } catch (error) { res.status(500).json({ error: "Lỗi server" }); }
};

module.exports = {
  chatWithAI,
  generateQuiz,
  runAlchemist,
  getMoleculeInfo,
  getMoleculeStructure,
  generateFeedback
};
