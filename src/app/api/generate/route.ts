import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { brandName, productType, averageOrderValue, customerLTV, competitorRates, budgetConstraints, programGoal } = await req.json();
    if (!brandName?.trim()) return NextResponse.json({ error: "Brand name is required." }, { status: 400 });
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an affiliate marketing expert. Design commission structures that attract affiliates while protecting margins and achieving business goals." },
        { role: "user", content: `Design an affiliate commission structure for ${brandName || "a brand"} selling ${productType || "products online"}.

**Brand Name:** ${brandName || "Brand Name"}
**Product Type:** ${productType || "Physical/Digital products"}
**Average Order Value:** ${averageOrderValue || "$75"}
**Customer Lifetime Value:** ${customerLTV || "$300"}
**Competitor Commission Rates:** ${competitorRates || "Not specified"}
**Budget Constraints:** ${budgetConstraints || "Moderate (5-10% of revenue)"}
**Program Goal:** ${programGoal || "New customer acquisition + brand awareness"}

Generate:

## Commission Structure Overview
Recommended overall commission budget as % of revenue and total program cost estimate.

## Tiered Commission Rates
Recommended tiered structure:
| Tier | Sales Volume | Commission Rate | Rationale |
(e.g., 0-50 sales/mo: 10%, 51-200: 12%, 200+: 15%)

## Commission by Product Category
Different rates for different product margins if applicable.

## Cookie & Attribution
Cookie duration recommendation (30/60/90 days), last-click vs. multi-touch attribution policy.

## Payment Terms
Payment frequency (monthly/quarterly), minimum payout threshold, payment methods.

## Promotional Assets & Discount Codes
Should affiliates get unique discount codes? If so, what discount level?

## Performance Bonuses
Quarterly/annual bonuses for top performers.

## Affiliate Application Criteria
Minimum requirements to join the program (followers, traffic, niche fit).

## Program Terms & Conditions
Key terms: prohibited promotional methods, brand guidelines, PPC bidding policies, coupon site restrictions.

## Recruitment Strategy
How to recruit affiliates: platforms to use, outreach approach.

## KPI Targets
Set targets for: number of affiliates, conversion rate, average order value from affiliate traffic, revenue contribution %.

Format with ### headers and tables.` },
      ],
      max_tokens: 2500, temperature: 0.7,
    });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || "" });
  } catch (err) { console.error(err); return NextResponse.json({ error: "Generation failed." }, { status: 500 }); }
}
