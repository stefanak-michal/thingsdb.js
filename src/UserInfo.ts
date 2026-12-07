export interface Privilege {
    privileges: string;
    scope: string;
}

export type TokenStatus = 'OK' | 'EXPIRED';

export interface Token {
    created_on: string;
    key: string;
    description: string | null;
    expiration_time: 'never' | (string & {});
    status: TokenStatus;
}

/**
 * Empty object `{}` when no whitelists are configured; `[]` = nothing in whitelist (all blocked); `null` = nothing is blocked
 */
export interface Whitelists {
    procedures?: string[] | null;
    rooms?: string[] | null;
}

export interface UserInfo {
    name: string;
    has_password: boolean;
    access: Privilege[];
    created_at: number;
    tokens: Token[];
    user_id: number;
    whitelists: Whitelists;
}
