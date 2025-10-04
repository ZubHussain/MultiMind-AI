import express from 'express';
import { ArticleWriter,TitleGenerator,ImageGenerator,BackgroundRemoval,CodeReviewer,ResumeReviewer } from '../controllers/aiController.js'; 
import multer from "multer";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });



router.post('/article-writer',ArticleWriter)
router.post('/title-generator',TitleGenerator)
router.post('/image-generator',ImageGenerator)
router.post('/code-reviewer',CodeReviewer)
router.post('/background-removal',upload.single("image"),BackgroundRemoval)
router.post('/resume-reviewer',upload.single("file"),ResumeReviewer)



export default router;