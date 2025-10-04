import fs from "fs";
import PDFParser from "pdf2json";
import { generateArticle,generateBlogTitle,generateImage,removeBackground,codeReviewer,resumeReviewer} from "../config/aiService.js";

export const ArticleWriter = async (req, res) => {
  try {
    const { prompt, wordCount } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    if (!wordCount || isNaN(wordCount) || wordCount <= 0) {
      return res.status(400).json({ error: "A valid wordCount is required" });
    }

    const result = await generateArticle(prompt, wordCount);

    res.status(200).json({ 
      success: true,
      wordCount,
      article: result 
    });
  } catch (err) {
    console.error("Error in ArticleWriter:", err);
    res.status(500).json({ error: "Failed to generate article" });
  }
};


export const TitleGenerator = async (req, res) => {
 try {
    const { prompt, category } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    if (!category) {
      return res.status(400).json({ error: "Category is required" });
    }

    const result = await generateBlogTitle(prompt, category);

    res.status(200).json({
      success: true,
      category,
      title: result,
    });
  } catch (err) {
    console.log("Error in BlogTitleGenerator:", err);
    res.status(500).json({ error: "Failed to generate blog title" });
  }
};


export const ImageGenerator = async (req, res) => {
  try {
    const { prompt,style } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }
    if (!style) {
      return res.status(400).json({ error: "Style is required" });
    }

    const image = await generateImage(prompt);

    res.status(200).json({
      success: true,
      image
    });
  } catch (err) {
    console.error("Error in ImageGenerator:", err);
    res.status(500).json({ error: "Failed to generate image" });
  }
};


export const BackgroundRemoval = async (req,res)=>{
  try {
    const image = req.file;
    if (!image) {
      return res.status(400).json({ error: "No image file provided" });
    }

    const imageUrl = await removeBackground(image);
    res.json({ success: true, url: imageUrl });
  } catch (error) {
    console.error("Error in BackgroundRemoval:", error);
    res.status(500).json({ error: "Background removal failed" });
  }
}


export const CodeReviewer = async (req,res)=>{
  try {
    const code = req.body.code;
    
    if (!code) {
      return res.status(400).json({ error: "Prompt is required" });
    }
    const result = await codeReviewer(code);
    res.json({ response: result });
  } catch (err) {
    res.status(500).json({ error: "Failed to generate response" });
  }
}

export const ResumeReviewer = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Save buffer to a temp file
    const tempPath = `uploads/${Date.now()}-${req.file.originalname}`;
    fs.writeFileSync(tempPath, req.file.buffer);

    const pdfParser = new PDFParser();

    pdfParser.on("pdfParser_dataError", (err) => {
      console.error(err.parserError);
      fs.unlinkSync(tempPath);
      res.status(500).json({ error: "Failed to parse PDF" });
    });

    pdfParser.on("pdfParser_dataReady", async (pdfData) => {
      try {
        let text = "";
        pdfData.Pages.forEach((page) => {
          page.Texts.forEach((t) => {
            t.R.forEach((r) => {
              text += decodeURIComponent(r.T) + " ";
            });
          });
          text += "\n";
        });

        // Send text to Gemini AI **inside the callback**
        const review = await resumeReviewer(text);

        res.json({ success: true, resumeText: text, review });

        // Delete temp file
        fs.unlinkSync(tempPath);
      } catch (aiError) {
        console.error("Gemini AI error:", aiError);
        fs.unlinkSync(tempPath);
        res.status(500).json({ error: "Failed to review resume with AI" });
      }
    });

    pdfParser.loadPDF(tempPath);

  } catch (error) {
    console.error("Resume review error:", error);
    res.status(500).json({ error: "Failed to review resume" });
  }
};
