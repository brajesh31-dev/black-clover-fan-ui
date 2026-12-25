export type ControlId = "margin" | "ratio" | "reset" | "width";
export type OutputId = "area" | "inner" | "outer" | "sheet" | "status" | "summary";
export type ComponentSlug = "page-margins";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
