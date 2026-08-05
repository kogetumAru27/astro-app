"use client";
import { useState } from "react";
import { CldUploadWidget } from "next-cloudinary";
import { updateProfile } from "@/lib/actions/profile";
type ProfileEditFormProps = {
    currentName:string,
    currentImage:string
}
export default function ProfileEdit({ currentName, currentImage }: ProfileEditFormProps){
    const [name,setName] = useState(currentName);
    const [image,setImage] = useState(currentImage);
    const [isOpen,setisOpen] = useState(false);
    const [error,setError] = useState("");
    return(
        <div>
            <button onClick={() => setisOpen(!isOpen)} className="bg-green-700 text-white px-4 py-2 rounded-full hover:bg-green-800 transition">✏️編集</button>
            {isOpen && (
                <>
                <div className="fixed inset-0 bg-black/50 z-10" onClick={() => setisOpen(false)}/>
                <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white z-20 p-8 rounded-2xl">
                <h2 className="text-sm font-bold">pofile編集</h2>
                <form onSubmit={async(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    const result = await updateProfile(name,image);
                    if(result?.success) setisOpen(false);
                    if(result?.error) setError(result.error);
                }} className="flex flex-col gap-4">
                    <input type="text" value={name} placeholder="ユーザー名" onChange={(e) => setName(e.target.value)} className="border rounded px-4 py-3 text-base"/>
                    <CldUploadWidget uploadPreset="astro-app" onSuccess={(result) => {
                         const info = result.info as {secure_url:string}
                         setImage(info.secure_url)
                    }}>
                        {({open}) => <button type="button" onClick={() => open()} className="border border-green-700 text-green-700 px-4 py-2 rounded-lg hover:bg-green-50 transition">画像を変更</button>}
                    </CldUploadWidget>
                    <button type="submit" className="py-3 bg-green-600 text-white rounded font-semibold text-base">変更</button>
                    {error && <p className="text-sm text-bold text-red-500">{error}</p>}
                </form>
                </div>
                </>
            )}
        </div>
    )

}