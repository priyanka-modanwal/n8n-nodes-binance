import { IExecuteFunctions } from 'n8n-workflow';
import { INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';
import axios from 'axios';
import { NodeConnectionType,  } from 'n8n-workflow';

export class Binance implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Binance',
		name: 'binance',
		icon: 'file:binance.svg',
		group: ['transform'],
		version: 1,
		description: 'Fetch cryptocurrency prices from Binance',
		defaults: {
			name: 'Binance',
		},
		inputs: [NodeConnectionType.Main],
        outputs: [NodeConnectionType.Main],
		properties: [
			{
				displayName: 'Symbol',
				name: 'symbol',
				type: 'string',
				default: 'BTCUSDT',
				placeholder: 'e.g., BTCUSDT, ETHUSDT',
				required: true,
				description: 'The trading pair symbol',
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const symbol = this.getNodeParameter('symbol', 0) as string;

		const response = await axios.get(`https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`);

		return [this.helpers.returnJsonArray(response.data)];
	}
}
