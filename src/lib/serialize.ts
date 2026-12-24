

export function withId<T>(doc: unknown): T {
  const plain = JSON.parse(JSON.stringify(doc)) as Record<string, unknown>;
  const { _id, __v, ...rest } = plain;
  void __v;
  return { id: String(_id), ...rest } as T;
}

export function withIds<T>(docs: unknown[]): T[] {
  return docs.map((d) => withId<T>(d));
}
