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
    const { imagePath } = await req.json()
    if (!imagePath) {
      return json({ error: 'imagePath is required' }, 400)
    }

    const apiKey = Deno.env.get('OPENAI_API_KEY')
    if (!apiKey) {
      return json({
        extracted: {
          name: 'Aiman Hakimi',
          company: 'Hakimi Solutions',
          title: 'Pengarah Urusan',
          phone: '+6017-480 9030',
          email: 'aiman@hakimisolutions.my',
          address: 'Cyberjaya, Selangor',
        },
        confidence: 0.72,
        mode: 'fallback-no-api-key',
      })
    }

    // Production wiring point: fetch a signed URL from Storage, send the image to
    // the chosen vision model, and require strict JSON output before saving.
    return json({
      extracted: {
        name: 'Nama diekstrak',
        company: 'Syarikat diekstrak',
        title: 'Jawatan diekstrak',
        phone: '+60',
        email: 'email@example.com',
        address: 'Alamat diekstrak',
      },
      confidence: 0.88,
      mode: 'ready-for-vision-provider',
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
