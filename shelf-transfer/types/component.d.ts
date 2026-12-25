export type ControlId = "left" | "right" | "undo" | "units";
export type OutputId = "shelves" | "status" | "summary" | "total";
export type ComponentSlug = "shelf-transfer";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
