declare module "@mojs/core" {
  export class Burst {
    constructor(options: Record<string, unknown>);
    play(): void;
  }
  export class Html {
    constructor(options: Record<string, unknown>);
    play(): void;
  }
}

declare module "animejs" {
  interface AnimeParams {
    targets?: string | Element | Element[] | NodeList | Record<string, unknown>;
    [key: string]: unknown;
  }
  function anime(params: AnimeParams): unknown;
  export default anime;
}
