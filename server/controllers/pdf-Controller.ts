import { Request, Response, NextFunction } from 'express';
import { PDFParse } from 'pdf-parse';
import { db } from '../config/db-config';
import { documents } from '../config/db-schema';
import { generateEmbeddings } from '../utils/embeddings';
import { chunkContent } from '../utils/chunking';
import { BadRequestError } from '../errors/index';

export const handlePdfUpload = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const file = req.file;
    if (!file) {
      return next(new BadRequestError('No file uploaded'));
      // return res.status(400).json({ success: false, error: 'No file uploaded' });
    }

    // Convert File to Buffer and extract text
    const parser = new PDFParse({ data: file.buffer });
    const data = await parser.getText();

    if (!data.text || data.text.trim().length === 0) {
      return next(new BadRequestError('No text found in PDF'));
      // return res.status(400).json({ success: false, error: 'No text found in PDF' });
    }

    const chunks = await chunkContent(data.text);
    const embeddings = await generateEmbeddings(chunks);

    const records = chunks.map((chunk, index) => ({
      content: chunk,
      embedding: embeddings[index],
    }));

    await db.insert(documents).values(records);
    await parser.destroy();

    res.json({
      success: true,
      message: `Created ${records.length} searchable chunks`,
    });
  } catch (error) {
    console.error('PDF processing error:', error);
    next(error);
  }
};
