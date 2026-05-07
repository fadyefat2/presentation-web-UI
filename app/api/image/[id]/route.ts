import { NextResponse } from 'next/server';
import fs from 'fs';

import path from 'path';

const imagePaths = {
  '1': 'public/assets/1.png',
  '2': 'public/assets/2.png',
  '3': 'public/assets/3.png',
  '4': 'public/assets/4.png',
  'before': 'public/assets/before.png',
  'after': 'public/assets/after.png',
  'hero1': 'public/assets/hero1.png',
  'hero2': 'public/assets/hero2.png',
  'hero3': 'public/assets/hero3.png'
};

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const relativePath = imagePaths[id as keyof typeof imagePaths];
  
  if (!relativePath) {
    return new NextResponse('Not found', { status: 404 });
  }

  const imagePath = path.join(process.cwd(), relativePath);
  
  if (!fs.existsSync(imagePath)) {
    return new NextResponse('Not found', { status: 404 });
  }
  
  const fileBuffer = fs.readFileSync(imagePath);
  
  return new NextResponse(fileBuffer, {
    headers: { 
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable'
    },
  });
}
