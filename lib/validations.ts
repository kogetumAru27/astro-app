import {z} from"zod";

export const sigInUpSchema = z.object({
    name:z.string().min(1,"ユーザー名を入力してください"),
    email:z.email("正しいメールアドレスを入力してください"),
    password:z.
    string()
    .min(8,"パスワードは8文字以上で入力してください")
    .max(16,"16文字以下にしてください")
})
export const favoriteStarSchema = z.object({
    starName:z.string().min(1,"星の名前が必要です")
})

export const updateSchema = z.object({
    name:z.string().min(1,"名前は必須です"),
    image:z.string().optional()
})