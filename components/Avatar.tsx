type AvatorProps = {
    name:string,
    image:string | null
}
export function Avator({name,image}:AvatorProps){
    if(image){
        return(
            <img src={image} alt={name} className="w-20 h-20 rounded-full object-cover"/>
        )
    }
    const initial = name.charAt(0).toUpperCase();
    return(
        <div className="w-20 h-20 rounded-full bg-green-600 text-white flex items-center justify-center text-2xl font-bold">
      {initial}
    </div>
    )
}