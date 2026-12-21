import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));

// Lazy Gemini client helper
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Profile Scraping & Aesthetic Mirror Analysis
app.post("/api/gemini/analyze-profile", async (req, res) => {
  try {
    const { url, platform = "instagram", customNiche } = req.body;
    if (!url) {
      return res.status(400).json({ error: "Profile URL or handle is required" });
    }

    const ai = getAI();
    const prompt = `Analyze this social media profile URL/handle: "${url}" on platform "${platform}".
${customNiche ? `Target / Context Niche: ${customNiche}` : ""}

Act as an elite social media reverse-engineer and creative director. Replicate this profile's aesthetic, pattern, visual themes, typography, posting rhythm, caption structure, hashtag strategies, and media formats.

Return a strictly valid JSON object with this exact structure:
{
  "profile": {
    "handle": "@example_handle",
    "name": "Creator Name",
    "bio": "Bio line 1\\nBio line 2\\nLink in bio",
    "avatarDescription": "Description of avatar visual",
    "avatarPlaceholderBg": "from-purple-600 to-indigo-600",
    "followers": "248K",
    "following": "312",
    "postsCount": "542",
    "platform": "${platform}",
    "category": "Niche Category",
    "verified": true
  },
  "aestheticFingerprint": {
    "themeName": "Aesthetic style name (e.g. Moody Cyberpunk, Minimalist Editorial, Warm Sunset Organic)",
    "colorPalette": ["#111827", "#3B82F6", "#F59E0B", "#10B981", "#F3F4F6"],
    "lightingStyle": "Natural warm golden hour / High contrast studio strobe / Clean neon shadows",
    "typographyStyle": "Sans-serif bold header with clean geometric body and subtle tracking",
    "visualVibe": "Detailed 2-sentence summary of the visual identity and composition rules.",
    "formatMix": {
      "reelsPercent": 40,
      "carouselsPercent": 40,
      "singlePhotosPercent": 20
    }
  },
  "patternDNA": {
    "hookFormulas": [
      "3 mistakes stopping you from [Goal]",
      "Nobody talks about this secret in [Niche]...",
      "How I went from [Point A] to [Point B] in [Timeframe]"
    ],
    "captionStructure": "Short punchy hook -> 3 line breaks -> Bulleted insights with bold emojis -> Key takeaway -> Save & Share CTA",
    "averageWordCount": 85,
    "emojiDensity": "Medium (3-5 purposeful emojis per post)",
    "favoriteEmojis": ["🔥", "⚡", "📌", "💡", "👇"],
    "hashtagStrategy": {
      "density": "5-8 targeted hashtags",
      "broadTags": ["#contentcreator", "#growth"],
      "nicheTags": ["#designsystems", "#techtrends"],
      "communityTags": ["#creatorsdaily", "#buildinpublic"]
    },
    "postingCadence": {
      "frequencyPerWeek": 5,
      "bestTimes": ["08:30 AM", "12:15 PM", "06:45 PM"],
      "bestDays": ["Tuesday", "Wednesday", "Thursday", "Sunday"],
      "timezone": "EST"
    }
  },
  "replicatedPosts": [
    {
      "id": "post-1",
      "type": "carousel",
      "title": "5 High-Performance Rules to Master [Topic]",
      "slides": [
        {
          "slideNumber": 1,
          "badge": "SWIPE TO READ",
          "headline": "5 Rules Nobody Tells You About [Topic]",
          "subheadline": "The exact playbook top 1% use daily.",
          "visualTheme": "dark-gradient",
          "accentColor": "#3B82F6"
        },
        {
          "slideNumber": 2,
          "badge": "RULE 01",
          "headline": "Consistency Beats Intensity",
          "subheadline": "Small daily iterations compound 10x faster than sporadic bursts of effort.",
          "visualTheme": "dark-gradient",
          "accentColor": "#3B82F6"
        },
        {
          "slideNumber": 3,
          "badge": "RULE 02",
          "headline": "Audit Your Feedback Loop",
          "subheadline": "If you don't measure the drop-off rate, you are flying blind.",
          "visualTheme": "dark-gradient",
          "accentColor": "#3B82F6"
        },
        {
          "slideNumber": 4,
          "badge": "RULE 03",
          "headline": "High-Friction Wins",
          "subheadline": "Things that feel hard to clone create defensible moats.",
          "visualTheme": "dark-gradient",
          "accentColor": "#3B82F6"
        },
        {
          "slideNumber": 5,
          "badge": "SUMMARY",
          "headline": "Save this for your next session",
          "subheadline": "Follow for daily tactical breakdowns. Tag a teammate.",
          "visualTheme": "dark-gradient",
          "accentColor": "#3B82F6"
        }
      ],
      "caption": "Most creators make the mistake of overcomplicating their workflow.\\n\\nHere are the 5 core rules we used to scale 10x faster with half the burnout:\\n\\n1. Consistency over sporadic intensity\\n2. Ruthless feedback loop tracking\\n3. Defensible hard-skill focus\\n\\nWhich of these resonates most with your current stage?\\n\\nDrop a 🔥 below if you want Part 2.",
      "hashtags": ["#scaletips", "#growthmindset", "#productivityhacks", "#strategy", "#creators"],
      "scheduledTime": "Tuesday at 08:30 AM",
      "engagementEstimate": { "likes": "4.2K", "comments": "184", "shares": "620", "saves": "1.1K" },
      "imagePrompt": "Minimalist high-end studio product mockup with deep slate blue lighting, clean modern typography, sleek matte textures, high aesthetic editorial layout"
    },
    {
      "id": "post-2",
      "type": "video",
      "title": "Behind the Scenes Reel: Secret Workflow Breakdown",
      "videoDuration": "0:28",
      "soundTrack": "Trending Aesthetic Lo-Fi Beat (120 BPM)",
      "hookText": "STOP doing this in 2025 🛑",
      "storyboard": [
        { "timestamp": "0:00 - 0:03", "action": "Fast dynamic zoom-in on screen showing shocking metric comparison", "audioScript": "If you are still doing this manual step, you are wasting 4 hours every week." },
        { "timestamp": "0:04 - 0:12", "action": "Split screen showing outdated method vs modern AI automated pipeline", "audioScript": "Here is the exact 3-click framework the top creators switched to." },
        { "timestamp": "0:13 - 0:22", "action": "Rapid screen capture walkthrough with glowing cursor highlights", "audioScript": "Step 1: capture the source DNA. Step 2: mirror the rhythm. Step 3: auto-schedule." },
        { "timestamp": "0:23 - 0:28", "action": "Creator to camera pointing to caption with animated save button", "audioScript": "Comment 'BLUEPRINT' and I'll send you the full guide directly." }
      ],
      "caption": "Stop wasting hours recreating what already works from scratch.\\n\\nThe top 1% don't guess — they reverse-engineer patterns and execute consistently.\\n\\nWatch until the end for the 3-step pipeline.\\n\\n💬 Comment 'BLUEPRINT' for the direct link!",
      "hashtags": ["#reelsviral", "#workflowtips", "#productivitytools", "#aitools", "#creatorgrowth"],
      "scheduledTime": "Wednesday at 12:15 PM",
      "engagementEstimate": { "likes": "12.8K", "comments": "492", "shares": "2.4K", "saves": "3.8K" },
      "imagePrompt": "Cinematic vertical 9:16 frame of a modern creative studio desk, ultra-crisp neon cyan rim light, floating holographic workflow diagrams, 4k photorealistic"
    },
    {
      "id": "post-3",
      "type": "photo",
      "title": "Minimalist Aesthetic Visual Statement",
      "caption": "Simplicity is the ultimate sophistication.\\n\\nWhen your system is clear, execution becomes effortless.\\n\\nDouble tap if this is your reminder for the week ahead.",
      "hashtags": ["#minimalaesthetic", "#mindsetmatters", "#focusdaily", "#designinspo"],
      "scheduledTime": "Thursday at 06:45 PM",
      "engagementEstimate": { "likes": "6.1K", "comments": "98", "shares": "340", "saves": "890" },
      "imagePrompt": "Editorial high-fashion minimalist photography, stark warm architectural shadows, crisp glass reflections, muted sand and charcoal tones, Hasselblad medium format"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Profile analysis error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze profile" });
  }
});

// Transpose Pattern to Any Niche
app.post("/api/gemini/niche-transpose", async (req, res) => {
  try {
    const { targetNiche, sourcePattern, targetAudience, toneModifier } = req.body;
    if (!targetNiche) {
      return res.status(400).json({ error: "Target niche is required" });
    }

    const ai = getAI();
    const prompt = `You are a master social media strategist.
Take this extracted social media pattern and aesthetic DNA:
Source DNA: ${JSON.stringify(sourcePattern || {})}

Now TRANSPOSE and MORPH this exact winning visual aesthetic, hook structure, carousel framework, and caption cadence into the target niche:
Target Niche: "${targetNiche}"
Target Audience: "${targetAudience || "General enthusiasts and buyers in " + targetNiche}"
Tone Modifier: "${toneModifier || "High-authority, engaging, conversion-focused"}"

Generate a complete transposed profile campaign with 3 multi-format posts (1 Carousel with 5 slides, 1 Reel/Video script, 1 Photo post), transposed hook formulas, customized color palette tailored to this new niche, and niche-specific hashtag strategy.

Return strictly valid JSON:
{
  "targetNiche": "${targetNiche}",
  "nicheAesthetic": {
    "themeName": "Theme name for this niche",
    "colorPalette": ["#hex1", "#hex2", "#hex3", "#hex4", "#hex5"],
    "visualVibe": "Description of visual composition and mood in this niche",
    "photoStyle": "Lighting and staging guidance"
  },
  "nicheHookFormulas": [
    "Hook formula 1 for ${targetNiche}",
    "Hook formula 2 for ${targetNiche}",
    "Hook formula 3 for ${targetNiche}"
  ],
  "nicheHashtags": {
    "broad": ["#tag1", "#tag2"],
    "nicheSpecific": ["#tag3", "#tag4", "#tag5"],
    "community": ["#tag6", "#tag7"]
  },
  "transposedPosts": [
    {
      "id": "transposed-1",
      "type": "carousel",
      "title": "Carousel Title in ${targetNiche}",
      "slides": [
        { "slideNumber": 1, "badge": "SWIPE", "headline": "Headline 1", "subheadline": "Subheadline 1", "accentColor": "#2563EB", "visualTheme": "dark-gradient" },
        { "slideNumber": 2, "badge": "STEP 01", "headline": "Headline 2", "subheadline": "Subheadline 2", "accentColor": "#2563EB", "visualTheme": "dark-gradient" },
        { "slideNumber": 3, "badge": "STEP 02", "headline": "Headline 3", "subheadline": "Subheadline 3", "accentColor": "#2563EB", "visualTheme": "dark-gradient" },
        { "slideNumber": 4, "badge": "STEP 03", "headline": "Headline 4", "subheadline": "Subheadline 4", "accentColor": "#2563EB", "visualTheme": "dark-gradient" },
        { "slideNumber": 5, "badge": "TAKEAWAY", "headline": "Summary", "subheadline": "CTA", "accentColor": "#2563EB", "visualTheme": "dark-gradient" }
      ],
      "caption": "Engaging transposed caption in ${targetNiche} with exact source spacing, hooks, bullet points, and CTA.",
      "hashtags": ["#tagA", "#tagB", "#tagC", "#tagD"],
      "scheduledTime": "Monday at 09:00 AM",
      "imagePrompt": "High-end visual prompt suitable for ${targetNiche}"
    },
    {
      "id": "transposed-2",
      "type": "video",
      "title": "Viral Reel Script in ${targetNiche}",
      "videoDuration": "0:30",
      "soundTrack": "Uptempo Tech/Drive Beat",
      "hookText": "Why 90% of people fail at ${targetNiche}",
      "storyboard": [
        { "timestamp": "0:00 - 0:03", "action": "Action description", "audioScript": "Voiceover line" },
        { "timestamp": "0:04 - 0:15", "action": "Action description", "audioScript": "Voiceover line" },
        { "timestamp": "0:16 - 0:25", "action": "Action description", "audioScript": "Voiceover line" },
        { "timestamp": "0:26 - 0:30", "action": "Action description", "audioScript": "Voiceover line" }
      ],
      "caption": "Reel caption for ${targetNiche}",
      "hashtags": ["#tag1", "#tag2", "#tag3"],
      "scheduledTime": "Wednesday at 01:30 PM",
      "imagePrompt": "Cinematic vertical 9:16 scene for ${targetNiche}"
    },
    {
      "id": "transposed-3",
      "type": "photo",
      "title": "Editorial Showcase in ${targetNiche}",
      "caption": "Thought leadership post in ${targetNiche}",
      "hashtags": ["#tag1", "#tag2", "#tag3"],
      "scheduledTime": "Friday at 05:00 PM",
      "imagePrompt": "Stunning lifestyle or product shot for ${targetNiche}"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Niche transpose error:", error);
    res.status(500).json({ error: error.message || "Failed to transpose niche" });
  }
});

// Autopilot Batch Generator (7-day or 14-day schedule generation)
app.post("/api/gemini/autopilot-batch", async (req, res) => {
  try {
    const { daysCount = 7, niche = "Modern Tech & Growth", patternDNA, aestheticTheme } = req.body;
    const ai = getAI();

    const prompt = `Generate a comprehensive ${daysCount}-day automated social media content calendar batch on autopilot.
Niche: "${niche}"
Aesthetic & Pattern DNA to strictly replicate:
${JSON.stringify({ patternDNA, aestheticTheme })}

Requirements:
- Balanced mix of single images, multi-slide carousels (with 3-5 slides each), and short-form video reels (with full timestamps and hook scripts).
- Precise posting days and optimal times (morning, noon, evening).
- Complete captions with structured spacing, line breaks, bullet insights, and targeted hashtag sets.
- Visual art generation prompts and aesthetic color codes.
- High expected engagement metrics.

Return strictly valid JSON:
{
  "batchId": "auto-${Date.now()}",
  "totalDays": ${daysCount},
  "niche": "${niche}",
  "generatedAt": "${new Date().toISOString()}",
  "summaryStats": {
    "totalPosts": ${daysCount},
    "reelsCount": ${Math.round(daysCount * 0.4)},
    "carouselsCount": ${Math.round(daysCount * 0.4)},
    "singlePhotosCount": ${daysCount - Math.round(daysCount * 0.4) * 2}
  },
  "calendar": [
    {
      "dayNumber": 1,
      "dayName": "Monday",
      "scheduledTime": "08:30 AM",
      "platform": "instagram",
      "crossPlatforms": ["instagram", "threads", "linkedin", "tiktok"],
      "post": {
        "id": "batch-1",
        "type": "carousel",
        "title": "Post Title",
        "badge": "CAROUSEL GUIDE",
        "slides": [
          { "slideNumber": 1, "badge": "SWIPE", "headline": "Slide 1 Title", "subheadline": "Slide 1 Subtitle", "accentColor": "#6366F1", "visualTheme": "dark-gradient" },
          { "slideNumber": 2, "badge": "01", "headline": "Slide 2 Title", "subheadline": "Slide 2 Subtitle", "accentColor": "#6366F1", "visualTheme": "dark-gradient" },
          { "slideNumber": 3, "badge": "02", "headline": "Slide 3 Title", "subheadline": "Slide 3 Subtitle", "accentColor": "#6366F1", "visualTheme": "dark-gradient" },
          { "slideNumber": 4, "badge": "TAKEAWAY", "headline": "Summary", "subheadline": "CTA", "accentColor": "#6366F1", "visualTheme": "dark-gradient" }
        ],
        "caption": "Full high-converting caption with hook, line breaks, bullet points, and CTA.",
        "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"],
        "imagePrompt": "Visual generation prompt",
        "status": "scheduled"
      }
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Autopilot batch error:", error);
    res.status(500).json({ error: error.message || "Failed to generate autopilot batch" });
  }
});

// Original Content Ideas Generator based on mirrored feed data
app.post("/api/gemini/brainstorm-ideas", async (req, res) => {
  try {
    const { profileData, niche = "General", count = 6 } = req.body;
    const ai = getAI();

    const prompt = `Based on this mirrored social media profile feed data and aesthetic DNA:
Profile Data: ${JSON.stringify(profileData || {})}
Niche: "${niche}"

Brainstorm ${count} original, high-performing content ideas that follow the exact style, hook cadence, and tone of the mirrored feed, but are 100% fresh and unique.
Group them into strategic pillars (e.g. Viral Hook Reel, Authority Carousel Breakdown, Contrarian Perspective, Tactical Checklist, Behind The Scenes Proof, Actionable Framework).

Return strictly valid JSON:
{
  "ideas": [
    {
      "id": "idea-1",
      "pillar": "Viral Hook Reel",
      "format": "video",
      "hook": "The single biggest mistake people make in [Niche]...",
      "angle": "Why conventional wisdom is backwards and what to do instead.",
      "estimatedVirality": "94%",
      "recommendedSound": "Punchy Cinematic Bass Drop",
      "suggestedSlidesOrScenes": 4,
      "readyCaptionDraft": "Stop doing this in 2025... [Draft caption preview]"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Brainstorm error:", error);
    res.status(500).json({ error: error.message || "Failed to brainstorm ideas" });
  }
});

// Generate Single Custom Post on Demand
app.post("/api/gemini/generate-post", async (req, res) => {
  try {
    const { topic, format = "carousel", niche = "General", styleDNA } = req.body;
    const ai = getAI();

    const prompt = `Create a complete, ready-to-publish ${format} post about "${topic}" for the "${niche}" niche.
Follow this aesthetic style DNA: ${JSON.stringify(styleDNA || {})}

If format is 'carousel', include 4-5 rich slide cards with badge, punchy headline, subheadline, and color accent.
If format is 'video', include 4-part storyboard with timestamps, camera action, voiceover audio script, and hook badge.
If format is 'photo', include image generation prompt and high aesthetic framing notes.

Return strictly valid JSON matching:
{
  "id": "gen-${Date.now()}",
  "type": "${format}",
  "title": "Post Title",
  "topic": "${topic}",
  "badge": "NEW RELEASE",
  "slides": [
    { "slideNumber": 1, "badge": "SWIPE", "headline": "Headline", "subheadline": "Subheadline", "accentColor": "#2563EB", "visualTheme": "dark-gradient" }
  ],
  "hookText": "Hook statement",
  "videoDuration": "0:26",
  "soundTrack": "Lo-fi synthwave ambient beat",
  "storyboard": [
    { "timestamp": "0:00 - 0:03", "action": "Hook action", "audioScript": "Voiceover" }
  ],
  "caption": "Full formatted caption with linebreaks, bullet points, and CTA",
  "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"],
  "imagePrompt": "Detailed photorealistic visual prompt with lighting and style specs",
  "scheduledTime": "Tomorrow at 10:00 AM",
  "engagementEstimate": { "likes": "5.4K", "comments": "210", "shares": "840", "saves": "1.3K" }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Generate post error:", error);
    res.status(500).json({ error: error.message || "Failed to generate post" });
  }
});

// UGC Mirroring & AI Video Model Engine
app.post("/api/gemini/generate-ugc-mirror", async (req, res) => {
  try {
    const {
      sourceUgcUrlOrTopic,
      productOrTopic,
      targetModel = "veo-3.1",
      avatarConfig,
      cameraFraming = "selfie_handheld",
      voiceTone = "casual_energetic",
      niche = "Lifestyle & Tech",
    } = req.body;

    const ai = getAI();
    const prompt = `You are a world-class viral UGC (User-Generated Content) director and AI video prompt engineer.
Reverse-engineer and clone the viral UGC pattern of: "${sourceUgcUrlOrTopic || "TikTok viral unboxing/testimony style"}".
Adapt this for:
- Product / Focus Topic: "${productOrTopic || "High Performance Productivity Platform"}"
- AI Video Generation Model: "${targetModel}" (e.g. Veo 3.1, Sora 2, Kling 1.5, Runway Gen-3 Alpha, Luma Dream Machine)
- Avatar Persona: ${JSON.stringify(avatarConfig || { name: "Alex (Gen-Z Creator)", archetype: "ugc_creator" })}
- Camera Framing: "${cameraFraming}"
- Voice Tone: "${voiceTone}"
- Niche: "${niche}"

Breakdown the exact 5-scene viral UGC framework:
1. Hook Scene (0:00-0:03): High energy pattern interrupt, relatable statement or problem callout.
2. Problem Scene (0:03-0:08): Agitate pain point with authentic hand gestures / selfie camera shake.
3. Solution Scene (0:08-0:15): Introduce the product / tool with seamless natural reveal.
4. Demo Scene (0:15-0:23): Screen/hands-on proof showing immediate transformation.
5. CTA Scene (0:23-0:30): Natural, non-salesy close + link callout.

Also formulate the MASTER PROMPT optimized specifically for the AI Video Model (${targetModel}) including camera movement, lighting, lens (35mm f/1.8), frame rate, and photorealism tags.

Return strictly valid JSON:
{
  "sourceHandle": "${sourceUgcUrlOrTopic || "@viral_ugc_creator"}",
  "productOrTopic": "${productOrTopic || "Product Innovation"}",
  "hookStyle": "Curiosity Gap + Relatable Pain",
  "pacing": "Rapid-fire conversational",
  "cameraAngle": "${cameraFraming}",
  "videoModel": "${targetModel}",
  "script": {
    "hookScene": {
      "sceneName": "01. Viral Hook",
      "timestamp": "0:00 - 0:03",
      "action": "Creator holds phone in vertical selfie mode, looks directly into camera with shocked expression",
      "dialogue": "I swear nobody is talking about how easy this is in 2025...",
      "visualPrompt": "Photorealistic 9:16 vertical video shot on iPhone 16 Pro, authentic casual indoor lighting, subtle natural camera wobble, expressive face, 4k",
      "cameraMovement": "Slight handheld zoom-in",
      "overlayText": "STOP SCROLLING 🛑"
    },
    "problemScene": {
      "sceneName": "02. Pain Agitation",
      "timestamp": "0:03 - 0:08",
      "action": "Creator gestures with frustrated shrug showing disorganized traditional workflow",
      "dialogue": "I used to spend 4 hours every single Sunday doing this manually and it was driving me insane.",
      "visualPrompt": "Relatable desk scene, natural window daylight, creator showing laptop screen with expressive face, cinematic depth of field",
      "cameraMovement": "Medium shot with steady handheld micro-movements",
      "overlayText": "4 hours wasted every week 🤦‍♂️"
    },
    "solutionScene": {
      "sceneName": "03. The Discovery",
      "timestamp": "0:08 - 0:15",
      "action": "Creator smiling, taps screen and reveals the automated workflow",
      "dialogue": "Until my friend showed me this tool that literally clones the exact pattern in one click.",
      "visualPrompt": "Clean bright close-up on modern smartphone screen interface glowing softly, crisp reflection in eyes, high dynamic range",
      "cameraMovement": "Smooth push-in rack focus to screen",
      "overlayText": "The 1-Click Gamechanger ✨"
    },
    "demoScene": {
      "sceneName": "04. Live Proof / Demo",
      "timestamp": "0:15 - 0:24",
      "action": "Screen recording overlay + creator picture-in-picture reacting with nod of approval",
      "dialogue": "You just paste the link, choose your niche, and it generates the entire 7-day schedule with captions and carousels ready to go.",
      "visualPrompt": "Sleek software UI dashboard transitions with glowing data streams, crisp typography, clean blue and white aesthetic, 60fps",
      "cameraMovement": "Dynamic screen pan with subtle cursor tracking",
      "overlayText": "It does 7 days in 10 seconds 🤯"
    },
    "ctaScene": {
      "sceneName": "05. Call To Action",
      "timestamp": "0:24 - 0:30",
      "action": "Creator points down to bio / comments with warm welcoming smile",
      "dialogue": "Drop a comment or check the link in bio if you want early access before it goes paid.",
      "visualPrompt": "Warm portrait smiling directly at viewer, golden hour rim light, high aesthetic clean background",
      "cameraMovement": "Slow zoom out to torso framing",
      "overlayText": "Link in bio / Comment 'ACCESS' 👇"
    }
  },
  "completePromptForModel": "A photorealistic 9:16 vertical UGC video of a charismatic creator talking directly to camera, handheld smartphone camera realism, natural ambient room lighting, realistic skin texture, shallow depth of field, 24fps filmic shutter, crystal clear audio sync, cinematic color grading with crisp royal blue and clean white modern aesthetic.",
  "soundRecommendation": "Trending Upbeat Ambient Lo-Fi Beats (118 BPM, muted sidechain compression)",
  "fullCaption": "I honestly wish I knew about this months ago 🤯\\n\\nIf you create content for your business or personal brand, stopping the manual grind changes everything.\\n\\nHere is the exact framework:\\n1. Ingest winning aesthetic DNA\\n2. Transpose into your target niche\\n3. Auto-schedule across all 5 platforms\\n\\n💬 Comment 'UGC' and I'll send you the direct access link!",
  "hashtags": ["#ugccreator", "#contenttips", "#aivideo", "#creatorscaling", "#growthhacks"]
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("UGC Mirror error:", error);
    res.status(500).json({ error: error.message || "Failed to generate UGC mirror" });
  }
});

// Custom AI Avatar Generator
app.post("/api/gemini/generate-avatar", async (req, res) => {
  try {
    const { archetype, gender, ageGroup, voiceTone, accent, niche } = req.body;
    const ai = getAI();

    const prompt = `Create a detailed AI UGC Avatar Persona configuration for:
- Archetype: "${archetype || "ugc_creator"}"
- Gender: "${gender || "female"}"
- Age Group: "${ageGroup || "gen_z"}"
- Voice Tone: "${voiceTone || "casual_energetic"}"
- Accent: "${accent || "american"}"
- Niche: "${niche || "General"}"

Return strictly valid JSON matching:
{
  "id": "avatar-${Date.now()}",
  "name": "Avatar Name (e.g. Maya Chen / Liam Walker)",
  "archetype": "${archetype || "ugc_creator"}",
  "gender": "${gender || "female"}",
  "ageGroup": "${ageGroup || "gen_z"}",
  "voiceTone": "${voiceTone || "casual_energetic"}",
  "accent": "${accent || "american"}",
  "cameraFraming": "selfie_handheld",
  "lighting": "natural_window",
  "avatarAvatarGradient": "from-blue-600 to-indigo-600",
  "avatarDescription": "2-sentence realistic visual description of the avatar's appearance, styling, and presence."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Avatar generator error:", error);
    res.status(500).json({ error: error.message || "Failed to generate avatar" });
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
