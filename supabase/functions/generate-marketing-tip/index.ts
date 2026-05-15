import { serve } from 'https://deno.land/std@0.224.0/http/server.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { topic = 'zero cost marketing untuk SME Muslim' } = await req.json().catch(() => ({}))
    const apiKey = Deno.env.get('OPENAI_API_KEY')

    if (!apiKey) {
      return json({
        title: 'Follow-up 24 Jam Selepas Networking',
        excerpt:
          'Hantar mesej ringkas dengan konteks perbualan, satu tawaran jelas, dan ajakan tindakan kecil.',
        status: 'review',
        topic,
        mode: 'fallback-no-api-key',
      })
    }

    // Keep generated content in review state. Admin/editor must publish manually.
    return json({
      title: 'Draf AI: Referral Antara Ahli Tanpa Kos Iklan',
      excerpt:
        'Kenal pasti ahli pelengkap, tawarkan intro yang jelas, dan rekod hasil follow-up dalam dashboard.',
      status: 'review',
      topic,
      mode: 'ready-for-text-provider',
    })
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : 'Unknown error' }, 500)
  }
})

function json(payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}
