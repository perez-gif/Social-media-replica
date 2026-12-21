export type SocialPlatform = "instagram" | "tiktok" | "twitter" | "linkedin" | "threads" | "youtube";

export type PostType = "carousel" | "video" | "photo";

export type AIVideoModel =
  | "veo-3.1"
  | "sora-2"
  | "kling-1.5"
  | "runway-gen3"
  | "luma-dream"
  | "haiper-2.0"
  | "minimax-hailuo"
  | "pika-2.0";

export interface AIVideoModelInfo {
  id: AIVideoModel;
  name: string;
  provider: string;
  badge: string;
  description: string;
  bestFor: string;
  maxDuration: string;
  qualityScore: string;
  accentColor: string;
}

export interface CarouselSlide {
  slideNumber: number;
  badge?: string;
  headline: string;
  subheadline: string;
  visualTheme?: string;
  accentColor?: string;
  backgroundImage?: string;
}

export interface VideoStoryboardScene {
  timestamp: string;
  action: string;
  audioScript: string;
  visualPrompt?: string;
  cameraMovement?: string;
}

export interface EngagementStats {
  likes: string;
  comments: string;
  shares: string;
  saves: string;
}

export interface PostItem {
  id: string;
  type: PostType;
  title: string;
  badge?: string;
  caption: string;
  hashtags: string[];
  scheduledTime?: string;
  status?: "draft" | "scheduled" | "publishing" | "published";
  publishedAt?: string;
  targetPlatforms?: SocialPlatform[];
  imagePrompt?: string;
  imageUrl?: string;
  slides?: CarouselSlide[];
  hookText?: string;
  videoDuration?: string;
  soundTrack?: string;
  storyboard?: VideoStoryboardScene[];
  engagementEstimate?: EngagementStats;
  niche?: string;
  videoModelUsed?: AIVideoModel;
  avatarConfig?: AIAvatarConfig;
  ugcScript?: UGCScript;
}

export interface ProfileData {
  handle: string;
  name: string;
  bio: string;
  avatarDescription: string;
  avatarUrl?: string;
  avatarPlaceholderBg?: string;
  followers: string;
  following: string;
  postsCount: string;
  platform: SocialPlatform;
  category: string;
  verified?: boolean;
}

export interface AestheticFingerprint {
  themeName: string;
  colorPalette: string[];
  lightingStyle: string;
  typographyStyle: string;
  visualVibe: string;
  formatMix: {
    reelsPercent: number;
    carouselsPercent: number;
    singlePhotosPercent: number;
  };
}

export interface PatternDNA {
  hookFormulas: string[];
  captionStructure: string;
  averageWordCount: number;
  emojiDensity: string;
  favoriteEmojis: string[];
  hashtagStrategy: {
    density: string;
    broadTags: string[];
    nicheTags: string[];
    communityTags: string[];
  };
  postingCadence: {
    frequencyPerWeek: number;
    bestTimes: string[];
    bestDays: string[];
    timezone: string;
  };
}

export interface MirroredAccount {
  id: string;
  sourceUrl: string;
  profile: ProfileData;
  aestheticFingerprint: AestheticFingerprint;
  patternDNA: PatternDNA;
  posts: PostItem[];
  analyzedAt: string;
}

export interface AIAvatarConfig {
  id: string;
  name: string;
  archetype:
    | "ugc_creator"
    | "tech_reviewer"
    | "fitness_coach"
    | "luxury_host"
    | "beauty_skincare"
    | "business_founder"
    | "unboxing_specialist";
  gender: "female" | "male" | "nonbinary";
  ageGroup: "gen_z" | "millennial" | "mature";
  voiceTone:
    | "casual_energetic"
    | "authoritative_expert"
    | "relatable_friend"
    | "calm_luxurious"
    | "fast_paced_hype";
  accent: "american" | "british" | "australian" | "canadian" | "european";
  cameraFraming:
    | "selfie_handheld"
    | "studio_desk"
    | "lifestyle_walking"
    | "mirror_selfie"
    | "car_pov";
  lighting: "natural_window" | "ring_light" | "golden_hour" | "moody_ambient";
  avatarAvatarGradient: string;
  avatarDescription: string;
}

export interface UGCScriptScene {
  sceneName: string;
  timestamp: string;
  action: string;
  dialogue: string;
  visualPrompt: string;
  cameraMovement: string;
  overlayText: string;
}

export interface UGCScript {
  hookScene: UGCScriptScene;
  problemScene: UGCScriptScene;
  solutionScene: UGCScriptScene;
  demoScene: UGCScriptScene;
  ctaScene: UGCScriptScene;
}

export interface UGCMirrorResult {
  sourceHandle: string;
  productOrTopic: string;
  hookStyle: string;
  pacing: string;
  cameraAngle: string;
  avatarUsed: AIAvatarConfig;
  videoModel: AIVideoModel;
  script: UGCScript;
  completePromptForModel: string;
  soundRecommendation: string;
  fullCaption: string;
  hashtags: string[];
}

export interface NicheTranspositionResult {
  targetNiche: string;
  targetAudience?: string;
  toneModifier?: string;
  nicheAesthetic: {
    themeName: string;
    colorPalette: string[];
    visualVibe: string;
    photoStyle: string;
  };
  nicheHookFormulas: string[];
  nicheHashtags: {
    broad: string[];
    nicheSpecific: string[];
    community: string[];
  };
  transposedPosts: PostItem[];
}

export interface BrainstormIdea {
  id: string;
  pillar: string;
  format: PostType;
  hook: string;
  angle: string;
  estimatedVirality: string;
  recommendedSound?: string;
  suggestedSlidesOrScenes?: number;
  readyCaptionDraft?: string;
}

export interface AutopilotScheduleItem {
  dayNumber: number;
  dayName: string;
  scheduledTime: string;
  platform: SocialPlatform;
  crossPlatforms: SocialPlatform[];
  post: PostItem;
}

export interface AutopilotBatch {
  batchId: string;
  totalDays: number;
  niche: string;
  generatedAt: string;
  summaryStats: {
    totalPosts: number;
    reelsCount: number;
    carouselsCount: number;
    singlePhotosCount: number;
  };
  calendar: AutopilotScheduleItem[];
}

export interface AutopilotLog {
  id: string;
  timestamp: string;
  type: "info" | "success" | "schedule" | "dispatch";
  message: string;
  postId?: string;
  platforms?: SocialPlatform[];
}
