declare module "ntc" {
  export type NtcNameResult = [
    hex: string,
    name: string,
    exactMatch: boolean
  ];

  export interface Ntc {
    init(): void;
    name(color: string): NtcNameResult;
    rgb(color: string): [number, number, number];
    hsl(color: string): [number, number, number];

    /**
     * Internal color name database.
     * After initialization each entry becomes:
     * [hex, name, r, g, b, h, s, l]
     */
    names: Array<
      | [hex: string, name: string]
      | [
          hex: string,
          name: string,
          r: number,
          g: number,
          b: number,
          h: number,
          s: number,
          l: number
        ]
    >;
  }

  const ntc: Ntc;
  export default ntc;
}
