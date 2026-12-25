export type ControlId = "body" | "clear" | "save" | "title";
export type OutputId = "count" | "heading" | "preview" | "status" | "summary";
export type ComponentSlug = "report-editor";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
