export interface UserInfo {
    id?:string
    user_name?:string,
    real_name?:string
}

export interface LoginForm {
    userName?: string,
    userPwd?: string
}

export interface ArticleForm{
    id?:string
    title?:string
    content?:string
    author?:string
    category?:string
}