"use client";
import { motion } from "motion/react";
import ProfileEdit from "./ProfileEditForm";
import { Avator } from "./Avatar";
import { FavoritestarList } from "./FavoriteList";
type profilePorps = {
    name:string,
    image:string | null
}
export function Profilecard({name,image}:profilePorps){
    return(
        <motion.div 
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col">
            <Avator name={name} image={image} />
            <div>
            <p className="text-lg font-medium">{name}</p>
            <ProfileEdit currentName={name} currentImage={image ?? ""} />
            </div>
             <FavoritestarList />
        </motion.div>
    )
}