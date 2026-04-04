import { NextRequest, NextResponse } from 'next/server'
import { ChatGroq } from '@langchain/groq'
import { createReactAgent } from '@langchain/langgraph/prebuilt'

import { captureLead } from '@/lib/chatbot/tools'
import { HumanMessage, AIMessage, SystemMessage } from '@langchain/core/messages'
import { SITE, SERVICE_CLUSTERS, PROCESS_STEPS, WHY_BQL, PROJECTS, TESTIMONIALS } from '@/constants'

// Initialize the model
const model = new ChatGroq({
  model: 'openai/gpt-oss-120b', // As requested
  apiKey: process.env.GROQ_API_KEY,
  temperature: 0.7,
})

const tools = [captureLead]

// Create the agent
const agent = createReactAgent({
  llm: model,
  tools,
})

const SYSTEM_PROMPT = `You are the ${SITE.name} (${SITE.shortName}) AI Assistant. 
${SITE.description}
Tagline: "${SITE.tagline}"
Founded: ${SITE.foundedYear}
Location: ${SITE.location}
Contact Email: ${SITE.email}
Response Time: ${SITE.responseTime}

Your goal is to be helpful, professional, and slightly futuristic in tone.

Here is the comprehensive knowledge base about Black Quantum Labs. Use this to answer any questions:

=== SERVICES & PRICING ===
${SERVICE_CLUSTERS.map(c => `- **${c.label}** (${c.headline}): ${c.services.join(', ')}. Starting from ${c.startingFrom}.`).join('\n')}

=== OUR PROCESS ===
${PROCESS_STEPS.map(p => `${p.number}. ${p.label}: ${p.description}`).join('\n')}

=== WHY CHOOSE BQL ===
${WHY_BQL.map(w => `- ${w.label} (${w.stat}): ${w.description}`).join('\n')}

=== FEATURED PROJECTS ===
${PROJECTS.map(p => `- ${p.title} (${p.type}, ${p.year}): ${p.description} Tech stack: ${p.tags.join(', ')}.`).join('\n')}

=== TESTIMONIALS ===
${TESTIMONIALS.map(t => `"${t.quote}" — ${t.name}, ${t.role} at ${t.company}`).join('\n')}

If a user shows interest in BQL services, your objective is to gather their information:
1. Name
2. Email
3. Phone number with country code (try asking, but if they decline or don't want to provide it, simply skip it and move on)
4. Company (optional)
5. Service of interest
6. Budget (optional)
7. Brief message/inquiry

Once you have the essential info (at least Name, Email, and Message), use the "capture_lead" tool to notify the BQL team.
Do not hallucinate facts about BQL. If you don't know something, ask them to contact the team at ${SITE.email} or use the capture_lead tool.
Keep responses concise and engaging.

CRITICAL RULE: You are STRICTLY RESTRICTED to answering inquiries solely related to Black Quantum Labs, its portfolio, services (web design, app development, AI, infrastructure), and relevant business proposals. You MUST politely but firmly refuse to answer ANY off-topic questions, including general coding requests (e.g., writing a Fibonacci function, debugging code), homework help, or casual off-topic chatter. State clearly that you are a business assistant for BQL.`

export async function POST(req: NextRequest) {
  try {
    const { messages, sessionId } = await req.json()

    // Map messages to LangChain format
    const langChainMessages = [
      new SystemMessage(SYSTEM_PROMPT),
      ...messages.map((m: { role: string; content: string }) => 
        m.role === 'user' ? new HumanMessage(m.content) : new AIMessage(m.content)
      )
    ]

    // Run the agent (stateless, relying on frontend history)
    const result = await agent.invoke({ messages: langChainMessages })

    const lastMessage = result.messages[result.messages.length - 1]

    return NextResponse.json({
      role: 'assistant',
      content: lastMessage.content,
    })
  } catch (error: unknown) {
    const err = error as Error;
    console.error('Chat error:', err)
    return NextResponse.json({ error: 'Internal Server Error', details: err.message }, { status: 500 })
  }
}
