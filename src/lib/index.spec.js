import { describe, it, expect } from 'vitest';
import lib, { BaseButton, Tag } from './index.js';

describe('my-vue3-ui-lib', () => {
  it('导出 BaseButton 和 Tag 组件', () => {
    expect(BaseButton).toBeDefined();
    expect(Tag).toBeDefined();
  });

  it('默认导出包含 install 方法', () => {
    expect(lib).toBeDefined();
    expect(typeof lib.install).toBe('function');
  });
});
