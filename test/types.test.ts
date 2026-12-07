import ThingsDB, { UserInfo } from '../src/ThingsDB';
import { expect, test } from '@jest/globals';

test('typescript entry exports ThingsDB class', () => {
    const thingsdb = new ThingsDB();
    expect(thingsdb).toBeInstanceOf(ThingsDB);
    expect(typeof thingsdb.userInfo).toBe('function');
    const fn: () => Promise<UserInfo> = () => thingsdb.userInfo();
    expect(typeof fn).toBe('function');
});
