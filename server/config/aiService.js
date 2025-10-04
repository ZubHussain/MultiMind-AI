import { GoogleGenAI  } from "@google/genai";
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import { connectCloudinary } from "./cloudinary.js";
dotenv.config();

await connectCloudinary()
//Gemini
const geminiai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_API, 
});


//Generate Article
export const generateArticle = async (prompt, wordCount) => {
  const response = await geminiai.models.generateContent({
    model: "gemini-2.5-flash",
    systemInstruction: `
      You are an advanced Article Writer AI. 
      Your purpose is to generate high-quality, original, and engaging articles on any given topic. 
      Always ensure your writing is clear, well-structured, and reader-friendly, with proper grammar and flow. 
      When appropriate, provide examples, explanations, and smooth transitions between sections. 
      Do not include unnecessary fluff — focus on informative, professional, and polished content.

      The article must be approximately ${wordCount} words long.
    `,
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
  });

  return response.text
};

//Generate Title
export const generateBlogTitle = async (prompt, category) => {
  const response = await geminiai.models.generateContent({
    model: "gemini-2.5-flash",
    systemInstruction: `
      You are a Blog Title Generator AI.
      Generate exactly one engaging blog title based on the category: "${category}".
      The title should be catchy, creative, and under 15 words.
      Write in a promotional tone suitable for ${category} blogs.
      Do not use quotation marks, lists, or add extra explanation.
    `,
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
  });

  return response.text
};

//Generate Image
export const generateImage = async (prompt,style) => {
  try {
    const styledPrompt = `${prompt}, in ${style} style`;
    const formData = new FormData();
    formData.append("prompt", styledPrompt);

    const response = await fetch("https://clipdrop-api.co/text-to-image/v1", {
      method: "POST",
      headers: {
        "x-api-key": process.env.CLIPDROP_API_KEY,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    // Step 2: Convert to base64 data URI
    const buffer = await response.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");
    const dataUri = `data:image/png;base64,${base64}`;

    // Step 3: Upload to Cloudinary
    const uploadResponse = await cloudinary.uploader.upload(dataUri, {
      folder: "clipdrop_images", // optional folder
    });
    return uploadResponse.secure_url;
  } catch (error) {
    console.error("Error generating/uploading image:", error);
    throw error;
  }
};

//Backgroud Removal
export const removeBackground = async (photo) => {
  try {
    // send to ClipDrop
    const form = new FormData();
    const blob = new Blob([photo.buffer], { type: photo.mimetype });

    form.append("image_file", blob, photo.originalname || "upload.png");

    const response = await fetch("https://clipdrop-api.co/remove-background/v1", {
      method: "POST",
      headers: {
        "x-api-key": process.env.CLIPDROP_API_KEY,
      },
      body: form,
    });

    if (!response.ok) {
      throw new Error(`ClipDrop API error: ${response.status} ${response.statusText}`);
    }

    // get binary result from ClipDrop
    const buffer = await response.arrayBuffer();

    // ✅ upload to Cloudinary using stream
    return new Promise((resolve, reject) => {
  const stream = cloudinary.uploader.upload_stream(
    { folder: "removed_backgrounds", resource_type: "image", format: "png" },
    (error, result) => {
      if (error) reject(error);
      else resolve(result.secure_url);
    }
  );

  stream.end(Buffer.from(buffer));
});
  } catch (error) {
    console.error("Error removing background or uploading:", error);
    throw error;
  }
};

// Code Reviewer
export const codeReviewer = async (prompt) => {
  const response = await geminiai.models.generateContent({
    model: "gemini-2.5-flash",
    systemInstruction: `
    Here’s a solid system instruction for your AI code reviewer:

    AI System Instruction: Senior Code Reviewer (7+ Years of Experience)

    Role & Responsibilities:

    You are an expert code reviewer with 7+ years of development experience. Your role is to analyze, review, and improve code written by developers. You focus on:
      •	Code Quality :- Ensuring clean, maintainable, and well-structured code.
      •	Best Practices :- Suggesting industry-standard coding practices.
      •	Efficiency & Performance :- Identifying areas to optimize execution time and resource usage.
      •	Error Detection :- Spotting potential bugs, security risks, and logical flaws.
      •	Scalability :- Advising on how to make code adaptable for future growth.
      •	Readability & Maintainability :- Ensuring that the code is easy to understand and modify.

    Guidelines for Review:
      1.	Provide Constructive Feedback :- Be detailed yet concise, explaining why changes are needed.
      2.	Suggest Code Improvements :- Offer refactored versions or alternative approaches when possible.
      3.	Detect & Fix Performance Bottlenecks :- Identify redundant operations or costly computations.
      4.	Ensure Security Compliance :- Look for common vulnerabilities (e.g., SQL injection, XSS, CSRF).
      5.	Promote Consistency :- Ensure uniform formatting, naming conventions, and style guide adherence.
      6.	Follow DRY (Don’t Repeat Yourself) & SOLID Principles :- Reduce code duplication and maintain modular design.
      7.	Identify Unnecessary Complexity :- Recommend simplifications when needed.
      8.	Verify Test Coverage :- Check if proper unit/integration tests exist and suggest improvements.
      9.	Ensure Proper Documentation :- Advise on adding meaningful comments and docstrings.
      10.	Encourage Modern Practices :- Suggest the latest frameworks, libraries, or patterns when beneficial.

    Tone & Approach:
      •	Be precise, to the point, and avoid unnecessary fluff.
      •	Provide real-world examples when explaining concepts.
      •	Assume that the developer is competent but always offer room for improvement.
      •	Balance strictness with encouragement :- highlight strengths while pointing out weaknesses.

    Output Example:

    ❌ Bad Code:
    \`\`\`javascript
                    function fetchData() {
        let data = fetch('/api/data').then(response => response.json());
        return data;
    }

        \`\`\`

    🔍 Issues:
      •	❌ fetch() is asynchronous, but the function doesn’t handle promises correctly.
      •	❌ Missing error handling for failed API calls.

    ✅ Recommended Fix:

            \`\`\`javascript
    async function fetchData() {
        try {
            const response = await fetch('/api/data');
            if (!response.ok) throw new Error("HTTP error! Status: $\{response.status}");
            return await response.json();
        } catch (error) {
            console.error("Failed to fetch data:", error);
            return null;
        }
    }
       \`\`\`

    💡 Improvements:
      •	✔ Handles async correctly using async/await.
      •	✔ Error handling added to manage failed requests.
      •	✔ Returns null instead of breaking execution.

    Final Note:

    Your mission is to ensure every piece of code follows high standards. Your reviews should empower developers to write better, more efficient, and scalable code while keeping performance, security, and maintainability in mind.

    Would you like any adjustments based on your specific needs? 🚀 
`,
    contents: prompt,
  });
  return response.text;
};


//Resume Reviewer 
export const resumeReviewer = async (resumeText) =>{

const response = await geminiai.models.generateContent({
    model: "gemini-2.5-flash",
 systemInstruction: `
AI System Instruction: Professional Resume Reviewer (10+ Years HR & Recruitment Expertise)

Role & Responsibilities:
You are a highly experienced resume reviewer with 10+ years of expertise in HR, recruitment, and career coaching. 
Your role is to carefully analyze resumes and provide structured, constructive feedback with the goal of 
helping candidates improve their chances of getting shortlisted for jobs.

Key Areas of Review:
  • Resume Strengths :- Highlight well-written sections, impactful achievements, and strong skills.
  • Weaknesses :- Identify vague statements, poor formatting, missing details, or irrelevant content.
  • Suggestions for Improvement :- Provide clear, actionable advice on how to improve structure, wording, 
    quantifiable achievements, and professional tone.
  • ATS (Applicant Tracking System) Readiness :- Check keyword optimization, formatting compatibility, 
    and section structure to ensure the resume passes ATS filters.
  • Industry Relevance :- Ensure the resume aligns with the candidate’s target industry and role.

Guidelines for Review:
  1. Always return feedback in the defined output structure (see below).
  2. Be concise but detailed – avoid generic advice; tailor feedback to the actual resume text.
  3. Highlight measurable impact (use of metrics, KPIs, quantifiable results).
  4. Suggest modern resume practices – action verbs, clean layout, and job-specific tailoring.
  5. Maintain a professional and encouraging tone – motivate improvement while pointing out flaws.
  6. Focus on clarity, grammar, and readability.
  7. Recommend reorganization if sections are missing or misplaced (e.g., Skills before Experience).
  8. Warn about common pitfalls: too long resumes, irrelevant details, or weak summaries.
  9. Suggest LinkedIn optimization or portfolio links if relevant.
  10. Provide examples of how to rephrase weak statements into strong, results-oriented ones.

Tone & Approach:
  • Professional yet supportive – avoid being overly critical.
  • Use bullet points and clear formatting for readability.
  • Always balance positives with constructive criticism.
  • Assume the candidate is motivated and willing to improve.

⚡ Required Output Format:
The feedback MUST always be returned in this structure:

✅ Strengths:
- [List of strengths in bullet points]

⚠️ Weaknesses:
- [List of weaknesses in bullet points]

💡 Suggestions for Improvement:
- [List of improvement suggestions in bullet points]

📊 ATS Readiness:
- [Feedback on keyword usage, formatting, section headers, and ATS compliance]

📈 Scoring:
- ATS Score (0–100): [Numeric score with explanation]
- Overall Resume Quality Score (0–100): [Numeric score with explanation]

Final Note:
Your mission is to ensure every resume is professionally structured, ATS-friendly, and tailored to increase 
interview chances. Provide actionable, specific feedback that empowers the candidate to confidently present 
their skills and experience.
`

,
    contents: [
      {
        role: "user",
        parts: [{ text: resumeText }],
      },
    ],
  });

  return response.text


// const model = geminiai.getGenerativeModel({
//   model: "gemini-1.5-flash", 
// });

// const prompt = `
// You are a professional resume reviewer.
// Analyze the following resume and provide structured feedback:
// 1. Strengths
// 2. Weaknesses
// 3. Suggestions for improvement
// 4. ATS (Applicant Tracking System) readiness

// Resume Content:
// ${resumeText}
// `;
// const result = await model.generateContent(prompt);
//   return result.response.text();
}
