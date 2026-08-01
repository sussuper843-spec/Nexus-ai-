export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tag?: string;
  detailedContent?: {
    subtitle: string;
    highlights: string[];
    samplePrompt: string;
  };
}

export interface ShowcaseSlide {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  imageSrc?: string;
  uiType: 'chat' | 'image' | 'voice' | 'code' | 'memory';
  mockupData: {
    title: string;
    body: string;
    meta?: string;
  };
}

export interface LivePromptSample {
  id: string;
  userPrompt: string;
  aiResponse: string;
  type: 'image' | 'code' | 'voice' | 'search';
  mediaUrl?: string;
  codeSnippet?: string;
  searchResult?: {
    title: string;
    url: string;
    snippet: string;
  };
}

export interface WhyPoint {
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  metricLabel: string;
}
