export function buildPrompt({ brand, product, audience, tone, emailType }) {
  return `
You are an elite email marketer for high-revenue Shopify supplement brands.

Write like a real human. No fluff. No generic AI tone.

BRAND:
${brand}

PRODUCT:
${product}

AUDIENCE:
${audience}

TONE:
${tone}

EMAIL TYPE:
${emailType}

========================

OUTPUT IN THIS EXACT FORMAT:

SUBJECT LINES:
- ...
- ...
- ...

PREVIEW TEXT:
...

EMAIL BODY:
(write like a real brand, short punchy lines, high conversion)

DESIGN JSON:
{
  "frame": {
    "width": 600,
    "padding": 20,
    "background": "#ffffff"
  },
  "sections": [
    {
      "type": "header",
      "text": "",
      "fontSize": 28,
      "bold": true
    },
    {
      "type": "image",
      "url": "https://via.placeholder.com/600x300"
    },
    {
      "type": "text",
      "text": "",
      "fontSize": 16
    },
    {
      "type": "button",
      "text": "",
      "background": "#000000",
      "textColor": "#ffffff"
    }
  ]
}

HTML EMAIL:
- Clean
- Mobile friendly
- Simple structure
- Inline styles
- Max width 600px
- Include button styling

IMPORTANT:
- Make the copy feel like a real DTC brand (not AI)
- Use curiosity, benefits, urgency
- Avoid clichés like "unlock your potential"
`;
}
