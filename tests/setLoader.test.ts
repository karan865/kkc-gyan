import { describe, expect, it } from 'vitest';
import { orderQuestionsByIds } from '../src/site/lib/setLoader';

describe('orderQuestionsByIds', () => {
  it('preserves set ID order and skips missing IDs', () => {
    const questions = [
      { _id: 'q3', text: 'three' },
      { _id: 'q1', text: 'one' },
    ];
    const result = orderQuestionsByIds(['q1', 'q2-missing', 'q3'], questions);
    expect(result.map((q) => q._id)).toEqual(['q1', 'q3']);
  });

  it('returns empty array when no IDs match', () => {
    const result = orderQuestionsByIds(['missing-1'], [{ _id: 'q1' }]);
    expect(result).toEqual([]);
  });
});
