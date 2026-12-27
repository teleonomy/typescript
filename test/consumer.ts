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

// Compile the application-facing signatures even when the service is gated.
async function checkContracts() {
  const fn = await client.functions.create('prj_demo', {
    identity: 'projects/prj_demo/identities/prn_runner', source: 'export default { async run() {} }',
  })
  if (!fn.name) throw Error('Missing function name')
  await client.agentConfig.get('prj_demo', 'prn_agent')
  await client.skills.get('prj_demo', 'minutes')
  return fn.name
}
