import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'memoize',
  pure: true
})
export class MemoizePipe implements PipeTransform {

  private cache = new WeakMap<
    Function,
    Map<string, unknown>
  >();

  transform<T extends (...args: any[]) => any>(
    fn: T,
    ...args: Parameters<T>
  ): ReturnType<T> {

    if (!this.cache.has(fn)) {
      this.cache.set(fn, new Map());
    }

    const fnCache = this.cache.get(fn)!;
    const key = JSON.stringify(args);

    if (fnCache.has(key)) {
      return fnCache.get(key) as ReturnType<T>;
    }

    const result = fn(...args);
    fnCache.set(key, result);

    return result;
  }
}
