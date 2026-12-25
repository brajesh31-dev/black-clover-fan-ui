export type ControlId = "reset" | "undo";
export type OutputId = "counts" | "status" | "summary" | "tiles";
export type ComponentSlug = "diamond-tiles";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
