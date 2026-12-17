import type {
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
} from "n8n-workflow";
import { NodeConnectionTypes } from "n8n-workflow";
import { randomBytes } from "crypto";

export class ToHex implements INodeType {
  description: INodeTypeDescription = {
    displayName: "ToHex",
    name: "toHex",
    icon: "file:hex.svg",
    group: ["transform"],
    version: 1,
    description: "Generate a random Hex value.",
    defaults: {
      name: "To Hex",
    },
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    usableAsTool: true,
    credentials: [],
    properties: [
      {
        displayName: "Bytes",
        name: "bytes",
        type: "number",
        required: true,
        typeOptions: {
          maxValue: 128,
          minValue: 1,
          numberPrecision: 0,
        },
        default: 16,
        description: "Number of random bytes (16 bytes -> 32 hex characters)",
      },
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const returnData: INodeExecutionData[] = [];
    const itemCount = items.length || 1;

    for (let i = 0; i < itemCount; i++) {
      const num = this.getNodeParameter("bytes", i, 16) as number;
      const hex = randomBytes(num).toString("hex");

      returnData.push({
        json: {
          value: hex,
        },
      });
    }

    return [returnData];
  }
}
