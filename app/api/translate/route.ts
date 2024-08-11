import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

export async function POST(req: Request) {
    try {
        const { sourceData, targetLanguage } = await req.json();

        if (!sourceData || !targetLanguage) {
            return NextResponse.json({ error: 'Source data and target language are required.' }, { status: 400 });
        }

        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            // Mock translation logic for demo
            const translated: any = {};
            for (const key in sourceData) {
                const val = sourceData[key];
                if (typeof val === 'string') {
                    // Simple mock mapping to show it's working
                    let t = val;
                    if (targetLanguage === 'ES') t = '[ES] ' + val;
                    if (targetLanguage === 'FR') t = '[FR] ' + val;
                    if (targetLanguage === 'DE') t = '[DE] ' + val;
                    if (targetLanguage === 'JA') t = '[JA] ' + val;
                    if (targetLanguage === 'ZH') t = '[ZH] ' + val;
                    translated[key] = t;
                } else {
                    translated[key] = val; // Nested mock not handled perfectly in this simple demo script
                }
            }
            return NextResponse.json(translated);
        }

        const systemPrompt = \`You are an expert software localizer. 
        The user will provide a JSON object of key-value pairs (i18n strings).
        Translate the VALUES into \${targetLanguage}.
        
        CRITICAL RULES:
        1. Keep the JSON structure and all JSON keys EXACTLY the same.
        2. ONLY translate the string values.
        3. DO NOT translate ANY text inside {{}} or {} brackets. E.g., "Hello {{name}}" -> "Hola {{name}}" (Spanish).
        4. Output strictly valid JSON with no markdown wrapping.\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo-1106',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: JSON.stringify(sourceData) }
            ],
            temperature: 0.1,
        });

        const content = response.choices[0].message.content || '{}';
        const parsed = JSON.parse(content);

        return NextResponse.json(parsed);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
