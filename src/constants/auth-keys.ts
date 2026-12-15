

// Authentication navigation stack
export const AuthRoute = {
    login: "login",
    register: "register",
    home: "home",
} as const

export type AuthStackParams = {
    login: undefined;
    register: undefined;
    home: undefined;
};