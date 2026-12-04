import { describe, expect, it } from 'vitest';
import { routes } from '../src/site/lib/routes';

describe('routes helper', () => {
  it('always includes trailing slash before query or hash', () => {
    expect(routes.home()).toBe('/');
    expect(routes.exams()).toBe('/exams/');
    expect(routes.examHub('ssc-cgl')).toBe('/ssc-cgl/');
    expect(routes.examPage('ssc-cgl', 'syllabus')).toBe('/ssc-cgl/syllabus/');
    expect(routes.app.dashboard()).toBe('/app/');
    expect(routes.app.practice()).toBe('/app/practice/');
    expect(routes.app.mocks()).toBe('/app/mocks/');
    expect(routes.app.result()).toBe('/app/result/');
  });

  it('drops empty, null, and undefined query params', () => {
    expect(
      routes.app.practice({
        subjectId: 'quant',
        topicId: '',
        difficulty: undefined,
        count: 10,
      }),
    ).toBe('/app/practice/?subjectId=quant&count=10');

    expect(
      routes.app.topics({
        subjectId: 'polity',
        topicId: undefined,
        examSlug: '',
      }),
    ).toBe('/app/topics/?subjectId=polity');
  });

  it('encodes Hindi and space characters in query params', () => {
    const url = routes.app.topics({
      subjectId: 'hindi-gk',
      subjectName: 'झारखंड सामान्य ज्ञान',
    });
    expect(url).toBe(
      `/app/topics/?subjectId=hindi-gk&subjectName=${encodeURIComponent('झारखंड सामान्य ज्ञान')}`,
    );
  });

  it('handles settings hash cleanly', () => {
    expect(routes.app.settings()).toBe('/app/settings/');
    expect(routes.app.settings('data')).toBe('/app/settings/#data');
    expect(routes.app.settings('about')).toBe('/app/settings/#about');
  });

  it('builds mock routes with query params', () => {
    expect(
      routes.app.mockInstructions({ examSlug: 'ssc-cgl', paperSlug: 'tier-1' }),
    ).toBe('/app/mock/instructions/?examSlug=ssc-cgl&paperSlug=tier-1');
    expect(
      routes.app.mockInstructions({ examSlug: 'ssc-cgl', paperSlug: 'tier-1', set: 2 }),
    ).toBe('/app/mock/instructions/?examSlug=ssc-cgl&paperSlug=tier-1&set=2');
    expect(
      routes.app.mockInstructions({ examSlug: 'ssc-cgl', paperSlug: 'tier-1', section: 'english', set: 1 }),
    ).toBe('/app/mock/instructions/?examSlug=ssc-cgl&paperSlug=tier-1&section=english&set=1');
    expect(
      routes.app.mockTest({ session: 'sess-123', set: 2 }),
    ).toBe('/app/mock/test/?session=sess-123&set=2');
    expect(routes.app.mockResult('sess-123')).toBe(
      '/app/mock/result/?session=sess-123',
    );
    expect(routes.app.mockReview('sess-123')).toBe(
      '/app/mock/review/?session=sess-123',
    );
  });
});
