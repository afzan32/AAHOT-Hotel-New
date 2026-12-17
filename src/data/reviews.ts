export interface ReviewSummary {
  id: string;
  label: string;
  topic: string;
  summary: string;
  highlightNote: string;
}

export const CUSTOMER_REVIEW_SUMMARIES: ReviewSummary[] = [
  {
    id: 'review-1',
    label: 'Summary of customer feedback',
    topic: 'Late-night dining & service',
    summary:
      'A great spot for late-night hunger. The BBQ chicken and beef kottu were generous, and the service was fast and attentive.',
    highlightNote: 'BBQ Chicken & Beef Kottu',
  },
  {
    id: 'review-2',
    label: 'Summary of customer feedback',
    topic: 'Taste & portion feedback',
    summary:
      'The beef kottu was tasty, although the reviewer had concerns about the meat portion.',
    highlightNote: 'Beef Kottu',
  },
  {
    id: 'review-3',
    label: 'Summary of customer feedback',
    topic: 'Burger taste & value',
    summary:
      'A burger purchased for Rs. 180 was described as tasty, generously filled with chicken and mayo, and good value.',
    highlightNote: 'Chicken Burger (historical mention)',
  },
];
