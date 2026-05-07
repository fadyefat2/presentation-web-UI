import { NextResponse } from 'next/server';
import fs from 'fs';

const imagePaths = {
  '1': 'C:/Users/Fady/.gemini/antigravity/brain/289af4b2-c9f6-4fcc-bf9c-783755126645/pitch_deck_ai_1778156208903.png',
  '2': 'C:/Users/Fady/.gemini/antigravity/brain/289af4b2-c9f6-4fcc-bf9c-783755126645/annual_report_corp_1778156223594.png',
  '3': 'C:/Users/Fady/.gemini/antigravity/brain/289af4b2-c9f6-4fcc-bf9c-783755126645/product_launch_keynote_1778156236852.png',
  '4': 'C:/Users/Fady/.gemini/antigravity/brain/289af4b2-c9f6-4fcc-bf9c-783755126645/strategy_board_vision_1778156255917.png',
  'before': 'C:/Users/Fady/.gemini/antigravity/brain/289af4b2-c9f6-4fcc-bf9c-783755126645/before_slide_generic_1778157671456.png',
  'after': 'C:/Users/Fady/.gemini/antigravity/brain/289af4b2-c9f6-4fcc-bf9c-783755126645/after_slide_premium_1778157687633.png',
  'hero1': 'C:/Users/Fady/.gemini/antigravity/brain/289af4b2-c9f6-4fcc-bf9c-783755126645/hero_slide_global_map_1778158992211.png',
  'hero2': 'C:/Users/Fady/.gemini/antigravity/brain/289af4b2-c9f6-4fcc-bf9c-783755126645/hero_slide_financial_growth_1778159006153.png',
  'hero3': 'C:/Users/Fady/.gemini/antigravity/brain/289af4b2-c9f6-4fcc-bf9c-783755126645/hero_slide_product_render_1778159018665.png'
};

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const imagePath = imagePaths[id as keyof typeof imagePaths];
  
  if (!imagePath || !fs.existsSync(imagePath)) {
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
