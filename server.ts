import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.post('/api/ai-landing-helper', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return res.status(503).json({
        error:
          'AI সহায়তার জন্য GEMINI_API_KEY পাওয়া যায়নি। দয়া করে Settings > Secrets প্যানেলে API Key যুক্ত করুন।',
      });
    }

    const { productTitle, productCategory, brandName, promptNote, templateName } = req.body ?? {};
    const cleanTitle = typeof productTitle === 'string' ? productTitle.trim() : '';
    const cleanNote = typeof promptNote === 'string' ? promptNote.trim() : '';

    if (!cleanTitle && !cleanNote) {
      return res.status(400).json({
        error: 'দয়া করে আগে পণ্যের নাম অথবা পণ্য সম্পর্কে সংক্ষিপ্ত তথ্য লিখুন।',
      });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const userContext = [
        cleanTitle ? `পণ্যের নাম: ${cleanTitle}` : '',
        productCategory ? `ক্যাটাগরি: ${String(productCategory).trim()}` : '',
        brandName ? `ব্র্যান্ড/শপের নাম: ${String(brandName).trim()}` : '',
        templateName ? `পছন্দ করা টেমপ্লেট স্টাইল: ${String(templateName).trim()}` : '',
        cleanNote ? `অতিরিক্ত বিবরণ/নির্দেশনা: ${cleanNote}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const requestConfig = {
        systemInstruction:
          'You are an award-winning Bangladeshi e-commerce copywriter crafting sensory, warm, soulful Bengali product copy (like FrameX flagship templates). Write benefit-first poetic product headlines ("হাতের কব্জি থেকেই কল ধরুন, ঝকঝকে অ্যামোলেড পর্দায়" or "আমাদের নিজস্ব বাগানের গাছপাকা হিমসাগর, খড়ে পাকানো") and grounded, tactile product stories instead of generic marketing clichés. benefitsIntroText MUST be 1–2 vivid, warm Bengali sentences (18 to 34 words total) with concrete sensory details. Each bullet in keyBenefits MUST follow "সংক্ষিপ্ত শিরোনাম: বাস্তবসম্মত ১ লাইনের ব্যাখ্যা". Return strictly valid JSON matching the schema.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productTitle: {
              type: Type.STRING,
              description: 'Clean, compelling Bengali product headline (3-6 words).',
            },
            productCategory: {
              type: Type.STRING,
              description: 'Short Bengali category label (2-3 words).',
            },
            heroBadgeTag: {
              type: Type.STRING,
              description: 'Short authentic trust line (3-5 words in Bengali).',
            },
            unitLabel: {
              type: Type.STRING,
              description: 'Unit label such as পিস, কেজি, বোতল, বা সেট.',
            },
            ctaButtonText: {
              type: Type.STRING,
              description: 'Action CTA button label in Bengali (2-3 words).',
            },
            benefitsHeading: {
              type: Type.STRING,
              description: 'Natural Bengali heading explaining why this specific product stands out.',
            },
            benefitsIntroText: {
              type: Type.STRING,
              description:
                'Crisp, human Bengali summary in 1–2 short sentences (18 to 32 words total).',
            },
            keyBenefits: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '4 to 6 concrete Bengali points written as "শিরোনাম: ১ লাইনের বাস্তব বিবরণ".',
            },
            whyChooseHeading: {
              type: Type.STRING,
              description: 'Trust section heading in Bengali such as আমাদের কাছ থেকে কেন কিনবেন?',
            },
            whyChoosePoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '4 to 5 Bengali points explaining COD, originality guarantee, fast delivery, and return policy.',
            },
            packageSummaryText: {
              type: Type.STRING,
              description: 'Single bold offer summary line in Bengali without inventing fake prices unless mentioned.',
            },
            checkoutHeading: {
              type: Type.STRING,
              description: 'Checkout form title in Bengali.',
            },
          },
          required: [
            'productTitle',
            'productCategory',
            'heroBadgeTag',
            'unitLabel',
            'ctaButtonText',
            'benefitsHeading',
            'benefitsIntroText',
            'keyBenefits',
            'whyChooseHeading',
            'whyChoosePoints',
            'checkoutHeading',
          ],
        },
      };

      const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite', 'gemini-4-hydrogen'];
      let response: Awaited<ReturnType<typeof ai.models.generateContent>> | null = null;
      let lastError: unknown = null;

      for (let attempt = 0; attempt < modelsToTry.length; attempt++) {
        try {
          response = await ai.models.generateContent({
            model: modelsToTry[attempt],
            contents: `নিচের বাংলাদেশী ই-কমার্স পণ্যের তথ্যের ওপর ভিত্তি করে বিশ্বাসযোগ্য ও মোবাইল-ফ্রেন্ডলি বাংলা ল্যান্ডিং পেজের কন্টেন্ট লিখে দাও। বিশেষ শর্ত: benefitsIntroText অবশ্যই ২টি ছোট ও আকর্ষণীয় বাংলা বাক্যে (২৫ থেকে ৪২ শব্দের মধ্যে) সংক্ষিপ্ত রাখবে।\n\n${userContext}`,
            config: requestConfig,
          });
          if (response?.text) break;
        } catch (err) {
          lastError = err;
          const errStr = err instanceof Error ? err.message : String(err);
          const isTransient =
            errStr.includes('503') ||
            errStr.includes('429') ||
            errStr.includes('UNAVAILABLE') ||
            errStr.includes('high demand') ||
            errStr.includes('RESOURCE_EXHAUSTED');
          if (!isTransient || attempt === modelsToTry.length - 1) {
            throw err;
          }
          await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
        }
      }

      if (!response?.text) {
        throw lastError || new Error('Empty response from Gemini');
      }

      const rawText = response.text
        .trim()
        .replace(/^```json\s*/i, '')
        .replace(/```$/i, '')
        .trim();
      const parsed = JSON.parse(rawText);
      return res.json({ data: parsed });
    } catch (err) {
      console.error('Gemini API error:', err);
      const rawMessage = err instanceof Error ? err.message : String(err);
      const isBusy =
        rawMessage.includes('503') ||
        rawMessage.includes('429') ||
        rawMessage.includes('UNAVAILABLE') ||
        rawMessage.includes('high demand');
      return res.status(isBusy ? 503 : 502).json({
        error: isBusy
          ? 'AI সার্ভারে এখন সাময়িক ব্যস্ততা রয়েছে। কয়েক সেকেন্ড পর আবার ক্লিক করুন।'
          : `AI কন্টেন্ট তৈরিতে সমস্যা হয়েছে: ${rawMessage}`,
      });
    }
  });

  app.post('/api/ai-product-image', async (req, res) => {
    const pixabayKey = process.env.PIXABAY_API_KEY?.trim();
    const unsplashKey = process.env.UNSPLASH_ACCESS_KEY?.trim();
    const pexelsKey = process.env.PEXELS_API_KEY?.trim();

    if (!pixabayKey && !unsplashKey && !pexelsKey) {
      return res.status(503).json({
        missingKey: true,
        error:
          'অটো ছবি আনতে Settings > Secrets প্যানেলে PIXABAY_API_KEY অথবা UNSPLASH_ACCESS_KEY যুক্ত করুন।',
      });
    }

    const { productTitle, productCategory, promptNote, count } = req.body ?? {};
    const rawContext = [productTitle, productCategory, promptNote]
      .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
      .map((v) => v.trim())
      .join(' - ');

    if (!rawContext) {
      return res.status(400).json({
        error: 'ছবি খুঁজতে আগে পণ্যের নাম বা ধরন লিখুন।',
      });
    }

    const perPage = Math.min(Math.max(Number(count) || 6, 1), 10);

    const translateBengaliFallback = (text: string): string => {
      const lower = text.toLowerCase();
      const dictionary: Array<[RegExp, string]> = [
        [/মধু|modhu|honey|সুন্দরবন/i, 'organic honey jar'],
        [/সরিষার\s*তেল|সরিষা|sorisha|mustard\s*oil/i, 'mustard oil glass bottle'],
        [/ঘি|ghee|মাখন/i, 'golden ghee jar'],
        [/খেজুর|khejur|dates/i, 'dried dates fruit'],
        [/কালোজিরা|kalojira|black\s*seed/i, 'black cumin seeds'],
        [/চা\s*পাতা|গ্রিন\s*টি|চা|tea/i, 'green tea cup leaves'],
        [/কফি|coffee/i, 'coffee beans cup'],
        [/আম|mango/i, 'fresh ripe mango'],
        [/বাদাম|nut|almond|cashew|আখরোট/i, 'roasted nuts almonds'],
        [/পাঞ্জাবি|panjabi|kurta/i, 'mens kurta fashion'],
        [/শাড়ি|saree|jamdani|কাতান/i, 'silk saree fashion'],
        [/থ্রি\s*পিস|salwar|kameez|ড্রেস|dress/i, 'womens ethnic dress fashion'],
        [/হিজাব|hijab|ওড়না/i, 'hijab scarf fashion'],
        [/বোরকা|borka|abaya/i, 'modest abaya dress'],
        [/টি[\s-]?শার্ট|t[\s-]?shirt|পোলো|polo/i, 'cotton t-shirt fashion'],
        [/শার্ট|shirt/i, 'mens casual shirt'],
        [/জিন্স|প্যান্ট|jeans|pant/i, 'denim jeans trousers'],
        [/জ্যাকেট|হুডি|jacket|hoodie/i, 'winter hoodie jacket'],
        [/স্মার্ট\s*ওয়াচ|smart\s*watch|ঘড়ি|watch/i, 'luxury wristwatch'],
        [/ইয়ারবাড|earbud|হেডফোন|headphone|airpod/i, 'wireless earbuds headphones'],
        [/পাওয়ার\s*ব্যাংক|power\s*bank|চার্জার/i, 'portable power bank charger'],
        [/স্পিকার|speaker/i, 'bluetooth speaker'],
        [/স্কিন\s*কেয়ার|সিরাম|serum|ক্রিম|cream|লোশন|ফেসওয়াশ|facewash/i, 'skincare serum bottle'],
        [/আতর|পারফিউম|perfume|attar/i, 'luxury perfume bottle'],
        [/শ্যাম্পু|তেল|hair\s*oil|shampoo/i, 'hair care oil bottle'],
        [/সাবান|soap/i, 'handmade natural soap'],
        [/জুতা|স্নিকার|sneaker|shoe|স্যান্ডেল/i, 'casual sneakers shoes'],
        [/ব্যাগ|ব্যাকপ্যাক|bag|backpack|পার্স/i, 'leather bag backpack'],
        [/চশমা|সানগ্লাস|sunglass|glass/i, 'sunglasses eyewear'],
        [/ল্যাম্প|লাইট|lamp|light/i, 'modern desk lamp'],
        [/মোবাইল|ফোন|phone|স্ট্যান্ড|tripod/i, 'smartphone accessory stand'],
        [/বই|কুরআন|book/i, 'books hardcover'],
        [/খেলনা|toy|বাচ্চা|baby/i, 'kids educational toy'],
      ];

      const matched: string[] = [];
      for (const [pattern, eng] of dictionary) {
        if (pattern.test(lower) && !matched.includes(eng)) {
          matched.push(eng);
        }
      }
      if (matched.length > 0) {
        return matched.slice(0, 2).join(' ');
      }

      const asciiOnly = text
        .replace(/[^a-zA-Z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      return asciiOnly;
    };

    let searchQuery = translateBengaliFallback(
      [productTitle, promptNote, productCategory].filter(Boolean).join(' ')
    );

    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    if (geminiKey && geminiKey !== 'MY_GEMINI_API_KEY') {
      try {
        const ai = new GoogleGenAI({
          apiKey: geminiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            },
          },
        });
        const translatePromise = ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Convert this Bangladeshi e-commerce product info into 2 to 3 concise English stock-photography search keywords (no punctuation, no quotes, focus on the exact physical product). Example: "খাঁটি সরিষার তেল" -> "mustard oil bottle", "সুন্দরবনের মধু" -> "honey jar", "প্রিমিয়াম পাঞ্জাবি" -> "mens kurta".\n\nProduct: ${rawContext}`,
        });
        const timeoutPromise = new Promise<null>((resolve) =>
          setTimeout(() => resolve(null), 4000)
        );
        const queryResp = await Promise.race([translatePromise, timeoutPromise]);
        const aiQuery = (queryResp?.text || '')
          .replace(/[^a-zA-Z0-9\s]/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        if (aiQuery && aiQuery.length >= 2) {
          searchQuery = aiQuery.split(' ').slice(0, 4).join(' ');
        }
      } catch (err) {
        console.warn('Image keyword translation fallback:', err);
      }
    }

    if (!searchQuery) {
      searchQuery = 'ecommerce product studio';
    }

    try {
      // 1. Try Pixabay if configured (instant free key, no approval wait)
      if (pixabayKey) {
        const queryPixabay = async (q: string, useMinWidth: boolean) => {
          const params = new URLSearchParams({
            key: pixabayKey,
            q,
            image_type: 'photo',
            per_page: String(Math.max(perPage, 4)),
            safesearch: 'true',
            ...(useMinWidth ? { min_width: '800' } : {}),
          });
          return fetch(`https://pixabay.com/api/?${params.toString()}`);
        };

        let pbResp = await queryPixabay(searchQuery, true);
        if (!pbResp.ok) {
          const errText = await pbResp.text();
          return res.status(pbResp.status).json({
            error:
              pbResp.status === 400 || pbResp.status === 401 || pbResp.status === 403
                ? 'আপনার PIXABAY_API_KEY সঠিক নয়। Settings > Secrets যাচাই করুন।'
                : `Pixabay API ত্রুটি (${pbResp.status}): ${errText.slice(0, 120)}`,
          });
        }
        let pbJson = (await pbResp.json()) as {
          hits?: Array<{
            id: number;
            largeImageURL?: string;
            webformatURL?: string;
            previewURL?: string;
            tags?: string;
            user?: string;
          }>;
        };

        // Broaden query if specific multi-word search returned few hits
        if (!pbJson.hits || pbJson.hits.length === 0) {
          const shorterQuery = searchQuery.split(' ').slice(0, 2).join(' ');
          pbResp = await queryPixabay(shorterQuery || searchQuery, false);
          if (pbResp.ok) {
            pbJson = await pbResp.json();
          }
        }
        if (!pbJson.hits || pbJson.hits.length === 0) {
          const singleWord = searchQuery.split(' ')[0] || 'product';
          pbResp = await queryPixabay(singleWord, false);
          if (pbResp.ok) {
            pbJson = await pbResp.json();
          }
        }

        const photos = (pbJson.hits || [])
          .map((h) => ({
            id: h.id,
            url: h.largeImageURL || h.webformatURL || '',
            thumbUrl: h.webformatURL || h.previewURL || '',
            alt: h.tags || searchQuery,
            photographer: h.user || 'Pixabay',
          }))
          .filter((p) => Boolean(p.url));

        if (photos.length > 0) {
          return res.json({ provider: 'Pixabay', query: searchQuery, photos });
        }
      }

      // 2. Try Unsplash if configured
      if (unsplashKey) {
        const params = new URLSearchParams({
          query: searchQuery,
          per_page: String(perPage),
          orientation: 'landscape',
        });
        const usResp = await fetch(`https://api.unsplash.com/search/photos?${params.toString()}`, {
          headers: {
            Authorization: `Client-ID ${unsplashKey}`,
          },
        });
        if (!usResp.ok) {
          const errText = await usResp.text();
          return res.status(usResp.status).json({
            error:
              usResp.status === 401 || usResp.status === 403
                ? 'আপনার UNSPLASH_ACCESS_KEY সঠিক নয়। Settings > Secrets যাচাই করুন।'
                : `Unsplash API ত্রুটি (${usResp.status}): ${errText.slice(0, 120)}`,
          });
        }
        const usJson = (await usResp.json()) as {
          results?: Array<{
            id: string;
            alt_description?: string;
            user?: { name?: string };
            urls?: { regular?: string; full?: string; small?: string };
          }>;
        };
        const photos = (usJson.results || [])
          .map((u, idx) => ({
            id: idx + 1,
            url: u.urls?.regular || u.urls?.full || '',
            thumbUrl: u.urls?.small || u.urls?.regular || '',
            alt: u.alt_description || searchQuery,
            photographer: u.user?.name || 'Unsplash',
          }))
          .filter((p) => Boolean(p.url));

        if (photos.length > 0) {
          return res.json({ provider: 'Unsplash', query: searchQuery, photos });
        }
      }

      // 3. Try Pexels if configured
      if (pexelsKey) {
        const fetchPexels = async (q: string, useOrientation: boolean) => {
          const params = new URLSearchParams({
            query: q,
            per_page: String(perPage),
            ...(useOrientation ? { orientation: 'landscape' } : {}),
          });
          return fetch(`https://api.pexels.com/v1/search?${params.toString()}`, {
            headers: { Authorization: pexelsKey },
          });
        };

        let pexelsResp = await fetchPexels(searchQuery, true);
        if (!pexelsResp.ok) {
          const errText = await pexelsResp.text();
          return res.status(pexelsResp.status).json({
            error:
              pexelsResp.status === 401 || pexelsResp.status === 403
                ? 'আপনার PEXELS_API_KEY সঠিক নয়। Settings > Secrets যাচাই করুন।'
                : `Pexels API ত্রুটি (${pexelsResp.status}): ${errText.slice(0, 120)}`,
          });
        }

        let pexelsJson = (await pexelsResp.json()) as {
          photos?: Array<{
            id: number;
            alt?: string;
            photographer?: string;
            src?: { large2x?: string; large?: string; medium?: string; original?: string };
          }>;
        };

        if (!pexelsJson.photos || pexelsJson.photos.length === 0) {
          pexelsResp = await fetchPexels(searchQuery, false);
          if (pexelsResp.ok) {
            pexelsJson = await pexelsResp.json();
          }
        }

        const photos = (pexelsJson.photos || [])
          .map((p) => ({
            id: p.id,
            url: p.src?.large2x || p.src?.large || p.src?.original || '',
            thumbUrl: p.src?.medium || p.src?.large || '',
            alt: p.alt || searchQuery,
            photographer: p.photographer || 'Pexels',
          }))
          .filter((p) => Boolean(p.url));

        if (photos.length > 0) {
          return res.json({ provider: 'Pexels', query: searchQuery, photos });
        }
      }

      return res.status(404).json({
        error: `"${searchQuery}" এর জন্য উপযুক্ত ছবি পাওয়া যায়নি। অন্য একটি নাম দিয়ে চেষ্টা করুন।`,
      });
    } catch (err) {
      console.error('Image search error:', err);
      return res.status(502).json({
        error: 'ছবির সার্ভারের সাথে সংযোগ করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।',
      });
    }
  });

  app.get('/api/github/status', (_req, res) => {
    const token = process.env.GITHUB_TOKEN?.trim();
    const owner = process.env.GITHUB_OWNER?.trim();
    const repo = process.env.GITHUB_REPO?.trim();
    const branch = process.env.GITHUB_BRANCH?.trim() || 'main';
    const configured = Boolean(token && owner && repo);
    return res.json({
      configured,
      repo: configured ? `${owner}/${repo}` : null,
      branch,
    });
  });

  app.post('/api/github/push-landing', async (req, res) => {
    const token = process.env.GITHUB_TOKEN?.trim();
    const owner = process.env.GITHUB_OWNER?.trim();
    const repo = process.env.GITHUB_REPO?.trim();
    const branch = process.env.GITHUB_BRANCH?.trim() || 'main';

    if (!token || !owner || !repo) {
      return res.status(503).json({
        error:
          'GitHub অটো-পুশ চালু করতে Settings > Secrets প্যানেলে GITHUB_TOKEN, GITHUB_OWNER ও GITHUB_REPO যোগ করুন।',
      });
    }

    const { slug, productTitle, clientName, htmlContent } = req.body ?? {};
    if (typeof htmlContent !== 'string' || htmlContent.trim().length < 50) {
      return res.status(400).json({ error: 'ল্যান্ডিং পেজের সম্পূর্ণ HTML কোড পাওয়া যায়নি।' });
    }

    const rawSlug = typeof slug === 'string' ? slug : 'landing-page';
    const safeSlug =
      rawSlug
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-|-$/g, '') || `site-${Date.now()}`;

    const filePath = `sites/${safeSlug}/index.html`;
    const apiBase = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${filePath}`;
    const ghHeaders = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'CodeKarigor-Publish-Bot',
    };

    try {
      let existingSha: string | undefined;
      const getResp = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}`, {
        headers: ghHeaders,
      });
      if (getResp.ok) {
        const existingJson = (await getResp.json()) as { sha?: string };
        existingSha = existingJson.sha;
      }

      const contentBase64 = Buffer.from(htmlContent, 'utf-8').toString('base64');
      const commitMessage = `Publish landing page: ${String(productTitle || safeSlug).slice(0, 60)}${clientName ? ` (${String(clientName).slice(0, 30)})` : ''}`;

      const putResp = await fetch(apiBase, {
        method: 'PUT',
        headers: {
          ...ghHeaders,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: commitMessage,
          content: contentBase64,
          branch,
          ...(existingSha ? { sha: existingSha } : {}),
        }),
      });

      const putJson = (await putResp.json()) as {
        content?: { html_url?: string; path?: string };
        commit?: { sha?: string; html_url?: string };
        message?: string;
      };

      if (!putResp.ok) {
        return res.status(putResp.status).json({
          error: `GitHub API ত্রুটি: ${putJson.message || 'কোড আপলোড ব্যর্থ হয়েছে।'}`,
        });
      }

      return res.json({
        success: true,
        filePath,
        fileUrl: putJson.content?.html_url || `https://github.com/${owner}/${repo}/blob/${branch}/${filePath}`,
        commitUrl: putJson.commit?.html_url || null,
        commitSha: putJson.commit?.sha || null,
      });
    } catch (err) {
      console.error('GitHub push error:', err);
      return res.status(502).json({
        error: 'GitHub সার্ভারের সাথে সংযোগ করতে সমস্যা হয়েছে। অনুগ্রহ করে পরে আবার চেষ্টা করুন।',
      });
    }
  });

  app.get('/api/public-config', (_req, res) => {
    const cleanEnv = (value?: string): string => {
      if (!value) return '';
      const trimmed = value.trim();
      if (
        (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
        (trimmed.startsWith("'") && trimmed.endsWith("'"))
      ) {
        return trimmed.slice(1, -1).trim();
      }
      return trimmed;
    };

    let supabaseUrl = cleanEnv(
      process.env.VITE_SUPABASE_URL ||
        process.env.SUPABASE_URL ||
        process.env.NEXT_PUBLIC_SUPABASE_URL
    );
    if (
      supabaseUrl &&
      !supabaseUrl.startsWith('https://') &&
      !supabaseUrl.startsWith('http://') &&
      supabaseUrl.includes('.supabase.co')
    ) {
      supabaseUrl = `https://${supabaseUrl}`;
    }

    const validUrl =
      supabaseUrl.startsWith('https://') || supabaseUrl.startsWith('http://')
        ? supabaseUrl
        : '';

    const rawAnonKey = cleanEnv(
      process.env.VITE_SUPABASE_ANON_KEY ||
        process.env.SUPABASE_ANON_KEY ||
        process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
        process.env.SUPABASE_PUBLISHABLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    );

    const isSecretKey = rawAnonKey.startsWith('sb_secret_');
    const supabaseAnonKey = isSecretKey ? '' : rawAnonKey;

    res.setHeader('Cache-Control', 'no-store');
    return res.json({
      supabaseUrl: validUrl,
      supabaseAnonKey,
      hasUrl: Boolean(validUrl),
      hasKey: Boolean(supabaseAnonKey),
      configured: Boolean(validUrl && supabaseAnonKey),
      keyWarning: isSecretKey ? 'secret_key_used' : null,
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
