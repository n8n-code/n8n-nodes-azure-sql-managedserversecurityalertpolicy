import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSqlManagedserversecurityalertpolicyApi implements ICredentialType {
        name = 'N8nDevAzureSqlManagedserversecurityalertpolicyApi';

        displayName = 'Azure SQL Managedserversecurityalertpolicy API';

        icon: Icon = { light: 'file:../nodes/AzureSqlManagedserversecurityalertpolicy/azure-sql-managedserversecurityalertpolicy.png', dark: 'file:../nodes/AzureSqlManagedserversecurityalertpolicy/azure-sql-managedserversecurityalertpolicy.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure SQL Managedserversecurityalertpolicy API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
