import {z} from"zod";

export const sigInUpSchema = z.object({
    name:z.string().min(1,"ユーザー名を入力してください"),
    email:z.email("正しいメールアドレスを入力してください"),
    password:z.string().min(8,"パスワードは8文字以上で入力してください")
})