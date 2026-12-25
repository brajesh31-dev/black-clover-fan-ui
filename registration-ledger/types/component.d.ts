export type ControlId = "add" | "code" | "name" | "save" | "undo";
export type OutputId = "records" | "status" | "summary";
export type ComponentSlug = "registration-ledger";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
