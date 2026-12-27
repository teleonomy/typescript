# Teleonomy JavaScript and TypeScript reference

OpenAPI SHA-256: `cd2f4eb6131eb2244fdc4e920ca9c92088a954e2e7ddf1761c177622f8679e58`

Methods return promises. Pass path IDs in order, then the JSON body when shown, then query options and an optional signal. Errors are TeleonomyError or cancellation.

| Method | HTTP | Result | Operation ID |
|---|---|---|---|
| `credentials.getEncryptionKey(options?)` | `GET /v1/encryptionKey` | `teleonomy.credentials.v1.EncryptionKey` | `teleonomy.credentials.v1.CredentialService.GetEncryptionKey` |
| `auth.exchangeLoginCode(body: ExchangeLoginCodeRequest, options?)` | `POST /v1/loginCodes:exchangeLoginCode` | `teleonomy.directory.v1.ExchangeLoginCodeResponse` | `teleonomy.directory.v1.AuthService.ExchangeLoginCode` |
| `auth.getMe(options?)` | `GET /v1/me` | `teleonomy.directory.v1.Me` | `teleonomy.directory.v1.AuthService.GetMe` |
| `auth.signOut(options?)` | `POST /v1/me:signOut` | `teleonomy.directory.v1.SignOutResponse` | `teleonomy.directory.v1.AuthService.SignOut` |
| `organizations.list(options?)` | `GET /v1/organizations` | `teleonomy.directory.v1.ListOrganizationsResponse` | `teleonomy.directory.v1.OrganizationService.ListOrganizations` |
| `organizations.listItems(options?)` | Paginated helper | Async iterable of organizations | |
| `organizations.listAll(options?)` | Paginated helper | Array of all organizations | |
| `organizations.create(body: organization, options?)` | `POST /v1/organizations` | `teleonomy.directory.v1.Organization` | `teleonomy.directory.v1.OrganizationService.CreateOrganization` |
| `organizations.get(organization, options?)` | `GET /v1/organizations/{organization}` | `teleonomy.directory.v1.Organization` | `teleonomy.directory.v1.OrganizationService.GetOrganization` |
| `billing.get(organization, options?)` | `GET /v1/organizations/{organization}/billing` | `teleonomy.billing.v1.Billing` | `teleonomy.billing.v1.BillingService.GetBilling` |
| `billing.confirmCheckout(organization, options?)` | `POST /v1/organizations/{organization}/billing:confirmCheckout` | `teleonomy.billing.v1.Billing` | `teleonomy.billing.v1.BillingService.ConfirmCheckout` |
| `billing.endTrial(organization, options?)` | `POST /v1/organizations/{organization}/billing:endTrial` | `teleonomy.billing.v1.Billing` | `teleonomy.billing.v1.BillingService.EndTrial` |
| `billing.openPortal(organization, options?)` | `POST /v1/organizations/{organization}/billing:openPortal` | `teleonomy.billing.v1.OpenPortalResponse` | `teleonomy.billing.v1.BillingService.OpenPortal` |
| `billing.startCheckout(organization, body: StartCheckoutRequest, options?)` | `POST /v1/organizations/{organization}/billing:startCheckout` | `teleonomy.billing.v1.StartCheckoutResponse` | `teleonomy.billing.v1.BillingService.StartCheckout` |
| `projects.getProjectDeletion(organization, operation, options?)` | `GET /v1/organizations/{organization}/operations/{operation}` | `google.longrunning.Operation` | `teleonomy.directory.v1.ProjectService.GetProjectDeletion` |
| `projects.list(organization, options?)` | `GET /v1/organizations/{organization}/projects` | `teleonomy.directory.v1.ListProjectsResponse` | `teleonomy.directory.v1.ProjectService.ListProjects` |
| `projects.listItems(organization, options?)` | Paginated helper | Async iterable of projects | |
| `projects.listAll(organization, options?)` | Paginated helper | Array of all projects | |
| `tokens.list(organization, options?)` | `GET /v1/organizations/{organization}/tokens` | `teleonomy.directory.v1.ListTokensResponse` | `teleonomy.directory.v1.TokenService.ListTokens` |
| `tokens.listItems(organization, options?)` | Paginated helper | Async iterable of tokens | |
| `tokens.listAll(organization, options?)` | Paginated helper | Array of all tokens | |
| `tokens.create(organization, body: token, options?)` | `POST /v1/organizations/{organization}/tokens` | `teleonomy.directory.v1.Token` | `teleonomy.directory.v1.TokenService.CreateToken` |
| `tokens.get(organization, token, options?)` | `GET /v1/organizations/{organization}/tokens/{token}` | `teleonomy.directory.v1.Token` | `teleonomy.directory.v1.TokenService.GetToken` |
| `tokens.revoke(organization, token, options?)` | `POST /v1/organizations/{organization}/tokens/{token}:revoke` | `teleonomy.directory.v1.Token` | `teleonomy.directory.v1.TokenService.RevokeToken` |
| `usage.queryOrganizationUsage(organization, options?)` | `GET /v1/organizations/{organization}:queryUsage` | `teleonomy.compute.v1.QueryOrganizationUsageResponse` | `teleonomy.compute.v1.UsageService.QueryOrganizationUsage` |
| `projects.create(body: project, options?)` | `POST /v1/projects` | `teleonomy.directory.v1.Project` | `teleonomy.directory.v1.ProjectService.CreateProject` |
| `projects.get(project, options?)` | `GET /v1/projects/{project}` | `teleonomy.directory.v1.Project` | `teleonomy.directory.v1.ProjectService.GetProject` |
| `projects.delete(project, options?)` | `DELETE /v1/projects/{project}` | `google.longrunning.Operation` | `teleonomy.directory.v1.ProjectService.DeleteProject` |
| `credentials.list(project, options?)` | `GET /v1/projects/{project}/credentials` | `teleonomy.credentials.v1.ListCredentialsResponse` | `teleonomy.credentials.v1.CredentialService.ListCredentials` |
| `credentials.listItems(project, options?)` | Paginated helper | Async iterable of credentials | |
| `credentials.listAll(project, options?)` | Paginated helper | Array of all credentials | |
| `credentials.create(project, body: credential, options?)` | `POST /v1/projects/{project}/credentials` | `teleonomy.credentials.v1.Credential` | `teleonomy.credentials.v1.CredentialService.CreateCredential` |
| `credentials.get(project, credential, options?)` | `GET /v1/projects/{project}/credentials/{credential}` | `teleonomy.credentials.v1.Credential` | `teleonomy.credentials.v1.CredentialService.GetCredential` |
| `credentials.update(project, credential, body: credential, options?)` | `PATCH /v1/projects/{project}/credentials/{credential}` | `teleonomy.credentials.v1.Credential` | `teleonomy.credentials.v1.CredentialService.UpdateCredential` |
| `credentials.getOauthClient(project, credential, options?)` | `GET /v1/projects/{project}/credentials/{credential}/oauthClient` | `teleonomy.credentials.v1.OauthClient` | `teleonomy.credentials.v1.CredentialService.GetOauthClient` |
| `credentials.updateOauthClient(project, credential, body: oauth_client, options?)` | `PATCH /v1/projects/{project}/credentials/{credential}/oauthClient` | `teleonomy.credentials.v1.OauthClient` | `teleonomy.credentials.v1.CredentialService.UpdateOauthClient` |
| `credentials.getOauthFlow(project, credential, oauthFlow, options?)` | `GET /v1/projects/{project}/credentials/{credential}/oauthFlows/{oauthFlow}` | `teleonomy.credentials.v1.OauthFlow` | `teleonomy.credentials.v1.CredentialService.GetOauthFlow` |
| `credentials.getOauthStatus(project, credential, options?)` | `GET /v1/projects/{project}/credentials/{credential}/oauthStatus` | `teleonomy.credentials.v1.OauthStatus` | `teleonomy.credentials.v1.CredentialService.GetOauthStatus` |
| `credentials.listVersions(project, credential, options?)` | `GET /v1/projects/{project}/credentials/{credential}/versions` | `teleonomy.credentials.v1.ListVersionsResponse` | `teleonomy.credentials.v1.CredentialService.ListVersions` |
| `credentials.listVersionsItems(project, credential, options?)` | Paginated helper | Async iterable of versions | |
| `credentials.listVersionsAll(project, credential, options?)` | Paginated helper | Array of all versions | |
| `credentials.getVersion(project, credential, version, options?)` | `GET /v1/projects/{project}/credentials/{credential}/versions/{version}` | `teleonomy.credentials.v1.Version` | `teleonomy.credentials.v1.CredentialService.GetVersion` |
| `credentials.disableVersion(project, credential, version, options?)` | `POST /v1/projects/{project}/credentials/{credential}/versions/{version}:disable` | `teleonomy.credentials.v1.Version` | `teleonomy.credentials.v1.CredentialService.DisableVersion` |
| `credentials.addVersion(project, credential, body: AddVersionRequest, options?)` | `POST /v1/projects/{project}/credentials/{credential}:addVersion` | `teleonomy.credentials.v1.Version` | `teleonomy.credentials.v1.CredentialService.AddVersion` |
| `credentials.disconnectCredential(project, credential, options?)` | `POST /v1/projects/{project}/credentials/{credential}:disconnect` | `teleonomy.credentials.v1.Credential` | `teleonomy.credentials.v1.CredentialService.DisconnectCredential` |
| `credentials.useVersion(project, credential, body: UseVersionRequest, options?)` | `POST /v1/projects/{project}/credentials/{credential}:useVersion` | `teleonomy.credentials.v1.Credential` | `teleonomy.credentials.v1.CredentialService.UseVersion` |
| `environmentVariables.list(project, options?)` | `GET /v1/projects/{project}/environmentVariables` | `teleonomy.compute.v1.ListEnvironmentVariablesResponse` | `teleonomy.compute.v1.EnvironmentVariableService.ListEnvironmentVariables` |
| `environmentVariables.listItems(project, options?)` | Paginated helper | Async iterable of environmentVariables | |
| `environmentVariables.listAll(project, options?)` | Paginated helper | Array of all environmentVariables | |
| `environmentVariables.create(project, body: environment_variable, options?)` | `POST /v1/projects/{project}/environmentVariables` | `teleonomy.compute.v1.EnvironmentVariable` | `teleonomy.compute.v1.EnvironmentVariableService.CreateEnvironmentVariable` |
| `environmentVariables.get(project, environmentVariable, options?)` | `GET /v1/projects/{project}/environmentVariables/{environmentVariable}` | `teleonomy.compute.v1.EnvironmentVariable` | `teleonomy.compute.v1.EnvironmentVariableService.GetEnvironmentVariable` |
| `environmentVariables.delete(project, environmentVariable, options?)` | `DELETE /v1/projects/{project}/environmentVariables/{environmentVariable}` | `google.protobuf.Empty` | `teleonomy.compute.v1.EnvironmentVariableService.DeleteEnvironmentVariable` |
| `environmentVariables.update(project, environmentVariable, body: environment_variable, options?)` | `PATCH /v1/projects/{project}/environmentVariables/{environmentVariable}` | `teleonomy.compute.v1.EnvironmentVariable` | `teleonomy.compute.v1.EnvironmentVariableService.UpdateEnvironmentVariable` |
| `functions.list(project, options?)` | `GET /v1/projects/{project}/functions` | `teleonomy.functions.v1.ListFunctionsResponse` | `teleonomy.functions.v1.FunctionsService.ListFunctions` (alpha) |
| `functions.listItems(project, options?)` | Paginated helper | Async iterable of functions | |
| `functions.listAll(project, options?)` | Paginated helper | Array of all functions | |
| `functions.create(project, body: function, options?)` | `POST /v1/projects/{project}/functions` | `teleonomy.functions.v1.Function` | `teleonomy.functions.v1.FunctionsService.CreateFunction` (alpha) |
| `functions.get(project, functionId, options?)` | `GET /v1/projects/{project}/functions/{function}` | `teleonomy.functions.v1.Function` | `teleonomy.functions.v1.FunctionsService.GetFunction` (alpha) |
| `functions.delete(project, functionId, options?)` | `DELETE /v1/projects/{project}/functions/{function}` | `google.protobuf.Empty` | `teleonomy.functions.v1.FunctionsService.DeleteFunction` (alpha) |
| `functions.update(project, functionId, body: function, options?)` | `PATCH /v1/projects/{project}/functions/{function}` | `teleonomy.functions.v1.Function` | `teleonomy.functions.v1.FunctionsService.UpdateFunction` (alpha) |
| `functions.listRuns(project, functionId, options?)` | `GET /v1/projects/{project}/functions/{function}/runs` | `teleonomy.functions.v1.ListRunsResponse` | `teleonomy.functions.v1.FunctionsService.ListRuns` (alpha) |
| `functions.listRunsItems(project, functionId, options?)` | Paginated helper | Async iterable of runs | |
| `functions.listRunsAll(project, functionId, options?)` | Paginated helper | Array of all runs | |
| `functions.getRun(project, functionId, run, options?)` | `GET /v1/projects/{project}/functions/{function}/runs/{run}` | `teleonomy.functions.v1.Run` | `teleonomy.functions.v1.FunctionsService.GetRun` (alpha) |
| `functions.waitRun(project, functionId, run, body: WaitRunRequest, options?)` | `POST /v1/projects/{project}/functions/{function}/runs/{run}:wait` | `teleonomy.functions.v1.Run` | `teleonomy.functions.v1.FunctionsService.WaitRun` (alpha) |
| `functions.call(project, functionId, body: CallFunctionRequest, options?)` | `POST /v1/projects/{project}/functions/{function}:call` | `teleonomy.functions.v1.Run` | `teleonomy.functions.v1.FunctionsService.CallFunction` (alpha) |
| `functions.invoke(project, functionId, body: InvokeFunctionRequest, options?)` | `POST /v1/projects/{project}/functions/{function}:invoke` | `teleonomy.functions.v1.Run` | `teleonomy.functions.v1.FunctionsService.InvokeFunction` (alpha) |
| `identities.list(project, options?)` | `GET /v1/projects/{project}/identities` | `teleonomy.directory.v1.ListIdentitiesResponse` | `teleonomy.directory.v1.ManagedIdentityService.ListIdentities` |
| `identities.listItems(project, options?)` | Paginated helper | Async iterable of identities | |
| `identities.listAll(project, options?)` | Paginated helper | Array of all identities | |
| `identities.create(project, body: identity, options?)` | `POST /v1/projects/{project}/identities` | `teleonomy.identities.v1.Identity` | `teleonomy.identities.v1.IdentityService.CreateIdentity` |
| `identities.get(project, identity, options?)` | `GET /v1/projects/{project}/identities/{identity}` | `teleonomy.directory.v1.Identity` | `teleonomy.directory.v1.ManagedIdentityService.GetIdentity` |
| `identities.deleteManaged(project, identity, options?)` | `DELETE /v1/projects/{project}/identities/{identity}` | `google.protobuf.Empty` | `teleonomy.directory.v1.ManagedIdentityService.DeleteManagedIdentity` |
| `identities.getAccess(project, identity, options?)` | `GET /v1/projects/{project}/identities/{identity}/access` | `teleonomy.identities.v1.Access` | `teleonomy.identities.v1.IdentityService.GetAccess` |
| `identities.updateAccess(project, identity, body: access, options?)` | `PATCH /v1/projects/{project}/identities/{identity}/access` | `teleonomy.identities.v1.Access` | `teleonomy.identities.v1.IdentityService.UpdateAccess` |
| `agentConfig.get(project, identity, options?)` | `GET /v1/projects/{project}/identities/{identity}/agentConfig` | `teleonomy.agents.v1.AgentConfig` | `teleonomy.agents.v1.AgentConfigService.GetAgentConfig` (alpha) |
| `agentConfig.update(project, identity, body: agent_config, options?)` | `PATCH /v1/projects/{project}/identities/{identity}/agentConfig` | `teleonomy.agents.v1.AgentConfig` | `teleonomy.agents.v1.AgentConfigService.UpdateAgentConfig` (alpha) |
| `sessions.list(project, identity, options?)` | `GET /v1/projects/{project}/identities/{identity}/sessions` | `teleonomy.sessions.v1.ListSessionsResponse` | `teleonomy.sessions.v1.SessionService.ListSessions` |
| `sessions.listItems(project, identity, options?)` | Paginated helper | Async iterable of sessions | |
| `sessions.listAll(project, identity, options?)` | Paginated helper | Array of all sessions | |
| `sessions.get(project, identity, session, options?)` | `GET /v1/projects/{project}/identities/{identity}/sessions/{session}` | `teleonomy.sessions.v1.Session` | `teleonomy.sessions.v1.SessionService.GetSession` |
| `sessions.update(project, identity, session, body: session, options?)` | `PATCH /v1/projects/{project}/identities/{identity}/sessions/{session}` | `teleonomy.sessions.v1.Session` | `teleonomy.sessions.v1.SessionService.UpdateSession` |
| `sessions.listRecords(project, identity, session, options?)` | `GET /v1/projects/{project}/identities/{identity}/sessions/{session}/records` | `teleonomy.sessions.v1.ListRecordsResponse` | `teleonomy.sessions.v1.SessionService.ListRecords` |
| `sessions.listRecordsItems(project, identity, session, options?)` | Paginated helper | Async iterable of records | |
| `sessions.listRecordsAll(project, identity, session, options?)` | Paginated helper | Array of all records | |
| `sessions.getRecord(project, identity, session, record, options?)` | `GET /v1/projects/{project}/identities/{identity}/sessions/{session}/records/{record}` | `teleonomy.sessions.v1.Record` | `teleonomy.sessions.v1.SessionService.GetRecord` |
| `sessions.listTurns(project, identity, session, options?)` | `GET /v1/projects/{project}/identities/{identity}/sessions/{session}/turns` | `teleonomy.sessions.v1.ListTurnsResponse` | `teleonomy.sessions.v1.SessionService.ListTurns` |
| `sessions.listTurnsItems(project, identity, session, options?)` | Paginated helper | Async iterable of turns | |
| `sessions.listTurnsAll(project, identity, session, options?)` | Paginated helper | Array of all turns | |
| `sessions.getTurn(project, identity, session, turn, options?)` | `GET /v1/projects/{project}/identities/{identity}/sessions/{session}/turns/{turn}` | `teleonomy.sessions.v1.Turn` | `teleonomy.sessions.v1.SessionService.GetTurn` |
| `sessions.cancelTurn(project, identity, session, body: CancelTurnRequest, options?)` | `POST /v1/projects/{project}/identities/{identity}/sessions/{session}:cancelTurn` | `teleonomy.sessions.v1.CancelTurnResponse` | `teleonomy.sessions.v1.SessionService.CancelTurn` |
| `sessions.takeSession(project, identity, session, options?)` | `POST /v1/projects/{project}/identities/{identity}/sessions/{session}:take` | `teleonomy.sessions.v1.Session` | `teleonomy.sessions.v1.SessionService.TakeSession` |
| `sessions.sendMessage(project, identity, body: SendMessageRequest, options?)` | `POST /v1/projects/{project}/identities/{identity}/sessions:sendMessage` | `teleonomy.sessions.v1.SendMessageResponse` | `teleonomy.sessions.v1.SessionService.SendMessage` |
| `identities.disableIdentity(project, identity, options?)` | `POST /v1/projects/{project}/identities/{identity}:disable` | `teleonomy.identities.v1.Identity` | `teleonomy.identities.v1.IdentityService.DisableIdentity` |
| `identities.createManaged(project, options?)` | `POST /v1/projects/{project}/identities:createManaged` | `teleonomy.directory.v1.Identity` | `teleonomy.directory.v1.ManagedIdentityService.CreateManagedIdentity` |
| `machines.list(project, options?)` | `GET /v1/projects/{project}/machines` | `teleonomy.compute.v1.ListMachinesResponse` | `teleonomy.compute.v1.MachineService.ListMachines` |
| `machines.listItems(project, options?)` | Paginated helper | Async iterable of machines | |
| `machines.listAll(project, options?)` | Paginated helper | Array of all machines | |
| `machines.create(project, body: machine, options?)` | `POST /v1/projects/{project}/machines` | `teleonomy.compute.v1.Machine` | `teleonomy.compute.v1.MachineService.CreateMachine` |
| `machines.get(project, machine, options?)` | `GET /v1/projects/{project}/machines/{machine}` | `teleonomy.compute.v1.Machine` | `teleonomy.compute.v1.MachineService.GetMachine` |
| `machines.delete(project, machine, options?)` | `DELETE /v1/projects/{project}/machines/{machine}` | `teleonomy.compute.v1.Machine` | `teleonomy.compute.v1.MachineService.DeleteMachine` |
| `machines.update(project, machine, body: machine, options?)` | `PATCH /v1/projects/{project}/machines/{machine}` | `teleonomy.compute.v1.Machine` | `teleonomy.compute.v1.MachineService.UpdateMachine` |
| `machines.listMachineFiles(project, machine, options?)` | `GET /v1/projects/{project}/machines/{machine}/files` | `teleonomy.compute.v1.ListMachineFilesResponse` | `teleonomy.compute.v1.MachineService.ListMachineFiles` |
| `machines.listMachineFilesItems(project, machine, options?)` | Paginated helper | Async iterable of machineFiles | |
| `machines.listMachineFilesAll(project, machine, options?)` | Paginated helper | Array of all machineFiles | |
| `machines.listProcesses(project, machine, options?)` | `GET /v1/projects/{project}/machines/{machine}/processes` | `teleonomy.compute.v1.ListProcessesResponse` | `teleonomy.compute.v1.MachineService.ListProcesses` |
| `machines.addMachineFolder(project, machine, body: AddMachineFolderRequest, options?)` | `POST /v1/projects/{project}/machines/{machine}:addFolder` | `teleonomy.compute.v1.AddMachineFolderResponse` | `teleonomy.compute.v1.MachineService.AddMachineFolder` |
| `machines.attachVolume(project, machine, body: AttachVolumeRequest, options?)` | `POST /v1/projects/{project}/machines/{machine}:attachVolume` | `teleonomy.compute.v1.Machine` | `teleonomy.compute.v1.MachineService.AttachVolume` |
| `machines.detachVolume(project, machine, body: DetachVolumeRequest, options?)` | `POST /v1/projects/{project}/machines/{machine}:detachVolume` | `teleonomy.compute.v1.Machine` | `teleonomy.compute.v1.MachineService.DetachVolume` |
| `machines.downloadMachineFile(project, machine, options)` | `GET /v1/projects/{project}/machines/{machine}:downloadFile` | `teleonomy.compute.v1.DownloadMachineFileResponse` | `teleonomy.compute.v1.MachineService.DownloadMachineFile` |
| `machines.enableMachineAgent(project, machine, options?)` | `POST /v1/projects/{project}/machines/{machine}:enableAgent` | `teleonomy.compute.v1.Machine` | `teleonomy.compute.v1.MachineService.EnableMachineAgent` |
| `machines.expunge(project, machine, options?)` | `POST /v1/projects/{project}/machines/{machine}:expunge` | `google.protobuf.Empty` | `teleonomy.compute.v1.MachineService.ExpungeMachine` |
| `machines.generateTunnelTicket(project, machine, body: GenerateTunnelTicketRequest, options?)` | `POST /v1/projects/{project}/machines/{machine}:generateTunnelTicket` | `teleonomy.compute.v1.GenerateTunnelTicketResponse` | `teleonomy.compute.v1.MachineService.GenerateTunnelTicket` |
| `machines.queryMachineUsage(project, machine, options?)` | `GET /v1/projects/{project}/machines/{machine}:queryUsage` | `teleonomy.compute.v1.QueryMachineUsageResponse` | `teleonomy.compute.v1.MachineService.QueryMachineUsage` |
| `machines.removeMachineFile(project, machine, body: RemoveMachineFileRequest, options?)` | `POST /v1/projects/{project}/machines/{machine}:removeFile` | `teleonomy.compute.v1.RemoveMachineFileResponse` | `teleonomy.compute.v1.MachineService.RemoveMachineFile` |
| `machines.start(project, machine, options?)` | `POST /v1/projects/{project}/machines/{machine}:start` | `teleonomy.compute.v1.Machine` | `teleonomy.compute.v1.MachineService.StartMachine` |
| `machines.stop(project, machine, options?)` | `POST /v1/projects/{project}/machines/{machine}:stop` | `teleonomy.compute.v1.Machine` | `teleonomy.compute.v1.MachineService.StopMachine` |
| `machines.suspend(project, machine, options?)` | `POST /v1/projects/{project}/machines/{machine}:suspend` | `teleonomy.compute.v1.Machine` | `teleonomy.compute.v1.MachineService.SuspendMachine` |
| `machines.undelete(project, machine, options?)` | `POST /v1/projects/{project}/machines/{machine}:undelete` | `teleonomy.compute.v1.Machine` | `teleonomy.compute.v1.MachineService.UndeleteMachine` |
| `machines.wake(project, machine, options?)` | `POST /v1/projects/{project}/machines/{machine}:wake` | `teleonomy.compute.v1.Machine` | `teleonomy.compute.v1.MachineService.WakeMachine` |
| `machines.writeMachineFile(project, machine, body: WriteMachineFileRequest, options?)` | `POST /v1/projects/{project}/machines/{machine}:writeFile` | `teleonomy.compute.v1.WriteMachineFileResponse` | `teleonomy.compute.v1.MachineService.WriteMachineFile` |
| `networkPolicy.get(project, options?)` | `GET /v1/projects/{project}/networkPolicy` | `teleonomy.network.v1.NetworkPolicy` | `teleonomy.network.v1.NetworkPolicyService.GetNetworkPolicy` |
| `networkPolicy.update(project, body: network_policy, options?)` | `PATCH /v1/projects/{project}/networkPolicy` | `teleonomy.network.v1.NetworkPolicy` | `teleonomy.network.v1.NetworkPolicyService.UpdateNetworkPolicy` |
| `networkPolicy.validateNetworkPolicy(project, body: ValidateNetworkPolicyRequest, options?)` | `POST /v1/projects/{project}/networkPolicy:validate` | `teleonomy.network.v1.ValidateNetworkPolicyResponse` | `teleonomy.network.v1.NetworkPolicyService.ValidateNetworkPolicy` |
| `skills.list(project, options?)` | `GET /v1/projects/{project}/skills` | `teleonomy.agents.v1.ListSkillsResponse` | `teleonomy.agents.v1.SkillService.ListSkills` (alpha) |
| `skills.listItems(project, options?)` | Paginated helper | Async iterable of skills | |
| `skills.listAll(project, options?)` | Paginated helper | Array of all skills | |
| `skills.create(project, body: skill, options?)` | `POST /v1/projects/{project}/skills` | `teleonomy.agents.v1.Skill` | `teleonomy.agents.v1.SkillService.CreateSkill` (alpha) |
| `skills.get(project, skill, options?)` | `GET /v1/projects/{project}/skills/{skill}` | `teleonomy.agents.v1.Skill` | `teleonomy.agents.v1.SkillService.GetSkill` (alpha) |
| `skills.delete(project, skill, options?)` | `DELETE /v1/projects/{project}/skills/{skill}` | `google.protobuf.Empty` | `teleonomy.agents.v1.SkillService.DeleteSkill` (alpha) |
| `skills.update(project, skill, body: skill, options?)` | `PATCH /v1/projects/{project}/skills/{skill}` | `teleonomy.agents.v1.Skill` | `teleonomy.agents.v1.SkillService.UpdateSkill` (alpha) |
| `skills.listSkillRevisions(project, skill, options?)` | `GET /v1/projects/{project}/skills/{skill}/revisions` | `teleonomy.agents.v1.ListSkillRevisionsResponse` | `teleonomy.agents.v1.SkillService.ListSkillRevisions` (alpha) |
| `skills.listSkillRevisionsItems(project, skill, options?)` | Paginated helper | Async iterable of skillRevisions | |
| `skills.listSkillRevisionsAll(project, skill, options?)` | Paginated helper | Array of all skillRevisions | |
| `skills.getSkillRevision(project, skill, revision, options?)` | `GET /v1/projects/{project}/skills/{skill}/revisions/{revision}` | `teleonomy.agents.v1.SkillRevision` | `teleonomy.agents.v1.SkillService.GetSkillRevision` (alpha) |
| `sshKeys.list(project, options?)` | `GET /v1/projects/{project}/sshKeys` | `teleonomy.compute.v1.ListSshKeysResponse` | `teleonomy.compute.v1.SshKeyService.ListSshKeys` |
| `sshKeys.listItems(project, options?)` | Paginated helper | Async iterable of sshKeys | |
| `sshKeys.listAll(project, options?)` | Paginated helper | Array of all sshKeys | |
| `sshKeys.create(project, body: ssh_key, options?)` | `POST /v1/projects/{project}/sshKeys` | `teleonomy.compute.v1.SshKey` | `teleonomy.compute.v1.SshKeyService.CreateSshKey` |
| `sshKeys.get(project, sshKey, options?)` | `GET /v1/projects/{project}/sshKeys/{sshKey}` | `teleonomy.compute.v1.SshKey` | `teleonomy.compute.v1.SshKeyService.GetSshKey` |
| `sshKeys.delete(project, sshKey, options?)` | `DELETE /v1/projects/{project}/sshKeys/{sshKey}` | `google.protobuf.Empty` | `teleonomy.compute.v1.SshKeyService.DeleteSshKey` |
| `volumes.list(project, options?)` | `GET /v1/projects/{project}/volumes` | `teleonomy.compute.v1.ListVolumesResponse` | `teleonomy.compute.v1.VolumeService.ListVolumes` |
| `volumes.listItems(project, options?)` | Paginated helper | Async iterable of volumes | |
| `volumes.listAll(project, options?)` | Paginated helper | Array of all volumes | |
| `volumes.create(project, body: volume, options?)` | `POST /v1/projects/{project}/volumes` | `teleonomy.compute.v1.Volume` | `teleonomy.compute.v1.VolumeService.CreateVolume` |
| `volumes.get(project, volume, options?)` | `GET /v1/projects/{project}/volumes/{volume}` | `teleonomy.compute.v1.Volume` | `teleonomy.compute.v1.VolumeService.GetVolume` |
| `volumes.delete(project, volume, options?)` | `DELETE /v1/projects/{project}/volumes/{volume}` | `google.protobuf.Empty` | `teleonomy.compute.v1.VolumeService.DeleteVolume` |
| `volumes.update(project, volume, body: volume, options?)` | `PATCH /v1/projects/{project}/volumes/{volume}` | `teleonomy.compute.v1.Volume` | `teleonomy.compute.v1.VolumeService.UpdateVolume` |
| `volumes.listFiles(project, volume, options?)` | `GET /v1/projects/{project}/volumes/{volume}/files` | `teleonomy.compute.v1.ListFilesResponse` | `teleonomy.compute.v1.VolumeService.ListFiles` |
| `volumes.listFilesItems(project, volume, options?)` | Paginated helper | Async iterable of files | |
| `volumes.listFilesAll(project, volume, options?)` | Paginated helper | Array of all files | |
| `volumes.addFolder(project, volume, body: AddFolderRequest, options?)` | `POST /v1/projects/{project}/volumes/{volume}:addFolder` | `teleonomy.compute.v1.AddFolderResponse` | `teleonomy.compute.v1.VolumeService.AddFolder` |
| `volumes.generateFileUri(project, volume, body: GenerateFileUriRequest, options?)` | `POST /v1/projects/{project}/volumes/{volume}:generateFileUri` | `teleonomy.compute.v1.GenerateFileUriResponse` | `teleonomy.compute.v1.VolumeService.GenerateFileUri` |
| `volumes.removeFile(project, volume, body: RemoveFileRequest, options?)` | `POST /v1/projects/{project}/volumes/{volume}:removeFile` | `teleonomy.compute.v1.RemoveFileResponse` | `teleonomy.compute.v1.VolumeService.RemoveFile` |
| `projects.previewProjectDeletion(project, options?)` | `GET /v1/projects/{project}:previewDelete` | `teleonomy.directory.v1.PreviewProjectDeletionResponse` | `teleonomy.directory.v1.ProjectService.PreviewProjectDeletion` |
| `usage.queryProjectUsage(project, options?)` | `GET /v1/projects/{project}:queryUsage` | `teleonomy.compute.v1.QueryProjectUsageResponse` | `teleonomy.compute.v1.UsageService.QueryProjectUsage` |
| `providers.list(options?)` | `GET /v1/providers` | `teleonomy.credentials.v1.ListProvidersResponse` | `teleonomy.credentials.v1.ProviderService.ListProviders` |
| `providers.listItems(options?)` | Paginated helper | Async iterable of providers | |
| `providers.listAll(options?)` | Paginated helper | Array of all providers | |
