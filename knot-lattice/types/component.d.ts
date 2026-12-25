export type ControlId = "reset";
export type OutputId = "controls" | "edges" | "lattice" | "odd" | "status" | "summary" | "vertices";
export type ComponentSlug = "knot-lattice";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
