const functions = require("firebase-functions");
const admin = require("firebase-admin");
const { GoogleGenerativeAI } = require("@google/generative-ai");

admin.initializeApp();
const db = admin.firestore();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.geminiAnalyze = functions.firestore
  .document("issues/{issueId}")
  .onCreate(async (snap) => {
    const data = snap.data();
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
You are a maintenance assistant.
Classify the issue and assign priority.

Issue:
"${data.description}"

Respond ONLY in JSON:
{ "category": "", "priority": "Low | Medium | Critical" }
`;

    let category = "General Issue";
    let priority = "Medium";

    try {
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const parsed = JSON.parse(text);
      category = parsed.category;
      priority = parsed.priority;
    } catch (e) {}

    await snap.ref.update({
      aiCategory: category,
      priority: priority,
      aiProcessed: true
    });
  });
