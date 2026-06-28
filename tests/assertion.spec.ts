import { test,expect,Page } from "@playwright/test";


test('assertion test',async () => {
    expect(1+1).toBe(2);
    expect('playwright').toContain('play');
    expect([1,2,3]).toEqual([1,2,3]);
    expect(true).toBeTruthy();
    expect(false).toBeFalsy();
    expect(null).toBeNull();
    expect(50).toBeGreaterThan(40);
    expect({role:'admin'}).toEqual({role:'admin'});
    expect({age:30, role:'admin'}).toEqual({role:'admin', age:30});
})