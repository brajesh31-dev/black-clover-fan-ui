export type ControlId = "a" | "b" | "n" | "save" | "swap";
export type OutputId = "gradient" | "status" | "summary" | "swatches" | "values";
export type ComponentSlug = "ink-gradient";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
