export type AgeGroup = 'below-25' | '25-50' | 'above-50';
export type SessionGoal = 'relaxation' | 'better-sleep' | 'calm-mind' | 'stress-relief' | 'focus-improvement' | 'emotional-comfort';
export type InteractionStyle = 'tap' | 'hold' | 'swipe' | 'guided-breathing';

export interface RecommendationPayload {
  age_group: AgeGroup;
  meditation_purpose: SessionGoal;
  interaction_style: InteractionStyle;
}

export interface RecommendationResult {
  Recommended_Environment: string;
  Recommended_Sound_Type: string;
  Recommended_Session_Duration: string;
  Recommended_Complexity: string;
  confidence: number;
}

export async function fetchRecommendation(payload: RecommendationPayload): Promise<RecommendationResult> {
  // Call the same-origin Next.js route. It forwards the request to FastAPI on
  // the server, which also works when this app is opened from another device.
  const response = await fetch('/api/recommend', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Recommendation request failed with status ${response.status}`);
  }

  return await response.json();
}
