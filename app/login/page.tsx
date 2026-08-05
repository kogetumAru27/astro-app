import { signIn } from "@/lib/auth";
import { PasswordInput } from "@/components/PasswordInput";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
export default function Login(){
    return (
        <div className="max-w-md mx-auto mt-12 p-6">
          <h1 className="text-xl font-bold mb-6 text-center">ログイン</h1>
          <form className="flex flex-col gap-3" action={async(formData:FormData) => {
            "use server"; 
            await signIn("credentials",{
              email:formData.get("email"),
              password:formData.get("password"),
              redirectTo:"/"
            });
          }}>
            <input type="email" placeholder="e-mail" name="email" className="w-full border rounded px-3 py-2"/>
            <PasswordInput label="パスワード" name="password"/>
          <button type="submit" className="w-full py-2 bg-green-600 text-white rounded font-semibold">
          Sign in
        </button>
          </form>

        <div className="flex items-center my-5">
        <div className="flex-1 border-t border-gray-300" />
        <span className="px-3 text-sm text-gray-500">or</span>
        <div className="flex-1 border-t border-gray-300" />
        </div>

          <div className="flex flex-col gap-2">
          <form
            action={async () => {
              "use server";
              await signIn("google");
            }}
          >
            <button type="submit" className="w-full py-2 border rounded flex items-center justify-center gap-2">
              <FcGoogle size={20}/>
              Googleでログイン
            </button>
          </form>
          <form action={async () => {
            "use server";
            await signIn("github");
          }}>
            <button type="submit" className="w-full py-2 border rounded flex items-center justify-center gap-2"><FaGithub size={20}/>Githubでログイン</button>
          </form>
          </div>
          {/* GitHub、Microsoftのボタンはこの後追加していきます */}
        </div>
      );
}