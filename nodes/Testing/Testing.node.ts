import type {
  IDataObject,
  IExecuteFunctions,
  IHttpRequestOptions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
} from "n8n-workflow";
import { NodeConnectionTypes } from "n8n-workflow";

export class Testing implements INodeType {
  description: INodeTypeDescription = {
    // Basic node details
    displayName: "Testing",
    name: "testing",
    icon: "file:testing.svg",
    group: ["transform"],
    version: 1,
    description: "Testing ideas",
    defaults: {
      name: "Testing",
    },
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    usableAsTool: true,
    credentials: [],
    properties: [
      // Resources and operations will go here
    ],
  };

  // What the node executes
  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {}
}
