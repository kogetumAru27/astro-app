"use client";
import { useScroll,useTransform,motion,useReducedMotion } from "motion/react";
import { useRef } from "react";
export function ScrollCard({children,index}:{children:React.ReactNode,index:number}){
    const ref = useRef(null);
    const shouldReduceMotion= useReducedMotion();
    const {scrollYProgress} = useScroll({
        target:ref,
        offset:["start end","end start"]
    });
    const y = useTransform(
        scrollYProgress,[0,1],shouldReduceMotion? [0,0]:index % 2 === 0 ? [40,-40]:[15,-15]
    );
    return(
        <motion.div ref={ref} style={{y}}>
            {children}
        </motion.div>
    )
}