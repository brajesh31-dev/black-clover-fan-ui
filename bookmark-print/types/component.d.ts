export type ControlId = "color" | "name" | "save" | "shape";
export type OutputId = "bookmark" | "initial" | "motif" | "ribbon" | "status" | "summary";
export type ComponentSlug = "bookmark-print";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
