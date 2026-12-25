import { createTeleonomy } from '@teleonomy/sdk'

const client = createTeleonomy({
  fetch: async request => {
    if (new URL(request.url).pathname !== '/v1/projects/prj_demo/machines') throw Error('Wrong path')
    return Response.json({ machines: [{ name: 'sample' }] })
  },
})
const machines = await client.machines.listAll('prj_demo')
const name: string | undefined = machines[0]?.name
if (name !== 'sample') throw Error('Unexpected response')
