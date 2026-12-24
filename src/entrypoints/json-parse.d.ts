interface JSON {
  /**
   * Converts a JavaScript Object Notation (JSON) string into an object.
   * @param text A valid JSON string.
   * @param reviver A function that transforms the results. This function is called for each member of the object.
   * If a member contains nested objects, the nested objects are transformed before the parent object is.
   */
  parse(
    text: string,
    reviver?: (this: any, key: string, value: any) => any,
  ): unknown;
  /**
   * ES2026 source-aware reviver overload. TypeScript ≥ 7.1 (lib ES2026+) adds a
   * `context` parameter to the reviver; without this override the return type falls
   * back to `any`. This overload ensures the return type stays `unknown`.
   * @param text A valid JSON string.
   * @param reviver A function that transforms the results.
   */
  parse(
    text: string,
    reviver?: (
      this: any,
      key: string,
      value: any,
      context: { source: string },
    ) => any,
  ): unknown;
}
