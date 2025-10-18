export class CreateId {
  static count: number = 1;

  static getId(): number {
    return this.count++;
  }
}
